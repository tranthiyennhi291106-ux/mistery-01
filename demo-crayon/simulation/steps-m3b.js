/* NPSim – steps-m3b.js: Chặng 4 – Kỹ thuật truyền máu (T13–T23)
   Góc kim 30–40°, garrot, tốc độ 20 giọt/phút, Oehlecker 20 ml – 8–10 giọt/phút,
   thứ tự thao tác và nội dung dặn dò là [ĐX] – chờ Gói 3 xác nhận. */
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
      return '<div class="two-col">' +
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
              '<text x="132" y="130" font-size="12" font-weight="700" fill="#0c6b68">' + st.angle + '°</text>' +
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
          hintHtml(step) +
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
        var txt = svg.querySelector('text');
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
  function procedureRender(step, state) {
    var st = state.steps[step.id] || (state.steps[step.id] = {});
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
  ['T14', 'T15', 'T17'].forEach(function (id) {
    S[id] = {
      render: function (ctx) { return procedureRender(ctx.step, ctx.state); },
      action: function (action, el, ctx) { return procedureAction(action, el, ctx); }
    };
  });

  // =====================================================================
  // T16 · Mở khóa dây truyền từ từ – Y16
  // =====================================================================
  S['T16'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var choice = null;
      step.choices.forEach(function (c) { if (c.id === (state.steps['T16'] && state.steps['T16'].choice)) choice = c; });
      var btns = step.choices.map(function (c, i) {
        return '<button type="button" class="mcq-opt" data-action="rate-pick" data-id="' + esc(c.id) + '">' +
          '<span class="mcq-key">' + String.fromCharCode(65 + i) + '</span><span class="mcq-text">' + esc(c.label) + '</span></button>';
      }).join('');
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 16 · Khóa dây truyền</div>' +
          '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
          '<div class="mcq-list" role="group">' + btns + '</div>' +
          yellowCard(state, step, 'Y16', { skipAction: 'rate-skip' }) +
          hintHtml(step) +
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
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      if (action === 'rate-pick') {
        var id = el.getAttribute('data-id');
        var opt = null;
        step.choices.forEach(function (c) { if (c.id === id) opt = c; });
        if (!opt) return true;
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
      var btns = step.options.map(function (o, i) {
        return '<button type="button" class="mcq-opt" data-action="glove-pick" data-id="' + esc(o.id) + '">' +
          '<span class="mcq-key">' + String.fromCharCode(65 + i) + '</span><span class="mcq-text">' + esc(o.label) + '</span></button>';
      }).join('');
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 18 · Sau khi cố định kim & dây truyền</div>' +
          '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
          '<div class="mcq-list" role="group">' + btns + '</div>' +
          yellowCard(state, step, 'Y17', { skipAction: 'glove-skip' }) +
          hintHtml(step) +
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
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      if (action === 'glove-pick') {
        var id = el.getAttribute('data-id');
        var opt = null;
        step.options.forEach(function (o) { if (o.id === id) opt = o; });
        if (!opt) return true;
        return yellowGate(ctx, 'Y17', !!opt.correct, { via: 'glove-remove', openToast: 'quên tháo găng hoặc tháo sai kỹ thuật' });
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
      return '<div class="two-col is-wide-right">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 19 · Theo dõi người bệnh trong 15 phút đầu</div>' +
          '<h2 class="sim-q">' + esc(step.title) + '</h2>' +
          '<div class="branch-list" role="radiogroup" aria-label="Chọn nhánh theo dõi">' + branchBtns + '</div>' +
          panel +
          (st.warn ? '<div class="inline-msg is-warn">⚠ ' + esc(st.warn) + '</div>' : '') +
          flagHtml +
          '<div class="row between wrap">' +
            '<span class="small muted">Bỏ qua theo dõi 15 phút đầu → cờ đỏ R17 (lỗi điểm liệt an toàn).</span>' +
            '<button type="button" class="btn btn-danger-ghost btn-sm" data-action="tm-skip">' + esc(step.trapLabel) + ' →</button>' +
          '</div>' +
          hintHtml(step) +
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
      return '<div class="two-col">' +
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
          hintHtml(step) +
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
  S['T21'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T21');
      st.selected = st.selected || {};
      var opts = step.options.map(function (o, i) {
        var on = !!st.selected[o.id];
        return '<button type="button" class="mcq-opt is-multi' + (on ? ' is-selected' : '') + '" data-action="adv-toggle" data-id="' + esc(o.id) + '" aria-pressed="' + on + '">' +
          '<span class="mcq-check">' + (on ? '✓' : '') + '</span><span class="mcq-text">' + esc(o.text) + '</span></button>';
      }).join('');
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 21 · Dặn dò người bệnh (nội dung [ĐX])</div>' +
          '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
          '<div class="mcq-list" role="group">' + opts + '</div>' +
          yellowCard(state, step, 'Y19', {
            skipAction: 'adv-skip',
            note: 'Cơ hội sửa (1 lần): chọn lại đúng 3 ý cần dặn dò rồi bấm “' + step.submitLabel + '”. Sai lần nữa hoặc bỏ qua → giữ cờ tới cuối màn (−1 điểm).'
          }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="adv-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
          hintHtml(step) +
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
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('T21');
      st.selected = st.selected || {};
      if (action === 'adv-toggle') {
        var id = el.getAttribute('data-id');
        st.selected[id] = !st.selected[id];
        ctx.api.refresh();
        return true;
      }
      if (action === 'adv-submit') {
        var correctIds = step.options.filter(function (o) { return o.correct; }).map(function (o) { return o.id; });
        var picked = Object.keys(st.selected).filter(function (k) { return st.selected[k]; });
        var ok = picked.length === correctIds.length && correctIds.every(function (cid) { return !!st.selected[cid]; });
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
      var cards = step.actions.map(function (a, i) {
        var on = !!st.done[a.id];
        return '<button type="button" class="comfort-card' + (on ? ' is-done' : '') + '" data-action="comf-toggle" data-id="' + esc(a.id) + '" aria-pressed="' + on + '">' +
          '<span class="comfort-ico">' + U.icon(i === 0 ? 'chat' : 'hands') + '</span>' +
          '<span class="comfort-main"><b>' + esc(a.label) + '</b><span>' + (on ? '✓ Đã thực hiện' : 'Bấm để thực hiện') + '</span></span></button>';
      }).join('');
      return '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 22 · Sau khi truyền máu xong</div>' +
          '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
          '<div class="comfort-grid">' + cards + '</div>' +
          '<div class="dialogue-bubble"><span class="db-who">Ông Trịnh Văn B (hư cấu)</span>“Cảm ơn điều dưỡng nhiều lắm.”</div>' +
          yellowCard(state, step, 'Y20', {
            skipAction: 'comf-skip',
            note: 'Cơ hội sửa (1 lần): thực hiện đủ 2 việc rồi bấm “' + step.submitLabel + '”. Thiếu lần nữa hoặc bỏ qua → giữ cờ vàng tới cuối màn (−1 điểm).'
          }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="comf-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
          hintHtml(step) +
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
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('T22');
      st.done = st.done || {};
      if (action === 'comf-toggle') {
        var id = el.getAttribute('data-id');
        st.done[id] = !st.done[id];
        ctx.api.refresh();
        return true;
      }
      if (action === 'comf-submit') {
        var ok = step.actions.every(function (a) { return !!st.done[a.id]; });
        return yellowGate(ctx, 'Y20', ok, { via: 'comfort-done', openToast: 'chưa báo việc đã xong hoặc chưa hỗ trợ tiện nghi' });
      }
      if (action === 'comf-skip') { return yellowSkip(ctx, 'Y20'); }
      return false;
    }
  };

  // =====================================================================
  // T23 · Thu dọn, phân loại rác, rửa tay, ghi phiếu theo dõi – R19
  // =====================================================================
  function cleanupIssues(step, st) {
    var issues = [];
    step.wasteItems.forEach(function (w) {
      var chosen = st.bins[w.id];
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
      st.bins = st.bins || {};
      st.chart = st.chart || {};
      var binLabels = {};
      step.bins.forEach(function (b) { binLabels[b.id] = b.label; });
      var wasteHtml = step.wasteItems.map(function (w) {
        var chosen = st.bins[w.id];
        var btns = step.bins.map(function (b) {
          var on = chosen === b.id;
          return '<button type="button" class="bin-btn' + (on ? ' is-on' : '') + (on && w.correct !== b.id ? ' is-wrong' : '') + (on && w.correct === b.id ? ' is-right' : '') + '" data-action="cl-bin" data-item="' + esc(w.id) + '" data-bin="' + esc(b.id) + '" aria-pressed="' + on + '">' +
            U.toolIcon(b.id === 'sharps' ? 'sharps' : 'trash') + '<span>' + esc(b.label) + '</span></button>';
        }).join('');
        return '<div class="waste-row"><div class="waste-main"><b>' + esc(w.label) + '</b>' +
          (chosen ? '<span class="waste-picked">→ ' + esc(binLabels[chosen] || chosen) + '</span>' : '<span class="waste-picked is-empty">chưa phân loại</span>') +
          '</div><div class="bin-row">' + btns + '</div></div>';
      }).join('');
      var chartHtml = step.chartFields.map(function (f) {
        return '<div class="field"><label for="f-' + f.id + '">' + esc(f.label) + '</label>' +
          '<input id="f-' + f.id + '" type="text" autocomplete="off" maxlength="20" data-step-input="' + f.id + '" placeholder="' + esc(f.placeholder || '') + '" value="' + esc(st.chart[f.id] || '') + '"></div>';
      }).join('');
      var f = flagOf(state, 'R19');
      var flagHtml = f ? U.flagCard(state, 'R19', { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' }) : '';
      return '<div class="two-col is-wide-right">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 23 · Thu dọn sau truyền máu</div>' +
          '<h2 class="sim-q">' + esc(step.goal) + '</h2>' +
          '<section class="clean-sec"><div class="panel-title"><span class="num">A</span>Phân loại rác đúng nơi (chọn nơi cho từng loại)</div>' +
            '<div class="waste-list">' + wasteHtml + '</div></section>' +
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
          hintHtml(step) +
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
      st.bins = st.bins || {};
      st.chart = st.chart || {};
      if (action === 'cl-bin') {
        st.bins[el.getAttribute('data-item')] = el.getAttribute('data-bin');
        ctx.api.refresh();
        return true;
      }
      if (action === 'cl-handwash') {
        st.handwash = true;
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
