/* NPSim – chế độ chỉnh giao diện kéo-thả (dev, không ảnh hưởng logic game).
   Bật/tắt bằng nút "Sửa giao diện" hoặc Ctrl+Shift+E. Lưu localStorage, xuất JSON/CSS. */
(function () {
  'use strict';

  var KEY = 'npsim.editor.v1';
  var view = document.getElementById('view');
  if (!view) return;

  var editing = false, selected = null, selectedKey = null, applying = false;
  var data = load();

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
  }
  function screenKey() {
    var m = /view-([a-z0-9-]+)/i.exec(view.className || '');
    return m ? m[1] : 'default';
  }
  function screenData() {
    var k = screenKey();
    if (!data[k]) data[k] = { styles: {}, texts: {}, orders: {} };
    if (!data[k].styles) data[k].styles = {};
    if (!data[k].texts) data[k].texts = {};
    if (!data[k].orders) data[k].orders = {};
    return data[k];
  }

  // Gán data-ed = đường dẫn gốc trong template để override ổn định qua re-render.
  function tagPaths() {
    function walk(el, path) {
      var kids = el.children;
      for (var i = 0; i < kids.length; i++) {
        var k = path + '/' + kids[i].tagName.toLowerCase() + i;
        kids[i].setAttribute('data-ed', k);
        walk(kids[i], k);
      }
    }
    var inner = view.querySelector('.view-inner');
    if (!inner) return;
    inner.setAttribute('data-ed', 'root');
    walk(inner, 'root');
  }
  function cssEscape(v) { return String(v).replace(/["\\]/g, '\\$&'); }

  function applyAll() {
    applying = true;
    tagPaths();
    var sd = screenData();
    var els = view.querySelectorAll('[data-ed]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], k = el.getAttribute('data-ed');
      var st = sd.styles[k];
      if (st) for (var p in st) el.style.setProperty(p, st[p]);
      if (Object.prototype.hasOwnProperty.call(sd.texts, k) && el.textContent !== sd.texts[k]) {
        el.textContent = sd.texts[k];
      }
      if (editing) el.setAttribute('draggable', 'true');
    }
    // áp thứ tự kéo-thả: cha key -> mảng key con theo thứ tự mong muốn
    for (var pk in sd.orders) {
      var parent = pk === 'root' ? view.querySelector('.view-inner') : view.querySelector('[data-ed="' + cssEscape(pk) + '"]');
      if (!parent) continue;
      var order = sd.orders[pk];
      for (var j = 0; j < order.length; j++) {
        var child = view.querySelector('[data-ed="' + cssEscape(order[j]) + '"]');
        if (child && child.parentElement === parent && parent.children[j] !== child) {
          parent.insertBefore(child, parent.children[j] || null);
        }
      }
    }
    selected = selectedKey ? view.querySelector('[data-ed="' + cssEscape(selectedKey) + '"]') : null;
    if (selected) selected.classList.add('ed-selected');
    applying = false;
    if (observer) observer.takeRecords();
  }

  var observer = new MutationObserver(function () {
    if (applying) return;
    applyAll();
  });
  observer.observe(view, { childList: true, subtree: false });

  function nearestEd(t) { return t && t.closest ? t.closest('[data-ed]') : null; }
  function parentKeyOf(el) { var p = el && el.parentElement; return p ? (p.getAttribute('data-ed') || 'root') : null; }
  function saveOrder(parent) {
    if (!parent) return;
    var pk = parent.getAttribute('data-ed') || 'root';
    var arr = [];
    for (var i = 0; i < parent.children.length; i++) {
      var k = parent.children[i].getAttribute('data-ed');
      if (k) arr.push(k);
    }
    screenData().orders[pk] = arr;
    save();
  }

  // ---------- bảng điều khiển ----------
  var panel = document.createElement('div');
  panel.id = 'npsim-editor-panel';
  panel.hidden = true;
  panel.innerHTML =
    '<div class="edp-head"><b>Chỉnh giao diện</b><button type="button" data-ed-btn="close">Thoát</button></div>' +
    '<div class="edp-hint">Bấm một khối để chọn · double-click để sửa chữ · kéo khối để đổi chỗ (cùng khối cha).</div>' +
    '<div class="edp-target" data-ed-target>Chưa chọn khối</div>' +
    '<label>Màu chữ <input type="color" data-ed-prop="color"></label>' +
    '<label>Màu nền <input type="color" data-ed-prop="background-color"></label>' +
    '<label>Cỡ chữ (px) <input type="number" min="8" max="120" data-ed-prop="font-size" data-ed-unit="px"></label>' +
    '<label>Đệm (px) <input type="number" min="0" max="120" data-ed-prop="padding" data-ed-unit="px"></label>' +
    '<label>Bo góc (px) <input type="number" min="0" max="200" data-ed-prop="border-radius" data-ed-unit="px"></label>' +
    '<div class="edp-actions">' +
      '<button type="button" data-ed-btn="reset-el">Bỏ style khối</button>' +
      '<button type="button" data-ed-btn="reset-all">Đặt lại tất cả</button>' +
      '<button type="button" data-ed-btn="export-json">Xuất JSON</button>' +
      '<button type="button" data-ed-btn="export-css">Xuất CSS</button>' +
    '</div>';
  document.body.appendChild(panel);

  var toggle = document.createElement('button');
  toggle.id = 'npsim-edit-toggle';
  toggle.type = 'button';
  toggle.textContent = '✎ Sửa giao diện';
  document.body.appendChild(toggle);

  var styleEl = document.createElement('style');
  styleEl.textContent =
    '#npsim-edit-toggle{position:fixed;left:10px;bottom:10px;z-index:9000;font:600 12px/1 system-ui,sans-serif;padding:8px 12px;border-radius:999px;border:1px solid #2a5b8f;background:#fff;color:#2a5b8f;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.15)}' +
    '#npsim-edit-toggle.is-on{background:#2a5b8f;color:#fff}' +
    'body.editing #view [data-ed]{cursor:move;outline:1px dashed rgba(42,91,143,.35)}' +
    'body.editing #view [data-ed]:hover{outline:2px solid #2a5b8f}' +
    'body.editing #view .ed-selected{outline:3px solid #d97706 !important;outline-offset:2px}' +
    'body.editing #view [contenteditable="true"]{outline:3px solid #16a34a !important;cursor:text;background:rgba(22,163,74,.06)}' +
    '#npsim-editor-panel{position:fixed;right:10px;top:70px;z-index:9001;width:240px;padding:12px;border-radius:12px;background:#fff;color:#1f2937;border:1px solid #94a3b8;box-shadow:0 8px 28px rgba(0,0,0,.22);font:13px/1.4 system-ui,sans-serif}' +
    '#npsim-editor-panel[hidden]{display:none}' +
    '#npsim-editor-panel .edp-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}' +
    '#npsim-editor-panel .edp-hint{font-size:11px;color:#64748b;margin-bottom:8px}' +
    '#npsim-editor-panel .edp-target{font:600 11px/1.3 monospace;background:#f1f5f9;border-radius:6px;padding:6px;margin-bottom:8px;word-break:break-all;min-height:30px}' +
    '#npsim-editor-panel label{display:flex;justify-content:space-between;align-items:center;gap:6px;margin:4px 0}' +
    '#npsim-editor-panel input[type=number]{width:70px}' +
    '#npsim-editor-panel .edp-actions{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px}' +
    '#npsim-editor-panel button{font:600 11px/1 system-ui,sans-serif;padding:7px 6px;border-radius:6px;border:1px solid #cbd5e1;background:#f8fafc;color:#1f2937;cursor:pointer}' +
    '#npsim-editor-panel button:hover{background:#e2e8f0}';
  document.head.appendChild(styleEl);

  function refreshPanel() {
    var t = panel.querySelector('[data-ed-target]');
    if (!selected) { t.textContent = 'Chưa chọn khối'; return; }
    var tag = selected.tagName.toLowerCase() + (selected.className ? '.' + String(selected.className).split(/\s+/)[0] : '');
    t.textContent = tag + ' · ' + (selected.getAttribute('data-ed') || '');
    panel.querySelectorAll('[data-ed-prop]').forEach(function (inp) {
      var prop = inp.getAttribute('data-ed-prop');
      var st = screenData().styles[selected.getAttribute('data-ed')] || {};
      var v = st[prop] || selected.style.getPropertyValue(prop) || window.getComputedStyle(selected).getPropertyValue(prop);
      if (inp.type === 'color') inp.value = toHex(v);
      else if (inp.type === 'number') inp.value = parseInt(v, 10) || '';
    });
  }
  function toHex(v) {
    v = String(v || '').trim();
    if (/^#[0-9a-f]{6}$/i.test(v)) return v;
    if (/^#[0-9a-f]{3}$/i.test(v)) return '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3];
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/i.exec(v);
    if (m) return '#' + [1, 2, 3].map(function (i) { return ('0' + Number(m[i]).toString(16)).slice(-2); }).join('');
    return '#000000';
  }
  function select(el) {
    if (selected) selected.classList.remove('ed-selected');
    selected = el;
    selectedKey = selected ? selected.getAttribute('data-ed') : null;
    if (selected) selected.classList.add('ed-selected');
    refreshPanel();
  }
  function setProp(prop, value) {
    if (!selected) return;
    var k = selected.getAttribute('data-ed');
    var sd = screenData();
    if (!sd.styles[k]) sd.styles[k] = {};
    if (value === '' || value == null) delete sd.styles[k][prop];
    else sd.styles[k][prop] = value;
    selected.style.setProperty(prop, value);
    save();
  }

  // ---------- sự kiện trên #view ----------
  view.addEventListener('click', function (e) {
    if (!editing) return;
    if (e.target.isContentEditable) return;
    e.preventDefault(); e.stopPropagation();
    var el = nearestEd(e.target);
    if (el) select(el);
  }, true);
  view.addEventListener('dblclick', function (e) {
    if (!editing) return;
    var el = nearestEd(e.target);
    if (!el) return;
    e.preventDefault(); e.stopPropagation();
    select(el);
    el.setAttribute('draggable', 'false');
    el.setAttribute('contenteditable', 'true');
    el.focus();
    var done = function () {
      el.removeAttribute('contenteditable');
      if (editing) el.setAttribute('draggable', 'true');
      var k = el.getAttribute('data-ed');
      screenData().texts[k] = el.textContent;
      save();
      el.removeEventListener('blur', done);
    };
    el.addEventListener('blur', done);
  }, true);

  var dragEl = null;
  view.addEventListener('dragstart', function (e) {
    if (!editing || e.target.isContentEditable) return;
    dragEl = nearestEd(e.target);
    if (!dragEl) return;
    e.stopPropagation();
    try { e.dataTransfer.setData('text/plain', dragEl.getAttribute('data-ed')); e.dataTransfer.effectAllowed = 'move'; } catch (x) {}
  }, true);
  view.addEventListener('dragover', function (e) {
    if (!editing || !dragEl) return;
    var tgt = nearestEd(e.target);
    if (!tgt || tgt === dragEl || tgt.contains(dragEl)) return;
    if (tgt.parentElement !== dragEl.parentElement) return;
    e.preventDefault();
    var r = tgt.getBoundingClientRect();
    var before = (e.clientX < r.left + r.width / 2);
    var parent = tgt.parentElement;
    if (before) parent.insertBefore(dragEl, tgt); else parent.insertBefore(dragEl, tgt.nextSibling);
  }, true);
  view.addEventListener('drop', function (e) {
    if (!editing || !dragEl) return;
    e.preventDefault(); e.stopPropagation();
    saveOrder(dragEl.parentElement);
    dragEl = null;
  }, true);
  view.addEventListener('dragend', function () {
    if (dragEl) { saveOrder(dragEl.parentElement); dragEl = null; }
  }, true);

  // ---------- panel events ----------
  panel.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-ed-btn]');
    if (!btn) return;
    var act = btn.getAttribute('data-ed-btn');
    if (act === 'close') setEditing(false);
    else if (act === 'reset-el' && selected) {
      var k = selected.getAttribute('data-ed');
      delete screenData().styles[k];
      delete screenData().texts[k];
      selected.removeAttribute('style');
      save(); applyAll(); refreshPanel();
    } else if (act === 'reset-all') {
      var sk = screenKey();
      delete data[sk];
      save();
      if (selected) selected.removeAttribute('style');
      applyAll(); refreshPanel();
    } else if (act === 'export-json') download('npsim-ui-overrides.json', JSON.stringify(data, null, 2), 'application/json');
    else if (act === 'export-css') download('npsim-ui-overrides.css', buildCss(), 'text/css');
  });
  panel.addEventListener('input', function (e) {
    var inp = e.target.closest('[data-ed-prop]');
    if (!inp || !selected) return;
    var prop = inp.getAttribute('data-ed-prop');
    var val = inp.value;
    if (inp.type === 'number') {
      if (val === '') { setProp(prop, ''); return; }
      val = String(val) + (inp.getAttribute('data-ed-unit') || '');
    }
    setProp(prop, val);
  });

  function buildCss() {
    var out = [];
    for (var sk in data) {
      var sd = data[sk];
      var styles = sd.styles || {};
      for (var k in styles) {
        var decls = [];
        for (var p in styles[k]) decls.push(p + ':' + styles[k][p]);
        out.push('.view-' + sk + ' [data-ed="' + cssEscape(k) + '"]{' + decls.join(';') + '}');
      }
    }
    return out.join('\n');
  }
  function download(name, text, mime) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: mime }));
    a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function setEditing(on) {
    editing = !!on;
    document.body.classList.toggle('editing', editing);
    panel.hidden = !editing;
    toggle.classList.toggle('is-on', editing);
    try { localStorage.setItem('npsim.editor.open', editing ? '1' : '0'); } catch (e) {}
    var els = view.querySelectorAll('[data-ed]');
    for (var i = 0; i < els.length; i++) {
      if (editing) els[i].setAttribute('draggable', 'true');
      else { els[i].removeAttribute('draggable'); els[i].removeAttribute('contenteditable'); }
    }
    if (editing) applyAll(); else { if (selected) selected.classList.remove('ed-selected'); selected = null; selectedKey = null; }
  }

  toggle.addEventListener('click', function () { setEditing(!editing); });
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey && e.shiftKey && (e.key === 'E' || e.key === 'e')) { e.preventDefault(); setEditing(!editing); }
  });

  // Khôi phục trạng thái + override khi app render lại
  try { if (localStorage.getItem('npsim.editor.open') === '1') setEditing(true); } catch (e) {}
  applyAll();
})();
