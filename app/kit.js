/* NPSim – kit.js: bộ kit mini-game dùng chung (Task 2)
   Phong cách "Sổ điều dưỡng sống": giấy ấm, nét mềm, teal dẫn đường, đỏ chỉ cho máu & lỗi an toàn.
   Mọi control là <button>/input thật; kéo-thả luôn có cách thay thế chọn-rồi-chạm; hỗ trợ bàn phím.

   Cách dùng trong một bước (S['P1-xx']):
     render: function (ctx) {
       var st = ctx.api.stepState('P1-xx');
       var specs = { ... };                      // spec của từng kit, dựng lại mỗi lần render
       var html = MG.pickItems(st, 'chon', specs.chon) + ...;
       return MG.rhythm(html, { step: ctx.step, feedback: st.fb, remember: '...' });
     },
     action: function (action, el, ctx) {
       var st = ctx.api.stepState('P1-xx');
       var r = MG.action(action, el, ctx, st, buildSpecs(ctx));
       if (!r) { ...xử lý nút riêng của bước... }
       ...phản hồi nghiệp vụ (cờ/đúng/sai)...
       ctx.api.refresh(); return true;
     },
     input: function (field, value, ctx) {
       var st = ctx.api.stepState('P1-xx');
       var r = MG.input(field, value, st, buildSpecs(ctx));   // field dạng 'mg:<key>'
       \/\* cập nhật chữ phụ nếu cần \*\/
     }

   Quy ước DOM: mỗi control mang data-mg="<kit>", data-mg-id="<key>", data-mg-op="..."
   → MG.action đọc các thuộc tính này, không phụ thuộc tên data-action (giữ được selector cũ). */
window.NPSimKit = (function () {
  'use strict';
  var U = window.NPSimUI;
  var esc = U.esc;

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function num(v, fallback) { var n = Number(v); return isNaN(n) ? fallback : n; }
  function safeAttr(v) { return String(v == null ? '' : v).replace(/["\\]/g, ''); }

  // ------------------------------------------------------------------ state
  /** Lấy (hoặc tạo) vùng trạng thái kit của một bước: st.mg[key]. */
  function comp(st, key) {
    if (!st.mg || typeof st.mg !== 'object') st.mg = {};
    if (!st.mg[key] || typeof st.mg[key] !== 'object') st.mg[key] = {};
    return st.mg[key];
  }
  function reset(st, key) {
    if (st && st.mg) delete st.mg[key];
  }

  /** Xáo trộn tất định (LCG) để cột phải không đổi thứ tự giữa các lần render. */
  function shuffle(list, seed) {
    var a = (list || []).slice();
    var s = ((seed || 7) >>> 0) || 7;
    for (var i = a.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      var j = s % (i + 1);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // ------------------------------------------------------------------ rhythm
  function feedbackHtml(fb) {
    if (!fb) return '';
    var text = typeof fb === 'string' ? fb : fb.text;
    if (!text) return '';
    var kind = (typeof fb === 'object' && fb.kind) || 'info';
    var ico = kind === 'ok' ? '✓' : (kind === 'warn' ? '⚠' : (kind === 'err' ? '✗' : 'ℹ'));
    return '<div class="mg-feedback is-' + esc(kind) + '" role="status" aria-live="polite">' +
      '<span class="mg-fb-ico" aria-hidden="true">' + ico + '</span>' +
      '<span>' + ((typeof fb === 'object' && fb.html) ? text : esc(text)) + '</span></div>';
  }

  /**
   * Khung nhịp chuẩn: [tình huống] → [phản hồi] → (html thao tác) → [Cần nhớ] → [gợi ý].
   * Không đổi selector con của html truyền vào; chỉ bọc thêm lớp ngoài.
   * opts: { guide, guideTag, guideHtml, feedback:{kind,text,html}|string, remember, hint, after, cls }
   */
  function rhythm(html, opts) {
    opts = opts || {};
    var parts = [];
    if (opts.guide) {
      parts.push('<div class="mg-guide" role="note">' +
        (opts.guideTag ? '<span class="mg-guide-tag">' + esc(opts.guideTag) + '</span>' : '') +
        (opts.guideHtml ? opts.guide : esc(opts.guide)) + '</div>');
    }
    if (opts.feedback) parts.push(feedbackHtml(opts.feedback));
    parts.push(html || '');
    if (opts.remember) {
      parts.push('<div class="mg-remember" role="note"><span class="mg-rem-badge" aria-hidden="true">✎</span>' +
        '<div><b>Cần nhớ</b><p>' + esc(opts.remember) + '</p></div></div>');
    }
    if (opts.hint) {
      parts.push('<details class="mg-hint"><summary>Gợi ý của bước</summary><p>' + esc(opts.hint) + '</p></details>');
    }
    if (opts.after) parts.push(opts.after);
    return '<div class="mg-rhythm' + (opts.cls ? ' ' + esc(opts.cls) : '') + '" data-mg="rhythm">' + parts.join('') + '</div>';
  }

  // ------------------------------------------------------------------ pickTarget
  /** Hàng vật/thẻ để chọn trước khi chạm đích. spec: {items:[{id,label,sub,icon,tone,disabled}], locked, cols, action, label} */
  function pickItems(st, key, spec) {
    spec = spec || {};
    var c = comp(st, key);
    var sel = c.sel || null;
    var locked = !!spec.locked;
    var html = (spec.items || []).map(function (it) {
      if (it.hidden) return '';
      var on = sel === it.id;
      var dis = locked || it.disabled;
      return '<button type="button" class="mg-item' + (on ? ' is-sel' : '') + (it.tone ? ' is-' + esc(it.tone) : '') + '"' +
        ' data-mg="pick" data-mg-id="' + esc(key) + '" data-action="' + esc(spec.action || 'mg-pick') + '"' +
        ' data-mg-op="item" data-mg-mode="item" data-mg-item="' + esc(it.id) + '" data-opt="' + esc(it.id) + '"' +
        ' aria-pressed="' + (on ? 'true' : 'false') + '"' + (dis ? ' disabled' : '') + '>' +
        (it.icon ? '<span class="mg-item-ico" aria-hidden="true">' + it.icon + '</span>' : '') +
        '<span class="mg-item-body"><span class="mg-item-label">' + (it.html ? it.label : esc(it.label)) + '</span>' +
        (it.sub ? '<span class="mg-item-sub">' + esc(it.sub) + '</span>' : '') +
        '</span></button>';
    }).join('');
    return '<div class="mg-pick-items' + (spec.cols ? ' cols-' + spec.cols : '') + '" role="group" aria-label="' + esc(spec.label || 'Chọn vật dụng') + '">' + html + '</div>';
  }

  /**
   * Nút đích để chạm sau khi chọn vật. Có x,y (%) thì định vị trên cảnh (.mg-hot), không có thì nút khối.
   * opts: { key, id, label, sub, x, y, cls, disabled, picked, tone, action, attr, ariaLabel, html }
   */
  function targetBtn(o) {
    o = o || {};
    var pos = (typeof o.x === 'number' && typeof o.y === 'number');
    var cls = 'mg-target' + (pos ? ' mg-hot is-pos' : ' mg-target-block') +
      (o.cls ? ' ' + o.cls : '') + (o.picked ? ' is-picked' : '') + (o.tone ? ' is-' + o.tone : '');
    var inner = pos
      ? '<span class="mg-hot-dot" aria-hidden="true"></span><span class="mg-hot-label">' + (o.html ? o.label : esc(o.label || '')) + '</span>' +
        (o.sub ? '<span class="mg-hot-sub">' + esc(o.sub) + '</span>' : '')
      : '<span class="mg-target-label">' + (o.html ? o.label : esc(o.label || '')) + '</span>' +
        (o.sub ? '<span class="mg-target-sub">' + esc(o.sub) + '</span>' : '');
    return '<button type="button" class="' + cls + '"' +
      (pos ? ' style="left:' + o.x + '%;top:' + o.y + '%"' : '') +
      ' data-mg="pick" data-mg-id="' + esc(o.key) + '" data-action="' + esc(o.action || 'mg-pick') + '"' +
      ' data-mg-op="target" data-mg-mode="target" data-mg-target="' + esc(o.id) + '"' +
      (o.attr ? ' ' + o.attr + '="' + esc(o.id) + '"' : '') +
      ' aria-pressed="' + (o.picked ? 'true' : 'false') + '"' + (o.disabled ? ' disabled' : '') +
      (o.ariaLabel ? ' aria-label="' + esc(o.ariaLabel) + '"' : '') + '>' + inner + '</button>';
  }

  // ------------------------------------------------------------------ order
  /** Danh sách sắp thứ tự bằng nút ↑/↓ hoặc chọn thẻ rồi chạm thẻ khác. spec: {items:[{id,label,sub,html}], initial, locked, label} */
  function order(st, key, spec) {
    spec = spec || {};
    var c = comp(st, key);
    var items = spec.items || [];
    var ids = items.map(function (i) { return i.id; });
    var valid = Array.isArray(c.order) && c.order.length === ids.length && ids.every(function (id) { return c.order.indexOf(id) !== -1; });
    if (!valid) {
      var init = Array.isArray(spec.initial) ? spec.initial.filter(function (id) { return ids.indexOf(id) !== -1; }) : [];
      c.order = (init.length === ids.length) ? init.slice() : ids.slice();
    }
    var byId = {};
    items.forEach(function (it) { byId[it.id] = it; });
    var locked = !!spec.locked;
    var sel = c.sel || null;
    var li = c.order.map(function (id, i) {
      var it = byId[id] || { label: id };
      var isSel = sel === id;
      var name = it.plain || it.label || id;
      return '<li class="mg-order-item' + (isSel ? ' is-sel' : '') + '">' +
        '<span class="mg-order-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<button type="button" class="mg-order-card" data-mg="order" data-mg-id="' + esc(key) + '" data-action="mg-order-pick" data-mg-op="pick" data-mg-item="' + esc(id) + '"' +
          ' aria-pressed="' + (isSel ? 'true' : 'false') + '"' + (locked ? ' disabled' : '') + '>' +
          '<span class="mg-order-label">' + (it.html ? it.label : esc(name)) + '</span>' +
          (it.sub ? '<span class="mg-order-sub">' + esc(it.sub) + '</span>' : '') +
        '</button>' +
        '<span class="mg-order-ctl">' +
          '<button type="button" class="mg-move-btn" data-mg="order" data-mg-id="' + esc(key) + '" data-action="mg-order-up" data-mg-op="up" data-mg-item="' + esc(id) + '"' +
            ' aria-label="Đưa lên trước: ' + esc(name) + '"' + (locked || i === 0 ? ' disabled' : '') + '>↑</button>' +
          '<button type="button" class="mg-move-btn" data-mg="order" data-mg-id="' + esc(key) + '" data-action="mg-order-down" data-mg-op="down" data-mg-item="' + esc(id) + '"' +
            ' aria-label="Đưa xuống sau: ' + esc(name) + '"' + (locked || i === c.order.length - 1 ? ' disabled' : '') + '>↓</button>' +
        '</span></li>';
    }).join('');
    return '<ol class="mg-order" data-mg="order" data-mg-id="' + esc(key) + '"' + (spec.label ? ' aria-label="' + esc(spec.label) + '"' : '') + '>' + li + '</ol>' +
      '<p class="mg-order-tip small muted">Dùng nút ↑ / ↓, hoặc bấm một thẻ rồi bấm thẻ khác để chuyển tới vị trí đó.</p>';
  }

  // ------------------------------------------------------------------ sort
  /** Phân loại thẻ vào 2–3 vùng: chọn thẻ ở khu chờ rồi chạm vùng; nút “Bỏ khỏi vùng” để sửa. spec: {items, zones, locked, ...} */
  function sort(st, key, spec) {
    spec = spec || {};
    var c = comp(st, key);
    if (!c.zone || typeof c.zone !== 'object') c.zone = {};
    var items = spec.items || [], zones = spec.zones || [];
    var ids = items.map(function (i) { return i.id; });
    var zids = zones.map(function (z) { return z.id; });
    Object.keys(c.zone).forEach(function (id) {
      if (ids.indexOf(id) === -1 || zids.indexOf(c.zone[id]) === -1) delete c.zone[id];
    });
    var placed = c.zone;
    var locked = !!spec.locked;
    var sel = c.sel || null;
    var pool = items.filter(function (it) { return !placed[it.id]; });
    var poolHtml = pool.length ? pool.map(function (it) {
      var on = sel === it.id;
      return '<button type="button" class="mg-card mg-sort-card' + (on ? ' is-sel' : '') + '"' +
        ' data-mg="sort" data-mg-id="' + esc(key) + '" data-action="' + esc(spec.actionSelect || 'mg-sort-select') + '"' +
        ' data-mg-op="select" data-mg-item="' + esc(it.id) + '" data-id="' + esc(it.id) + '"' +
        ' aria-pressed="' + (on ? 'true' : 'false') + '"' + (locked ? ' disabled' : '') + '>' +
        (it.icon ? '<span class="mg-card-ico" aria-hidden="true">' + it.icon + '</span>' : '') +
        '<span class="mg-card-main"><span class="mg-card-label">' + esc(it.label) + '</span>' +
        (it.desc ? '<span class="mg-card-desc">' + esc(it.desc) + '</span>' : '') + '</span>' +
        '<span class="mg-card-pick" aria-hidden="true">' + (on ? '✓ Đang chọn' : 'Chọn') + '</span>' +
      '</button>';
    }).join('') : '<p class="mg-empty small muted">' + esc(spec.poolDone || 'Đã xếp hết các thẻ.') + '</p>';
    var zonesHtml = zones.map(function (z) {
      var list = items.filter(function (it) { return placed[it.id] === z.id; });
      return '<section class="mg-zone' + (z.tone ? ' is-' + esc(z.tone) : '') + '" aria-label="' + esc(z.label) + '">' +
        '<button type="button" class="mg-zone-head" data-mg="sort" data-mg-id="' + esc(key) + '" data-action="' + esc(spec.actionPlace || 'mg-sort-place') + '"' +
          ' data-mg-op="place" data-mg-zone="' + esc(z.id) + '"' + (locked ? ' disabled' : '') + '>' +
          '<span class="mg-zone-title">' + esc(z.label) + '</span>' +
          (z.desc ? '<span class="mg-zone-desc">' + esc(z.desc) + '</span>' : '') +
          '<span class="mg-zone-hint">' + (sel ? 'Chạm để xếp thẻ đang chọn vào đây' : 'Chọn một thẻ rồi chạm vào đây') + '</span>' +
        '</button>' +
        '<div class="mg-zone-items">' +
          (list.length ? list.map(function (it) {
            return '<span class="mg-zone-item"><span class="mg-zone-item-t">' + esc(it.label) + '</span>' +
              '<button type="button" class="mg-remove-btn" data-mg="sort" data-mg-id="' + esc(key) + '" data-action="mg-sort-remove" data-mg-op="remove" data-mg-item="' + esc(it.id) + '"' +
                ' aria-label="Bỏ khỏi vùng: ' + esc(it.label) + '"' + (locked ? ' disabled' : '') + '>Bỏ khỏi vùng</button></span>';
          }).join('') : '<span class="mg-zone-empty small muted">Chưa có thẻ</span>') +
        '</div>' +
        '<span class="mg-zone-count">' + list.length + ' thẻ</span>' +
      '</section>';
    }).join('');
    return '<div class="mg-sort" data-mg="sort" data-mg-id="' + esc(key) + '">' +
      '<div class="mg-sort-pool" role="group" aria-label="' + esc(spec.poolLabel || 'Thẻ cần phân loại') + '">' + poolHtml + '</div>' +
      '<div class="mg-zones cols-' + Math.min(zones.length, 3) + '">' + zonesHtml + '</div>' +
    '</div>';
  }

  // ------------------------------------------------------------------ match
  /** Ghép cặp 2 cột: chọn ô cột A → chạm ô cột B; danh sách “Đã ghép” có nút Bỏ ghép. spec: {left, right, leftLabel, rightLabel, shuffle, shuffleSeed, locked} */
  function match(st, key, spec) {
    spec = spec || {};
    var c = comp(st, key);
    if (!c.links || typeof c.links !== 'object') c.links = {};
    var left = spec.left || [], right = spec.right || [];
    var lById = {}, rById = {};
    left.forEach(function (x) { lById[x.id] = x; });
    right.forEach(function (x) { rById[x.id] = x; });
    Object.keys(c.links).forEach(function (lid) {
      if (!lById[lid] || !rById[c.links[lid]]) delete c.links[lid];
    });
    var rids = right.map(function (x) { return x.id; });
    if (!Array.isArray(c.orderB) || c.orderB.length !== rids.length || !rids.every(function (id) { return c.orderB.indexOf(id) !== -1; })) {
      c.orderB = spec.shuffle ? shuffle(rids, spec.shuffleSeed || 7) : rids.slice();
      if (spec.shuffle && c.orderB.length > 1 && c.orderB.every(function (id, i) { return id === rids[i]; })) {
        // tránh xáo ra đúng thứ tự gốc
        c.orderB = c.orderB.slice(1).concat(c.orderB[0]);
      }
    }
    var locked = !!spec.locked;
    var sel = c.sel || null;
    function ownerOf(rid) {
      var found = null;
      Object.keys(c.links).forEach(function (lid) { if (c.links[lid] === rid) found = lid; });
      return found;
    }
    var leftHtml = left.map(function (it) {
      var linkIt = c.links[it.id] ? rById[c.links[it.id]] : null;
      var on = sel === it.id;
      return '<button type="button" class="mg-match-item mg-match-a' + (on ? ' is-sel' : '') + (linkIt ? ' is-linked' : '') + '"' +
        ' data-mg="match" data-mg-id="' + esc(key) + '" data-action="mg-match-a" data-mg-op="a" data-mg-item="' + esc(it.id) + '"' +
        ' aria-pressed="' + (on ? 'true' : 'false') + '"' + (locked ? ' disabled' : '') + '>' +
        '<span class="mg-match-label">' + (it.html ? it.label : esc(it.label)) + '</span>' +
        (it.sub ? '<span class="mg-match-sub">' + esc(it.sub) + '</span>' : '') +
        '<span class="mg-match-state">' + (linkIt ? '→ ' + esc(linkIt.plain || linkIt.label) : (on ? '● Đang chọn – chạm ô cột phải' : 'Chưa ghép')) + '</span>' +
      '</button>';
    }).join('');
    var rightHtml = c.orderB.map(function (rid) {
      var it = rById[rid];
      if (!it) return '';
      var owner = ownerOf(rid);
      var ownerIt = owner ? lById[owner] : null;
      return '<button type="button" class="mg-match-item mg-match-b' + (ownerIt ? ' is-linked' : '') + '"' +
        ' data-mg="match" data-mg-id="' + esc(key) + '" data-action="mg-match-b" data-mg-op="b" data-mg-item="' + esc(rid) + '"' +
        (locked ? ' disabled' : '') + '>' +
        '<span class="mg-match-label">' + (it.html ? it.label : esc(it.label)) + '</span>' +
        (ownerIt ? '<span class="mg-match-state">✓ ' + esc(ownerIt.plain || ownerIt.label) + '</span>' : '') +
      '</button>';
    }).join('');
    var linkedLeft = left.filter(function (it) { return c.links[it.id] && rById[c.links[it.id]]; });
    var pairs = linkedLeft.map(function (it) {
      var ri = rById[c.links[it.id]];
      return '<li><span class="mg-pair-text"><b>' + esc(it.plain || it.label) + '</b> ↔ <b>' + esc(ri.plain || ri.label) + '</b></span>' +
        '<button type="button" class="mg-remove-btn" data-mg="match" data-mg-id="' + esc(key) + '" data-action="mg-match-unlink" data-mg-op="unlink" data-mg-item="' + esc(it.id) + '"' +
          ' aria-label="Bỏ ghép: ' + esc(it.plain || it.label) + '"' + (locked ? ' disabled' : '') + '>Bỏ ghép</button></li>';
    }).join('');
    return '<div class="mg-match" data-mg="match" data-mg-id="' + esc(key) + '">' +
      '<div class="mg-match-cols">' +
        '<div class="mg-match-col" role="group" aria-label="' + esc(spec.leftLabel || 'Cột A') + '">' +
          '<div class="mg-col-head">' + esc(spec.leftLabel || 'Cột A') + '</div>' + leftHtml + '</div>' +
        '<div class="mg-match-col" role="group" aria-label="' + esc(spec.rightLabel || 'Cột B') + '">' +
          '<div class="mg-col-head">' + esc(spec.rightLabel || 'Cột B') + '</div>' + rightHtml + '</div>' +
      '</div>' +
      (pairs ? '<div class="mg-pairs"><div class="mg-pairs-title">Đã ghép (' + linkedLeft.length + '/' + left.length + ')</div>' +
        '<ul class="mg-pair-list">' + pairs + '</ul></div>' : '') +
    '</div>';
  }

  // ------------------------------------------------------------------ spot
  /** Chỉ 1 vị trí trên hình (hoặc danh sách nút). spec: {sceneHtml, sceneCls, caption, hot:[{id,label,sub,x,y,disabled,ariaLabel}], action, idAttr, locked} */
  function spot(st, key, spec) {
    spec = spec || {};
    var c = comp(st, key);
    var picked = c.pick || null;
    var locked = !!spec.locked;
    var hasScene = spec.sceneHtml !== undefined;
    var hots = (spec.hot || []).map(function (h) {
      var on = picked === h.id;
      var pos = hasScene && typeof h.x === 'number' && typeof h.y === 'number';
      return '<button type="button" class="mg-hot mg-spot-btn' + (pos ? ' is-pos' : ' is-inline') + (on ? ' is-picked' : '') + (h.cls ? ' ' + esc(h.cls) : '') + '"' +
        (pos ? ' style="left:' + h.x + '%;top:' + h.y + '%"' : '') +
        ' data-mg="spot" data-mg-id="' + esc(key) + '" data-action="' + esc(h.action || spec.action || 'mg-spot') + '"' +
        ' data-mg-op="spot" data-mg-item="' + esc(h.id) + '"' + (spec.idAttr ? ' ' + spec.idAttr + '="' + esc(h.id) + '"' : '') +
        ' aria-pressed="' + (on ? 'true' : 'false') + '"' + (locked || h.disabled ? ' disabled' : '') +
        ' aria-label="' + esc(h.ariaLabel || h.label) + '">' +
        '<span class="mg-hot-dot" aria-hidden="true"></span><span class="mg-hot-label">' + esc(h.label) + '</span>' +
        (h.sub ? '<span class="mg-hot-sub">' + esc(h.sub) + '</span>' : '') +
      '</button>';
    }).join('');
    if (hasScene) {
      return '<div class="mg-spot" data-mg="spot" data-mg-id="' + esc(key) + '">' +
        '<div class="' + esc(spec.sceneCls || 'mg-scene') + '">' + spec.sceneHtml + '<div class="mg-hot-layer">' + hots + '</div></div>' +
        (spec.caption ? '<div class="mg-scene-cap small muted">' + esc(spec.caption) + '</div>' : '') +
      '</div>';
    }
    return '<div class="mg-spot mg-spot-list" data-mg="spot" data-mg-id="' + esc(key) + '">' + hots + '</div>';
  }

  // ------------------------------------------------------------------ observe
  /** Chạm đánh dấu (bật/tắt) nhiều vùng trên hình rồi kết luận. spec: {sceneHtml, sceneCls, items:[{id,label,sub,x,y,disabled}], legend, action, idAttr, locked} */
  function observe(st, key, spec) {
    spec = spec || {};
    var c = comp(st, key);
    if (!c.marked || typeof c.marked !== 'object') c.marked = {};
    var locked = !!spec.locked;
    var hasScene = !!spec.sceneHtml;
    var marks = (spec.items || []).map(function (h) {
      var on = !!c.marked[h.id];
      var pos = hasScene && typeof h.x === 'number' && typeof h.y === 'number';
      return '<button type="button" class="mg-hot mg-obs-btn' + (pos ? ' is-pos' : ' is-inline') + (on ? ' is-marked' : '') + (h.cls ? ' ' + esc(h.cls) : '') + '"' +
        (pos ? ' style="left:' + h.x + '%;top:' + h.y + '%"' : '') +
        ' data-mg="observe" data-mg-id="' + esc(key) + '" data-action="' + esc(spec.action || 'mg-observe') + '"' +
        ' data-mg-op="toggle" data-mg-item="' + esc(h.id) + '"' + (spec.idAttr ? ' ' + spec.idAttr + '="' + esc(h.id) + '"' : '') +
        ' aria-pressed="' + (on ? 'true' : 'false') + '"' + (locked || h.disabled ? ' disabled' : '') +
        ' aria-label="' + esc((on ? 'Bỏ đánh dấu: ' : 'Đánh dấu: ') + (h.ariaLabel || h.label)) + '">' +
        '<span class="mg-hot-dot" aria-hidden="true">' + (on ? '✓' : '') + '</span>' +
        '<span class="mg-hot-label">' + esc(h.label) + '</span>' +
        (h.sub ? '<span class="mg-hot-sub">' + esc(h.sub) + '</span>' : '') +
      '</button>';
    }).join('');
    var legend = spec.legend === false ? '' : '<div class="mg-obs-legend small muted">' + esc(spec.legend || 'Chạm từng vùng để đánh dấu (bật/tắt) rồi kết luận.') + '</div>';
    if (!spec.sceneHtml) return '<div class="mg-observe mg-spot-list" data-mg="observe" data-mg-id="' + esc(key) + '">' + marks + '</div>' + legend;
    return '<div class="mg-observe" data-mg="observe" data-mg-id="' + esc(key) + '">' +
      '<div class="' + esc(spec.sceneCls || 'mg-scene') + '">' + spec.sceneHtml + '<div class="mg-hot-layer">' + marks + '</div></div>' +
      legend +
    '</div>';
  }

  // ------------------------------------------------------------------ choice
  /** Chọn 1 đáp án dạng nút lớn. spec: {options:[{id,label,sub,letter,disabled,tone,html,action}], cols, action, idAttr, label, locked} */
  function choice(st, key, spec) {
    spec = spec || {};
    var c = comp(st, key);
    var picked = c.pick || null;
    var locked = !!spec.locked;
    var attr = spec.idAttr || 'data-opt';
    var html = (spec.options || []).map(function (o) {
      var on = picked === o.id;
      return '<button type="button" class="mg-choice' + (on ? ' is-picked' : '') + (o.tone ? ' is-' + esc(o.tone) : '') + '"' +
        ' data-mg="choice" data-mg-id="' + esc(key) + '" data-action="' + esc(o.action || spec.action || 'mg-choice') + '"' +
        ' data-mg-op="pick" data-mg-item="' + esc(o.id) + '" ' + attr + '="' + esc(o.id) + '"' +
        ' aria-pressed="' + (on ? 'true' : 'false') + '"' + (locked || o.disabled ? ' disabled' : '') + '>' +
        (o.letter ? '<span class="mg-choice-key" aria-hidden="true">' + esc(o.letter) + '</span>' : '') +
        '<span class="mg-choice-main"><span class="mg-choice-label">' + (o.html ? o.label : esc(o.label)) + '</span>' +
        (o.sub ? '<span class="mg-choice-sub">' + esc(o.sub) + '</span>' : '') + '</span>' +
      '</button>';
    }).join('');
    return '<div class="mg-choices cols-' + (spec.cols || 1) + '" role="group" aria-label="' + esc(spec.label || 'Lựa chọn') + '">' + html + '</div>';
  }

  // ------------------------------------------------------------------ measure
  function fmtMeasure(spec, v) {
    if (spec && typeof spec.format === 'function') return spec.format(v);
    return String(v).replace('.', ',');
  }
  function syncMeasureDom(root, spec, v) {
    if (!root) return;
    var b = root.querySelector('.mg-measure-val b');
    if (b) b.textContent = fmtMeasure(spec, v);
    var range = root.querySelector('input[type="range"]');
    if (range) {
      if (Number(range.value) !== v) range.value = v;
      if (spec && typeof spec.min === 'number' && typeof spec.max === 'number' && spec.max > spec.min) {
        range.style.setProperty('--mg-pct', (((v - spec.min) / (spec.max - spec.min)) * 100) + '%');
      }
      range.setAttribute('aria-valuetext', fmtMeasure(spec, v) + (spec && spec.unit ? ' ' + spec.unit : ''));
    }
    if (spec) {
      var dec = root.querySelector('[data-mg-op="dec"]');
      var inc = root.querySelector('[data-mg-op="inc"]');
      if (dec) dec.disabled = !(typeof spec.min === 'number' && v > spec.min) || !!spec.locked;
      if (inc) inc.disabled = !(typeof spec.max === 'number' && v < spec.max) || !!spec.locked;
    }
  }
  /** Thanh trượt/ nấc đo có số lớn + nút ± rời; range dùng data-step-input="mg:<key>". spec: {label, min, max, step, value, unit, format, scale:[a,b], note, locked} */
  function measure(st, key, spec) {
    spec = spec || {};
    var c = comp(st, key);
    var min = num(spec.min, 0), max = num(spec.max, 100), step = num(spec.step, 1);
    if (typeof c.v !== 'number') c.v = num(spec.value, min);
    c.v = clamp(c.v, min, max);
    var v = c.v;
    var fmt = fmtMeasure(spec, v);
    var pct = max > min ? ((v - min) / (max - min)) * 100 : 0;
    var id = 'mg-r-' + safeAttr(key);
    var unit = spec.unit ? '<span>' + esc(spec.unit) + '</span>' : '';
    return '<div class="mg-measure" data-mg="measure" data-mg-id="' + esc(key) + '">' +
      '<div class="mg-measure-top">' +
        '<label class="mg-measure-label" for="' + esc(id) + '">' + esc(spec.label || 'Điều chỉnh') + '</label>' +
        '<output class="mg-measure-val" for="' + esc(id) + '"><b>' + esc(fmt) + '</b>' + unit + '</output>' +
      '</div>' +
      '<div class="mg-measure-row">' +
        '<button type="button" class="mg-step-btn" data-mg="measure" data-mg-id="' + esc(key) + '" data-action="mg-measure-dec" data-mg-op="dec" aria-label="Giảm ' + esc(spec.label || 'giá trị') + '"' + (spec.locked || v <= min ? ' disabled' : '') + '>−</button>' +
        '<input id="' + esc(id) + '" class="mg-range" type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + v + '"' +
          ' data-step-input="mg:' + esc(key) + '" data-action="mg-measure" data-mg="measure-input" data-mg-id="' + esc(key) + '"' +
          ' aria-valuetext="' + esc(fmt + (spec.unit ? ' ' + spec.unit : '')) + '" style="--mg-pct:' + pct + '%"' + (spec.locked ? ' disabled' : '') + '>' +
        '<button type="button" class="mg-step-btn" data-mg="measure" data-mg-id="' + esc(key) + '" data-action="mg-measure-inc" data-mg-op="inc" aria-label="Tăng ' + esc(spec.label || 'giá trị') + '"' + (spec.locked || v >= max ? ' disabled' : '') + '>+</button>' +
      '</div>' +
      (spec.scale ? '<div class="mg-measure-scale"><span>' + esc(spec.scale[0]) + '</span>' + (spec.scale[1] ? '<span>' + esc(spec.scale[1]) + '</span>' : '') + '</div>' : '') +
      (spec.note ? '<div class="mg-measure-note small muted">' + esc(spec.note) + '</div>' : '') +
    '</div>';
  }

  // ------------------------------------------------------------------ hold
  var HOLD_DEFAULT_MS = 3000;
  var _holds = {}; // key -> { el, elapsed, startedAt, duration, timer, running }
  function nowMs() { return (window.performance && typeof window.performance.now === 'function') ? window.performance.now() : Date.now(); }

  /** Nút giữ (bơm/vặn/giữ Space-Enter). spec: {idleLabel, doneLabel, duration, hint, locked, action} — hoàn tất sẽ click chính nút để bước xử lý. */
  function hold(st, key, spec) {
    spec = spec || {};
    var c = comp(st, key);
    var done = !!c.done;
    var pct = done ? 100 : 0;
    var idle = spec.idleLabel || ('Giữ để ' + (spec.label || 'thực hiện'));
    var label = done ? (spec.doneLabel || 'Đã giữ đủ ✓') : idle;
    return '<div class="mg-hold' + (done ? ' is-done' : '') + '" data-mg="hold" data-mg-id="' + esc(key) + '">' +
      '<button type="button" class="mg-hold-btn" data-mg="hold" data-mg-id="' + esc(key) + '" data-action="' + esc(spec.action || 'mg-hold') + '"' +
        ' data-mg-op="hold" data-mg-duration="' + num(spec.duration, HOLD_DEFAULT_MS) + '" data-mg-done="' + (done ? '1' : '0') + '"' +
        (spec.locked || done ? ' disabled' : '') + '>' +
        '<span class="mg-hold-ring" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
        '<span class="mg-hold-text">' + esc(label) + '</span>' +
      '</button>' +
      '<div class="mg-hold-meta">' +
        '<span>' + esc(spec.hint || 'Giữ chuột / chạm hoặc giữ Space, Enter. Thả ra để tạm dừng – tiến độ vẫn được giữ.') + '</span>' +
        '<span class="mg-hold-pct" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '">' + pct + '%</span>' +
      '</div>' +
    '</div>';
  }

  function stopHoldEntry(h) {
    if (!h) return;
    if (h.timer) { clearInterval(h.timer); h.timer = null; }
    h.running = false;
  }
  function holdStart(el) {
    if (!el || el.disabled || el.getAttribute('data-mg-done') === '1') return;
    var key = el.getAttribute('data-mg-id') || 'h';
    var prev = _holds[key];
    var elapsed = (prev && prev.el === el) ? prev.elapsed : 0;
    if (prev && prev.running && prev.el === el) return;
    var duration = Math.max(200, num(el.getAttribute('data-mg-duration'), HOLD_DEFAULT_MS));
    var h = _holds[key] = { el: el, elapsed: elapsed, startedAt: nowMs(), duration: duration, timer: null, running: true };
    try { el.focus({ preventScroll: true }); } catch (e) {}
    el.classList.add('is-holding');
    var root = el.closest ? el.closest('.mg-hold') : null;
    h.timer = setInterval(function () {
      if (!el.isConnected) { stopHoldEntry(h); return; }
      var e = Math.min(h.duration, h.elapsed + (nowMs() - h.startedAt));
      h.elapsed = e;
      var pct = Math.round((e / h.duration) * 100);
      var bar = el.querySelector('.mg-hold-ring i');
      if (bar) bar.style.width = pct + '%';
      var pctEl = root && root.querySelector('.mg-hold-pct');
      if (pctEl) { pctEl.textContent = pct + '%'; pctEl.setAttribute('aria-valuenow', String(pct)); }
      if (e >= h.duration) {
        stopHoldEntry(h);
        el.classList.remove('is-holding');
        el.classList.add('is-complete');
        el.setAttribute('data-mg-done', '1');
        try { el.click(); } catch (err) {}
      }
    }, 60);
  }
  function holdStop(el) {
    if (!el) return;
    var h = _holds[el.getAttribute('data-mg-id') || 'h'];
    if (h && h.el === el && h.running) {
      h.elapsed = Math.min(h.duration, h.elapsed + (nowMs() - h.startedAt));
      stopHoldEntry(h);
    }
    el.classList.remove('is-holding');
  }
  function holdStopAll() {
    Object.keys(_holds).forEach(function (k) {
      var h = _holds[k];
      if (h && h.running) holdStop(h.el);
    });
  }

  // ------------------------------------------------------------------ action dispatcher
  /**
   * Xử lý click của mọi control kit (dựa trên data-mg / data-mg-op).
   * Trả về event { kind, key, spec, comp, ... } hoặc null nếu không phải control kit.
   * Không tự refresh / cộng cờ — bước gọi ctx.api.refresh()/complete() sau khi xử lý nghiệp vụ.
   */
  function action(action, el, ctx, st, specs) {
    if (!el || !el.getAttribute || !st) return null;
    var kind = el.getAttribute('data-mg');
    if (!kind || kind === 'rhythm' || kind === 'measure-input') return null;
    var key = el.getAttribute('data-mg-id');
    if (!key) return null;
    var spec = (specs && specs[key]) || {};
    var op = el.getAttribute('data-mg-op');
    var item = el.getAttribute('data-mg-item');
    if (kind === 'hold') {
      if (el.getAttribute('data-mg-done') !== '1') return null; // còn đang giữ / vừa thả ra
      var ch = comp(st, key);
      ch.done = true;
      return { kind: 'hold', op: 'done', key: key, spec: spec, comp: ch, item: null };
    }
    if (el.disabled) return null;
    var c = comp(st, key);
    if (kind === 'pick') {
      var mode = el.getAttribute('data-mg-mode') || el.getAttribute('data-mg-op');
      if (mode === 'item') {
        c.sel = item || null;
        return { kind: 'pick', mode: 'item', key: key, spec: spec, comp: c, item: item, target: null };
      }
      return { kind: 'pick', mode: 'target', key: key, spec: spec, comp: c, item: c.sel || null, target: el.getAttribute('data-mg-target') };
    }
    if (kind === 'order') {
      if (!Array.isArray(c.order)) return null;
      var oi = c.order.indexOf(item);
      if (op === 'up' || op === 'down') {
        var oj = oi + (op === 'up' ? -1 : 1);
        if (oi < 0 || oj < 0 || oj >= c.order.length) return null;
        var tmp = c.order[oi]; c.order[oi] = c.order[oj]; c.order[oj] = tmp;
        return { kind: 'order', op: op, key: key, spec: spec, comp: c, item: item, order: c.order.slice() };
      }
      if (op === 'pick') {
        if (c.sel === item) { c.sel = null; return { kind: 'order', op: 'deselect', key: key, spec: spec, comp: c, item: item, order: c.order.slice() }; }
        if (c.sel && c.order.indexOf(c.sel) !== -1 && oi !== -1) {
          var moving = c.sel;
          c.order.splice(c.order.indexOf(moving), 1);
          c.order.splice(oi, 0, moving);
          c.sel = null;
          return { kind: 'order', op: 'move', key: key, spec: spec, comp: c, item: moving, to: item, order: c.order.slice() };
        }
        c.sel = item;
        return { kind: 'order', op: 'select', key: key, spec: spec, comp: c, item: item, order: c.order.slice() };
      }
      return null;
    }
    if (kind === 'sort') {
      if (!c.zone || typeof c.zone !== 'object') c.zone = {};
      if (op === 'select') {
        c.sel = (c.sel === item) ? null : item;
        return { kind: 'sort', op: 'select', key: key, spec: spec, comp: c, item: item, zone: null };
      }
      if (op === 'place') {
        var zone = el.getAttribute('data-mg-zone');
        if (!c.sel) return { kind: 'sort', op: 'need-item', key: key, spec: spec, comp: c, item: null, zone: zone };
        var placedItem = c.sel;
        c.zone[placedItem] = zone;
        c.sel = null;
        return { kind: 'sort', op: 'place', key: key, spec: spec, comp: c, item: placedItem, zone: zone };
      }
      if (op === 'remove') {
        var prev = c.zone[item] || null;
        delete c.zone[item];
        return { kind: 'sort', op: 'remove', key: key, spec: spec, comp: c, item: item, zone: prev };
      }
      return null;
    }
    if (kind === 'match') {
      if (!c.links || typeof c.links !== 'object') c.links = {};
      if (op === 'a') {
        c.sel = (c.sel === item) ? null : item;
        return { kind: 'match', op: 'select', key: key, spec: spec, comp: c, item: item, left: c.sel, right: null };
      }
      if (op === 'b') {
        if (!c.sel) return { kind: 'match', op: 'need-left', key: key, spec: spec, comp: c, left: null, right: item };
        var lid = c.sel, rid = item;
        Object.keys(c.links).forEach(function (k) { if (k !== lid && c.links[k] === rid) delete c.links[k]; });
        c.links[lid] = rid;
        c.sel = null;
        return { kind: 'match', op: 'link', key: key, spec: spec, comp: c, left: lid, right: rid };
      }
      if (op === 'unlink') {
        delete c.links[item];
        return { kind: 'match', op: 'unlink', key: key, spec: spec, comp: c, left: item, right: null };
      }
      return null;
    }
    if (kind === 'spot') {
      c.pick = item;
      return { kind: 'spot', op: 'pick', key: key, spec: spec, comp: c, item: item };
    }
    if (kind === 'observe') {
      if (!c.marked || typeof c.marked !== 'object') c.marked = {};
      c.marked[item] = !c.marked[item];
      return { kind: 'observe', op: 'toggle', key: key, spec: spec, comp: c, item: item, marked: !!c.marked[item] };
    }
    if (kind === 'choice') {
      c.pick = item;
      return { kind: 'choice', op: 'pick', key: key, spec: spec, comp: c, item: item };
    }
    if (kind === 'measure') {
      if (op !== 'inc' && op !== 'dec') return null;
      var mn = num(spec.min, 0), mx = num(spec.max, 100), stp = num(spec.step, 1);
      var cur = typeof c.v === 'number' ? c.v : num(spec.value, mn);
      var next = clamp(cur + (op === 'inc' ? stp : -stp), mn, mx);
      c.v = next;
      var mroot = el.closest ? el.closest('.mg-measure') : null;
      if (mroot) syncMeasureDom(mroot, spec, next);
      return { kind: 'measure', op: op, key: key, spec: spec, comp: c, value: next };
    }
    return null;
  }

  /** Xử lý input của range kit: field dạng 'mg:<key>' (hoặc 'mg:<key>:<sub>'). Cập nhật DOM trực tiếp, không refresh. */
  function input(field, value, st, specs) {
    if (typeof field !== 'string' || field.indexOf('mg:') !== 0 || !st) return null;
    var rest = field.slice(3);
    var dot = rest.indexOf(':');
    var key = dot === -1 ? rest : rest.slice(0, dot);
    var sub = dot === -1 ? null : rest.slice(dot + 1);
    var spec = (specs && specs[key]) || {};
    var c = comp(st, key);
    var v = Number(String(value).replace(',', '.'));
    if (isNaN(v)) return null;
    if (typeof spec.min === 'number') v = clamp(v, spec.min, num(spec.max, spec.min));
    if (sub) c[sub] = v; else c.v = v;
    var root = document.querySelector('[data-mg="measure"][data-mg-id="' + safeAttr(key) + '"]');
    if (root) syncMeasureDom(root, spec, v);
    return { kind: 'measure', op: 'input', key: key, spec: spec, comp: c, value: v, sub: sub };
  }

  // ------------------------------------------------------------------ global hold bindings
  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      var el = e.target && e.target.closest ? e.target.closest('[data-mg="hold"][data-mg-op="hold"]') : null;
      if (!el) return;
      e.preventDefault();
      holdStart(el);
    });
    document.addEventListener('pointerup', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('[data-mg="hold"][data-mg-op="hold"]') : null;
      if (el) holdStop(el);
      holdStopAll();
    });
    document.addEventListener('pointercancel', function () { holdStopAll(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== ' ' && e.key !== 'Spacebar' && e.key !== 'Enter') return;
      var el = document.activeElement;
      if (!el || el.getAttribute('data-mg') !== 'hold' || el.getAttribute('data-mg-op') !== 'hold') return;
      e.preventDefault();
      if (e.repeat) return;
      holdStart(el);
    });
    document.addEventListener('keyup', function (e) {
      if (e.key !== ' ' && e.key !== 'Spacebar' && e.key !== 'Enter') return;
      var el = document.activeElement;
      if (el && el.getAttribute('data-mg') === 'hold') { e.preventDefault(); holdStop(el); }
    });
    if (typeof window !== 'undefined') window.addEventListener('blur', holdStopAll);
  }

  var MG = {
    version: '0.1',
    comp: comp, reset: reset, shuffle: shuffle,
    rhythm: rhythm, feedbackHtml: feedbackHtml,
    pickItems: pickItems, targetBtn: targetBtn,
    order: order, sort: sort, match: match, spot: spot, observe: observe, choice: choice,
    measure: measure, hold: hold,
    action: action, input: input,
    _holds: _holds, _syncMeasureDom: syncMeasureDom
  };
  window.MG = MG;
  return MG;
})();
