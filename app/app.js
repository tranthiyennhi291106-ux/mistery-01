/* NPSim – app.js: shell M1 + điều phối Chặng 1 (8 bước, cờ vàng/cờ đỏ, tổng kết tạm tính) */
(function () {
  'use strict';
  var U = window.NPSimUI, E = window.NPSimEngine, S = window.NPSimSteps;
  var content = window.NPSIM_CONTENT;
  var esc = U.esc;
  var SESSION_KEY = 'npsim.m1.session.v' + content.version;
  var JOURNAL_KEY = 'npsim.journal.v1';

  var topbarEl, viewEl, disclaimerEl;
  var state = null;
  var lastKey = '';

  // ------------------------------------------------------------------ utils
  function steps() { return content.challenge1.steps; }
  function currentStep() { return steps()[state.stepIndex]; }
  function chartRow(k, v) {
    return '<div class="chart-row"><span class="k">' + esc(k) + '</span><span class="v">' + esc(v) + '</span></div>';
  }

  // ------------------------------------------------------------------ state
  function newSession(screen) {
    var s = E.createState(content);
    s.screen = screen || 'briefing';
    s.startedAt = new Date().toISOString();
    return s;
  }

  function commit() {
    if (state.screen === 'briefing') E.clearSession(SESSION_KEY);
    else E.saveSession(SESSION_KEY, state);
    render();
  }

  function advanceStep() {
    var step = currentStep();
    // an toàn: không để cờ vàng "open" nào treo lơ lửng khi qua bước
    state.flags.forEach(function (f) { if (f.kind === 'yellow' && f.status === 'open' && f.stepId === step.id) f.status = 'kept'; });
    state.completed[step.id] = true;
    state.stepIndex += 1;
    if (state.stepIndex >= steps().length) enterSummary();
    else commit();
  }

  function enterSummary() {
    state.screen = 'summary';
    if (!state.recorded) {
      var ev = E.evaluate(state, content);
      E.recordJournal(JOURNAL_KEY, {
        at: new Date().toISOString(), score: ev.score, maxPoints: ev.maxPoints, percent: ev.percent,
        status: ev.status, yellow: ev.yellowCount, yellowResolved: ev.yellowResolved, yellowKept: ev.yellowKept,
        red: ev.redCount, flags: state.flags.map(function (f) { return f.id + ':' + f.status; })
      });
      state.recorded = true;
    }
    commit();
  }

  function restartChallenge() {
    state = newSession('step');
    commit();
    if (viewEl) viewEl.scrollTop = 0;
  }

  function goHome() {
    state = newSession('briefing');
    commit();
    if (viewEl) viewEl.scrollTop = 0;
  }

  // ------------------------------------------------------------------ red flags
  function showRed(flag, opts) {
    opts = opts || {};
    var extraHtml = (flag.extra ? '<div class="inline-msg is-red" style="margin-top:8px"><span><b>Chi tiết:</b>&nbsp;' + esc(flag.extra) + '</span></div>' : '') + (opts.extraHtml || '');
    U.openModal({
      kind: 'red', ico: '✗',
      title: 'Cờ đỏ ' + flag.id + ' · ' + flag.short,
      bodyHtml: '<p>' + esc(flag.message) + '</p>' + extraHtml,
      note: 'Cờ đỏ không trừ điểm nhưng được giữ tới cuối màn: chỉ cần ≥ 1 cờ đỏ là RỚT, bất kể điểm số. Bạn không được sửa cờ đỏ.',
      onClose: opts.onClose,
      buttons: [{ label: 'Đã hiểu – tiếp tục', variant: 'btn-danger' }]
    });
  }

  function showRedSequence(ids, done) {
    var queue = ids.slice();
    function next() {
      if (!queue.length) { if (done) done(); return; }
      var id = queue.shift();
      var flag = E.findFlag(state, id);
      if (!flag) { next(); return; }
      showRed(flag, { onClose: next });
    }
    next();
  }

  // ------------------------------------------------------------------ api cho các bước
  var api = {
    stepState: function (id) {
      if (!state.steps[id]) state.steps[id] = {};
      return state.steps[id];
    },
    refresh: function () { commit(); },
    complete: function (msg) {
      if (msg) U.toast(msg, 'ok');
      advanceStep();
      if (viewEl) viewEl.scrollTop = 0;
    },
    issueRed: function (id, opts) { return E.issueFlag(state, content, id, opts); },
    issueYellow: function (id, opts) { return E.issueFlag(state, content, id, opts); },
    resolveYellow: function (id, via) { return E.resolveYellow(state, content, id, via); },
    keepYellow: function (id, via) { return E.keepYellow(state, content, id, via); },
    flag: function (id) { return E.findFlag(state, id); },
    showRed: showRed,
    showRedSequence: showRedSequence
  };

  function ctxFor(step) {
    return { state: state, step: step, content: content, api: api };
  }

  // ------------------------------------------------------------------ topbar
  function renderTopbar() {
    var ev = E.evaluate(state, content);
    var cur = E.score(state, content);
    var inSummary = state.screen === 'summary';
    var phases = content.phases;
    var sep = '<span class="sep" aria-hidden="true">›</span>';
    var pills = phases.map(function (p) {
      var cls = 'step-pill', dot = String(p.order), label = p.name;
      if (p.id === 'P1') {
        if (inSummary) { cls += ' is-done'; dot = '✓'; }
        else if (state.screen === 'step') cls += ' is-current';
        else cls += ' is-todo';
      } else if (p.id === 'P5') {
        cls += inSummary ? ' is-current' : ' is-todo';
      } else {
        cls += ' is-todo';
      }
      return '<span class="' + cls + '" title="' + esc(label) + '"><span class="dot">' + dot + '</span><span class="sp-label">' + esc(label) + '</span></span>';
    }).join(sep);

    var shown = state.screen === 'briefing' ? 0 : cur;
    topbarEl.innerHTML =
      '<div class="brand"><div class="brand-logo" aria-hidden="true">NP</div><div class="brand-name">NPSim <span class="brand-sub">· Truyền máu</span></div></div>' +
      '<nav class="stepper" aria-label="Tiến độ 5 chặng">' + pills + '</nav>' +
      '<div class="topbar-right">' +
        '<span class="tpl-chip" title="Chế độ chơi của MVP: Luyện tập (có gợi ý, được làm lại)">Luyện tập</span>' +
        '<button type="button" class="score-pill" data-action="open-score" title="Xem cách tính điểm tạm" aria-label="Điểm tạm ' + shown + ' trên ' + state.maxPoints + '">Điểm tạm: <b>' + shown + '/' + state.maxPoints + '</b></button>' +
        '<button type="button" class="flag-counter ' + (ev.yellowCount ? 'is-yellow' : 'is-zero') + '" data-action="open-flags" aria-label="Cờ vàng: ' + ev.yellowCount + '" title="Cờ vàng: ' + ev.yellowCount + ' · lỗi trừ điểm">' + U.FLAG_SVG + '<span>' + ev.yellowCount + '</span></button>' +
        '<button type="button" class="flag-counter ' + (ev.redCount ? 'is-red' : 'is-zero') + '" data-action="open-flags" aria-label="Cờ đỏ: ' + ev.redCount + '" title="Cờ đỏ: ' + ev.redCount + ' · lỗi điểm liệt">' + U.FLAG_SVG + '<span>' + ev.redCount + '</span></button>' +
        '<button type="button" class="icon-btn" data-action="open-help" aria-label="Trợ giúp – gợi ý bước hiện tại" title="Trợ giúp – gợi ý bước hiện tại"><b aria-hidden="true">?</b><span class="ib-label">Trợ giúp</span></button>' +
        '<button type="button" class="icon-btn" data-action="open-pause" aria-label="Tạm dừng" title="Tạm dừng (Esc)"><span aria-hidden="true">❚❚</span><span class="ib-label">Tạm dừng</span></button>' +
      '</div>';
  }

  // ------------------------------------------------------------------ briefing
  function briefingHtml() {
    var b = content.challenge1.briefing;
    var cd = content.caseData, p = cd.patient;
    var facts = b.facts.map(function (f) {
      return '<div class="fact"><span class="fact-label">' + esc(f.label) + '</span><span class="fact-value">' + esc(f.value) + '</span></div>';
    }).join('');
    return '<div class="briefing">' +
      '<section class="sheet briefing-main">' +
        '<div class="eyebrow">Chặng 1 / 5 · Nhận định – bước mở đầu vòng ADPIE thu nhỏ</div>' +
        '<h1>' + esc(b.heading) + '</h1>' +
        '<p class="briefing-intro">' + esc(b.intro) + '</p>' +
        '<div class="facts">' + facts + '</div>' +
        '<div class="flag-legend">' +
          '<div class="legend-item is-yellow">' + U.FLAG_SVG + '<div><b>Cờ vàng – lỗi trừ điểm</b><span>Khi mắc lỗi: cắm cờ + nêu lỗi + mở 1 cơ hội sửa. Đã sửa hay chưa sửa đều −1 điểm/cờ; chưa sửa thì cờ giữ tới cuối màn.</span></div></div>' +
          '<div class="legend-item is-red">' + U.FLAG_SVG + '<div><b>Cờ đỏ – lỗi điểm liệt</b><span>Cảnh báo + chỉ rõ lỗi cụ thể, không trừ điểm, không sửa. Cuối màn chỉ cần ≥ 1 cờ đỏ là RỚT.</span></div></div>' +
        '</div>' +
        '<div class="row wrap">' +
          '<button type="button" class="btn btn-primary" data-action="start">' + esc(b.startCta) + ' →</button>' +
        '</div>' +
        '<p class="small muted" style="margin-top:6px">Một lượt khoảng 10–15 phút · Điểm và xếp loại tạm tính [ĐX], sẽ cân chỉnh khi chơi thử M1.</p>' +
      '</section>' +
      '<aside class="briefing-side">' +
        '<div class="sheet chart-card">' +
          '<div class="chart-card-head"><span class="eyebrow">Hồ sơ bệnh án · hư cấu</span><span class="pending-chip">CA CHUẨN [ĐX]</span></div>' +
          '<div class="chart-body">' +
            chartRow('Người bệnh', p.name + ' · ' + p.sex) +
            chartRow('Sinh', p.dob + ' (tuổi dương ' + p.ageDuong + ' · tuổi âm ' + p.ageAm + ')') +
            chartRow('Nghề nghiệp', p.job) +
            chartRow('Địa chỉ', p.address) +
            chartRow('Phòng / giường', p.room + ' · giường ' + p.bed) +
            chartRow('Mã người bệnh', p.idCode) +
            chartRow('Lí do vào viện', cd.history.reason + ' → ' + cd.history.diagnosis) +
            chartRow('Tiền sử', cd.history.personalHistory) +
            chartRow('Thể trạng', p.weightKg + ' kg · ' + p.heightCm + ' cm') +
          '</div>' +
          '<div class="wristband-mini"><b>Vòng đeo tay định danh</b>' + esc(p.wristband) + '</div>' +
        '</div>' +
        '<div class="sheet order-mini">' +
          '<div class="panel-title"><span class="num">Y</span>Y lệnh truyền máu<span class="pending-chip" style="margin-left:auto">GIẢ ĐỊNH [ĐX]</span></div>' +
          '<p style="font-size:14px">' + esc(cd.order.text) + '</p>' +
          '<p class="mono small muted" style="margin-top:6px">' + esc(cd.order.startTime) + ' · ' + esc(cd.order.rateDropsPerMin + ' giọt/phút') + ' · ' + esc(cd.order.estimatedDuration) + '</p>' +
          '<p class="small muted" style="margin-top:4px">' + esc(cd.order.doctor) + ' · ' + esc(cd.order.monitoring) + '</p>' +
        '</div>' +
      '</aside>' +
    '</div>';
  }

  // ------------------------------------------------------------------ step view
  function stepHtml() {
    var list = steps();
    var step = list[state.stepIndex];
    var def = S[step.id];
    var body = def ? def.render(ctxFor(step)) : '<div class="sheet">Bước này chưa được dựng trong bản M1.</div>';
    var rail = list.map(function (s, i) {
      var flags = state.flags.filter(function (f) { return f.stepId === s.id; });
      var hasRed = flags.some(function (f) { return f.kind === 'red'; });
      var hasYellow = flags.some(function (f) { return f.kind === 'yellow'; });
      var done = i < state.stepIndex || !!state.completed[s.id];
      var cls = 'rail-item' + (done ? ' is-done' : (i === state.stepIndex ? ' is-current' : '')) + (hasRed ? ' has-red' : (hasYellow ? ' has-yellow' : ''));
      var mark = hasRed ? '<span class="rail-mark red"></span>' : (hasYellow ? '<span class="rail-mark yellow"></span>' : '');
      var inner = done ? '✓' : String(s.order);
      return '<span class="' + cls + '" title="Bước ' + s.order + ': ' + esc(s.title) + '">' + inner + mark + '</span>' +
        (i < list.length - 1 ? '<span class="rail-line' + (i < state.stepIndex - 1 ? ' is-done' : '') + '"></span>' : '');
    }).join('');
    return '<div class="step-wrap">' +
      '<div class="step-rail" aria-label="Tiến độ 8 bước Chặng 1">' + rail + '<span class="rail-caption">Bước ' + step.order + '/' + list.length + ' · Chặng 1 – Xác định đúng người bệnh</span></div>' +
      '<header class="step-head">' +
        '<div><div class="eyebrow">Bước ' + step.order + ' / ' + list.length + ' · Chặng 1 – Nhận định</div><h1>' + esc(step.title) + '</h1><p class="step-goal">' + esc(step.goal) + '</p></div>' +
        '<div class="step-head-side"><span class="ref-chip" title="Nguồn nội dung">' + esc(step.sourceRef) + '</span></div>' +
      '</header>' +
      '<div class="step-body">' + body + '</div>' +
    '</div>';
  }

  // ------------------------------------------------------------------ summary
  function summaryHtml() {
    var ev = E.evaluate(state, content);
    var sm = content.challenge1.summary;
    var isDat = ev.status === 'DAT';
    var reason = ev.reasons.length ? ev.reasons.join(' · ') + '.' : 'Không có cờ đỏ và tỉ lệ điểm đạt ngưỡng ' + Math.round(state.threshold * 100) + '%.';
    var flagsHtml = state.flags.length
      ? '<ul class="flag-list">' + state.flags.map(U.flagCardHtml).join('') + '</ul>'
      : '<div class="inline-msg is-ok">✓ Không ghi nhận cờ nào – làm đúng trọn 8 bước.</div>';
    var journal = E.readJournal(JOURNAL_KEY);
    var pct = Math.max(0, Math.min(100, ev.percent));
    return '<div class="summary">' +
      '<div class="sheet result-card">' +
        '<div class="stamp-wrap">' +
          '<div class="eyebrow">' + esc(sm.title) + '</div>' +
          '<div class="stamp ' + (isDat ? 'is-dat' : 'is-rot') + '"><span class="st-word">' + (isDat ? '✓ ĐẠT' : '✗ RỚT') + '</span><span class="st-sub">Tạm tính · Chặng 1</span></div>' +
          '<p class="stamp-reason">' + esc(reason) + '</p>' +
        '</div>' +
        '<div>' +
          '<div class="score-big"><span class="num">' + ev.score + '</span><span class="of">/ ' + ev.maxPoints + ' điểm</span><span class="pct">' + ev.percent + '%</span></div>' +
          '<div class="bar' + (isDat ? '' : ' is-rot') + '"><i style="width:' + pct + '%"></i></div>' +
          '<div class="bar-meta"><span>Điểm = ' + ev.maxPoints + ' − ' + ev.yellowCount + ' cờ vàng (mỗi cờ −1) · cờ đỏ không trừ điểm</span><span>Ngưỡng đạt: ' + Math.round(state.threshold * 100) + '%</span></div>' +
          '<div class="stat-row">' +
            '<div class="stat-box ' + (ev.yellowCount ? 'is-yellow' : '') + '"><div class="sb-k">Cờ vàng</div><div class="sb-v">' + ev.yellowCount + '</div><div class="small muted">đã sửa ' + ev.yellowResolved + ' · chưa sửa ' + ev.yellowKept + '</div></div>' +
            '<div class="stat-box ' + (ev.redCount ? 'is-red' : 'is-ok') + '"><div class="sb-k">Cờ đỏ</div><div class="sb-v">' + ev.redCount + '</div><div class="small muted">' + (ev.redCount ? '→ RỚT cuối màn' : 'không có') + '</div></div>' +
            '<div class="stat-box is-ok"><div class="sb-k">Bước hoàn tất</div><div class="sb-v">' + Object.keys(state.completed).length + '/' + steps().length + '</div><div class="small muted">Chặng 1</div></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="sheet stack">' +
        '<div class="panel-title">Chi tiết cờ đã ghi trong lượt</div>' + flagsHtml +
        '<div class="summary-note">' + esc(sm.provisionalNote) + ' ' + esc(sm.nextNote) + '</div>' +
      '</div>' +
      '<div class="row between wrap">' +
        '<div class="summary-actions">' +
          '<button type="button" class="btn btn-primary" data-action="sum-restart">Làm lại Chặng 1</button>' +
          '<button type="button" class="btn btn-secondary" data-action="sum-home">Về màn mở đầu</button>' +
        '</div>' +
        '<span class="small muted">Sổ học tập trên máy: đã lưu ' + journal.length + ' lượt gần nhất (chỉ điểm & cờ, không dữ liệu cá nhân).</span>' +
      '</div>' +
    '</div>';
  }

  // ------------------------------------------------------------------ render
  function render() {
    renderTopbar();
    viewEl.className = 'view view-' + state.screen;
    var key = state.screen + ':' + state.stepIndex;
    var keepScroll = key === lastKey ? viewEl.scrollTop : 0;
    if (state.screen === 'briefing') viewEl.innerHTML = '<div class="view-inner">' + briefingHtml() + '</div>';
    else if (state.screen === 'step') viewEl.innerHTML = '<div class="view-inner">' + stepHtml() + '</div>';
    else viewEl.innerHTML = '<div class="view-inner">' + summaryHtml() + '</div>';
    viewEl.scrollTop = keepScroll;
    lastKey = key;
  }

  // ------------------------------------------------------------------ shell actions
  function openFlagsModal() {
    var ev = E.evaluate(state, content);
    var body;
    if (state.flags.length) {
      body = '<ul class="flag-list">' + state.flags.map(U.flagCardHtml).join('') + '</ul>';
    } else {
      body = '<div class="inline-msg is-ok">Chưa có cờ nào. Làm đúng từng bước để giữ trọn ' + state.maxPoints + ' điểm tạm.</div>';
    }
    U.openModal({
      kind: 'neutral', ico: '⚑', title: 'Cờ đã ghi trong lượt (🟡 ' + ev.yellowCount + ' · 🔴 ' + ev.redCount + ')',
      bodyHtml: body,
      note: 'Cờ vàng: −1 điểm/cờ (đã sửa hay chưa sửa); chưa sửa thì cờ treo tới cuối màn. Cờ đỏ: không trừ điểm, nhưng cuối màn ≥ 1 cờ đỏ → RỚT.',
      buttons: [{ label: 'Đóng', variant: 'btn-secondary' }]
    });
  }

  function openScoreModal() {
    var ev = E.evaluate(state, content);
    U.openModal({
      kind: 'neutral', ico: 'Σ', title: 'Điểm tạm – Chặng 1 (tạm tính)',
      bodyHtml: '<div>' +
        chartRow('Điểm tối đa (8 bước × 1 điểm)', String(state.maxPoints)) +
        chartRow('Cờ vàng đã sửa (mỗi cờ −1)', String(ev.yellowResolved)) +
        chartRow('Cờ vàng chưa sửa (mỗi cờ −1)', String(ev.yellowKept)) +
        chartRow('Cờ đỏ (mỗi cờ 0 điểm)', String(ev.redCount)) +
        chartRow('Điểm tạm hiện có', ev.score + '/' + state.maxPoints + ' (' + ev.percent + '%)') +
        chartRow('Xếp loại nếu dừng ở đây', ev.status === 'DAT' ? 'ĐẠT' : 'RỚT') +
        '</div>',
      note: 'Điểm tạm = điểm tối đa − số cờ vàng (mỗi cờ −1) − khoản trừ khác. Cờ đỏ không trừ điểm nhưng cuối màn có ≥ 1 cờ đỏ là RỚT; tỉ lệ < 80% cũng RỚT. Điểm chính thức chỉ chốt ở cuối màn (Chặng 5 – Kết quả). Các con số [ĐX] đang tạm tính, sẽ cân chỉnh khi chơi thử M1.',
      buttons: [{ label: 'Đóng', variant: 'btn-secondary' }]
    });
  }

  function openHelpModal() {
    var title = 'Trợ giúp', text = '';
    if (state.screen === 'step') {
      var step = currentStep();
      title = 'Trợ giúp · Bước ' + step.order + '/8 – ' + step.title;
      text = step.hint + ' (Nguồn: ' + step.sourceRef + ')';
    } else if (state.screen === 'briefing') {
      text = 'Chặng 1 gồm 8 bước: 1) Vệ sinh tay trước giao tiếp → 2) AIDET → 3) Định danh trực tiếp người bệnh → 4) Đối chiếu hồ sơ, phiếu truyền máu, y lệnh → 5) Kiểm tra túi máu → 6) Ghi thông tin lên túi máu → 7) Đọc kết quả test nhóm máu (trắc nghiệm 4 đáp án) → 8) Phiếu “5 đúng”.';
    } else {
      text = 'Xem lại danh sách cờ và bấm “Làm lại Chặng 1” để luyện lại từ đầu. Chặng 2–4 và Chặng 5 đầy đủ sẽ mở ở M2–M3.';
    }
    U.openModal({ kind: 'neutral', ico: '?', title: title, bodyHtml: '<p>' + esc(text) + '</p>', buttons: [{ label: 'Đóng', variant: 'btn-secondary' }] });
  }

  function openPauseModal() {
    U.openModal({
      kind: 'neutral', ico: '❚❚', title: 'Tạm dừng',
      bodyHtml: '<p>Tiến độ đang chơi được lưu tạm trên tab này (đóng tab vẫn còn nếu mở lại cùng phiên). Chế độ Luyện tập cho phép làm lại Chặng 1 bất cứ lúc nào.</p>',
      buttons: [
        { label: 'Làm lại từ đầu Chặng 1', variant: 'btn-secondary', onClick: restartChallenge },
        { label: 'Về màn mở đầu', variant: 'btn-secondary', onClick: goHome },
        { label: 'Tiếp tục', variant: 'btn-primary' }
      ]
    });
  }

  function handleShellAction(action) {
    if (action === 'open-flags') { openFlagsModal(); return true; }
    if (action === 'open-score') { openScoreModal(); return true; }
    if (action === 'open-help') { openHelpModal(); return true; }
    if (action === 'open-pause') { openPauseModal(); return true; }
    return false;
  }

  // ------------------------------------------------------------------ events
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el || el.disabled) return;
    var action = el.getAttribute('data-action');
    if (action === 'start') {
      state = newSession('step');
      commit();
      viewEl.scrollTop = 0;
      return;
    }
    if (action === 'sum-restart') { restartChallenge(); return; }
    if (action === 'sum-home') { goHome(); return; }
    if (handleShellAction(action)) return;
    if (state.screen === 'step') {
      var step = currentStep();
      var def = S[step.id];
      if (def && typeof def.action === 'function') def.action(action, el, ctxFor(step));
    }
  });

  function handleInput(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var field = t.getAttribute('data-step-input');
    if (!field || state.screen !== 'step') return;
    var step = currentStep();
    var def = S[step.id];
    if (def && typeof def.input === 'function') {
      def.input(field, t.value, ctxFor(step));
      E.saveSession(SESSION_KEY, state);
    }
  }
  document.addEventListener('input', handleInput);
  document.addEventListener('change', handleInput);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !U.isModalOpen() && state && state.screen === 'step') openPauseModal();
  });

  // ------------------------------------------------------------------ init
  function init() {
    topbarEl = document.getElementById('topbar');
    viewEl = document.getElementById('view');
    disclaimerEl = document.getElementById('disclaimer');
    disclaimerEl.textContent = 'ⓘ Dữ liệu hư cấu cho học tập – không thay thế thực hành lâm sàng có giám sát · Bản M1: Chặng 1/5 (Chặng 2–4 & Kết quả đầy đủ ở M2–M3)';

    var loaded = E.loadSession(SESSION_KEY, content);
    if (loaded && loaded.screen) {
      state = loaded;
      state.steps = state.steps || {}; state.completed = state.completed || {};
      if (!Array.isArray(state.flags)) state.flags = [];
      if (state.screen === 'step' && state.stepIndex >= steps().length) state.screen = 'summary';
    } else {
      state = newSession('briefing');
    }
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
