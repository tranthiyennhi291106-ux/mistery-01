/* NPSim – ui.js: tiện ích DOM, icon, toast, modal dùng chung cho M1 */
window.NPSimUI = (function () {
  'use strict';

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /** Bỏ dấu tiếng Việt + chữ thường + gom khoảng trắng (để so khớp câu trả lời). */
  function norm(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .replace(/\s+/g, ' ');
  }

  /** Kiểm tra chuỗi có chứa đủ các "token" (sau khi bỏ dấu). */
  function hasTokens(s, tokens) {
    var words = norm(s).split(' ');
    return tokens.every(function (t) { return words.indexOf(norm(t)) !== -1; });
  }

  var FLAG_SVG = '<svg class="flag-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 3v18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M7 4.2h11.2l-2.6 4.4 2.6 4.4H7z" fill="currentColor"/></svg>';

  var ICONS = {
    droplet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2c3.2 4 5.3 6.7 5.3 9.3a5.3 5.3 0 0 1-10.6 0c0-2.6 2.1-5.3 5.3-9.3z"/><path d="M9.6 13.2a2.6 2.6 0 0 0 2.2 2.6"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v10.5h-9.5L6 19.5V16H4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 10.5h5M10.5 8v5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 2.6v5.6c0 4.5-2.9 7.9-7 9.8-4.1-1.9-7-5.3-7-9.8V5.6z"/><path d="M8.6 12.2l2.3 2.3 4.5-4.6"/></svg>',
    mask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9c3-1.5 6-2 9-2s6 .5 9 2v4c0 4-4 6.5-9 6.5S3 17 3 13z"/><path d="M7 11.5c2.5-.6 5.5-.6 10 0M7 14.5c2.5.6 5.5.6 10 0"/><path d="M3 10.5L1.5 9M21 10.5L22.5 9"/></svg>',
    hands: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11V4.5a1.5 1.5 0 0 1 3 0V11V6a1.5 1.5 0 0 1 3 0v8.5c0 3.5-2.2 6-5.5 6-2.5 0-3.8-1-4.8-3.2L5 14a1.6 1.6 0 0 1 2.3-2.1z"/><path d="M4 5.5c.8 0 1.6.5 2 1.3M19 5c-.6.3-1 .8-1.2 1.4"/></svg>'
  };

  function icon(name) { return ICONS[name] || ''; }

  // ---------- Icon dụng cụ (SVG nội tuyến hư cấu, dùng cho mâm dụng cụ) ----------
  var TOOL_ICONS = {
    gauze: '<rect x="3.5" y="6.5" width="17" height="11" rx="3"/><rect x="9" y="10" width="6" height="4" rx="1"/><path d="M3.5 9.5h17M3.5 14.5h17"/>',
    syringe: '<path d="M20.5 3.5l-4 4"/><path d="M16 7l-8.5 8.5"/><path d="M13.5 4L20 10.5"/><path d="M8 11.5l4.5 4.5"/><path d="M5.5 14L10 18.5"/><path d="M4.5 19.5l1.2-1.2"/>',
    cotton: '<rect x="6" y="9" width="12" height="11" rx="2"/><path d="M8 9V6.8a4 4 0 0 1 8 0V9"/><circle cx="12" cy="14.5" r="2"/>',
    tubing: '<path d="M5.5 4.5c6-2 12.5 0 12.5 4.2s-8.6 4.4-12.2 2.2 1.5-6.6 8-6.4 8.5 4 6.2 8.2-8 5.2-12.5 4.4"/>',
    forceps: '<path d="M5 3.5l7 8.5-7 8.5"/><path d="M19 3.5L12 12l7 8.5"/><circle cx="12" cy="12" r="1.5"/>',
    kit: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M12 10.8v5.4M9.3 13.5h5.4"/>',
    bp: '<rect x="3" y="9" width="9" height="9" rx="2"/><circle cx="17" cy="12" r="4"/><path d="M17 12l2-2"/><path d="M12 13.5h1.5"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.2V12l3 2"/>',
    tourniquet: '<ellipse cx="12" cy="12.5" rx="8" ry="5"/><rect x="9" y="3.5" width="6" height="4.2" rx="1.2"/>',
    pillow: '<path d="M4 8c3-2 13-2 16 0v8c-3 2-13 2-16 0z"/><path d="M6.5 10.2c3-1 8-1 11 0"/>',
    paper: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 15.5h6"/>',
    basin: '<path d="M3 11h18l-2 7.5H5z"/><path d="M7 11c1-3.2 9-3.2 10 0"/><circle cx="9" cy="13.8" r=".8"/><circle cx="13" cy="14.6" r=".8"/><circle cx="15.5" cy="13.2" r=".8"/>',
    glove: '<path d="M7 12V6a1.5 1.5 0 0 1 3 0v3.8V4.8a1.5 1.5 0 0 1 3 0v5V5.8a1.5 1.5 0 0 1 3 0v5-2a1.5 1.5 0 0 1 3 0V15c0 4-2.5 6.5-6.3 6.5-2.8 0-4.3-1.4-5.3-3.8l-2-4.2a1.5 1.5 0 0 1 2-1.5z"/>',
    tape: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M20 12h1.5"/>',
    pole: '<path d="M7 21V5a2 2 0 0 1 2-2h2"/><path d="M4 21h7"/><rect x="11.5" y="5" width="5.5" height="8.5" rx="1.6"/><path d="M14.2 13.5v2.5"/>',
    handrub: '<rect x="7" y="9" width="10" height="12" rx="2"/><path d="M10 9V6h4v3"/><path d="M12 3v3"/><path d="M12 13v4M10 15h4"/>',
    sharps: '<rect x="5" y="8" width="14" height="13" rx="2"/><path d="M9 8V4h6v4"/><path d="M12 11.5v6M9 14.5h6"/>',
    trash: '<path d="M6 7h12l-1 14H7z"/><path d="M9 7V4h6v3"/><path d="M10 11v6M14 11v6"/>',
    heat: '<rect x="4.5" y="9" width="12" height="11" rx="4"/><path d="M16.5 11h2.2a2 2 0 0 1 0 4h-2.2"/><path d="M9 3c-1 1.2 1 2 0 3.2M12.5 3c-1 1.2 1 2 0 3.2"/>',
    towel: '<rect x="3" y="7" width="18" height="11" rx="2"/><path d="M3 11h18M3 14h18"/><path d="M8 7v11"/>',
    bottle: '<rect x="8" y="7" width="8" height="14" rx="2"/><path d="M10 7V4h4v3"/><path d="M8 12h8"/>',
    suction: '<path d="M4 6h9a4 4 0 0 1 4 4v2"/><rect x="15.5" y="12" width="4.5" height="8" rx="2"/><circle cx="4" cy="6" r="1"/>',
    tubingAlt: '<path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M10 12v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="11" r="2"/>',
    bandage: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16"/><path d="M12 8a4 4 0 0 1 0 8"/>',
    generic: '<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 12h6"/>'
  };
  function toolIcon(name) {
    var body = TOOL_ICONS[name] || TOOL_ICONS.generic;
    return '<svg class="tool-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  // ---------- Toast ----------
  function toast(msg, kind) {
    var root = document.getElementById('toast-root');
    if (!root) return;
    while (root.children.length >= 2) root.removeChild(root.firstChild);
    var el = document.createElement('div');
    el.className = 'toast' + (kind ? ' is-' + kind : '');
    el.textContent = msg;
    root.appendChild(el);
    window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3400);
  }

  // ---------- Modal ----------
  var modalOpts = null;
  var lastFocus = null;

  function closeModal(skipCallback) {
    var root = document.getElementById('modal-root');
    if (!root || !root.firstChild) return;
    root.innerHTML = '';
    var o = modalOpts;
    modalOpts = null;
    document.removeEventListener('keydown', onKeydown, true);
    if (lastFocus && typeof lastFocus.focus === 'function') { try { lastFocus.focus(); } catch (e) {} }
    lastFocus = null;
    if (!skipCallback && o && typeof o.onClose === 'function') o.onClose();
  }

  function onKeydown(e) {
    if (!modalOpts) return;
    if (e.key === 'Escape' && modalOpts.dismissable !== false) { e.preventDefault(); closeModal(); return; }
    if (e.key === 'Tab') {
      var root = document.getElementById('modal-root');
      var f = root.querySelectorAll('button, [href], input, select, [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  /**
   * openModal({ kind:'red'|'yellow'|'neutral'|'zoom', wide, title, ico, bodyHtml, note, buttons:[{label, variant, onClick, close}], onClose })
   * - kind thêm class .is-red / .is-yellow / .is-zoom cho khung modal.
   */
  function openModal(opts) {
    var root = document.getElementById('modal-root');
    if (!root) return;
    if (modalOpts) closeModal(true); // chỉ giữ 1 modal
    opts = opts || {};
    modalOpts = opts;
    lastFocus = document.activeElement;
    var cls = 'modal';
    if (opts.kind === 'red') cls += ' is-red';
    else if (opts.kind === 'yellow') cls += ' is-yellow';
    else if (opts.kind === 'zoom') cls += ' is-zoom';
    if (opts.wide) cls += ' is-wide';

    var head = opts.title
      ? '<div class="modal-head">' + (opts.ico ? '<div class="modal-ico" aria-hidden="true">' + esc(opts.ico) + '</div>' : '') +
        '<h2 class="modal-title" id="modal-title">' + esc(opts.title) + '</h2></div>'
      : '';
    var note = opts.note ? '<div class="modal-note">' + opts.note + '</div>' : '';
    var btns = (opts.buttons || []).map(function (b, i) {
      return '<button type="button" class="btn ' + (b.variant || 'btn-secondary') + '" data-modal-btn="' + i + '">' + esc(b.label) + '</button>';
    }).join('');
    var html = '<div class="modal-backdrop" data-modal-backdrop>' +
      '<div class="' + cls + '" role="dialog" aria-modal="true"' + (opts.title ? ' aria-labelledby="modal-title"' : '') + '>' +
      head + '<div class="modal-body">' + (opts.bodyHtml || '') + note + '</div>' +
      (btns ? '<div class="modal-foot">' + btns + '</div>' : '') +
      '</div></div>';
    root.innerHTML = html;

    var backdrop = root.querySelector('[data-modal-backdrop]');
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop && opts.dismissable !== false) closeModal();
    });
    var buttons = (opts.buttons || []);
    Array.prototype.forEach.call(root.querySelectorAll('[data-modal-btn]'), function (btn) {
      btn.addEventListener('click', function () {
        var b = buttons[Number(btn.getAttribute('data-modal-btn'))];
        if (!b) return;
        if (b.close !== false) closeModal();
        if (typeof b.onClick === 'function') b.onClick();
      });
    });
    document.addEventListener('keydown', onKeydown, true);
    var focusEl = root.querySelector('.modal-foot .btn') || root.querySelector('.modal-foot button');
    if (focusEl) { try { focusEl.focus({ preventScroll: true }); } catch (e) { focusEl.focus(); } }
  }

  function isModalOpen() { return !!modalOpts; }

  /**
   * Thẻ cờ (vàng/đỏ) hiển thị trong bước chơi.
   * opts: { message, note, actionsHtml }
   */
  function flagCard(state, id, opts) {
    opts = opts || {};
    var f = window.NPSimEngine.findFlag(state, id);
    if (!f) return '';
    var yellow = f.kind === 'yellow';
    var label;
    if (yellow) label = f.status === 'resolved' ? 'Đã sửa · −1 điểm' : (f.status === 'kept' ? 'Chưa sửa · −1 điểm' : 'Đang mở 1 cơ hội sửa');
    else label = 'Không trừ điểm · cuối màn RỚT';
    var cls = 'flag-card ' + (yellow ? 'is-yellow' : 'is-red') + (yellow && f.status === 'resolved' ? ' is-resolved' : '');
    var title = (yellow ? 'Cờ vàng ' : 'Cờ đỏ ') + f.id + (opts.titleSuffix ? ' · ' + opts.titleSuffix : '') + ' — ' + label;
    return '<div class="' + cls + '" role="status">' +
      '<div class="flag-card-head">' + FLAG_SVG + '<div class="flag-card-title">' + esc(title) + '</div></div>' +
      '<div class="flag-card-msg">' + esc(opts.message || f.message) + '</div>' +
      (opts.note ? '<div class="flag-card-note">' + esc(opts.note) + '</div>' : '') +
      (opts.actionsHtml ? '<div class="flag-actions">' + opts.actionsHtml + '</div>' : '') +
      '</div>';
  }

  /** Văn bản trạng thái của một cờ (dùng ở modal danh sách cờ & phiếu kết quả). */
  function flagStatusText(f) {
    if (f.kind === 'red') return 'Không trừ điểm · cuối màn RỚT';
    if (f.status === 'resolved') return 'Đã sửa · −1 điểm';
    if (f.status === 'kept') return 'Chưa sửa · −1 điểm';
    return 'Đang mở cơ hội sửa';
  }

  function flagCardHtml(f) {
    var yellow = f.kind === 'yellow';
    return '<li class="flag-line ' + (yellow ? 'is-yellow' : 'is-red') + '">' +
      FLAG_SVG + '<span class="fl-code">' + esc(f.id) + '</span>' +
      '<span class="fl-msg">' + esc(f.message) + (f.extra ? '<span class="fl-extra">' + esc(f.extra) + '</span>' : '') + '</span>' +
      '<span class="fl-status">' + esc(flagStatusText(f)) + '</span></li>';
  }

  return {
    esc: esc, norm: norm, hasTokens: hasTokens, icon: icon, toolIcon: toolIcon, FLAG_SVG: FLAG_SVG,
    toast: toast, openModal: openModal, closeModal: closeModal, isModalOpen: isModalOpen,
    flagCard: flagCard, flagCardHtml: flagCardHtml, flagStatusText: flagStatusText
  };
})();
