/* NPSim – steps-m3b.js: Chặng 4 – Kỹ thuật truyền máu (T13–T23)
   Góc kim 30–40°, garrot, tốc độ 20 giọt/phút, Oehlecker 20 ml – 8–10 giọt/phút,
   thứ tự thao tác và nội dung dặn dò là [ĐX] – chờ Gói 3 xác nhận. */
(function () {
  'use strict';
  var U = window.NPSimUI;
  var E = window.NPSimEngine;
  var S = window.NPSimSteps = window.NPSimSteps || {};
  var MG = window.MG;
  var esc = U.esc;

  // ------------------------------------------------------------------ tiện ích
  function flagOf(state, id) { return E.findFlag(state, id); }
  function parseNum(v) {
    var m = String(v == null ? '' : v).replace(/,/g, '.').match(/-?\d+(\.\d+)?/);
    return m ? Number(m[0]) : null;
  }
  function parseBp(v) {
    var m = String(v == null ? '' : v).replace(/,/g, '.').match(/(\d{2,3})\s*[\/\-]\s*(\d{2,3})/);
    return m ? { systolic: Number(m[1]), diastolic: Number(m[2]) } : null;
  }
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

  // =====================================================================
  // T13 · Kỹ thuật đâm kim: căng da, mặt vát lên, góc 30–40°, sâu 2/3 – R15
  // =====================================================================
  S['T13'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T13');
      if (typeof st.cang !== 'boolean') st.cang = false;
      if (!st.bevel) st.bevel = 'up';
      if (!st.depth) st.depth = '1/3';
      if (typeof st.angle !== 'number') st.angle = 15;
      var rad = st.angle * Math.PI / 180;
      var x2 = Math.round(96 + Math.cos(rad) * 86);
      var y2 = Math.round(138 - Math.sin(rad) * 86);
      var depthBtns = step.depths.map(function (d) {
        var on = st.depth === d.id;
        return '<button type="button" class="seg-btn' + (on ? ' is-on' : '') + '" data-action="ang-depth" data-val="' + esc(d.id) + '" aria-pressed="' + on + '">' + esc(d.label) + '</button>';
      }).join('');
      var f = flagOf(state, 'R15');
      var flagHtml = f ? U.flagCard(state, 'R15', { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' }) : '';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 13 · Kỹ thuật đâm kim luồn tĩnh mạch</div>' +
          '<h2 class="sim-q">' + esc(step.goal) + '</h2>' +
          '<div class="angle-stage">' +
            '<svg viewBox="0 0 320 200" class="angle-svg" role="img" aria-label="Mô phỏng góc đâm kim">' +
              '<path d="M18 142 C60 130 110 140 150 138 C220 134 270 140 306 138" fill="none" stroke="#15222d" stroke-width="3" stroke-linecap="round"/>' +
              '<path d="M18 158 C60 148 110 156 150 154 C220 150 270 156 306 154" fill="none" stroke="#3f6fa8" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 6"/>' +
              '<path d="M150 138 C170 140 196 150 214 168 L198 178 C184 162 164 152 142 148 Z" fill="#f4dbc7" stroke="#15222d" stroke-width="1.8"/>' +
              '<line x1="96" y1="138" x2="' + x2 + '" y2="' + y2 + '" stroke="#15222d" stroke-width="3.4" stroke-linecap="round"/>' +
              '<circle cx="96" cy="138" r="4.5" fill="#b0213a"/>' +
              '<path d="M126 138 A30 30 0 0 0 ' + Math.round(96 + 30 * Math.cos(rad)) + ' ' + Math.round(138 - 30 * Math.sin(rad)) + '" fill="none" stroke="#0c6b68" stroke-width="2.4"/>' +
              '<text x="132" y="130" font-size="12" font-weight="700" fill="#0c6b68" data-angle-text="1">' + st.angle + '°</text>' +
              '<text x="160" y="192" text-anchor="middle" font-size="12" fill="currentColor">Mặt vát kim ' + (st.bevel === 'up' ? 'hướng lên ✓' : 'hướng xuống ✗') + '</text>' +
            '</svg>' +
            '<div class="angle-readout" id="angle-readout">' + st.angle + '°</div>' +
          '</div>' +
          '<div class="angle-controls">' +
            '<div class="ang-group"><div class="eyebrow">1 · Căng da vùng tiêm</div>' +
              '<button type="button" class="seg-btn' + (st.cang ? ' is-on' : '') + '" data-action="ang-cang" aria-pressed="' + st.cang + '">' + esc(step.cangLabel) + (st.cang ? ' ✓' : '') + '</button>' +
            '</div>' +
            '<div class="ang-group"><div class="eyebrow">2 · Mặt vát kim</div>' +
              '<div class="seg-row">' +
                '<button type="button" class="seg-btn' + (st.bevel === 'up' ? ' is-on' : '') + '" data-action="ang-bevel" data-val="up" aria-pressed="' + (st.bevel === 'up') + '">' + esc(step.bevelUpLabel) + '</button>' +
                '<button type="button" class="seg-btn' + (st.bevel === 'down' ? ' is-on' : '') + '" data-action="ang-bevel" data-val="down" aria-pressed="' + (st.bevel === 'down') + '">' + esc(step.bevelDownLabel) + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="ang-group"><div class="eyebrow">3 · Góc kim: <b id="angle-value">' + st.angle + '°</b> (cần 30–40°)</div>' +
              '<label class="sr-only" for="f-angle">Góc kim (độ)</label>' +
              '<input id="f-angle" class="range-input" type="range" min="0" max="90" step="1" value="' + st.angle + '" data-step-input="angle">' +
            '</div>' +
            '<div class="ang-group"><div class="eyebrow">4 · Độ sâu luồn kim</div>' +
              '<div class="seg-row wrap">' + depthBtns + '</div>' +
            '</div>' +
          '</div>' +
          flagHtml +
          '<div class="row wrap"><button type="button" class="btn btn-primary" data-action="ang-submit">' + esc(step.submitLabel) + ' →</button></div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Lỗi điểm liệt – cờ đỏ R15</div>' +
          '<ul class="plain-list">' +
            '<li>Căng da để cố định tĩnh mạch.</li>' +
            '<li>Mặt vát kim hướng <b>lên trên</b>, góc đâm <b>30–40°</b>.</li>' +
            '<li>Luồn kim <b>2/3 chiều dài</b> vào tĩnh mạch.</li>' +
            '<li>Sai bất kỳ yếu tố nào → <b>cờ đỏ R15</b>, cuối màn RỚT.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T7)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 13 · Kỹ thuật đâm kim',
        guide: 'Bật căng da, chọn mặt vát hướng lên, đặt góc kim 30–40° và độ sâu 2/3 chiều dài, rồi bấm “Đâm kim & luồn kim”.',
        feedback: st.fb,
        remember: 'Căng da · mặt vát kim hướng lên · góc 30–40° · luồn kim 2/3 chiều dài.',
        hint: step.hint
      });
    },
    input: function (field, value, ctx) {
      if (field !== 'angle') return false;
      var st = ctx.api.stepState('T13');
      var v = Math.max(0, Math.min(90, parseInt(value, 10) || 0));
      st.angle = v;
      var ro = document.getElementById('angle-readout');
      if (ro) ro.textContent = v + '°';
      var av = document.getElementById('angle-value');
      if (av) av.textContent = v + '°';
      var svg = document.querySelector('.angle-svg');
      if (svg) {
        var rad = v * Math.PI / 180;
        var line = svg.querySelector('line');
        if (line) { line.setAttribute('x2', String(Math.round(96 + Math.cos(rad) * 86))); line.setAttribute('y2', String(Math.round(138 - Math.sin(rad) * 86))); }
        var txt = svg.querySelector('[data-angle-text]');
        if (txt) txt.textContent = v + '°';
      }
      return true;
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T13');
      if (action === 'ang-cang') { st.cang = !st.cang; ctx.api.refresh(); return true; }
      if (action === 'ang-bevel') { st.bevel = el.getAttribute('data-val') === 'down' ? 'down' : 'up'; ctx.api.refresh(); return true; }
      if (action === 'ang-depth') { st.depth = el.getAttribute('data-val'); ctx.api.refresh(); return true; }
      if (action === 'ang-submit') {
        var issues = [];
        if (!st.cang) issues.push('chưa căng da vùng tiêm');
        if (st.bevel !== 'up') issues.push('mặt vát kim hướng xuống thay vì hướng lên');
        if (st.angle < step.angleMin || st.angle > step.angleMax) issues.push('góc đâm kim ' + st.angle + '° ngoài khoảng ' + step.angleMin + '–' + step.angleMax + '°');
        if (st.depth !== '2/3') {
          var dl = null;
          step.depths.forEach(function (d) { if (d.id === st.depth) dl = d.label; });
          issues.push('chưa luồn kim 2/3 chiều dài (' + (dl || st.depth) + ')');
        }
        if (!issues.length) { ctx.api.complete(step.feedbackDone); return true; }
        var extra = issues.join('; ') + '.';
        var f = flagOf(state, 'R15');
        if (!f) f = ctx.api.issueRed('R15', { message: step.feedbackWrong, extra: extra });
        else f.extra = extra;
        ctx.api.refresh();
        ctx.api.showRed(f, {
          extraHtml: '<div class="small muted" style="margin-top:6px">Cần đủ: căng da · mặt vát hướng lên · góc ' + step.angleMin + '–' + step.angleMax + '° · luồn kim 2/3 chiều dài.</div>',
          onClose: function () { ctx.api.complete(); }
        });
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // procedure-order dùng chung: T14 (Y15 – vàng), T15 (R16 – đỏ), T17 (R18 – đỏ)
  // =====================================================================
  function sequenceTimeline(sequence) {
    return '<div class="seq-timeline" aria-label="Thứ tự thao tác cần sắp xếp">' +
      sequence.map(function (s, i) {
        return '<span class="seq-chip"><span class="sq-n">' + (i + 1) + '</span></span>' +
          (i < sequence.length - 1 ? '<span class="seq-arrow" aria-hidden="true">→</span>' : '');
      }).join('') + '</div>';
  }
  function procedureSpec(step) {
    return {
      ord: {
        items: step.sequence.map(function (s) { return { id: s.id, label: s.label }; }),
        initial: step.display,
        label: 'Sắp xếp thứ tự: ' + step.title
      }
    };
  }
  var SEQUENCE_REMEMBER = {
    T14: 'Lùi nòng bơm tiêm → quan sát máu trở về trong bơm tiêm → mới tháo garrot.',
    T15: 'Tháo bơm tiêm (giữ kim cố định) → lắp dây truyền máu vào đuôi kim, giữ vô khuẩn đầu nối → thải bỏ đúng nơi an toàn.',
    T17: 'Cố định đốc kim → che thân kim bằng gạc vô khuẩn (D01) → cố định dây truyền bằng băng keo (D14 – đủ 3 miếng). Không dùng gạc thường.'
  };
  function procedureRender(ctx) {
    var step = ctx.step, state = ctx.state;
    var st = ctx.api.stepState(step.id);
    var isRed = step.flagKind === 'red';
    var flagId = isRed ? step.redId : step.yellowId;
    var spec = procedureSpec(step);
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
    var html = '<div class="two-col">' +
      '<div class="sheet stack">' +
        '<div class="eyebrow">Bước ' + step.order + ' · Thực hiện đúng thứ tự thao tác</div>' +
        '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
        sequenceTimeline(step.sequence) +
        MG.order(st, 'ord', spec.ord) +
        (decoysHtml ? '<div class="id3-decoy-wrap"><div class="eyebrow">Thử thách – lựa chọn không vô khuẩn</div>' + decoysHtml + '</div>' : '') +
        flagHtml +
        '<div class="row wrap">' +
          '<button type="button" class="btn btn-primary" data-action="seq-submit">Kiểm tra thứ tự →</button>' +
        '</div>' +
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
    return MG.rhythm(html, {
      guideTag: 'Bước ' + step.order + ' · Sắp thứ tự thao tác',
      guide: 'Dùng nút ↑ / ↓ (hoặc bấm một thẻ rồi bấm thẻ khác) sắp xếp các thao tác theo đúng thứ tự, rồi bấm “Kiểm tra thứ tự”.' + (decoysHtml ? ' Tránh lựa chọn không vô khuẩn.' : ''),
      feedback: st.fb,
      remember: SEQUENCE_REMEMBER[step.id],
      hint: step.hint
    });
  }
  function procedureAction(action, el, ctx) {
    var step = ctx.step, state = ctx.state;
    var st = ctx.api.stepState(step.id);
    var isRed = step.flagKind === 'red';
    var flagId = isRed ? step.redId : step.yellowId;
    if (action === 'seq-skip') { return isRed ? true : yellowSkip(ctx, flagId); }
    if (action === 'seq-pick') {
      var did = el.getAttribute('data-id');
      var decoy = null;
      (step.decoys || []).forEach(function (d) { if (d.id === did) decoy = d; });
      if (!decoy || !isRed) return true;
      var extra0 = 'Bạn chọn: “' + decoy.label + '”. ' + (step.wrongExtra || '');
      var f0 = flagOf(state, flagId);
      if (!f0) f0 = ctx.api.issueRed(flagId, { message: step.feedbackWrong, extra: extra0 });
      else f0.extra = extra0;
      ctx.api.refresh();
      ctx.api.showRed(f0, {
        extraHtml: '<div class="small muted" style="margin-top:6px">Thao tác đúng kế tiếp: “' + esc(step.sequence[0].label) + '”.</div>' +
          '<div class="small muted">Thứ tự đúng: ' + esc(step.sequence.map(function (s) { return s.label; }).join(' → ')) + '.</div>',
        onClose: function () { ctx.api.complete(); }
      });
      return true;
    }
    var spec = procedureSpec(step);
    var r = MG.action(action, el, ctx, st, spec);
    if (r) {
      if (r.kind === 'order') {
        st.fb = r.op === 'select'
          ? { kind: 'info', text: 'Đã chọn thẻ – dùng ↑/↓ hoặc chạm thẻ khác để đổi chỗ.' }
          : (r.op === 'deselect'
            ? { kind: 'info', text: 'Đã bỏ chọn thẻ.' }
            : { kind: 'info', text: 'Đã đổi thứ tự – kiểm tra rồi bấm “Kiểm tra thứ tự”.' });
        ctx.api.refresh();
        return true;
      }
      return true;
    }
    if (action !== 'seq-submit') return false;
    var order = MG.comp(st, 'ord').order || [];
    var wrongPos = [];
    step.sequence.forEach(function (s, i) { if (order[i] !== s.id) wrongPos.push(i + 1); });
    if (!wrongPos.length) {
      if (!isRed) {
        var fy = flagOf(state, flagId);
        if (fy && fy.status === 'open') {
          ctx.api.resolveYellow(flagId, 'order-fixed');
          U.toast('Đã sửa cờ vàng ' + flagId + ' (−1 điểm).', 'warn');
        }
      }
      ctx.api.complete(step.feedbackDone);
      return true;
    }
    if (isRed) {
      var extra = (step.wrongExtra ? step.wrongExtra + ' ' : '') + 'Vị trí chưa đúng: ' + wrongPos.join(', ') + '.';
      var f = flagOf(state, flagId);
      if (!f) f = ctx.api.issueRed(flagId, { message: step.feedbackWrong, extra: extra });
      else f.extra = extra;
      ctx.api.refresh();
      ctx.api.showRed(f, {
        extraHtml: '<div class="small muted" style="margin-top:6px">Thao tác đúng kế tiếp: “' + esc(step.sequence[0].label) + '”.</div>' +
          '<div class="small muted">Thứ tự đúng: ' + esc(step.sequence.map(function (s) { return s.label; }).join(' → ')) + '.</div>',
        onClose: function () { ctx.api.complete(); }
      });
      return true;
    }
    var fy2 = flagOf(state, flagId);
    if (!fy2) {
      st.fb = { kind: 'warn', text: step.feedbackWrong + ' Bạn có 1 cơ hội sửa: sắp xếp lại đúng thứ tự rồi bấm “Kiểm tra thứ tự”.' };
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
  ['T14', 'T15', 'T17'].forEach(function (id) {
    S[id] = {
      render: function (ctx) { return procedureRender(ctx); },
      action: function (action, el, ctx) { return procedureAction(action, el, ctx); }
    };
  });

  // =====================================================================
  // T16 · Mở khóa dây truyền từ từ – Y16
  // =====================================================================
  S['T16'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T16');
      var slow = step.choices[0], full = step.choices[1];
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 16 · Khóa dây truyền</div>' +
          '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
          MG.hold(st, 'knob', {
            action: 'rate-hold',
            idleLabel: slow.label,
            doneLabel: 'Đã mở khóa từ từ ✓',
            duration: 1800,
            hint: 'Giữ chuột / chạm hoặc giữ Space, Enter trên nút trong ~2 giây để vặn khóa từ từ.'
          }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-secondary" data-action="rate-pick" data-id="' + esc(full.id) + '">' + esc(full.label) + '</button>' +
          '</div>' +
          yellowCard(state, step, 'Y16', { skipAction: 'rate-skip' }) +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao mở từ từ?</div>' +
          '<ul class="plain-list">' +
            '<li>Máu vào tĩnh mạch chậm → cơ thể kịp thích nghi, hạn chế phản ứng.</li>' +
            '<li>Quan sát được giọt chảy và phát hiện bất thường sớm.</li>' +
            '<li>Mở hết cỡ đột ngột → dòng máu nhanh, nguy cơ sốc/phản ứng → cờ vàng <b>Y16</b>.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T6)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 16 · Mở khóa dây truyền',
        guide: 'Giữ nút “' + slow.label + '” trong ~2 giây để vặn khóa từ từ. Không chọn mở hết cỡ ngay.',
        feedback: st.fb,
        remember: 'Mở khóa dây truyền từ từ cho máu chảy chậm và quan sát giọt – mở hết cỡ đột ngột dễ gây phản ứng.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('T16');
      var r = MG.action(action, el, ctx, st, { knob: {} });
      if (r) {
        if (r.kind === 'hold' && r.op === 'done') {
          return yellowGate(ctx, 'Y16', true, { via: 'open-slow' });
        }
        return true;
      }
      if (action === 'rate-pick') {
        var id = el.getAttribute('data-id');
        var opt = null;
        step.choices.forEach(function (c) { if (c.id === id) opt = c; });
        if (!opt) return true;
        if (!opt.correct) st.fb = { kind: 'warn', text: step.feedbackWrong };
        return yellowGate(ctx, 'Y16', !!opt.correct, { via: 'open-slow', openToast: 'mở khóa quá nhanh (hết cỡ)' });
      }
      if (action === 'rate-skip') { return yellowSkip(ctx, 'Y16'); }
      return false;
    }
  };

  // =====================================================================
  // T18 · Tháo găng tay đúng kỹ thuật – Y17
  // =====================================================================
  S['T18'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T18');
      var sel = MG.comp(st, 'glove').sel || null;
      var items = step.options.map(function (o, i) {
        return { id: o.id, label: o.label, letter: String.fromCharCode(65 + i) };
      });
      var scene = '<div class="mg-scene">' +
        '<svg viewBox="0 0 340 190" class="arm-svg" role="img" aria-label="Tháo găng tay đã dùng và bỏ vào túi rác y tế">' +
          '<path d="M12 96 C40 80 84 82 118 86 L150 88 C166 90 176 100 176 112 C176 124 164 132 148 132 L112 130 C80 132 44 132 14 118 Z" fill="#f4dbc7" stroke="#15222d" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<path d="M118 84 C140 80 162 84 176 92 C190 100 196 112 188 124 C180 134 162 136 146 132 C156 120 152 104 138 96 C130 92 124 88 118 84 Z" fill="#5b8fd6" stroke="#15222d" stroke-width="2" stroke-linejoin="round"/>' +
          '<path d="M150 96 C160 102 166 112 164 122" fill="none" stroke="#2c5c9e" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
          '<path d="M34 84 C70 76 100 82 132 86" fill="none" stroke="#3f6fa8" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 4"/>' +
          '<path d="M40 70v24M52 74v16" stroke="#c99e80" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M232 62 h52 v94 c0 10 -8 18 -18 18 h-16 c-10 0 -18 -8 -18 -18 z" fill="#f2c94c" stroke="#15222d" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<path d="M232 62 c6 -6 14 -4 16 2 c4 -8 16 -8 20 0 c4 -6 12 -8 16 -2" fill="none" stroke="#15222d" stroke-width="2.2" stroke-linecap="round"/>' +
          '<rect x="242" y="90" width="32" height="22" rx="4" fill="#fff8e1" stroke="#15222d" stroke-width="1.4"/>' +
          '<text x="258" y="105" text-anchor="middle" font-size="9" font-weight="700" fill="#15222d">Y TẾ</text>' +
        '</svg>' +
        '<div class="mg-hot-layer">' +
          MG.targetBtn({
            key: 'glove', id: 'bin', action: 'glove-pick', attr: 'data-id', x: 76, y: 54,
            label: 'Túi rác y tế', sub: 'Chạm để bỏ găng',
            ariaLabel: 'Bỏ găng tay đã dùng vào túi rác y tế',
            picked: !!sel, tone: sel ? 'info' : null
          }) +
        '</div>' +
      '</div>' +
      '<div class="mg-scene-cap small muted">Chọn cách tháo găng tay ở trên rồi chạm vào túi rác y tế để bỏ găng.</div>';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 18 · Sau khi cố định kim & dây truyền</div>' +
          '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
          MG.pickItems(st, 'glove', { action: 'glove-pick', items: items, label: 'Chọn cách tháo găng tay' }) +
          scene +
          yellowCard(state, step, 'Y17', { skipAction: 'glove-skip' }) +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Tháo găng an toàn</div>' +
          '<ul class="plain-list">' +
            '<li>Găng đã dùng được coi là <b>nhiễm bẩn</b>.</li>' +
            '<li>Mặt ngoài găng này chạm mặt ngoài găng kia, lộn trong ra ngoài, bỏ vào túi rác y tế.</li>' +
            '<li>Rửa/sát khuẩn tay sau khi tháo găng (thực hiện ở T23).</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T7)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 18 · Tháo găng tay',
        guide: 'Chọn cách tháo găng tay đúng, rồi chạm vào túi rác y tế để bỏ găng.',
        feedback: st.fb,
        remember: 'Mặt ngoài găng này chạm mặt ngoài găng kia, lộn trong ra ngoài, bỏ vào túi rác y tế. Rửa/sát khuẩn tay sau khi tháo găng (ở T23).',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('T18');
      var r = MG.action(action, el, ctx, st, { glove: {} });
      if (r) {
        if (r.kind === 'pick' && r.mode === 'item') {
          var chosen = null;
          step.options.forEach(function (o) { if (o.id === r.item) chosen = o; });
          st.fb = { kind: 'info', text: 'Đã chọn: “' + (chosen ? chosen.label : r.item) + '” – chạm vào túi rác y tế để bỏ găng.' };
          ctx.api.refresh();
          return true;
        }
        if (r.kind === 'pick' && r.mode === 'target') {
          if (!r.item) {
            st.fb = { kind: 'warn', text: 'Chọn cách tháo găng tay ở phía trên trước rồi chạm vào túi rác y tế.' };
            ctx.api.refresh();
            return true;
          }
          var opt = null;
          step.options.forEach(function (o) { if (o.id === r.item) opt = o; });
          if (!opt) return true;
          if (!opt.correct) st.fb = { kind: 'warn', text: step.feedbackWrong };
          r.comp.sel = null;
          return yellowGate(ctx, 'Y17', !!opt.correct, { via: 'glove-remove', openToast: 'quên tháo găng hoặc tháo sai kỹ thuật' });
        }
        return true;
      }
      if (action === 'glove-skip') { return yellowSkip(ctx, 'Y17'); }
      return false;
    }
  };

  // =====================================================================
  // T19 · Theo dõi 15 phút đầu / Phản ứng sinh vật Oehlecker – R17
  // =====================================================================
  S['T19'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T19');
      st.tasks = st.tasks || {};
      var mon = null, oeh = null;
      step.branches.forEach(function (b) { if (b.id === 'monitor') mon = b; if (b.id === 'oehlecker') oeh = b; });
      var branchBtns = step.branches.map(function (b) {
        var on = st.branch === b.id;
        return '<button type="button" class="branch-card' + (on ? ' is-on' : '') + '" data-action="tm-branch" data-branch="' + esc(b.id) + '" aria-pressed="' + on + '">' +
          '<span class="branch-radio" aria-hidden="true">' + (on ? '●' : '○') + '</span>' +
          '<span class="branch-main"><b>' + esc(b.label) + '</b><span>' + esc(b.desc) + '</span>' +
          '<em>' + (b.id === 'monitor' ? 'Theo dõi ' + b.minutes + ' phút' : 'Chảy ' + b.volumeMl + ' ml · ' + b.rateMin + '–' + b.rateMax + ' giọt/phút · ' + b.minutes + ' phút') + ' [ĐX]</em></span></button>';
      }).join('');

      var panel = '';
      if (st.branch === 'monitor') {
        var allDone = mon.tasks.every(function (t) { return !!st.tasks[t.id]; });
        var tasksHtml = mon.tasks.map(function (t) {
          var on = !!st.tasks[t.id];
          return '<button type="button" class="tm-task' + (on ? ' is-done' : '') + '" data-action="tm-task" data-task="' + esc(t.id) + '" aria-pressed="' + on + '">' +
            '<span class="tm-check">' + (on ? '✓' : '') + '</span><span>' + esc(t.label) + '</span></button>';
        }).join('');
        panel = '<div class="tm-panel">' +
          '<div class="tm-clock-row">' +
            '<div class="tm-clock">' + (st.started ? '15:00' : '--:--') + '<span>đồng hồ mô phỏng</span></div>' +
            '<button type="button" class="btn ' + (st.started ? 'btn-secondary' : 'btn-primary') + '" data-action="tm-start" ' + (st.started ? 'disabled' : '') + '>' + (st.started ? '✓ Đang theo dõi 15 phút đầu' : esc(mon.startLabel)) + '</button>' +
          '</div>' +
          '<div class="tm-tasks' + (st.started ? '' : ' is-locked') + '">' + tasksHtml + '</div>' +
          '<button type="button" class="btn btn-primary" data-action="tm-finish" ' + (st.started ? '' : 'disabled') + '>' + esc(mon.finishLabel || 'Hoàn tất theo dõi 15 phút') + ' →</button>' +
        '</div>';
      } else if (st.branch === 'oehlecker') {
        panel = '<div class="tm-panel">' +
          '<div class="tm-oe-grid">' +
            '<div class="field"><label for="f-oeVolume">Thể tích máu cho chảy (ml)</label>' +
              '<input id="f-oeVolume" type="text" inputmode="numeric" autocomplete="off" maxlength="6" data-step-input="oeVolume" placeholder="VD: 20" value="' + esc(st.oeVolume || '') + '"></div>' +
            '<div class="field"><label for="f-oeRate">Tốc độ chảy (giọt/phút)</label>' +
              '<input id="f-oeRate" type="text" inputmode="numeric" autocomplete="off" maxlength="6" data-step-input="oeRate" placeholder="VD: 8–10" value="' + esc(st.oeRate || '') + '"></div>' +
          '</div>' +
          '<button type="button" class="btn btn-primary" data-action="tm-oe-start">' + esc(oeh.startLabel) + ' →</button>' +
        '</div>';
      } else {
        panel = '<div class="inline-msg is-info">Chọn 1 trong 2 nhánh theo dõi hợp lệ [ĐX] để bắt đầu.</div>';
      }

      var f = flagOf(state, 'R17');
      var flagHtml = f ? U.flagCard(state, 'R17', { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' }) : '';
      var html = '<div class="two-col is-wide-right">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 19 · Theo dõi người bệnh trong 15 phút đầu</div>' +
          '<h2 class="sim-q">' + esc(step.title) + '</h2>' +
          '<div class="branch-list" role="radiogroup" aria-label="Chọn nhánh theo dõi">' + branchBtns + '</div>' +
          panel +
          (st.warn ? '<div class="inline-msg is-warn" role="status" aria-live="polite">⚠ ' + esc(st.warn) + '</div>' : '') +
          flagHtml +
          '<div class="row between wrap">' +
            '<span class="small muted">Bỏ qua theo dõi 15 phút đầu → cờ đỏ R17 (lỗi điểm liệt an toàn).</span>' +
            '<button type="button" class="btn btn-danger-ghost btn-sm" data-action="tm-skip">' + esc(step.trapLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao 15 phút đầu quan trọng?</div>' +
          '<ul class="plain-list">' +
            '<li>Phần lớn phản ứng truyền máu cấp xảy ra trong 15 phút đầu hoặc vài giờ sau.</li>' +
            '<li>Theo dõi <b>tri giác</b>, <b>dấu sinh hiệu</b> và <b>so với baseline Chặng 2</b>.</li>' +
            '<li>Phản ứng sinh vật (Oehlecker) [ĐX]: chảy 20 ml máu trong 5 phút, 8–10 giọt/phút.</li>' +
            '<li>Bất thường: dừng truyền, giữ đường truyền, báo bác sĩ ngay.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T6)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 19 · Theo dõi 15 phút đầu',
        guide: 'Chọn nhánh theo dõi hợp lệ: bật đồng hồ 15 phút và đánh dấu đủ nội dung theo dõi, hoặc làm phản ứng sinh vật Oehlecker.',
        feedback: st.fb,
        remember: 'Theo dõi 15 phút đầu: tri giác, dấu sinh hiệu, so với baseline Chặng 2. Bất thường: dừng truyền, giữ đường truyền, báo bác sĩ ngay.',
        hint: step.hint
      });
    },
    input: function (field, value, ctx) {
      var st = ctx.api.stepState('T19');
      if (field === 'oeVolume') { st.oeVolume = value; return true; }
      if (field === 'oeRate') { st.oeRate = value; return true; }
      return false;
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T19');
      st.tasks = st.tasks || {};
      if (action === 'tm-branch') {
        if (st.started || st.oeStarted) return true;
        st.branch = el.getAttribute('data-branch');
        st.warn = null;
        ctx.api.refresh();
        return true;
      }
      if (action === 'tm-start') {
        if (st.branch !== 'monitor') {
          st.warn = 'Hãy chọn nhánh “Theo dõi 15 phút đầu” trước khi bật đồng hồ.';
          ctx.api.refresh();
          return true;
        }
        st.started = true;
        st.warn = null;
        ctx.api.refresh();
        return true;
      }
      if (action === 'tm-task') {
        if (!st.started) {
          st.warn = 'Hãy bật đồng hồ theo dõi 15 phút đầu trước khi thực hiện các nội dung theo dõi.';
          ctx.api.refresh();
          return true;
        }
        var taskId = el.getAttribute('data-task');
        st.tasks[taskId] = !st.tasks[taskId];
        st.warn = null;
        ctx.api.refresh();
        return true;
      }
      if (action === 'tm-finish') {
        if (st.branch !== 'monitor' || !st.started) {
          st.warn = 'Chưa bắt đầu theo dõi 15 phút đầu.';
          ctx.api.refresh();
          return true;
        }
        var mon = step.branches.filter(function (b) { return b.id === 'monitor'; })[0];
        var missing = mon.tasks.filter(function (t) { return !st.tasks[t.id]; });
        if (missing.length) {
          st.warn = 'Còn thiếu nội dung theo dõi: ' + missing.map(function (t) { return t.label; }).join('; ') + '.';
          ctx.api.refresh();
          return true;
        }
        ctx.api.complete(step.feedbackDone);
        return true;
      }
      if (action === 'tm-oe-start') {
        var oeh = step.branches.filter(function (b) { return b.id === 'oehlecker'; })[0];
        if (st.branch !== 'oehlecker') {
          st.warn = 'Hãy chọn nhánh “Phản ứng sinh vật (Oehlecker)” trước khi nhập thông số.';
          ctx.api.refresh();
          return true;
        }
        var vol = parseNum(st.oeVolume);
        var rate = parseNum(st.oeRate);
        var ok = vol === oeh.volumeMl && rate !== null && rate >= oeh.rateMin && rate <= oeh.rateMax;
        if (!ok) {
          st.warn = 'Thông số chưa đúng [ĐX]: cần chảy ' + oeh.volumeMl + ' ml máu, tốc độ ' + oeh.rateMin + '–' + oeh.rateMax + ' giọt/phút (bạn nhập: ' + (st.oeVolume || '—') + ' ml · ' + (st.oeRate || '—') + ' giọt/phút).';
          ctx.api.refresh();
          return true;
        }
        st.oeStarted = true;
        st.warn = null;
        ctx.api.complete(step.feedbackDone);
        return true;
      }
      if (action === 'tm-skip') {
        var f = flagOf(state, 'R17');
        if (!f) f = ctx.api.issueRed('R17', { message: step.feedbackWrong, extra: 'Bạn đã bấm “' + step.trapLabel + '”.' });
        ctx.api.refresh();
        ctx.api.showRed(f, {
          extraHtml: '<div class="small muted" style="margin-top:6px">Bắt buộc theo dõi 15 phút đầu (hoặc làm phản ứng sinh vật Oehlecker) trước khi tiếp tục.</div>',
          onClose: function () { ctx.api.complete(); }
        });
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // T20 · Điều chỉnh tốc độ giọt 20 giọt/phút – Y18
  // =====================================================================
  S['T20'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T20');
      if (typeof st.rate !== 'number') st.rate = step.defaultRate;
      var rate = st.rate;
      var order = step.orderRate;
      var diff = rate - order;
      var status = diff === 0 ? 'Khớp y lệnh ✓' : (diff < 0 ? 'Chậm hơn y lệnh ' + Math.abs(diff) + ' giọt/phút' : 'Nhanh hơn y lệnh ' + diff + ' giọt/phút');
      var cls = diff === 0 ? 'is-ok' : 'is-off';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 20 · Điều chỉnh khóa giọt theo y lệnh</div>' +
          '<h2 class="sim-q">' + esc(step.goal) + '</h2>' +
          '<div class="rate-stage">' +
            '<div class="rate-readout" id="rate-readout"><b>' + rate + '</b><span>' + esc(step.unit) + '</span><em class="' + cls + '">' + esc(status) + '</em></div>' +
            '<div class="rate-order">Y lệnh: <b>' + esc(String(order)) + ' ' + esc(step.unit) + '</b> [ĐX] · khoảng điều chỉnh ' + step.min + '–' + step.max + ' ' + esc(step.unit) + '</div>' +
            '<label class="sr-only" for="f-rate">Tốc độ giọt (' + esc(step.unit) + ')</label>' +
            '<input id="f-rate" class="range-input" type="range" min="' + step.min + '" max="' + step.max + '" step="' + step.step + '" value="' + rate + '" data-step-input="rate">' +
            '<div class="range-scale"><span>' + step.min + '</span><span>' + step.max + '</span></div>' +
          '</div>' +
          yellowCard(state, step, 'Y18', { skipAction: 'adj-skip' }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="adj-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Y lệnh truyền máu [ĐX]</div>' +
          '<div class="order-recap">' +
            '<div class="chart-row"><span class="k">Chế phẩm</span><span class="v">Hồng cầu khối nhóm A Rh D+</span></div>' +
            '<div class="chart-row"><span class="k">Thể tích</span><span class="v">250 ml</span></div>' +
            '<div class="chart-row"><span class="k">Tốc độ</span><span class="v">20 giọt/phút</span></div>' +
            '<div class="chart-row"><span class="k">Theo dõi</span><span class="v">15 phút đầu</span></div>' +
          '</div>' +
          '<div class="sim-note">Sai tốc độ → cờ vàng <b>Y18</b> (−1 điểm), được sửa 1 lần. Thời gian dự kiến ~4 giờ.</div>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T6)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 20 · Tốc độ giọt',
        guide: 'Kéo thanh (hoặc dùng phím mũi tên) đặt tốc độ truyền đúng y lệnh rồi bấm “' + step.submitLabel + '”.',
        feedback: st.fb,
        remember: 'Tốc độ truyền 20 giọt/phút theo y lệnh [ĐX]; thời gian dự kiến ~4 giờ cho 250 ml.',
        hint: step.hint
      });
    },
    input: function (field, value, ctx) {
      if (field !== 'rate') return false;
      var step = ctx.step;
      var st = ctx.api.stepState('T20');
      var rate = Number(value);
      if (isNaN(rate)) rate = step.min;
      st.rate = rate;
      var ro = document.getElementById('rate-readout');
      if (ro) {
        var diff = rate - step.orderRate;
        var status = diff === 0 ? 'Khớp y lệnh ✓' : (diff < 0 ? 'Chậm hơn y lệnh ' + Math.abs(diff) + ' giọt/phút' : 'Nhanh hơn y lệnh ' + diff + ' giọt/phút');
        ro.innerHTML = '<b>' + rate + '</b><span>' + U.esc(step.unit) + '</span><em class="' + (diff === 0 ? 'is-ok' : 'is-off') + '">' + U.esc(status) + '</em>';
      }
      return true;
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('T20');
      if (action === 'adj-submit') {
        var rate = typeof st.rate === 'number' ? st.rate : step.defaultRate;
        var ok = Math.abs(rate - step.orderRate) < 0.001;
        return yellowGate(ctx, 'Y18', ok, { via: 'rate-order', openToast: 'tốc độ ' + rate + ' giọt/phút không khớp y lệnh 20 giọt/phút' });
      }
      if (action === 'adj-skip') { return yellowSkip(ctx, 'Y18'); }
      return false;
    }
  };

  // =====================================================================
  // T21 · Dặn dò người bệnh (chọn đủ 3 ý đúng) – Y19
  // =====================================================================
  function advSpec(step) {
    return {
      adv: {
        items: step.options.map(function (o) { return { id: o.id, label: o.text }; }),
        zones: [
          { id: 'advise', label: 'Dặn ông B', desc: 'Điều cần dặn dò trong lúc truyền máu', tone: 'ok' },
          { id: 'avoid', label: 'Không dặn (gây hiểu lầm)', desc: 'Không nên nói với người bệnh', tone: 'info' }
        ],
        poolLabel: 'Các điều có thể dặn ông B',
        poolDone: 'Đã xếp hết các thẻ – bấm “' + step.submitLabel + '”.'
      }
    };
  }

  S['T21'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T21');
      var spec = advSpec(step);
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 21 · Dặn dò người bệnh (nội dung [ĐX])</div>' +
          '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
          MG.sort(st, 'adv', spec.adv) +
          yellowCard(state, step, 'Y19', {
            skipAction: 'adv-skip',
            note: 'Cơ hội sửa (1 lần): xếp lại đúng 3 điều cần dặn dò rồi bấm “' + step.submitLabel + '”. Sai lần nữa hoặc bỏ qua → giữ cờ tới cuối màn (−1 điểm).'
          }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="adv-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao cần dặn dò?</div>' +
          '<ul class="plain-list">' +
            '<li>Người bệnh biết báo ngay khi có dấu hiệu bất thường → phát hiện phản ứng sớm.</li>' +
            '<li>Không tự chỉnh tốc độ/khóa dây, giữ tay nơi truyền.</li>' +
            '<li>Gọi nhân viên khi cần đi vệ sinh hoặc bất kỳ khó chịu nào.</li>' +
            '<li>Bỏ qua hoặc dặn thiếu → cờ vàng <b>Y19</b> (−1 điểm), được sửa 1 lần.</li>' +
          '</ul>' +
          '<div class="pending-chip">MỤC TÙY CHỌN – VẪN TÍNH ĐIỂM [ĐX]</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 21 · Dặn dò ông B',
        guide: 'Chọn từng thẻ rồi chạm vào vùng phù hợp: điều cần dặn ông B hay điều không nên dặn. Xếp hết thẻ rồi bấm “' + step.submitLabel + '”.',
        feedback: st.fb,
        remember: 'Dặn ông B báo ngay khi ớn lạnh, sốt, khó thở, đau ngực, ngứa, nổi mẩn; không tự chỉnh tốc độ/khóa dây; giữ tay nơi truyền và gọi nhân viên khi cần đi vệ sinh.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('T21');
      var spec = advSpec(step);
      var r = MG.action(action, el, ctx, st, spec);
      if (r) {
        if (r.kind === 'sort') {
          if (r.op === 'select') st.fb = { kind: 'info', text: 'Đã chọn thẻ – chạm vào vùng “Dặn ông B” hoặc “Không dặn”.' };
          else if (r.op === 'need-item') st.fb = { kind: 'warn', text: 'Chọn một thẻ ở trên trước rồi chạm vào vùng muốn xếp.' };
          else if (r.op === 'place') st.fb = { kind: 'info', text: 'Đã xếp thẻ – vẫn có thể bấm “Bỏ khỏi vùng” để sửa.' };
          else if (r.op === 'remove') st.fb = { kind: 'info', text: 'Đã bỏ thẻ khỏi vùng – thẻ trở lại danh sách chờ.' };
          ctx.api.refresh();
          return true;
        }
        return true;
      }
      if (action === 'adv-submit') {
        var zone = MG.comp(st, 'adv').zone || {};
        var ok = step.options.every(function (o) {
          var want = o.correct ? 'advise' : 'avoid';
          return zone[o.id] === want;
        });
        if (!ok) st.fb = { kind: 'warn', text: step.feedbackWrong };
        return yellowGate(ctx, 'Y19', ok, { via: 'advice-3', openToast: 'dặn dò thiếu hoặc chọn ý không đúng' });
      }
      if (action === 'adv-skip') { return yellowSkip(ctx, 'Y19'); }
      return false;
    }
  };

  // =====================================================================
  // T22 · Báo việc đã xong & hỗ trợ tiện nghi – Y20
  // =====================================================================
  S['T22'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T22');
      st.done = st.done || {};
      var sel = MG.comp(st, 'comf').sel || null;
      var items = step.actions.map(function (a, i) {
        return { id: a.id, label: a.label, icon: U.icon(i === 0 ? 'chat' : 'hands') };
      });
      var targets = step.actions.map(function (a, i) {
        var done = !!st.done[a.id];
        return MG.targetBtn({
          key: 'comf', id: a.id, action: 'comf-pick', attr: 'data-id',
          x: i === 0 ? 24 : 74, y: i === 0 ? 34 : 58,
          label: i === 0 ? 'Báo việc đã xong' : 'Hỗ trợ tiện nghi',
          sub: done ? '✓ Đã làm' : 'Chạm để thực hiện',
          ariaLabel: a.label,
          picked: done, tone: done ? 'ok' : null
        });
      }).join('');
      var scene = '<div class="mg-scene">' +
        '<svg viewBox="0 0 340 190" class="arm-svg" role="img" aria-label="Ông B nằm trên giường bệnh, bong bóng nói Cảm ơn">' +
          '<path d="M8 172 H332" stroke="#d8cfc0" stroke-width="2" stroke-linecap="round"/>' +
          '<rect x="24" y="128" width="292" height="14" rx="5" fill="#e7dfd0" stroke="#15222d" stroke-width="2"/>' +
          '<rect x="28" y="142" width="10" height="26" rx="3" fill="#cfc4b2" stroke="#15222d" stroke-width="1.8"/>' +
          '<rect x="300" y="142" width="10" height="26" rx="3" fill="#cfc4b2" stroke="#15222d" stroke-width="1.8"/>' +
          '<rect x="20" y="88" width="12" height="54" rx="4" fill="#d9cfbd" stroke="#15222d" stroke-width="2"/>' +
          '<rect x="304" y="70" width="14" height="72" rx="5" fill="#d9cfbd" stroke="#15222d" stroke-width="2"/>' +
          '<rect x="30" y="116" width="280" height="14" rx="5" fill="#fbf8f2" stroke="#15222d" stroke-width="2"/>' +
          '<rect x="226" y="94" width="70" height="26" rx="11" fill="#f6efe2" stroke="#15222d" stroke-width="2"/>' +
          '<circle cx="258" cy="94" r="16" fill="#f4dbc7" stroke="#15222d" stroke-width="2"/>' +
          '<path d="M243 90 c3 -14 27 -16 32 0 c-8 -5 -22 -5 -32 0z" fill="#8b8f98" stroke="#15222d" stroke-width="1.4" stroke-linejoin="round"/>' +
          '<path d="M264 96 q4 4 8 1" fill="none" stroke="#15222d" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M74 112 C92 100 140 100 176 104 C204 106 224 108 240 112 L240 122 L74 122 C64 120 64 116 74 112 Z" fill="#cfe3e3" stroke="#15222d" stroke-width="2" stroke-linejoin="round"/>' +
          '<path d="M96 106 C120 114 176 114 220 108" fill="none" stroke="#7fa9a7" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M70 108 C56 108 50 114 52 120 L72 122 Z" fill="#f4dbc7" stroke="#15222d" stroke-width="2" stroke-linejoin="round"/>' +
          '<path d="M34 20 h92 a10 10 0 0 1 10 10 v18 a10 10 0 0 1 -10 10 h-52 l-12 12 v-12 h-28 a10 10 0 0 1 -10 -10 v-18 a10 10 0 0 1 10 -10 z" fill="#ffffff" stroke="#15222d" stroke-width="2" stroke-linejoin="round"/>' +
          '<text x="80" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#15222d">Cảm ơn!</text>' +
        '</svg>' +
        '<div class="mg-hot-layer">' + targets + '</div>' +
      '</div>' +
      '<div class="mg-scene-cap small muted">Chọn việc cần làm ở trên rồi chạm vào đúng vị trí trên hình.</div>';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 22 · Sau khi truyền máu xong</div>' +
          '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
          MG.pickItems(st, 'comf', { action: 'comf-pick', items: items, label: 'Chọn việc cần làm cho ông B' }) +
          scene +
          '<div class="dialogue-bubble"><span class="db-who">Ông Trịnh Văn B (hư cấu)</span>“Cảm ơn điều dưỡng nhiều lắm.”</div>' +
          yellowCard(state, step, 'Y20', {
            skipAction: 'comf-skip',
            note: 'Cơ hội sửa (1 lần): thực hiện đủ 2 việc rồi bấm “' + step.submitLabel + '”. Thiếu lần nữa hoặc bỏ qua → giữ cờ vàng tới cuối màn (−1 điểm).'
          }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="comf-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Chăm sóc toàn diện</div>' +
          '<ul class="plain-list">' +
            '<li>Thông báo cho người bệnh biết việc truyền máu đã hoàn tất.</li>' +
            '<li>Hỏi và giúp người bệnh nằm thoải mái: kê gối, đắp chăn, để chuông gọi trong tầm tay.</li>' +
            '<li>Thiếu một trong hai việc → cờ vàng <b>Y20</b> (−1 điểm), được sửa 1 lần.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T7)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 22 · Sau khi truyền xong',
        guide: 'Chọn việc cần làm cho ông B, rồi chạm vào đúng vị trí trên hình. Làm đủ 2 việc rồi bấm “' + step.submitLabel + '”.',
        feedback: st.fb,
        remember: 'Báo cho ông B biết việc truyền máu đã xong và hỏi/giúp ông nằm thoải mái: kê gối, đắp chăn, để chuông gọi trong tầm tay.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('T22');
      st.done = st.done || {};
      var r = MG.action(action, el, ctx, st, { comf: {} });
      if (r) {
        if (r.kind === 'pick' && r.mode === 'item') {
          var chosen = null;
          step.actions.forEach(function (a) { if (a.id === r.item) chosen = a; });
          st.fb = { kind: 'info', text: 'Đã chọn: “' + (chosen ? chosen.label : r.item) + '” – chạm vào đúng vị trí trên hình.' };
          ctx.api.refresh();
          return true;
        }
        if (r.kind === 'pick' && r.mode === 'target') {
          if (!r.item) {
            st.fb = { kind: 'warn', text: 'Chọn việc cần làm ở phía trên trước rồi chạm vào đúng vị trí trên hình.' };
            ctx.api.refresh();
            return true;
          }
          if (r.item === r.target) {
            var act = null;
            step.actions.forEach(function (a) { if (a.id === r.target) act = a; });
            if (step.actions.some(function (a) { return a.id === r.target; })) {
              st.done[r.target] = true;
              st.fb = { kind: 'ok', text: '✓ ' + (act ? act.label : r.target) + '.' };
              r.comp.sel = null;
            } else {
              st.fb = { kind: 'warn', text: 'Vị trí này chưa khớp với việc đã chọn.' };
            }
          } else {
            st.fb = { kind: 'warn', text: 'Việc đã chọn chưa khớp với vị trí vừa chạm – chọn lại cho đúng.' };
          }
          ctx.api.refresh();
          return true;
        }
        return true;
      }
      if (action === 'comf-submit') {
        var ok = step.actions.every(function (a) { return !!st.done[a.id]; });
        if (!ok) st.fb = { kind: 'warn', text: step.feedbackWrong };
        return yellowGate(ctx, 'Y20', ok, { via: 'comfort-done', openToast: 'chưa báo việc đã xong hoặc chưa hỗ trợ tiện nghi' });
      }
      if (action === 'comf-skip') { return yellowSkip(ctx, 'Y20'); }
      return false;
    }
  };

  // =====================================================================
  // T23 · Thu dọn, phân loại rác, rửa tay, ghi phiếu theo dõi – R19
  // =====================================================================
  var WASTE_ICON = { 'w-needle': 'sharps', 'w-syringe': 'syringe', 'w-gauze': 'gauze', 'w-vial': 'bottle' };
  function wasteSpec(step) {
    return {
      waste: {
        items: step.wasteItems.map(function (w) {
          return { id: w.id, label: w.label, icon: U.toolIcon(WASTE_ICON[w.id] || 'generic') };
        }),
        zones: step.bins.map(function (b) {
          return { id: b.id, label: b.label, tone: b.id === 'sharps' ? 'warn' : 'info' };
        }),
        poolLabel: 'Rác sau truyền cần phân loại',
        poolDone: 'Đã phân loại hết rác – bấm rửa tay, ghi phiếu rồi “' + step.submitLabel + '”.'
      }
    };
  }
  function cleanupIssues(step, st) {
    var issues = [];
    var zone = MG.comp(st, 'waste').zone || {};
    step.wasteItems.forEach(function (w) {
      var chosen = zone[w.id];
      if (!chosen) issues.push('chưa phân loại “' + w.label + '”');
      else if (chosen !== w.correct) issues.push('“' + w.label + '” bỏ sai nơi');
    });
    if (!st.handwash) issues.push('chưa rửa/sát khuẩn tay sau khi tháo găng');
    var bp = parseBp(st.chart.chartBp);
    if (!bp || bp.systolic !== 110 || bp.diastolic !== 70) issues.push('huyết áp phiếu theo dõi chưa đúng (cần 110/70 mmHg)');
    var pulse = parseNum(st.chart.chartPulse);
    if (pulse !== 86) issues.push('mạch phiếu theo dõi chưa đúng (cần 86 lần/phút)');
    var temp = parseNum(st.chart.chartTemp);
    if (temp === null || Math.abs(temp - 37) > 0.001) issues.push('nhiệt độ phiếu theo dõi chưa đúng (cần 37,0 °C)');
    return issues;
  }

  S['T23'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T23');
      st.chart = st.chart || {};
      var spec = wasteSpec(step);
      var chartHtml = step.chartFields.map(function (f) {
        return '<div class="field"><label for="f-' + f.id + '">' + esc(f.label) + '</label>' +
          '<input id="f-' + f.id + '" type="text" autocomplete="off" maxlength="20" data-step-input="' + f.id + '" placeholder="' + esc(f.placeholder || '') + '" value="' + esc(st.chart[f.id] || '') + '"></div>';
      }).join('');
      var f = flagOf(state, 'R19');
      var flagHtml = f ? U.flagCard(state, 'R19', { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' }) : '';
      var html = '<div class="two-col is-wide-right">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 23 · Thu dọn sau truyền máu</div>' +
          '<h2 class="sim-q">' + esc(step.goal) + '</h2>' +
          '<section class="clean-sec"><div class="panel-title"><span class="num">A</span>Phân loại rác đúng nơi (chọn thẻ rồi chạm vào nơi phù hợp)</div>' +
            MG.sort(st, 'waste', spec.waste) + '</section>' +
          '<section class="clean-sec"><div class="panel-title"><span class="num">B</span>Vệ sinh tay sau khi tháo găng</div>' +
            '<button type="button" class="hyg-card' + (st.handwash ? ' is-done' : '') + '" data-action="cl-handwash" aria-pressed="' + !!st.handwash + '">' +
              '<span class="hyg-icon">' + U.icon('hands') + '</span>' +
              '<span class="hyg-text"><b>' + esc(step.handwashLabel) + '</b><span>' + (st.handwash ? '✓ Đã rửa / sát khuẩn tay' : 'Bấm để thực hiện') + '</span></span>' +
            '</button>' +
          '</section>' +
          '<section class="clean-sec"><div class="panel-title"><span class="num">C</span>Ghi phiếu theo dõi sau truyền (số liệu lúc kết thúc [ĐX])</div>' +
            '<div class="vitals-grid">' + chartHtml + '</div>' +
          '</section>' +
          flagHtml +
          '<div class="row between wrap">' +
            '<span class="small muted">Kim → hộp vật sắc nhọn; bơm tiêm/gạc/vỏ chai → túi rác y tế [ĐX].</span>' +
            '<button type="button" class="btn btn-primary" data-action="cl-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Lỗi điểm liệt – cờ đỏ R19</div>' +
          '<ul class="plain-list">' +
            '<li>Kim truyền máu phải bỏ ngay vào <b>hộp vật sắc nhọn</b> (D17).</li>' +
            '<li>Bơm tiêm, gạc, vỏ chai → túi rác thải y tế (D18) [ĐX].</li>' +
            '<li>Rửa/sát khuẩn tay sau khi tháo găng (D16).</li>' +
            '<li>Ghi phiếu đủ: HA 110/70 · mạch 86 · nhiệt 37,0 °C.</li>' +
            '<li>Thiếu/sai → <b>cờ đỏ R19</b>, cuối màn RỚT.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T7)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 23 · Thu dọn & ghi phiếu',
        guide: 'Phân loại rác bằng cách chọn thẻ rồi chạm vào nơi phù hợp; bấm rửa tay; ghi đủ 3 số liệu phiếu theo dõi rồi bấm “' + step.submitLabel + '”.',
        feedback: st.fb,
        remember: 'Kim truyền máu → hộp vật sắc nhọn (D17); bơm tiêm/gạc/vỏ chai → túi rác y tế (D18) [ĐX]; rửa tay; ghi HA 110/70 · mạch 86 · nhiệt 37,0 °C.',
        hint: step.hint
      });
    },
    input: function (field, value, ctx) {
      var st = ctx.api.stepState('T23');
      if (field !== 'chartBp' && field !== 'chartPulse' && field !== 'chartTemp') return false;
      st.chart = st.chart || {};
      st.chart[field] = value;
      return true;
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T23');
      st.chart = st.chart || {};
      var spec = wasteSpec(step);
      var r = MG.action(action, el, ctx, st, spec);
      if (r) {
        if (r.kind === 'sort') {
          if (r.op === 'select') st.fb = { kind: 'info', text: 'Đã chọn thẻ – chạm vào nơi phù hợp (hộp vật sắc nhọn hoặc túi rác y tế).' };
          else if (r.op === 'need-item') st.fb = { kind: 'warn', text: 'Chọn một thẻ rác ở trên trước rồi chạm vào nơi muốn bỏ.' };
          else if (r.op === 'place') st.fb = { kind: 'info', text: 'Đã xếp thẻ – vẫn có thể bấm “Bỏ khỏi vùng” để sửa.' };
          else if (r.op === 'remove') st.fb = { kind: 'info', text: 'Đã bỏ thẻ khỏi vùng – thẻ trở lại danh sách chờ.' };
          ctx.api.refresh();
          return true;
        }
        return true;
      }
      if (action === 'cl-handwash') {
        st.handwash = true;
        st.fb = { kind: 'ok', text: '✓ Đã rửa / sát khuẩn tay sau khi tháo găng (D16).' };
        ctx.api.refresh();
        return true;
      }
      if (action === 'cl-submit') {
        var issues = cleanupIssues(step, st);
        if (!issues.length) { ctx.api.complete(step.feedbackDone); return true; }
        var extra = issues.join('; ') + '.';
        var f = flagOf(state, 'R19');
        if (!f) f = ctx.api.issueRed('R19', { message: step.feedbackWrong, extra: extra });
        else f.extra = extra;
        ctx.api.refresh();
        ctx.api.showRed(f, {
          extraHtml: '<div class="small muted" style="margin-top:6px">Cần: kim → hộp vật sắc nhọn · bơm tiêm/gạc/vỏ chai → túi rác · rửa tay · HA 110/70 · mạch 86 · nhiệt 37,0 °C.</div>',
          onClose: function () { ctx.api.complete(); }
        });
        return true;
      }
      return false;
    }
  };
})();
