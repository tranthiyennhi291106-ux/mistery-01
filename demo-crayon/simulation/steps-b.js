/* NPSim – steps-b.js: Chặng 1, bước 5–8 (Kiểm tra túi máu · Ghi nhãn túi · Đọc test nhóm máu · Phiếu “5 đúng”) */
(function () {
  'use strict';
  var U = window.NPSimUI;
  var E = window.NPSimEngine;
  var S = window.NPSimSteps = window.NPSimSteps || {};
  var esc = U.esc;

  // ---------------------------------------------------------------------
  // Hình vẽ túi máu hư cấu (SVG nội tuyến – không dùng ảnh thật)
  // ---------------------------------------------------------------------
  function bagSvg(bag) {
    return '<svg viewBox="0 0 280 360" role="img" aria-label="Hình vẽ túi máu hư cấu ' + esc(bag.id) + ' – ' + esc(bag.type) + ', nhóm ' + esc(bag.abo) + ' Rh ' + esc(bag.rh) + ', ' + esc(bag.volumeMl) + ' ml.">' +
      '<defs><linearGradient id="bagBloodGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8324c"/><stop offset="1" stop-color="#991b32"/></linearGradient></defs>' +
      // móc treo + cổng trên
      '<circle cx="140" cy="9" r="6" fill="none" stroke="#15222d" stroke-width="2.4"/>' +
      '<rect x="124" y="14" width="32" height="24" rx="6" fill="#eae4d7" stroke="#15222d" stroke-width="2.4"/>' +
      // thân túi
      '<rect x="46" y="36" width="188" height="250" rx="30" fill="url(#bagBloodGrad)" stroke="#15222d" stroke-width="2.6"/>' +
      '<path d="M68 76 q3 -20 24 -23" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.32"/>' +
      // nhãn giấy
      '<rect x="64" y="84" width="152" height="178" rx="10" fill="#fdfcf8" stroke="#15222d" stroke-width="1.6"/>' +
      '<text x="78" y="110" font-family="\'IBM Plex Mono\',Consolas,monospace" font-size="18" font-weight="600" fill="#15222d">' + esc(bag.id) + '</text>' +
      '<line x1="78" y1="118" x2="202" y2="118" stroke="#15222d" stroke-width="1.4"/>' +
      '<text x="78" y="135" font-family="\'Be Vietnam Pro\',Arial,sans-serif" font-size="10.5" font-weight="700" letter-spacing="0.06em" fill="#47555f">' + esc(bag.type.toUpperCase()) + '</text>' +
      '<text x="78" y="158" font-family="\'Be Vietnam Pro\',Arial,sans-serif" font-size="15.5" font-weight="800" fill="#15222d">Nhóm ' + esc(bag.abo) + ' · Rh ' + esc(bag.rh) + '</text>' +
      '<text x="78" y="178" font-family="\'IBM Plex Mono\',Consolas,monospace" font-size="11.5" fill="#15222d">' + esc(bag.volumeMl) + ' ml · Lô ' + esc(bag.lot) + '</text>' +
      '<text x="78" y="196" font-family="\'IBM Plex Mono\',Consolas,monospace" font-size="11.5" fill="#15222d">HSD ' + esc(bag.expiry) + '</text>' +
      '<text x="78" y="214" font-family="\'Be Vietnam Pro\',Arial,sans-serif" font-size="11" fill="#47555f">Bảo quản ' + esc(bag.storage) + '</text>' +
      '<line x1="78" y1="226" x2="202" y2="226" stroke="#d9d5cb" stroke-width="1" stroke-dasharray="3 3"/>' +
      '<text x="78" y="244" font-family="\'Be Vietnam Pro\',Arial,sans-serif" font-size="9" font-weight="700" letter-spacing="0.08em" fill="#b0213a">MÔ PHỎNG · DỮ LIỆU HƯ CẤU</text>' +
      // cổng dưới + dây truyền
      '<rect x="108" y="284" width="22" height="24" rx="5" fill="#eae4d7" stroke="#15222d" stroke-width="2.2"/>' +
      '<rect x="150" y="284" width="22" height="24" rx="5" fill="#eae4d7" stroke="#15222d" stroke-width="2.2"/>' +
      '<path d="M161 308 v22 q0 10 10 10 h44" fill="none" stroke="#15222d" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="215" cy="340" r="5" fill="none" stroke="#15222d" stroke-width="2.4"/>' +
    '</svg>';
  }

  // =====================================================================
  // BƯỚC 5 – P1-05 · Kiểm tra túi máu và nhãn hòa hợp
  // =====================================================================
  S['P1-05'] = {
    render: function (ctx) {
      var step = ctx.step, content = ctx.content;
      var st = ctx.api.stepState('P1-05');
      st.label = st.label || {}; st.quality = st.quality || {};
      var bag = content.caseData.bloodBag;
      var labelDone = step.labelChecks.filter(function (c) { return st.label[c.id]; }).length;
      var qualDone = step.qualityChecks.filter(function (c) { return st.quality[c.id]; }).length;

      var labelRows = step.labelChecks.map(function (c) {
        var done = !!st.label[c.id];
        return '<tr class="' + (done ? 'is-done' : '') + '"><td class="dt-label">' + esc(c.label) + '</td><td class="dt-val">' + esc(c.bag) + '</td><td class="dt-val">' + esc(c.chart) + '</td>' +
          '<td style="text-align:right;white-space:nowrap">' + (done ? '<span class="cr-mark">✓ Khớp</span>' : '<button type="button" class="btn btn-secondary btn-sm" data-action="bag-label" data-id="' + c.id + '">Đối chiếu</button>') + '</td></tr>';
      }).join('');

      var qualRows = step.qualityChecks.map(function (c) {
        var done = !!st.quality[c.id];
        return '<div class="check-row' + (done ? ' is-done' : '') + '"><span>' + esc(c.label) + '</span>' +
          (done ? '<span class="cr-mark">✓ Đạt</span>' : '<button type="button" class="btn btn-secondary btn-sm" data-action="bag-quality" data-id="' + c.id + '">Kiểm tra</button>') + '</div>';
      }).join('');

      return '<div class="two-col is-even">' +
        '<div class="sheet bag-figure">' +
          '<div class="eyebrow" style="align-self:flex-start">Túi máu thực tế trước khi nối dây</div>' +
          bagSvg(bag) +
          '<div class="bag-caption">Hình vẽ mô phỏng túi máu hư cấu · Không dùng ảnh thật</div>' +
        '</div>' +
        '<div class="stack">' +
          '<div class="sheet">' +
            '<div class="panel-title"><span class="num">A</span>' + esc(step.labels.labelTitle.replace(/^A\.\s*/, '')) + '</div>' +
            '<table class="doc-table"><thead><tr><th>Nội dung</th><th>Nhãn túi máu</th><th>Hồ sơ / y lệnh</th><th></th></tr></thead><tbody>' + labelRows + '</tbody></table>' +
          '</div>' +
          '<div class="sheet">' +
            '<div class="panel-title"><span class="num">B</span>' + esc(step.labels.qualityTitle.replace(/^B\.\s*/, '')) + '</div>' +
            '<div class="qual-grid">' + qualRows + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="submit-bar">' +
        '<div class="sb-status">Nhãn hòa hợp: <b>' + labelDone + '/' + step.labelChecks.length + '</b> · Chất lượng túi: <b>' + qualDone + '/' + step.qualityChecks.length + '</b></div>' +
        '<button type="button" class="btn btn-primary" data-action="bag-submit">' + esc(step.labels.submit) + ' →</button>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('P1-05');
      st.label = st.label || {}; st.quality = st.quality || {};
      if (action === 'bag-label') {
        st.label[el.getAttribute('data-id')] = true;
        ctx.api.refresh();
        return true;
      }
      if (action === 'bag-quality') {
        st.quality[el.getAttribute('data-id')] = true;
        ctx.api.refresh();
        return true;
      }
      if (action === 'bag-submit') {
        var missL = step.labelChecks.filter(function (c) { return !st.label[c.id]; });
        var missQ = step.qualityChecks.filter(function (c) { return !st.quality[c.id]; });
        var flags = [];
        if (missL.length) {
          flags.push(ctx.api.issueRed('R05', {
            message: step.redRules.R05,
            extra: 'Chưa đối chiếu: ' + missL.map(function (c) { return c.label; }).join(', ') + '.'
          }));
        }
        if (missQ.length) {
          flags.push(ctx.api.issueRed('R06', {
            message: step.redRules.R06,
            extra: 'Chưa kiểm tra: ' + missQ.map(function (c) { return c.label.toLowerCase(); }).join(', ') + '.'
          }));
        }
        if (!flags.length) {
          ctx.api.complete('Đã kiểm tra nhãn hòa hợp và chất lượng túi máu ✓');
          return true;
        }
        ctx.api.refresh();
        ctx.api.showRedSequence(flags.map(function (f) { return f.id; }), function () { ctx.api.complete(); });
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // BƯỚC 6 – P1-06 · Ghi thông tin lên túi máu
  // =====================================================================
  var LABEL_FIELD_NAMES = {
    nameBirth: 'Họ tên và năm sinh', time: 'Giờ truyền máu', rate: 'Số giọt', nurse: 'Tên điều dưỡng thực hiện'
  };

  function labelPreview(step, st, bag) {
    var v = st.values || {};
    function row(k, val, cls) {
      var empty = !val;
      return '<div class="lp-row"><span class="lp-k">' + k + '</span><span class="lp-v' + (empty ? ' is-empty' : '') + (cls ? ' mono' : '') + '">' + esc(empty ? '— chưa ghi —' : val) + '</span></div>';
    }
    return '<div class="lp-head"><span class="lp-title">Nhãn túi máu · ' + esc(bag.id) + '</span><span class="pending-chip">BẢN XEM TRƯỚC</span></div>' +
      row('Họ tên và năm sinh', v.nameBirth) +
      row('Giờ truyền máu', v.time, true) +
      row('Số giọt', v.rate, true) +
      row('Điều dưỡng thực hiện', v.nurse) +
      '<div class="lp-note">' + esc(bag.type) + ' · Nhóm ' + esc(bag.abo) + ' · Rh ' + esc(bag.rh) + ' · ' + esc(bag.volumeMl) + ' ml · HSD ' + esc(bag.expiry) + '</div>';
  }

  S['P1-06'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state, content = ctx.content;
      var st = ctx.api.stepState('P1-06');
      st.values = st.values || {};
      var bag = content.caseData.bloodBag;
      var y = E.findFlag(state, 'Y04');
      var open = !!(y && y.status === 'open');
      var editing = open && !!st.editing;
      var locked = open && !st.editing;
      var invalid = editing ? (st.invalid || []) : [];
      var dis = locked ? 'disabled' : '';

      function fieldShell(f, control) {
        var err = invalid.indexOf(f.id) !== -1;
        return '<div class="field' + (f.id === 'nameBirth' ? ' is-wide' : '') + (err ? ' is-error' : '') + '">' +
          '<label for="f-' + f.id + '">' + esc(f.label) + '</label>' + control +
          (err ? '<span class="f-hint">Chưa đúng – xem y lệnh và hồ sơ.</span>' : '') + '</div>';
      }
      function selectHtml(f) {
        var cur = st.values[f.id] || '';
        return '<select id="f-' + f.id + '" data-step-input="' + f.id + '" ' + dis + '>' +
          '<option value="">— Chọn —</option>' +
          f.options.map(function (o) { return '<option value="' + esc(o) + '"' + (o === cur ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
          '</select>';
      }
      var fieldsHtml = step.fields.map(function (f) {
        if (f.type === 'text') {
          return fieldShell(f, '<input id="f-' + f.id + '" type="text" autocomplete="off" maxlength="60" data-step-input="' + f.id + '" placeholder="' + esc(f.placeholder || '') + '" value="' + esc(st.values[f.id] || '') + '" ' + dis + '>');
        }
        return fieldShell(f, selectHtml(f));
      }).join('');

      var flagHtml = '';
      if (open && !st.editing) {
        flagHtml = U.flagCard(state, 'Y04', {
          message: step.yellowRule.message,
          note: 'Cơ hội sửa (1 lần): bấm “Sửa lại thông tin trên túi”, nhập lại đủ 4 thông tin rồi ghi lại. Hoặc bỏ qua — cờ sẽ treo tới cuối màn.',
          actionsHtml: '<button type="button" class="btn btn-primary btn-sm" data-action="label-fix">' + esc(step.yellowRule.fixLabel) + '</button>' +
            '<button type="button" class="btn btn-ghost btn-sm" data-action="label-skip">' + esc(step.yellowRule.skipLabel) + '</button>'
        });
      } else if (editing) {
        flagHtml = U.flagCard(state, 'Y04', {
          message: 'Đang dùng 1 cơ hội sửa: nhập lại đủ 4 thông tin bắt buộc rồi bấm “Ghi lên túi máu”.',
          note: 'Ghi đúng → cờ vàng Y04 được sửa (−1 điểm). Vẫn thiếu/sai → giữ cờ tới cuối màn (−1 điểm).'
        });
      }
      var invalidMsg = '';
      if (editing && invalid.length) {
        invalidMsg = '<div class="inline-msg is-warn">⚠ Còn thiếu hoặc chưa đúng: ' + esc(invalid.map(function (k) { return LABEL_FIELD_NAMES[k] || k; }).join(' · ')) + '.</div>';
      }

      return '<div class="two-col is-even">' +
        '<div class="sheet stack">' +
          '<div class="panel-title"><span class="num">6</span>Ghi 4 thông tin bắt buộc lên túi máu</div>' +
          '<div class="form-grid">' + fieldsHtml + '</div>' +
          invalidMsg + flagHtml +
          '<div class="row between">' +
            '<span class="small muted">' + esc(step.hint) + '</span>' +
            '<button type="button" class="btn btn-primary" data-action="label-submit" ' + (locked ? 'disabled' : '') + '>' + esc(step.labels.submit) + (editing ? ' (lần sửa)' : '') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="stack">' +
          '<div class="eyebrow">Nhãn túi máu sau khi ghi</div>' +
          '<div class="label-preview" data-label-preview>' + labelPreview(step, st, bag) + '</div>' +
          '<p class="small muted">Thông tin trên nhãn sẽ được đối chiếu ở cổng an toàn cuối chặng.</p>' +
        '</div>' +
      '</div>';
    },
    input: function (field, value, ctx) {
      var st = ctx.api.stepState('P1-06');
      st.values = st.values || {};
      st.values[field] = value;
      if (st.invalid && st.invalid.indexOf(field) !== -1) {
        st.invalid = st.invalid.filter(function (x) { return x !== field; });
        var wrap = document.getElementById('f-' + field);
        if (wrap && wrap.parentNode) wrap.parentNode.classList.remove('is-error');
      }
      var box = document.querySelector('[data-label-preview]');
      if (box) box.innerHTML = labelPreview(ctx.step, st, ctx.content.caseData.bloodBag);
      return true;
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P1-06');
      st.values = st.values || {};
      if (action === 'label-fix') {
        st.editing = true; st.invalid = [];
        ctx.api.refresh();
        return true;
      }
      if (action === 'label-skip') {
        ctx.api.keepYellow('Y04', 'skip');
        U.toast('Giữ cờ vàng Y04 tới cuối màn (−1 điểm).', 'warn');
        ctx.api.complete();
        return true;
      }
      if (action === 'label-submit') {
        var y = E.findFlag(state, 'Y04');
        if (y && y.status === 'open' && !st.editing) return true;
        var invalid = [];
        step.fields.forEach(function (f) {
          var val = st.values[f.id] || '';
          if (f.type === 'text') {
            if (!U.hasTokens(val, f.validate.tokens)) invalid.push(f.id);
          } else if (val !== f.expected) {
            invalid.push(f.id);
          }
        });
        st.invalid = invalid;
        if (!invalid.length) {
          if (y && y.status === 'open') ctx.api.resolveYellow('Y04', 'rewrite');
          ctx.api.complete('Đã ghi đủ 4 thông tin lên túi máu ✓');
          return true;
        }
        if (!y) {
          st.editing = false;
          ctx.api.issueYellow('Y04');
          ctx.api.refresh();
          U.toast('Cờ vàng Y04: thông tin ghi lên túi máu còn thiếu hoặc chưa đúng — bạn có 1 cơ hội sửa.', 'warn');
          return true;
        }
        if (y.status === 'open' && st.editing) {
          ctx.api.keepYellow('Y04', 'retry-failed');
          U.toast('Vẫn chưa đủ thông tin — giữ cờ vàng Y04 tới cuối màn (−1 điểm).', 'warn');
          ctx.api.complete();
          return true;
        }
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // BƯỚC 7 – P1-07 · Đọc kết quả test nhóm máu (trắc nghiệm 4 đáp án)
  // =====================================================================
  S['P1-07'] = {
    render: function (ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('P1-07');
      var opts = step.options.map(function (o, i) {
        var on = st.choice === o.id;
        return '<button type="button" class="mcq-opt' + (on ? ' is-on' : '') + '" data-action="lab-choose" data-id="' + esc(o.id) + '" aria-pressed="' + on + '">' +
          '<span class="mcq-key">' + String.fromCharCode(65 + i) + '</span><span>' + esc(o.text) + '</span></button>';
      }).join('');
      return '<div class="two-col">' +
        '<div class="stack">' +
          '<div class="lab-frame">' +
            '<img src="' + esc(step.image) + '" alt="Card test nhóm máu hư cấu của Trịnh Văn B – 1984: ba giếng Anti-A, Anti-B, Control" width="800" height="480">' +
            '<button type="button" class="lab-zoom" data-action="lab-zoom">' + U.icon('zoom') + ' Ảnh lớn</button>' +
          '</div>' +
          '<div class="lab-tag">Card mô phỏng · dữ liệu hư cấu · bấm “Ảnh lớn” để soi 3 giếng</div>' +
        '</div>' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Câu hỏi · chọn 1 đáp án</div>' +
          '<h2 style="font-size:20px;line-height:1.35">' + esc(step.question) + '</h2>' +
          '<div class="mcq-list" role="group" aria-label="Đáp án nhóm máu">' + opts + '</div>' +
          '<button type="button" class="btn btn-primary btn-block" data-action="lab-submit" ' + (st.choice ? '' : 'disabled') + '>' + esc(step.labels.submit) + '</button>' +
          '<p class="small muted">' + esc(step.hint) + '</p>' +
        '</div>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('P1-07');
      if (action === 'lab-choose') {
        st.choice = el.getAttribute('data-id');
        ctx.api.refresh();
        return true;
      }
      if (action === 'lab-zoom') {
        U.openModal({
          kind: 'zoom', dismissable: true,
          bodyHtml: '<img class="zoom-img" src="' + esc(step.image) + '" alt="Card test nhóm máu hư cấu phóng lớn – Anti-A, Anti-B, Control">',
          buttons: [{ label: 'Đóng', variant: 'btn-secondary' }]
        });
        return true;
      }
      if (action === 'lab-submit') {
        if (!st.choice) return true;
        if (st.choice === step.correctOptionId) {
          ctx.api.complete('Chính xác: Anti-A (+) → Nhóm A ✓');
          return true;
        }
        var chosen = st.choice;
        step.options.forEach(function (o) { if (o.id === st.choice) chosen = o.text; });
        var msg = step.redRules.R07.replace('{chosen}', chosen);
        var flag = ctx.api.issueRed('R07', { message: msg });
        ctx.api.refresh();
        ctx.api.showRed(flag, {
          extraHtml: '<div class="inline-msg is-info">' + esc(step.explanation) + '</div>',
          onClose: function () { ctx.api.complete(); }
        });
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // BƯỚC 8 – P1-08 · Phiếu “5 đúng” (gộp phản ứng chéo tại giường)
  // =====================================================================
  function rowStats(row, st, evById) {
    var ids = st.attach[row.id] || [];
    var src = {};
    ids.forEach(function (id) { var e = evById[id]; if (e) src[e.sourceKey] = true; });
    var distinct = Object.keys(src).length;
    return { ids: ids, count: ids.length, distinct: distinct, ready: ids.length >= 2 && distinct >= 2 };
  }

  S['P1-08'] = {
    render: function (ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('P1-08');
      st.attach = st.attach || {}; st.confirmed = st.confirmed || {};
      var fr = ctx.content.challenge1.fiveRights;
      var evById = {};
      ctx.content.challenge1.evidence.forEach(function (e) { evById[e.id] = e; });

      var activeId = st.active;
      var activeRow = activeId ? fr.rows.filter(function (r) { return r.id === activeId; })[0] : null;
      if (!activeRow || st.confirmed[activeRow.id]) {
        var firstOpen = fr.rows.filter(function (r) { return !st.confirmed[r.id]; })[0];
        activeRow = firstOpen || null;
        activeId = firstOpen ? firstOpen.id : null;
        st.active = activeId;
      }
      var confirmedCount = fr.rows.filter(function (r) { return st.confirmed[r.id]; }).length;

      var rowsHtml = fr.rows.map(function (row) {
        var conf = !!st.confirmed[row.id];
        var isActive = activeId === row.id && !conf;
        var stat = rowStats(row, st, evById);
        var cls = 'fr-row' + (conf ? ' is-confirmed' : '') + (isActive ? ' is-active' : '');
        var chips = stat.ids.map(function (id) {
          var e = evById[id];
          if (!e) return '';
          var remove = (isActive && !conf)
            ? '<button type="button" aria-label="Bỏ gắn ' + esc(e.source) + '" data-action="fr-detach" data-ev="' + id + '">×</button>' : '';
          return '<span class="ev-chip" style="--tab: var(' + e.tab + ')"><i></i>' + esc(e.shortSource || e.source) + remove + '</span>';
        }).join('');
        var hint;
        if (conf) hint = '✓ Đã xác nhận';
        else if (stat.ready) hint = 'Đủ ' + stat.count + ' bằng chứng từ ' + stat.distinct + ' nguồn';
        else if (stat.count >= 2) hint = 'Cần ≥ 2 nguồn khác nhau (đang có ' + stat.distinct + ')';
        else hint = 'Đã gắn ' + stat.count + '/2 bằng chứng';
        var btn = conf ? '' : '<button type="button" class="btn btn-ok btn-sm" data-action="fr-confirm" data-id="' + row.id + '" ' + (stat.ready && isActive ? '' : 'disabled') + '>Xác nhận dòng</button>';
        return '<div class="' + cls + '">' +
          '<button type="button" class="fr-row-head" data-action="fr-select" data-id="' + row.id + '" ' + (conf ? 'disabled' : '') + '>' +
            '<span class="fr-num">' + (conf ? '✓' : row.order) + '</span>' +
            '<span class="fr-label">' + esc(row.label) + '</span>' +
            (row.pendingApproval ? '<span class="pending-chip">CHỜ DUYỆT · [ĐX]</span>' : '') +
            '<span class="fr-head-meta">' + (conf ? 'Đã xác nhận' : (isActive ? 'Đang gắn bằng chứng' : 'Chọn dòng')) + '</span>' +
          '</button>' +
          (isActive ? '<div class="fr-meaning">' + esc(row.meaning) + '</div>' : '') +
          '<div class="fr-attached">' + (chips || '<span class="fr-hint">Chưa gắn bằng chứng nào</span>') + '</div>' +
          '<div class="fr-foot"><span class="fr-confirm-text">' + esc(hint) + '</span>' + btn + '</div>' +
        '</div>';
      }).join('');

      var evHtml = ctx.content.challenge1.evidence.map(function (e) {
        var allowed = !!activeRow && activeRow.evidenceIds.indexOf(e.id) !== -1;
        var attached = !!activeRow && (st.attach[activeRow.id] || []).indexOf(e.id) !== -1;
        var cls = 'ev-card' + (attached ? ' is-attached' : '') + (allowed ? '' : ' is-disallowed') + (e.pending ? ' is-pending' : '');
        return '<button type="button" class="' + cls + '" style="--tab: var(' + e.tab + ')" data-action="fr-evidence" data-id="' + e.id + '" ' + (allowed ? 'aria-pressed="' + attached + '"' : 'disabled') + '>' +
          '<span class="ev-state">' + (attached ? '✓ Đang gắn' : (allowed ? '+ Gắn' : 'Không thuộc dòng')) + '</span>' +
          '<span class="ev-source"><i style="width:8px;height:8px;border-radius:50%;background:var(' + e.tab + ');display:inline-block"></i>' + esc(e.source) + '</span>' +
          '<span class="ev-title">' + esc(e.title) + '</span>' +
          e.lines.map(function (l) { return '<span class="ev-line">' + esc(l) + '</span>'; }).join('') +
          (e.pending ? '<span class="pending-chip" style="align-self:flex-start;margin-top:3px">' + esc(e.pendingLabel || 'CHỜ DUYỆT') + '</span>' : '') +
        '</button>';
      }).join('');

      var remaining = fr.rows.filter(function (r) { return !st.confirmed[r.id]; }).map(function (r) { return r.order + '. ' + r.label; });
      var gate = step.safetyGate;

      return '<div class="fr-layout">' +
        '<div class="sheet stack">' +
          '<div class="panel-title"><span class="num">8</span>' + esc(fr.title) + '</div>' +
          '<p class="small muted" style="margin-top:-6px">' + esc(fr.note) + '</p>' +
          '<div class="fr-rows">' + rowsHtml + '</div>' +
        '</div>' +
        '<div class="stack">' +
          '<div class="sheet stack">' +
            '<div class="row between">' +
              '<div class="panel-title" style="margin-bottom:0"><span class="num">📎</span>Sổ bằng chứng</div>' +
              '<span class="small muted">' + (activeRow ? 'Đang gắn cho dòng ' + activeRow.order + ': <b>' + esc(activeRow.label) + '</b>' : 'Đã xác nhận đủ 5 dòng ✓') + '</span>' +
            '</div>' +
            '<p class="small muted">Chọn 1 dòng bên trái rồi bấm thẻ bằng chứng để gắn / bỏ gắn. Thẻ mờ không thuộc dòng đang chọn. Mỗi dòng cần ≥ 2 bằng chứng từ ≥ 2 nguồn khác nhau.</p>' +
            '<div class="ev-grid">' + evHtml + '</div>' +
          '</div>' +
          '<div class="safety-gate"><div class="sg-icon">✓</div><div>' +
            '<div class="sg-title">' + esc(gate.title) + ' · các đối chiếu đều khớp</div>' +
            '<div class="sg-text">' + esc(gate.text) + '</div>' +
          '</div></div>' +
        '</div>' +
      '</div>' +
      '<div class="submit-bar">' +
        '<div class="sb-status">Đã xác nhận <b>' + confirmedCount + '/' + fr.rows.length + '</b> dòng' + (remaining.length ? ' · Còn thiếu: ' + esc(remaining.join(' · ')) : ' · Phiếu đã đủ 5 dòng') + '</div>' +
        '<button type="button" class="btn btn-primary" data-action="fr-submit" ' + (confirmedCount === fr.rows.length ? '' : 'disabled') + '>' + esc(gate.cta) + ' →</button>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('P1-08');
      st.attach = st.attach || {}; st.confirmed = st.confirmed || {};
      var fr = ctx.content.challenge1.fiveRights;
      var evById = {};
      ctx.content.challenge1.evidence.forEach(function (e) { evById[e.id] = e; });

      if (action === 'fr-select') {
        var id = el.getAttribute('data-id');
        if (st.confirmed[id]) return true;
        st.active = id;
        ctx.api.refresh();
        return true;
      }
      if (action === 'fr-evidence') {
        var activeId = st.active;
        if (!activeId || st.confirmed[activeId]) return true;
        var row = fr.rows.filter(function (r) { return r.id === activeId; })[0];
        var evId = el.getAttribute('data-id');
        if (!row || row.evidenceIds.indexOf(evId) === -1) return true;
        var list = st.attach[activeId] || [];
        var i = list.indexOf(evId);
        if (i === -1) list.push(evId); else list.splice(i, 1);
        st.attach[activeId] = list;
        ctx.api.refresh();
        return true;
      }
      if (action === 'fr-detach') {
        var aId = st.active;
        if (!aId || st.confirmed[aId]) return true;
        var evRemove = el.getAttribute('data-ev');
        st.attach[aId] = (st.attach[aId] || []).filter(function (x) { return x !== evRemove; });
        ctx.api.refresh();
        return true;
      }
      if (action === 'fr-confirm') {
        var rId = el.getAttribute('data-id');
        if (st.confirmed[rId] || st.active !== rId) return true;
        var r = fr.rows.filter(function (x) { return x.id === rId; })[0];
        if (!r) return true;
        var stat = rowStats(r, st, evById);
        if (!stat.ready) return true;
        st.confirmed[rId] = true;
        var next = fr.rows.filter(function (x) { return !st.confirmed[x.id]; })[0];
        st.active = next ? next.id : null;
        U.toast('Đã xác nhận dòng ' + r.order + ': ' + r.label + ' ✓', 'ok');
        ctx.api.refresh();
        return true;
      }
      if (action === 'fr-submit') {
        var all = fr.rows.every(function (r) { return st.confirmed[r.id]; });
        if (!all) return true;
        ctx.api.complete('Đã chốt Phiếu “5 đúng” ✓');
        return true;
      }
      return false;
    }
  };
})();
