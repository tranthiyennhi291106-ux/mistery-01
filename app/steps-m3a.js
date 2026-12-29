/* NPSim – steps-m3a.js: Chặng 4 – Kỹ thuật truyền máu (T01–T12)
   Thứ tự thao tác, ngưỡng và mức cờ là [ĐX] – chờ Gói 3 xác nhận.
   Cờ vàng: −1 điểm, được sửa 1 lần (sai lần nữa/bỏ qua → giữ cờ tới cuối màn).
   Cờ đỏ: 0 điểm, cảnh báo lỗi cụ thể, không sửa, cuối màn RỚT. */
(function () {
  'use strict';
  var U = window.NPSimUI;
  var E = window.NPSimEngine;
  var S = window.NPSimSteps = window.NPSimSteps || {};
  var esc = U.esc;

  // ------------------------------------------------------------------ tiện ích
  function hintHtml(step) {
    return '<p class="small muted step-hint"><b>Gợi ý:</b> ' + esc(step.hint) + '</p>';
  }
  function flagOf(state, id) { return E.findFlag(state, id); }
  function isOpen(state, id) { var f = flagOf(state, id); return !!(f && f.status === 'open'); }
  function parseNum(v) {
    var m = String(v == null ? '' : v).replace(/,/g, '.').match(/-?\d+(\.\d+)?/);
    return m ? Number(m[0]) : null;
  }
  function parseBp(v) {
    var m = String(v == null ? '' : v).replace(/,/g, '.').match(/(\d{2,3})\s*[\/\-]\s*(\d{2,3})/);
    return m ? { systolic: Number(m[1]), diastolic: Number(m[2]) } : null;
  }

  /** Thẻ cờ vàng: đang mở → có nút bỏ qua; đã xử lý → chỉ hiển thị. */
  function yellowCard(state, step, flagId, opts) {
    opts = opts || {};
    var f = flagOf(state, flagId);
    if (!f) return '';
    if (f.status === 'open') {
      return U.flagCard(state, flagId, {
        message: opts.message || step.feedbackWrong,
        note: opts.note || 'Cơ hội sửa (1 lần): làm lại đúng thao tác. Sai lần nữa hoặc bỏ qua → giữ cờ vàng tới cuối màn (−1 điểm).',
        actionsHtml: opts.skipAction
          ? '<button type="button" class="btn btn-ghost btn-sm" data-action="' + opts.skipAction + '">' + esc(opts.skipLabel || step.skipLabel || 'Bỏ qua – giữ cờ') + '</button>'
          : ''
      });
    }
    return U.flagCard(state, flagId, { note: 'Cờ vàng đã ghi nhận – mỗi cờ vàng trừ 1 điểm.' });
  }

  /**
   * Cổng xử lý cờ vàng cho bước "chọn/ghi rồi kiểm tra":
   * ok=true → nếu cờ đang mở thì sửa cờ rồi hoàn tất bước (hoặc gọi opts.onPass).
   * ok=false → lần đầu: mở cờ và ở lại bước; cờ đang mở: giữ cờ và hoàn tất bước.
   */
  function yellowGate(ctx, flagId, ok, opts) {
    opts = opts || {};
    var step = ctx.step, state = ctx.state;
    var f = flagOf(state, flagId);
    if (ok) {
      if (f && f.status === 'open') {
        ctx.api.resolveYellow(flagId, opts.via || 'fixed');
        U.toast('Đã sửa cờ vàng ' + flagId + ' (−1 điểm).', 'warn');
      }
      if (typeof opts.onPass === 'function') opts.onPass();
      else ctx.api.complete(opts.doneMsg !== undefined ? opts.doneMsg : step.feedbackDone);
      return true;
    }
    if (!f) {
      ctx.api.issueYellow(flagId);
      ctx.api.refresh();
      U.toast('Cờ vàng ' + flagId + ': ' + (opts.openToast || 'chưa đúng') + ' — bạn có 1 cơ hội sửa.', 'warn');
      return true;
    }
    if (f.status === 'open') {
      ctx.api.keepYellow(flagId, 'retry-failed');
      U.toast('Vẫn chưa đúng — giữ cờ vàng ' + flagId + ' tới cuối màn (−1 điểm).', 'warn');
      ctx.api.complete();
    }
    return true;
  }

  function yellowSkip(ctx, flagId, via) {
    var f = flagOf(ctx.state, flagId);
    if (f && f.status === 'open') {
      ctx.api.keepYellow(flagId, via || 'skip');
      U.toast('Giữ cờ vàng ' + flagId + ' tới cuối màn (−1 điểm).', 'warn');
      ctx.api.complete();
    }
    return true;
  }

  function redChoice(ctx, step, extra, onDone) {
    var f = flagOf(ctx.state, step.redId);
    if (!f) {
      f = ctx.api.issueRed(step.redId, { message: step.feedbackWrong, extra: extra || step.feedbackWrong });
    }
    ctx.api.refresh();
    var done = onDone || function () { ctx.api.complete(); };
    ctx.api.showRed(f, {
      extraHtml: '<div class="small muted" style="margin-top:6px">' + esc(extra || '') + '</div>',
      onClose: done
    });
    return f;
  }

  /** Nút bấm dạng thẻ chọn (dùng chung cho nhiều bước). */
  function choiceBtn(action, id, label, selected, opts) {
    opts = opts || {};
    var cls = 'mcq-opt' + (selected ? ' is-selected' : '') + (opts.cls ? ' ' + opts.cls : '');
    return '<button type="button" class="' + cls + '" data-action="' + action + '" data-id="' + esc(id) + '"' +
      (opts.attr || '') + ' aria-pressed="' + (selected ? 'true' : 'false') + '">' +
      (opts.key ? '<span class="mcq-key">' + esc(opts.key) + '</span>' : '') +
      '<span class="mcq-text">' + esc(label) + '</span>' +
      (opts.right ? '<span class="mcq-mark">' + opts.right + '</span>' : '') +
      '</button>';
  }

  // =====================================================================
  // T01 · Kiểm tra lần 3 tại giường (định danh + giải thích) – R09
  // =====================================================================
  S['T01'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T01');
      st.done = st.done || {};
      var decoy = (step.decoys || [])[0];
      var req = step.actions.filter(function (a) { return a.required; });
      var doneCount = req.filter(function (a) { return st.done[a.id]; }).length;
      var cards = step.actions.map(function (a, i) {
        var on = !!st.done[a.id];
        return '<button type="button" class="id3-card' + (on ? ' is-done' : '') + '" data-action="id3-toggle" data-id="' + esc(a.id) + '" aria-pressed="' + on + '">' +
          '<span class="id3-check">' + (on ? '✓' : (i + 1)) + '</span>' +
          '<span class="id3-main"><b>' + esc(a.label) + '</b>' +
            (a.required ? '<span class="id3-tag is-req">Bắt buộc</span>' : '<span class="id3-tag">Nên làm</span>') +
            (a.answer ? '<span class="id3-answer">Ông B: “' + esc(a.answer) + '”</span>' : '') +
          '</span></button>';
      }).join('');
      var decoyHtml = decoy
        ? '<div class="id3-decoy-wrap"><div class="eyebrow">Thử thách – câu hỏi dẫn dắt</div>' +
          '<button type="button" class="id3-card is-decoy" data-action="id3-toggle" data-id="' + esc(decoy.id) + '" aria-pressed="false">' +
          '<span class="id3-check">?</span><span class="id3-main"><b>' + esc(decoy.label) + '</b></span></button></div>'
        : '';
      var f = flagOf(state, 'R09');
      var flagHtml = f ? U.flagCard(state, 'R09', { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' }) : '';
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Kiểm tra lần 3 tại giường · trước khi bắt đầu truyền</div>' +
          '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
          '<div class="id3-grid">' + cards + '</div>' +
          decoyHtml +
          (st.warn ? '<div class="inline-msg is-warn">⚠ ' + esc(st.warn) + '</div>' : '') +
          flagHtml +
          '<div class="row between wrap">' +
            '<span class="small muted">Đã làm <b>' + doneCount + '/' + req.length + '</b> việc bắt buộc</span>' +
            '<button type="button" class="btn btn-primary" data-action="id3-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
          hintHtml(step) +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao kiểm tra lần 3?</div>' +
          '<ul class="plain-list">' +
            '<li>Lần 1: khi nhận y lệnh · Lần 2: khi chuẩn bị túi máu · <b>Lần 3: tại giường trước khi truyền</b>.</li>' +
            '<li>Hỏi <b>câu hỏi mở</b> (họ tên, năm sinh, địa chỉ, nghề nghiệp) – tránh câu dẫn dắt.</li>' +
            '<li>Đối chiếu vòng đeo tay + giải thích việc sắp làm cho người bệnh yên tâm.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T1/T2)</div>' +
        '</div>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T01');
      st.done = st.done || {};
      if (action === 'id3-toggle') {
        var id = el.getAttribute('data-id');
        var decoy = (step.decoys || []).filter(function (d) { return d.id === id; })[0];
        if (decoy) {
          st.warn = decoy.warn;
          ctx.api.refresh();
          return true;
        }
        st.done[id] = !st.done[id];
        st.warn = null;
        ctx.api.refresh();
        return true;
      }
      if (action === 'id3-submit') {
        var missing = step.actions.filter(function (a) { return a.required && !st.done[a.id]; });
        if (!missing.length) {
          ctx.api.complete(step.feedbackDone);
          return true;
        }
        var extra = 'Còn thiếu: ' + missing.map(function (a) { return a.label; }).join('; ') + '.';
        var f = flagOf(state, 'R09');
        if (!f) f = ctx.api.issueRed('R09', { message: step.feedbackWrong, extra: extra });
        ctx.api.refresh();
        ctx.api.showRed(f, { onClose: function () { ctx.api.complete(); } });
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // T02 · Xác nhận lại sinh hiệu baseline Chặng 2 – Y09
  // =====================================================================
  S['T02'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state, content = ctx.content;
      var st = ctx.api.stepState('T02');
      var b = (content.vitals && content.vitals.baseline) || {};
      var v = state.vitals || {};
      var rows =
        '<div class="baseline-grid">' +
          '<div class="bl-cell"><span>Huyết áp</span><b>' + esc(b.bloodPressure || '110/70') + '</b><em>mmHg</em></div>' +
          '<div class="bl-cell"><span>Mạch</span><b>' + esc(String(b.pulse || 86)) + '</b><em>lần/phút</em></div>' +
          '<div class="bl-cell"><span>Nhiệt độ</span><b>' + esc(b.temperatureText || '37,0') + '</b><em>°C</em></div>' +
        '</div>';
      var savedNote = v.saved
        ? '<div class="inline-msg is-ok">✓ Baseline đã lưu từ Chặng 2 (P2-05)' + (v.optionalVoid === 'assist' ? ' · đã hỗ trợ tiểu tiện' : '') + ' – dùng lại để so sánh ở T19.</div>'
        : '<div class="inline-msg is-info">Baseline Chặng 2 [ĐX]: HA 110/70 · mạch 86 · nhiệt 37,0 °C. (Bạn có thể xác nhận lại giá trị này.)</div>';
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 2 · Trước khi bắt đầu truyền máu</div>' +
          '<h2 class="sim-q">' + esc(step.goal) + '</h2>' +
          rows + savedNote +
          '<div class="t2-actions">' +
            '<button type="button" class="t2-btn' + (st.confirmed ? ' is-done' : '') + '" data-action="t2-confirm" aria-pressed="' + !!st.confirmed + '">' +
              '<span class="t2-ico">' + U.icon('shield') + '</span><b>' + esc(step.confirmLabel) + '</b><span>' + (st.confirmed ? '✓ Đã xác nhận' : 'Bấm để xác nhận') + '</span></button>' +
            '<button type="button" class="t2-btn' + (st.optional ? ' is-done' : '') + '" data-action="t2-optional" aria-pressed="' + !!st.optional + '">' +
              '<span class="t2-ico">' + U.icon('hands') + '</span><b>' + esc(step.optionalLabel) + '</b><span>' + (st.optional ? '✓ Đã hỏi & hỗ trợ' : 'Tùy chọn – “nếu được”') + '</span></button>' +
          '</div>' +
          '<div class="t2-decoy-row">' +
            '<button type="button" class="btn btn-ghost btn-sm" data-action="t2-remeasure">' + esc(step.decoyLabel) + '</button>' +
            '<span class="small muted">' + esc(step.decoyNote) + '</span>' +
          '</div>' +
          (st.warn ? '<div class="inline-msg is-warn">⚠ ' + esc(st.warn) + '</div>' : '') +
          yellowCard(state, step, 'Y09', { skipAction: 't2-skip' }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="t2-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
          hintHtml(step) +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Nguyên tắc [ĐX]</div>' +
          '<ul class="plain-list">' +
            '<li>Đo sinh hiệu 1 lần ở Chặng 2 và lưu baseline.</li>' +
            '<li>T02 chỉ <b>xác nhận lại</b> baseline, không đo lại 3 lần (Q7 [ĐX]).</li>' +
            '<li>Hỏi tiểu tiện “nếu được” – không trừ điểm nếu bỏ qua.</li>' +
            '<li>Không xác nhận baseline trước khi truyền → cờ vàng <b>Y09</b> (−1 điểm).</li>' +
          '</ul>' +
          '<div class="pending-chip">BASELINE [ĐX] · CHỜ GÓI 2</div>' +
        '</div>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T02');
      if (action === 't2-confirm') {
        st.confirmed = true;
        st.warn = null;
        if (isOpen(state, 'Y09')) {
          ctx.api.resolveYellow('Y09', 'confirm-fixed');
          U.toast('Đã sửa cờ vàng Y09 (−1 điểm).', 'warn');
        }
        ctx.api.refresh();
        return true;
      }
      if (action === 't2-optional') {
        st.optional = !st.optional;
        ctx.api.refresh();
        return true;
      }
      if (action === 't2-remeasure') {
        st.warn = step.decoyNote;
        ctx.api.refresh();
        return true;
      }
      if (action === 't2-submit') {
        if (st.confirmed) {
          yellowGate(ctx, 'Y09', true, { via: 'confirmed', doneMsg: step.feedbackDone });
          return true;
        }
        yellowGate(ctx, 'Y09', false, { openToast: 'chưa xác nhận sinh hiệu baseline' });
        return true;
      }
      if (action === 't2-skip') { return yellowSkip(ctx, 'Y09'); }
      return false;
    }
  };

  // =====================================================================
  // T03 · Chọn vị trí tiêm (tĩnh mạch cẳng tay) – Y10
  // =====================================================================
  S['T03'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T03');
      var sel = null;
      step.spots.forEach(function (s) { if (s.id === st.selected) sel = s; });
      var spots = step.spots.map(function (s) {
        return '<button type="button" class="arm-spot spot-' + esc(s.id) + (st.selected === s.id ? ' is-selected' : '') + '" data-action="t3-spot" data-id="' + esc(s.id) + '" aria-pressed="' + (st.selected === s.id) + '" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '"><span></span></button>';
      }).join('');
      var detail = sel
        ? '<div class="spot-detail"><div class="eyebrow">Vị trí đang chọn</div><b>' + esc(sel.label) + '</b><p>' + esc(sel.desc) + '</p></div>'
        : '<div class="spot-detail is-empty"><div class="eyebrow">Vị trí đang chọn</div><p>Bấm vào một điểm trên hình cánh tay để xem đặc điểm tĩnh mạch.</p></div>';
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 3 · Để lộ vùng tiêm & xác định tĩnh mạch</div>' +
          '<div class="arm-map">' +
            '<svg viewBox="0 0 320 200" class="arm-svg" role="img" aria-label="Cánh tay mô phỏng – các vị trí tĩnh mạch">' +
              '<path d="M300 96 C276 72 246 64 212 68 L112 74 C84 76 62 68 32 82 C16 90 18 114 34 120 C62 130 92 124 120 122 L212 126 C246 130 278 126 302 112 Z" fill="#f4dbc7" stroke="#15222d" stroke-width="2.4" stroke-linejoin="round"/>' +
              '<path d="M118 92 C160 88 214 90 252 98" fill="none" stroke="#3f6fa8" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 4"/>' +
              '<path d="M246 80 C256 88 264 96 268 108" fill="none" stroke="#3f6fa8" stroke-width="2.6" stroke-linecap="round"/>' +
              '<path d="M92 92 C72 94 58 98 42 104" fill="none" stroke="#3f6fa8" stroke-width="2.4" stroke-linecap="round"/>' +
              '<path d="M40 78v36M52 84v24M272 72v44M284 78v32" stroke="#c99e80" stroke-width="1.6" stroke-linecap="round"/>' +
              '<text x="288" y="48" text-anchor="end">Khuỷu</text>' +
              '<text x="20" y="48" text-anchor="start">Bàn tay</text>' +
            '</svg>' +
            spots +
          '</div>' +
          detail +
          (st.warn ? '<div class="inline-msg is-warn">⚠ ' + esc(st.warn) + '</div>' : '') +
          yellowCard(state, step, 'Y10', { skipAction: 't3-skip', skipLabel: 'Bỏ qua – giữ cờ' }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="t3-confirm" ' + (sel ? '' : 'disabled') + '>' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
          hintHtml(step) +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Tiêu chí chọn tĩnh mạch [ĐX]</div>' +
          '<ul class="plain-list">' +
            '<li><b>To</b> – dễ thấy, dễ luồn kim.</li>' +
            '<li><b>Rõ</b> – sờ thấy, đàn hồi tốt.</li>' +
            '<li><b>Ít di động</b> – tránh khớp, tránh mạch nhỏ ngoằn ngoèo.</li>' +
          '</ul>' +
          '<div class="sim-note">Ưu tiên tĩnh mạch cẳng tay / đầu xương quay; tránh vùng gần khớp khuỷu, cổ tay, mu tay.</div>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T3)</div>' +
        '</div>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T03');
      if (action === 't3-spot') {
        st.selected = el.getAttribute('data-id');
        st.warn = null;
        ctx.api.refresh();
        return true;
      }
      if (action === 't3-confirm') {
        var sel = null;
        step.spots.forEach(function (s) { if (s.id === st.selected) sel = s; });
        if (!sel) {
          st.warn = 'Hãy bấm chọn một vị trí tĩnh mạch trên hình cánh tay trước.';
          ctx.api.refresh();
          return true;
        }
        return yellowGate(ctx, 'Y10', !!sel.correct, { via: 'vein-forearm', openToast: 'chọn vị trí tiêm không phù hợp (' + sel.label + ')' });
      }
      if (action === 't3-skip') { return yellowSkip(ctx, 'Y10'); }
      return false;
    }
  };

  // =====================================================================
  // T04 · Lắc đều túi máu nhẹ nhàng 3 lần – Y11
  // =====================================================================
  S['T04'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T04');
      if (typeof st.gentle !== 'number') st.gentle = 0;
      var need = step.gentleNeeded || 3;
      var dots = '';
      for (var i = 0; i < need; i++) dots += '<span class="shake-dot' + (i < st.gentle ? ' is-on' : '') + '">' + (i < st.gentle ? '✓' : (i + 1)) + '</span>';
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 4 · Hòa đều hồng cầu khối trước khi cắm dây</div>' +
          '<div class="shake-stage">' +
            '<div class="shake-bag' + (st.gentle > 0 && st.gentle < need ? ' is-shaking' : '') + '">' +
              '<svg viewBox="0 0 140 190" role="img" aria-label="Túi hồng cầu khối mô phỏng">' +
                '<rect x="34" y="14" width="72" height="16" rx="6" fill="#e9e2d6" stroke="#15222d" stroke-width="2.4"/>' +
                '<path d="M22 34h96v112c0 16-10 28-20 30H42c-10-2-20-14-20-30z" fill="#fbf8f2" stroke="#15222d" stroke-width="2.6"/>' +
                '<path d="M27 78h86v66c0 13-8 23-16 26H43c-8-3-16-13-16-26z" fill="#b8213a"/>' +
                '<path d="M36 96c14-8 30 8 46 0s26 6 26 6" fill="none" stroke="#e77b8b" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
                '<rect x="48" y="48" width="44" height="18" rx="3" fill="#fff" stroke="#15222d" stroke-width="1.6"/>' +
                '<text x="70" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#15222d">HC-0001</text>' +
              '</svg>' +
            '</div>' +
            '<div class="shake-side">' +
              '<div class="eyebrow">Số lần lắc nhẹ nhàng</div>' +
              '<div class="shake-dots">' + dots + '</div>' +
              '<div class="shake-count"><b>' + st.gentle + '</b>/' + need + ' lần</div>' +
              '<p class="small muted">Lắc nhẹ nhàng theo đường cong, không lắc mạnh gây vỡ hồng cầu.</p>' +
            '</div>' +
          '</div>' +
          yellowCard(state, step, 'Y11', {
            skipAction: 't4-skip',
            note: 'Cơ hội sửa (1 lần): lắc nhẹ nhàng đủ ' + need + ' lần rồi hoàn tất. Lắc mạnh lần nữa hoặc bỏ qua → giữ cờ tới cuối màn (−1 điểm).'
          }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="t4-gentle">' + esc(step.gentleLabel) + ' (' + st.gentle + '/' + need + ')</button>' +
            '<button type="button" class="btn btn-secondary" data-action="t4-hard">' + esc(step.hardLabel) + '</button>' +
            '<button type="button" class="btn btn-ghost" data-action="t4-none">' + esc(step.noneLabel) + '</button>' +
          '</div>' +
          hintHtml(step) +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao phải lắc nhẹ?</div>' +
          '<ul class="plain-list">' +
            '<li>Hồng cầu khối lắng đọng khi bảo quản 2–6 °C → lắc nhẹ để hòa đều.</li>' +
            '<li>Lắc quá mạnh → vỡ hồng cầu, tăng nguy cơ phản ứng khi truyền.</li>' +
            '<li>Không lắc → hồng cầu dồn cục, truyền không đều.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T4)</div>' +
        '</div>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T04');
      if (typeof st.gentle !== 'number') st.gentle = 0;
      var need = step.gentleNeeded || 3;
      if (action === 't4-gentle') {
        if (st.gentle >= need) return true;
        st.gentle += 1;
        if (st.gentle >= need) {
          yellowGate(ctx, 'Y11', true, { via: 'shake-gentle', doneMsg: step.feedbackDone });
        } else {
          ctx.api.refresh();
        }
        return true;
      }
      if (action === 't4-hard' || action === 't4-none') {
        st.gentle = 0;
        yellowGate(ctx, 'Y11', false, { openToast: action === 't4-hard' ? 'lắc quá mạnh túi máu' : 'không lắc túi máu trước khi treo' });
        return true;
      }
      if (action === 't4-skip') { return yellowSkip(ctx, 'Y11'); }
      return false;
    }
  };

  // =====================================================================
  // T05 / T11 / T12 · Câu hỏi vô khuẩn (cờ đỏ ngay khi chọn sai)
  // =====================================================================
  function asepticRender(ctx) {
    var step = ctx.step, state = ctx.state;
    var f = flagOf(state, step.redId);
    var opts = step.options.map(function (o, i) {
      return '<button type="button" class="mcq-opt" data-action="as-choice" data-opt="' + esc(o.id) + '">' +
        '<span class="mcq-key">' + String.fromCharCode(65 + i) + '</span><span class="mcq-text">' + esc(o.label) + '</span></button>';
    }).join('');
    var flagHtml = f ? U.flagCard(state, step.redId, { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' }) : '';
    return '<div class="two-col">' +
      '<div class="sheet stack">' +
        '<div class="eyebrow">Bước ' + step.order + ' · Thao tác vô khuẩn</div>' +
        '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
        '<div class="mcq-list" role="group" aria-label="' + esc(step.title) + '">' + opts + '</div>' +
        flagHtml +
        hintHtml(step) +
      '</div>' +
      '<div class="sim-panel">' +
        '<div class="sim-eyebrow">Lỗi điểm liệt – cờ đỏ ' + esc(step.redId) + '</div>' +
        '<p>' + esc(step.goal) + '</p>' +
        '<ul class="plain-list">' +
          '<li>Chọn sai → cảnh báo lỗi cụ thể và ghi <b>cờ đỏ ' + esc(step.redId) + '</b>.</li>' +
          '<li>Cờ đỏ <b>không trừ điểm</b> nhưng không được sửa; cuối màn ≥ 1 cờ đỏ là <b>RỚT</b>.</li>' +
          '<li>Hãy đọc kỹ nguyên tắc vô khuẩn trước khi chọn.</li>' +
        '</ul>' +
        '<div class="pending-chip">[ĐX] · CHỜ GÓI 3</div>' +
      '</div>' +
    '</div>';
  }
  function asepticAction(action, el, ctx) {
    if (action !== 'as-choice') return false;
    var step = ctx.step, state = ctx.state;
    var optId = el.getAttribute('data-opt');
    var opt = null;
    step.options.forEach(function (o) { if (o.id === optId) opt = o; });
    if (!opt) return true;
    if (opt.correct) {
      ctx.api.complete(step.feedbackDone);
      return true;
    }
    var extra = opt.extra || step.wrongExtra || step.feedbackWrong;
    var f = flagOf(state, step.redId);
    if (!f) f = ctx.api.issueRed(step.redId, { message: step.feedbackWrong, extra: extra });
    ctx.api.refresh();
    ctx.api.showRed(f, {
      extraHtml: '<div class="small muted" style="margin-top:6px">Bạn chọn: “' + esc(opt.label) + '”.</div>',
      onClose: function () { ctx.api.complete(); }
    });
    return true;
  }
  ['T05', 'T11', 'T12'].forEach(function (id) {
    S[id] = { render: asepticRender, action: asepticAction };
  });

  // =====================================================================
  // T06 · Bầu đếm giọt ½–⅔ – Y12
  // =====================================================================
  S['T06'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T06');
      if (typeof st.fillPct !== 'number') st.fillPct = step.defaultPct || 0;
      var pct = st.fillPct;
      var fillH = Math.round(pct * 1.15 * 10) / 10;
      var zoneLabel = pct < step.minPct ? 'Quá ít (< ½)' : (pct > step.maxPct ? 'Quá đầy (> ⅔)' : 'Trong khoảng ½–⅔ ✓');
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 6 · Treo túi máu lên trụ (D15) – điều chỉnh bầu đếm giọt</div>' +
          '<div class="drip-stage">' +
            '<svg viewBox="0 0 140 220" class="drip-svg" role="img" aria-label="Bầu đếm giọt mô phỏng">' +
              '<path d="M14 20h112" stroke="#15222d" stroke-width="4" stroke-linecap="round"/>' +
              '<path d="M70 4v16" stroke="#15222d" stroke-width="4" stroke-linecap="round"/>' +
              '<rect x="48" y="22" width="44" height="40" rx="8" fill="#f3ecdf" stroke="#15222d" stroke-width="2.4"/>' +
              '<path d="M58 62h24l-4 14h-16z" fill="#f3ecdf" stroke="#15222d" stroke-width="2.2"/>' +
              '<rect x="44" y="76" width="52" height="116" rx="22" fill="#fbf8f2" stroke="#15222d" stroke-width="2.6"/>' +
              '<rect x="46.5" y="' + (189 - Math.min(112, fillH)) + '" width="47" height="' + Math.min(112, fillH) + '" rx="18" fill="#b8213a"/>' +
              '<path d="M52 106h36M52 120h36M52 134h36M52 148h36M52 162h36" stroke="#b9b1a3" stroke-width="1" opacity=".8"/>' +
              '<path d="M44 114h8M44 134.5h8M44 152h8" stroke="#15222d" stroke-width="2" stroke-linecap="round"/>' +
              '<text x="120" y="118" font-size="9" fill="#6b7780">⅔</text>' +
              '<text x="120" y="140" font-size="9" fill="#6b7780">½</text>' +
            '</svg>' +
            '<div class="drip-side">' +
              '<div class="sim-eyebrow">Mức máu trong bầu đếm giọt</div>' +
              '<div class="drip-readout" id="drip-readout"><b>' + pct + '%</b><span>' + esc(zoneLabel) + '</span></div>' +
              '<label class="sr-only" for="f-fillPct">Mức máu trong bầu đếm giọt (%)</label>' +
              '<input id="f-fillPct" class="range-input" type="range" min="0" max="100" step="1" value="' + pct + '" data-step-input="fillPct">' +
              '<div class="range-scale"><span>0%</span><span>½ (50%)</span><span>⅔ (67%)</span><span>100%</span></div>' +
              '<p class="small muted">Kéo thanh để cho máu vào bầu đếm giọt từ ½ đến ⅔ rồi bấm nút kiểm tra.</p>' +
            '</div>' +
          '</div>' +
          yellowCard(state, step, 'Y12', { skipAction: 'drip-skip' }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="drip-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
          hintHtml(step) +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao ½–⅔?</div>' +
          '<ul class="plain-list">' +
            '<li>Mức máu đủ ngập đầu dây trên và dưới → thấy rõ giọt rơi, đếm giọt chính xác.</li>' +
            '<li>Quá ít (< ½) → khí lọt vào dây, khó theo dõi tốc độ.</li>' +
            '<li>Quá đầy (> ⅔) → khó quan sát giọt, nguy cơ tràn khí.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T5)</div>' +
        '</div>' +
      '</div>';
    },
    input: function (field, value, ctx) {
      if (field !== 'fillPct') return false;
      var step = ctx.step;
      var st = ctx.api.stepState('T06');
      var pct = Number(value);
      if (isNaN(pct)) pct = 0;
      st.fillPct = pct;
      var ro = document.getElementById('drip-readout');
      if (ro) {
        var zoneLabel = pct < step.minPct ? 'Quá ít (< ½)' : (pct > step.maxPct ? 'Quá đầy (> ⅔)' : 'Trong khoảng ½–⅔ ✓');
        ro.innerHTML = '<b>' + pct + '%</b><span>' + U.esc(zoneLabel) + '</span>';
      }
      return true;
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('T06');
      if (action === 'drip-submit') {
        var pct = typeof st.fillPct === 'number' ? st.fillPct : 0;
        var ok = pct >= step.minPct && pct <= step.maxPct;
        return yellowGate(ctx, 'Y12', ok, { via: 'drip-ok', openToast: 'bầu đếm giọt ' + pct + '% ngoài khoảng ½–⅔' });
      }
      if (action === 'drip-skip') { return yellowSkip(ctx, 'Y12'); }
      return false;
    }
  };

  // =====================================================================
  // procedure-order dùng chung cho T07 (R11), T14 (Y15), T15 (R16), T17 (R18)
  // =====================================================================
  function procedureRender(step, state) {
    var api = { stepState: function (id) { return (state.steps[id] = state.steps[id] || {}); } };
    var st = api.stepState(step.id);
    if (typeof st.progress !== 'number') st.progress = 0;
    var isRed = step.flagKind === 'red';
    var flagId = isRed ? step.redId : step.yellowId;
    var labels = {};
    step.sequence.forEach(function (s) { labels[s.id] = s.label; });
    (step.decoys || []).forEach(function (d) { labels[d.id] = d.label; });
    var timeline = step.sequence.map(function (s, i) {
      var cls = i < st.progress ? ' is-done' : (i === st.progress ? ' is-current' : '');
      return '<span class="seq-chip' + cls + '"><span class="sq-n">' + (i < st.progress ? '✓' : (i + 1)) + '</span><span>' + esc(s.label) + '</span></span>' +
        (i < step.sequence.length - 1 ? '<span class="seq-arrow" aria-hidden="true">→</span>' : '');
    }).join('');
    var buttons = step.display.map(function (id) {
      var idx = -1;
      step.sequence.forEach(function (s, i) { if (s.id === id) idx = i; });
      var done = idx !== -1 && idx < st.progress;
      return '<button type="button" class="mcq-opt' + (done ? ' is-done' : '') + '" data-action="seq-pick" data-id="' + esc(id) + '" ' + (done ? 'disabled' : '') + '>' +
        '<span class="mcq-text">' + esc(labels[id] || id) + '</span>' + (done ? '<span class="mcq-mark">✓</span>' : '') + '</button>';
    }).join('');
    var decoysHtml = (step.decoys || []).map(function (d) {
      return '<button type="button" class="mcq-opt is-decoy" data-action="seq-pick" data-id="' + esc(d.id) + '"><span class="mcq-text">' + esc(d.label) + '</span></button>';
    }).join('');
    var flagHtml = '';
    if (!isRed) {
      flagHtml = yellowCard(state, step, flagId, { skipAction: 'seq-skip', skipLabel: step.skipLabel || 'Bỏ qua – giữ cờ' });
    } else {
      var f = flagOf(state, flagId);
      if (f) flagHtml = U.flagCard(state, flagId, { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' });
    }
    return '<div class="two-col">' +
      '<div class="sheet stack">' +
        '<div class="eyebrow">Bước ' + step.order + ' · Thực hiện đúng thứ tự thao tác</div>' +
        '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
        '<div class="seq-timeline" aria-label="Tiến độ thứ tự thao tác">' + timeline + '</div>' +
        '<div class="mcq-list" role="group" aria-label="Chọn thao tác kế tiếp">' + buttons + decoysHtml + '</div>' +
        flagHtml +
        hintHtml(step) +
      '</div>' +
      '<div class="sim-panel">' +
        '<div class="sim-eyebrow">' + (isRed ? 'Lỗi điểm liệt – cờ đỏ ' + esc(flagId) : 'Lỗi trừ điểm – cờ vàng ' + esc(flagId)) + '</div>' +
        '<p>' + esc(step.goal) + '</p>' +
        (isRed
          ? '<ul class="plain-list"><li>Sai thứ tự hoặc chọn thao tác không vô khuẩn → <b>cờ đỏ ' + esc(flagId) + '</b>.</li><li>Cờ đỏ không trừ điểm nhưng cuối màn RỚT.</li></ul>'
          : '<ul class="plain-list"><li>Sai thứ tự lần đầu → cờ vàng <b>' + esc(flagId) + '</b> (−1 điểm) và được sửa 1 lần.</li><li>Sai lần nữa hoặc bỏ qua → giữ cờ tới cuối màn.</li></ul>') +
        '<div class="pending-chip">[ĐX] · CHỜ GÓI 3</div>' +
      '</div>' +
    '</div>';
  }

  function procedureAction(action, el, ctx) {
    var step = ctx.step, state = ctx.state;
    var st = ctx.api.stepState(step.id);
    if (typeof st.progress !== 'number') st.progress = 0;
    var isRed = step.flagKind === 'red';
    var flagId = isRed ? step.redId : step.yellowId;
    if (action === 'seq-skip') { return isRed ? true : yellowSkip(ctx, flagId); }
    if (action !== 'seq-pick') return false;
    var id = el.getAttribute('data-id');
    var expected = step.sequence[st.progress];
    var decoy = null;
    (step.decoys || []).forEach(function (d) { if (d.id === id) decoy = d; });
    if (!decoy && expected && id === expected.id) {
      st.progress += 1;
      if (st.progress >= step.sequence.length) {
        if (!isRed) {
          var fy = flagOf(state, flagId);
          if (fy && fy.status === 'open') {
            ctx.api.resolveYellow(flagId, 'order-fixed');
            U.toast('Đã sửa cờ vàng ' + flagId + ' (−1 điểm).', 'warn');
          }
        }
        ctx.api.complete(step.feedbackDone);
      } else {
        ctx.api.refresh();
      }
      return true;
    }
    if (isRed) {
      var f = flagOf(state, flagId);
      var extra = (decoy ? 'Bạn chọn: “' + decoy.label + '”. ' : '') + (step.wrongExtra || '');
      if (!f) f = ctx.api.issueRed(flagId, { message: step.feedbackWrong, extra: extra });
      ctx.api.refresh();
      ctx.api.showRed(f, {
        extraHtml: '<div class="small muted" style="margin-top:6px">Thao tác đúng kế tiếp: “' + esc(expected ? expected.label : '') + '”.</div>',
        onClose: function () { ctx.api.complete(); }
      });
      return true;
    }
    // Cờ vàng: chọn sai thao tác kế tiếp
    var fy2 = flagOf(state, flagId);
    if (!fy2) {
      ctx.api.issueYellow(flagId);
      ctx.api.refresh();
      U.toast('Cờ vàng ' + flagId + ': thao tác sai thứ tự — bạn có 1 cơ hội sửa.', 'warn');
      return true;
    }
    if (fy2.status === 'open') {
      ctx.api.keepYellow(flagId, 'retry-failed');
      U.toast('Vẫn sai thứ tự — giữ cờ vàng ' + flagId + ' tới cuối màn (−1 điểm).', 'warn');
      ctx.api.complete();
    }
    return true;
  }

  function procedureStep(id) {
    return {
      render: function (ctx) { return procedureRender(ctx.step, ctx.state); },
      action: function (action, el, ctx) { return procedureAction(action, el, ctx); }
    };
  }
  S['T07'] = procedureStep('T07');

  // =====================================================================
  // T08 · Lót giấy lót tay (+ gối kê tay nếu có) – Y13
  // =====================================================================
  S['T08'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T08');
      var hasPillow = E.trayQty(state, 'D10') > 0;
      var pillowBtn = hasPillow
        ? '<button type="button" class="pad-card' + (st.pillow ? ' is-done' : '') + '" data-action="t8-pillow" aria-pressed="' + !!st.pillow + '">' +
            '<span class="pad-ico">' + U.toolIcon('pillow') + '</span><span class="pad-main"><b>' + esc(step.pillowLabel) + '</b><span>' + (st.pillow ? '✓ Đã đặt gối kê tay' : 'Tùy chọn – giúp tay thoải mái, không chặn bước') + '</span></span></button>'
        : '<div class="inline-msg is-info">Chưa có gối kê tay (D10) trong mâm – mục “nếu cần”, không bắt buộc để qua bước [ĐX].</div>';
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 8 · Chuẩn bị vùng tiêm</div>' +
          '<h2 class="sim-q">' + esc(step.goal) + '</h2>' +
          '<div class="pad-cards">' +
            '<button type="button" class="pad-card' + (st.paper ? ' is-done' : '') + '" data-action="t8-paper" aria-pressed="' + !!st.paper + '">' +
              '<span class="pad-ico">' + U.toolIcon('paper') + '</span><span class="pad-main"><b>' + esc(step.paperLabel) + '</b><span>' + (st.paper ? '✓ Đã lót giấy dưới vùng tiêm' : 'Bắt buộc – bấm để lót giấy') + '</span></span></button>' +
            pillowBtn +
          '</div>' +
          yellowCard(state, step, 'Y13', { skipAction: 't8-skip' }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="t8-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
          hintHtml(step) +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Mẹo nhỏ</div>' +
          '<ul class="plain-list">' +
            '<li>Lót giấy lót tay (D11) dưới vùng tiêm để giữ sạch và thấm máu/dung dịch.</li>' +
            '<li>Gối kê tay (D10) chỉ dùng “nếu cần” – vẫn tính điểm dụng cụ trong mâm [ĐX].</li>' +
            '<li>Bỏ qua lót giấy → cờ vàng <b>Y13</b> (−1 điểm), được sửa 1 lần.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T6)</div>' +
        '</div>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T08');
      if (action === 't8-paper') { st.paper = true; ctx.api.refresh(); return true; }
      if (action === 't8-pillow') {
        if (E.trayQty(state, 'D10') > 0) { st.pillow = !st.pillow; ctx.api.refresh(); }
        return true;
      }
      if (action === 't8-submit') {
        return yellowGate(ctx, 'Y13', !!st.paper, { via: 'pad-paper', openToast: 'bỏ qua lót giấy tay dưới vùng tiêm' });
      }
      if (action === 't8-skip') { return yellowSkip(ctx, 'Y13'); }
      return false;
    }
  };

  // =====================================================================
  // T09 · Sát khuẩn tay rồi mang găng sạch – R12 (cờ đỏ)
  // =====================================================================
  S['T09'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T09');
      if (typeof st.progress !== 'number') st.progress = 0;
      // Hiển thị cố tình đảo thứ tự: "Mang găng tay sạch" trước để thử thách
      var display = [step.steps[1], step.steps[0]];
      var btns = display.map(function (s, i) {
        var idx = -1;
        step.steps.forEach(function (x, k) { if (x.id === s.id) idx = k; });
        var done = idx < st.progress;
        return '<button type="button" class="mcq-opt' + (done ? ' is-done' : '') + '" data-action="hyg-pick" data-id="' + esc(s.id) + '" ' + (done ? 'disabled' : '') + '>' +
          '<span class="mcq-key">' + (i + 1) + '</span><span class="mcq-text">' + esc(s.label) + '</span>' + (done ? '<span class="mcq-mark">✓</span>' : '') + '</button>';
      }).join('');
      var f = flagOf(state, 'R12');
      var flagHtml = f ? U.flagCard(state, 'R12', { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' }) : '';
      var timeline = step.steps.map(function (s, i) {
        var cls = i < st.progress ? ' is-done' : (i === st.progress ? ' is-current' : '');
        return '<span class="seq-chip' + cls + '"><span class="sq-n">' + (i < st.progress ? '✓' : (i + 1)) + '</span><span>' + esc(s.label) + '</span></span>' +
          (i < step.steps.length - 1 ? '<span class="seq-arrow">→</span>' : '');
      }).join('');
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 9 · Vệ sinh tay & găng tay trước thủ thuật</div>' +
          '<h2 class="sim-q">Thực hiện đúng thứ tự: sát khuẩn tay rồi mang găng sạch.</h2>' +
          '<div class="seq-timeline">' + timeline + '</div>' +
          '<div class="mcq-list" role="group" aria-label="Chọn thao tác kế tiếp">' + btns + '</div>' +
          flagHtml +
          hintHtml(step) +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Lỗi điểm liệt – cờ đỏ R12</div>' +
          '<p>' + esc(step.goal) + '</p>' +
          '<ul class="plain-list">' +
            '<li>Găng tay <b>không thay thế</b> rửa/sát khuẩn tay.</li>' +
            '<li>Mang găng trước rồi mới sát khuẩn tay → tay đã nhiễm khuẩn lại, vi phạm vô khuẩn → <b>cờ đỏ R12</b>.</li>' +
            '<li>Đúng: sát khuẩn tay nhanh (D16) → mang găng tay sạch (D13).</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T7)</div>' +
        '</div>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T09');
      if (typeof st.progress !== 'number') st.progress = 0;
      if (action !== 'hyg-pick') return false;
      var id = el.getAttribute('data-id');
      var expected = step.steps[st.progress];
      if (expected && id === expected.id) {
        st.progress += 1;
        if (st.progress >= step.steps.length) ctx.api.complete(step.feedbackDone);
        else ctx.api.refresh();
        return true;
      }
      var f = flagOf(state, 'R12');
      if (!f) {
        f = ctx.api.issueRed('R12', {
          message: step.feedbackWrong,
          extra: step.wrongExtra + (st.progress > 0 ? ' Bạn đã sát khuẩn tay nhưng bấm sai thao tác kế tiếp.' : '')
        });
      }
      ctx.api.refresh();
      ctx.api.showRed(f, {
        extraHtml: '<div class="small muted" style="margin-top:6px">Thứ tự đúng: “' + esc(step.steps[0].label) + '” → “' + esc(step.steps[1].label) + '”.</div>',
        onClose: function () { ctx.api.complete(); }
      });
      return true;
    }
  };

  // =====================================================================
  // T10 · Garrot cách nơi tiêm 10–15 cm – Y14
  // =====================================================================
  S['T10'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T10');
      if (typeof st.cm !== 'number') st.cm = step.defaultCm || 0;
      var cm = st.cm;
      var cls = cm < step.minCm ? 'is-low' : (cm > step.maxCm ? 'is-high' : 'is-ok');
      var label = cm < step.minCm ? 'Quá gần (< 10 cm)' : (cm > step.maxCm ? 'Quá xa (> 15 cm)' : 'Trong khoảng 10–15 cm ✓');
      var pos = Math.max(0, Math.min(100, cm / 30 * 100));
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 10 · Buộc garrot (D09)</div>' +
          '<div class="garrot-stage">' +
            '<div class="garrot-readout" id="garrot-readout"><b>' + cm + '</b><span>cm</span><em class="' + cls + '">' + esc(label) + '</em></div>' +
            '<div class="ruler" aria-hidden="true">' +
              '<div class="ruler-zone" style="left:33.33%;width:16.67%"></div>' +
              '<div class="ruler-ticks"><span style="left:0%">0</span><span style="left:33.33%">10</span><span style="left:50%">15</span><span style="left:66.67%">20</span><span style="left:100%">30 cm</span></div>' +
              '<div class="ruler-knob" id="garrot-knob" style="left:' + pos + '%"></div>' +
            '</div>' +
            '<label class="sr-only" for="f-garrotCm">Khoảng cách garrot đến nơi tiêm (cm)</label>' +
            '<input id="f-garrotCm" class="range-input" type="range" min="0" max="30" step="1" value="' + cm + '" data-step-input="garrotCm">' +
          '</div>' +
          yellowCard(state, step, 'Y14', { skipAction: 'garrot-skip' }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="garrot-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
          hintHtml(step) +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao 10–15 cm?</div>' +
          '<ul class="plain-list">' +
            '<li>Garrot làm máu ứ về tĩnh mạch → tĩnh mạch căng, dễ thấy và dễ luồn kim.</li>' +
            '<li>Quá gần (&lt; 10 cm) → vùng sát khuẩn bị nhiễm bẩn, khó cố định kim.</li>' +
            '<li>Quá xa (&gt; 15 cm) → tác dụng ứ máu kém, tĩnh mạch không nổi rõ.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T7)</div>' +
        '</div>' +
      '</div>';
    },
    input: function (field, value, ctx) {
      if (field !== 'garrotCm') return false;
      var step = ctx.step;
      var st = ctx.api.stepState('T10');
      var cm = parseInt(value, 10);
      if (isNaN(cm)) cm = 0;
      st.cm = cm;
      var ro = document.getElementById('garrot-readout');
      if (ro) {
        var cls = cm < step.minCm ? 'is-low' : (cm > step.maxCm ? 'is-high' : 'is-ok');
        var label = cm < step.minCm ? 'Quá gần (< 10 cm)' : (cm > step.maxCm ? 'Quá xa (> 15 cm)' : 'Trong khoảng 10–15 cm ✓');
        ro.innerHTML = '<b>' + cm + '</b><span>cm</span><em class="' + cls + '">' + U.esc(label) + '</em>';
      }
      var knob = document.getElementById('garrot-knob');
      if (knob) knob.style.left = Math.max(0, Math.min(100, cm / 30 * 100)) + '%';
      return true;
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('T10');
      if (action === 'garrot-submit') {
        var cm = typeof st.cm === 'number' ? st.cm : 0;
        var ok = cm >= step.minCm && cm <= step.maxCm;
        return yellowGate(ctx, 'Y14', ok, { via: 'garrot-ok', openToast: 'garrot ' + cm + ' cm ngoài khoảng 10–15 cm' });
      }
      if (action === 'garrot-skip') { return yellowSkip(ctx, 'Y14'); }
      return false;
    }
  };
})();
