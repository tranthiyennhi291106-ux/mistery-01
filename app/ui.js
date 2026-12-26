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
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 2.6v5.6c0 4.5-2.9 7.9-7 9.8-4.1-1.9-7-5.3-7-9.8V5.6z"/><path d="M8.6 12.2l2.3 2.3 4.5-4.6"/></svg>'
  };

  function icon(name) { return ICONS[name] || ''; }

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
    esc: esc, norm: norm, hasTokens: hasTokens, icon: icon, FLAG_SVG: FLAG_SVG,
    toast: toast, openModal: openModal, closeModal: closeModal, isModalOpen: isModalOpen,
    flagCard: flagCard, flagCardHtml: flagCardHtml, flagStatusText: flagStatusText
  };
})();
