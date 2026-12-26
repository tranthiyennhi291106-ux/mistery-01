/* NPSim – app.js: shell đa chặng (v0.4)
   Một lượt gồm 4 chặng chơi (P1 → P2 → P3 → P4) rồi Chặng 5 – Kết quả.
   Trạng thái lưu sessionStorage (chỉ trong tab), Sổ học tập lưu localStorage (chỉ điểm & cờ). */
(function () {
  'use strict';
  var U = window.NPSimUI, E = window.NPSimEngine, S = window.NPSimSteps;
  var content = window.NPSIM_CONTENT;
  var esc = U.esc;
  var SESSION_KEY = 'npsim.session.v' + content.version;
  var JOURNAL_KEY = 'npsim.journal.v1';

  var topbarEl, viewEl, disclaimerEl;
  var state = null;
  var lastKey = '';

  // ------------------------------------------------------------------ utils
  function chapters() { return [content.challenge1, content.challenge2, content.challenge3, content.challenge4]; }
  function chapter() { return chapters()[state.challengeIndex]; }
  function steps() { return chapter().steps; }
  function currentStep() { return steps()[state.stepIndex]; }
  function phaseId() { return chapter().phaseId; }
  function chartRow(k, v) {
    return '<div class="chart-row"><span class="k">' + esc(k) + '</span><span class="v">' + esc(v) + '</span></div>';
  }
  function chapterBreakdown(ev, id) {
    var arr = (ev && ev.byChallenge) || [];
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }
  function breakdownIsRot(b, threshold) {
    if (!b) return false;
    if (b.red > 0) return true;
    return b.maxPoints > 0 && (b.score / b.maxPoints) + 1e-9 < threshold;
  }
  function pctText(v) { return String(v == null ? 0 : v).replace('.', ','); }

  // ------------------------------------------------------------------ state
  function newSession(screen) {
    var s = E.createState(content, { full: true });
    s.screen = screen || 'briefing';
    s.startedAt = new Date().toISOString();
    return s;
  }

  function commit() {
    if (state.screen === 'briefing') E.clearSession(SESSION_KEY);
    else E.saveSession(SESSION_KEY, state);
    render();
  }

  function afterEnterStep() {
    state.blocked = null;
    if (state.challengeIndex !== 3) return;
    var step = currentStep();
    if (!step) return;
    var missing = E.missingTools(state, content, step);
    if (missing.length) {
      state.blocked = {
        stepId: step.id,
        stepTitle: step.title,
        missing: missing.map(function (m) { return { id: m.id, text: m.text, need: m.need, have: m.have, optional: !!m.optional }; })
      };
    }
  }

  function enterSummary() {
    state.screen = 'summary';
    state.blocked = null;
    commit();
  }

  function enterIntro() {
    state.screen = 'intro';
    state.blocked = null;
    commit();
  }

  function enterResult() {
    state.screen = 'result';
    state.blocked = null;
    if (!state.recorded) {
      var ev = E.evaluate(state, content);
      E.recordJournal(JOURNAL_KEY, {
        at: new Date().toISOString(),
        mode: 'full',
        version: content.version,
        score: ev.score,
        maxPoints: ev.maxPoints,
        percent: ev.percent,
        status: ev.status,
        yellow: ev.yellowCount,
        yellowResolved: ev.yellowResolved,
        yellowKept: ev.yellowKept,
        red: ev.redCount,
        missing: ev.missingCount,
        byChallenge: (ev.byChallenge || []).map(function (b) { return { id: b.id, score: b.score, max: b.maxPoints, yellow: b.yellow, red: b.red }; }),
        flags: state.flags.map(function (f) { return f.id + ':' + f.status; })
      });
      state.recorded = true;
    }
    commit();
  }

  function advanceStep() {
    var step = currentStep();
    // an toàn: không để cờ vàng "open" nào treo khi qua bước
    state.flags.forEach(function (f) {
      if (f.kind === 'yellow' && f.status === 'open' && f.stepId === step.id) f.status = 'kept';
    });
    state.completed[step.id] = true;
    if (state.returnTo) {
      var rt = state.returnTo;
      state.returnTo = null;
      state.challengeIndex = rt.challengeIndex;
      state.stepIndex = rt.stepIndex;
      state.screen = 'step';
      afterEnterStep();
      commit();
      return;
    }
    var list = steps();
    if (state.stepIndex + 1 < list.length) {
      state.stepIndex += 1;
      state.screen = 'step';
      afterEnterStep();
      commit();
    } else {
      enterSummary();
    }
  }

  function startJourney() {
    state = newSession('step');
    afterEnterStep();
    commit();
    if (viewEl) viewEl.scrollTop = 0;
  }
  function restartJourney() { startJourney(); }
  function goHome() {
    state = newSession('briefing');
    commit();
    if (viewEl) viewEl.scrollTop = 0;
  }
  function nextChapter() {
    if (state.challengeIndex >= 3) return;
    state.challengeIndex += 1;
    state.stepIndex = 0;
    state.blocked = null;
    enterIntro();
    if (viewEl) viewEl.scrollTop = 0;
  }
  function startIntroChapter() {
    state.screen = 'step';
    state.stepIndex = 0;
    afterEnterStep();
    commit();
    if (viewEl) viewEl.scrollTop = 0;
  }
  function goFixTools() {
    if (!state.blocked) return;
    state.returnTo = { challengeIndex: state.challengeIndex, stepIndex: state.stepIndex };
    state.blocked = null;
    state.challengeIndex = 2;
    state.stepIndex = 2; // P3-03
    state.screen = 'step';
    commit();
    if (viewEl) viewEl.scrollTop = 0;
  }
  function lastStoppedStep() { return { challengeIndex: state.challengeIndex, stepIndex: state.stepIndex }; }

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
    var scr = state.screen;
    var sep = '<span class="sep" aria-hidden="true">›</span>';
    var pills = content.phases.map(function (p) {
      var cls = 'step-pill', dot = String(p.order);
      if (p.id === 'P5') {
        if (scr === 'result') { cls += ' is-current'; dot = '★'; }
        else cls += ' is-todo';
      } else {
        var idx = p.order - 1;
        if (idx < state.challengeIndex || scr === 'result') { cls += ' is-done'; dot = '✓'; }
        else if (idx === state.challengeIndex) {
          if (scr === 'briefing') cls += ' is-todo';
          else if (scr === 'summary') { cls += ' is-done'; dot = '✓'; }
          else cls += ' is-current';
        } else cls += ' is-todo';
      }
      return '<span class="' + cls + '" title="' + esc(p.name) + '"><span class="dot">' + dot + '</span><span class="sp-label">' + esc(p.name) + '</span></span>';
    }).join(sep);

    var scoreShown = scr === 'briefing' ? 0 : cur;
    var scoreLabel = scr === 'result' ? 'Điểm: ' : (scr === 'briefing' ? 'Điểm tạm: ' : 'Điểm tạm: ');
    topbarEl.innerHTML =
      '<div class="brand"><div class="brand-logo" aria-hidden="true">NP</div><div class="brand-name">NPSim <span class="brand-sub">· Truyền máu</span></div></div>' +
      '<nav class="stepper" aria-label="Tiến độ 5 chặng">' + pills + '</nav>' +
      '<div class="topbar-right">' +
        '<span class="tpl-chip" title="Chế độ chơi của MVP: Luyện tập (có gợi ý, được làm lại)">Luyện tập</span>' +
        '<button type="button" class="score-pill" data-action="open-score" title="Xem cách tính điểm" aria-label="' + scoreLabel + scoreShown + ' trên ' + state.maxPoints + '">' + scoreLabel + '<b>' + scoreShown + '/' + state.maxPoints + '</b></button>' +
        '<button type="button" class="flag-counter ' + (ev.yellowCount ? 'is-yellow' : 'is-zero') + '" data-action="open-flags" aria-label="Cờ vàng: ' + ev.yellowCount + '" title="Cờ vàng: ' + ev.yellowCount + ' · lỗi trừ điểm">' + U.FLAG_SVG + '<span>' + ev.yellowCount + '</span></button>' +
        '<button type="button" class="flag-counter ' + (ev.redCount ? 'is-red' : 'is-zero') + '" data-action="open-flags" aria-label="Cờ đỏ: ' + ev.redCount + '" title="Cờ đỏ: ' + ev.redCount + ' · lỗi điểm liệt">' + U.FLAG_SVG + '<span>' + ev.redCount + '</span></button>' +
        '<button type="button" class="icon-btn" data-action="open-help" aria-label="Trợ giúp – gợi ý bước hiện tại" title="Trợ giúp – gợi ý bước hiện tại"><b aria-hidden="true">?</b><span class="ib-label">Trợ giúp</span></button>' +
        '<button type="button" class="icon-btn" data-action="open-pause" aria-label="Tạm dừng" title="Tạm dừng (Esc)"><span aria-hidden="true">❚❚</span><span class="ib-label">Tạm dừng</span></button>' +
      '</div>';
  }

  // ------------------------------------------------------------------ briefing (màn mở đầu)
  function caseChartHtml() {
    var cd = content.caseData, p = cd.patient;
    return '<div class="sheet chart-card">' +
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
    '</div>';
  }
  function orderMiniHtml() {
    var cd = content.caseData;
    return '<div class="sheet order-mini">' +
      '<div class="panel-title"><span class="num">Y</span>Y lệnh truyền máu<span class="pending-chip" style="margin-left:auto">GIẢ ĐỊNH [ĐX]</span></div>' +
      '<p style="font-size:14px">' + esc(cd.order.text) + '</p>' +
      '<p class="mono small muted" style="margin-top:6px">' + esc(cd.order.startTime) + ' · ' + esc(cd.order.rateDropsPerMin + ' giọt/phút') + ' · ' + esc(cd.order.estimatedDuration) + '</p>' +
      '<p class="small muted" style="margin-top:4px">' + esc(cd.order.doctor) + ' · ' + esc(cd.order.monitoring) + '</p>' +
    '</div>';
  }

  function briefingHtml() {
    var h = content.home;
    var facts = h.facts.map(function (f) {
      return '<div class="fact"><span class="fact-label">' + esc(f.label) + '</span><span class="fact-value">' + esc(f.value) + '</span></div>';
    }).join('');
    var chCounts = [8, 4, 19, 23];
    var chapterLine = chapters().map(function (ch, i) {
      return '<span class="home-ch"><b>Chặng ' + (i + 1) + '</b> · ' + esc(ch.title.replace(/^Chặng \d+ · /, '')) + ' <em>' + chCounts[i] + ' đ</em></span>';
    }).join('');
    return '<div class="briefing">' +
      '<section class="sheet briefing-main">' +
        '<div class="eyebrow">' + esc(h.eyebrow) + '</div>' +
        '<h1>' + esc(h.heading) + '</h1>' +
        '<p class="briefing-intro">' + esc(h.intro) + '</p>' +
        '<div class="home-chapters" aria-label="Các chặng của lượt chơi">' + chapterLine + '</div>' +
        '<div class="facts">' + facts + '</div>' +
        '<div class="flag-legend">' +
          '<div class="legend-item is-yellow">' + U.FLAG_SVG + '<div><b>Cờ vàng – lỗi trừ điểm</b><span>Khi mắc lỗi: cắm cờ + nêu lỗi + mở 1 cơ hội sửa. Đã sửa hay chưa sửa đều −1 điểm/cờ; chưa sửa thì cờ giữ tới cuối màn.</span></div></div>' +
          '<div class="legend-item is-red">' + U.FLAG_SVG + '<div><b>Cờ đỏ – lỗi điểm liệt</b><span>Cảnh báo + chỉ rõ lỗi cụ thể, không trừ điểm, không sửa. Cuối màn chỉ cần ≥ 1 cờ đỏ là RỚT.</span></div></div>' +
        '</div>' +
        '<div class="row wrap">' +
          '<button type="button" class="btn btn-primary" data-action="start">' + esc(h.startCta) + ' →</button>' +
        '</div>' +
        '<p class="small muted" style="margin-top:6px">' + esc(h.note) + '</p>' +
      '</section>' +
      '<aside class="briefing-side">' +
        caseChartHtml() + orderMiniHtml() +
      '</aside>' +
    '</div>';
  }

  // ------------------------------------------------------------------ intro chặng 2–4
  function introHtml() {
    var ch = chapter();
    var b = ch.briefing;
    var bd = chapterBreakdown(E.evaluate(state, content), ch.phaseId);
    var maxPts = bd ? bd.maxPoints : 0;
    var facts = b.facts.map(function (f) {
      return '<div class="fact"><span class="fact-label">' + esc(f.label) + '</span><span class="fact-value">' + esc(f.value) + '</span></div>';
    }).join('');
    var stepList = ch.steps.map(function (s) {
      return '<li><span class="il-order">' + s.order + '</span><span class="il-title">' + esc(s.title) + '</span><span class="il-pts">' + (typeof s.points === 'number' ? s.points : 0) + ' đ</span></li>';
    }).join('');
    return '<div class="intro-wrap">' +
      '<section class="sheet intro-main">' +
        '<div class="eyebrow">Chặng ' + (state.challengeIndex + 1) + ' / 5 · ' + esc(ch.title) + '</div>' +
        '<h1>' + esc(b.heading) + '</h1>' +
        '<p class="briefing-intro">' + esc(b.intro) + '</p>' +
        '<div class="facts">' + facts + '</div>' +
        (b.note ? '<div class="inline-msg is-info">' + esc(b.note) + '</div>' : '') +
        '<div class="row between wrap">' +
          '<span class="small muted">Gồm <b>' + ch.steps.length + ' bước</b> · tối đa <b>' + maxPts + ' điểm</b> cho chặng này [ĐX].</span>' +
          '<button type="button" class="btn btn-primary" data-action="intro-start">Bắt đầu Chặng ' + (state.challengeIndex + 1) + ' →</button>' +
        '</div>' +
      '</section>' +
      '<aside class="sheet intro-steps">' +
        '<div class="panel-title"><span class="num">▤</span>Các bước của chặng</div>' +
        '<ol class="intro-step-list">' + stepList + '</ol>' +
      '</aside>' +
    '</div>';
  }

  // ------------------------------------------------------------------ step view
  function blockedHtml(step, blocked) {
    var items = blocked.missing.map(function (m) {
      return '<li><span class="bt-id">' + esc(m.id) + '</span><span class="bt-text">' + esc(m.text) + '</span>' +
        '<span class="bt-qty">cần ' + m.need + ' · đang có ' + m.have + (m.optional ? ' · tùy chọn' : '') + '</span></li>';
    }).join('');
    return '<div class="sheet blocked-panel" role="alert">' +
      '<div class="blocked-head"><span class="blocked-ico" aria-hidden="true">⛔</span><div>' +
        '<div class="eyebrow">Bước ' + step.order + ' bị chặn · thiếu dụng cụ trong mâm</div>' +
        '<h2>Thiếu dụng cụ: ' + esc(blocked.missing.map(function (m) { return m.id; }).join(', ')) + '</h2>' +
      '</div></div>' +
      '<p>Bước <b>' + esc(step.title) + '</b> cần các dụng cụ sau nhưng mâm dụng cụ Chặng 3 chưa có đủ:</p>' +
      '<ul class="blocked-list">' + items + '</ul>' +
      '<div class="inline-msg is-warn">⚠ Dụng cụ thiếu đã bị 0 điểm khi chốt mâm (mỗi dụng cụ −1 điểm [ĐX]). Bạn hãy quay lại Chặng 3 – bước 3 (P3-03) để lấy bổ sung, rồi trở lại bước này.</div>' +
      '<div class="blocked-step-hint"><b>Gợi ý cho bước:</b> ' + esc(step.hint) + '</div>' +
      '<div class="row wrap">' +
        '<button type="button" class="btn btn-primary" data-action="go-fix-tools">Quay lại Chặng 3 – lấy bổ sung dụng cụ →</button>' +
      '</div>' +
    '</div>';
  }

  function stepHtml() {
    var list = steps();
    var step = currentStep();
    var ch = chapter();
    var def = S[step.id];
    var blockedNow = state.blocked && state.blocked.stepId === step.id && state.challengeIndex === 3;
    var body = blockedNow
      ? blockedHtml(step, state.blocked)
      : (def ? def.render(ctxFor(step)) : '<div class="sheet">Bước này chưa được dựng.</div>');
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
    var returnBanner = '';
    if (state.returnTo && state.challengeIndex === 2 && step.id === 'P3-03') {
      var rt = state.returnTo;
      var backStep = content.challenge4.steps[rt.stepIndex];
      returnBanner = '<div class="return-banner" role="status"><b>↩ Chế độ quay lại Chặng 3:</b> lấy bổ sung dụng cụ còn thiếu rồi hoàn tất soạn mâm để trở lại Chặng 4 – bước ' +
        (backStep ? backStep.order + ' (' + backStep.id + ')' : '') + '.</div>';
    }
    return '<div class="step-wrap">' +
      '<div class="step-rail" aria-label="Tiến độ ' + list.length + ' bước ' + esc(ch.title) + '">' + rail + '<span class="rail-caption">Bước ' + step.order + '/' + list.length + ' · ' + esc(ch.title) + '</span></div>' +
      returnBanner +
      '<header class="step-head">' +
        '<div><div class="eyebrow">Bước ' + step.order + ' / ' + list.length + ' · ' + esc(ch.title) + '</div><h1>' + esc(step.title) + '</h1><p class="step-goal">' + esc(step.goal) + '</p></div>' +
        '<div class="step-head-side"><span class="ref-chip" title="Nguồn nội dung">' + esc(step.sourceRef) + '</span></div>' +
      '</header>' +
      '<div class="step-body">' + body + '</div>' +
    '</div>';
  }

  // ------------------------------------------------------------------ summary từng chặng
  function summaryHtml() {
    var ev = E.evaluate(state, content);
    var ch = chapter();
    var b = chapterBreakdown(ev, ch.phaseId);
    var isRot = breakdownIsRot(b, state.threshold);
    var isLast = state.challengeIndex >= 3;
    var pct = b ? Math.max(0, Math.min(100, b.percent)) : 0;
    var flagsHere = state.flags.filter(function (f) {
      return E.phaseOfStepId(f.stepId) === ch.phaseId;
    });
    var flagsAllHtml = state.flags.length
      ? '<ul class="flag-list">' + state.flags.map(U.flagCardHtml).join('') + '</ul>'
      : '<div class="inline-msg is-ok">✓ Chưa ghi nhận cờ nào trong lượt chơi.</div>';
    var missingHtml = '';
    if (ch.phaseId === 'P3' && state.tray && state.tray.submitted) {
      var miss = E.trayMissing(state, content);
      missingHtml = miss.length
        ? '<div class="inline-msg is-warn">⚠ Thiếu ' + miss.length + ' dụng cụ trong mâm: ' + esc(miss.map(function (m) { return m.id + ' (cần ' + m.need + ', có ' + m.have + ')'; }).join(', ')) + '. Mỗi dụng cụ thiếu trừ 1 điểm và có thể chặn bước Chặng 4 [ĐX].</div>'
        : '<div class="inline-msg is-ok">✓ Đã soạn đủ 18 dụng cụ thật trong mâm.</div>';
    }
    var nextInfo = '';
    if (!isLast) {
      var nxt = chapters()[state.challengeIndex + 1];
      nextInfo = '<div class="summary-next"><div class="eyebrow">Chặng kế tiếp</div><b>' + esc(nxt.briefing.heading) + '</b><p>' + esc(nxt.briefing.intro) + '</p></div>';
    } else {
      nextInfo = '<div class="summary-next"><div class="eyebrow">Bước cuối</div><b>Chặng 5 – Kết quả</b><p>' + esc(content.result.intro) + '</p></div>';
    }
    var doneCount = Object.keys(state.completed).filter(function (id) { return E.phaseOfStepId(id) === ch.phaseId; }).length;
    return '<div class="summary">' +
      '<div class="sheet result-card">' +
        '<div class="stamp-wrap">' +
          '<div class="eyebrow">Chặng ' + (state.challengeIndex + 1) + ' / 4 · ' + esc(ch.title) + ' · Tạm tính</div>' +
          '<div class="stamp ' + (isRot ? 'is-rot' : 'is-dat') + '"><span class="st-word">' + (isRot ? '✗ RỚT' : '✓ ĐẠT') + '</span><span class="st-sub">Tạm tính · ' + esc(ch.phaseId) + '</span></div>' +
          '<p class="stamp-reason">' + (isRot
            ? (b.red > 0 ? 'Có ' + b.red + ' cờ đỏ trong chặng → tạm tính RỚT.' : 'Tỉ lệ điểm riêng chặng ' + pctText(b.percent) + '% dưới ngưỡng ' + Math.round(state.threshold * 100) + '%.') 
            : 'Không có cờ đỏ và tỉ lệ điểm riêng chặng đạt ngưỡng ' + Math.round(state.threshold * 100) + '%.') +
          ' Xếp loại chính thức tính trên tổng 4 chặng ở Chặng 5.</p>' +
        '</div>' +
        '<div>' +
          '<div class="score-big"><span class="num">' + (b ? b.score : 0) + '</span><span class="of">/ ' + (b ? b.maxPoints : 0) + ' điểm</span><span class="pct">' + pctText(pct) + '%</span></div>' +
          '<div class="bar' + (isRot ? ' is-rot' : '') + '"><i style="width:' + pct + '%"></i></div>' +
          '<div class="bar-meta"><span>' + esc((b && b.rule) || '') + '</span><span>Ngưỡng đạt: ' + Math.round(state.threshold * 100) + '%</span></div>' +
          '<div class="stat-row">' +
            '<div class="stat-box ' + ((b ? b.yellow : 0) ? 'is-yellow' : '') + '"><div class="sb-k">Cờ vàng chặng</div><div class="sb-v">' + (b ? b.yellow : 0) + '</div><div class="small muted">đã sửa ' + (b ? b.yellowResolved : 0) + ' · chưa sửa ' + (b ? b.yellowKept : 0) + '</div></div>' +
            '<div class="stat-box ' + ((b ? b.red : 0) ? 'is-red' : 'is-ok') + '"><div class="sb-k">Cờ đỏ chặng</div><div class="sb-v">' + (b ? b.red : 0) + '</div><div class="small muted">' + ((b && b.red) ? '→ RỚT cuối màn' : 'không có') + '</div></div>' +
            '<div class="stat-box is-ok"><div class="sb-k">Bước hoàn tất</div><div class="sb-v">' + doneCount + '/' + steps().length + '</div><div class="small muted">' + esc(ch.phaseId) + '</div></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="sheet stack">' +
        '<div class="panel-title">Chi tiết cờ trong chặng này</div>' +
        (flagsHere.length ? '<ul class="flag-list">' + flagsHere.map(U.flagCardHtml).join('') + '</ul>' : '<div class="inline-msg is-ok">✓ Chặng này chưa có cờ nào.</div>') +
        missingHtml +
        nextInfo +
        '<details class="flags-details"><summary>Toàn bộ cờ đã ghi trong lượt (' + state.flags.length + ')</summary>' + flagsAllHtml + '</details>' +
      '</div>' +
      '<div class="row between wrap">' +
        '<div class="summary-actions">' +
          (isLast
            ? '<button type="button" class="btn btn-primary" data-action="sum-result">Xem kết quả Chặng 5 →</button>'
            : '<button type="button" class="btn btn-primary" data-action="sum-next">Tiếp tục: Chặng ' + (state.challengeIndex + 2) + ' →</button>') +
          '<button type="button" class="btn btn-secondary" data-action="sum-restart">Làm lại từ đầu</button>' +
          '<button type="button" class="btn btn-ghost" data-action="sum-home">Về màn mở đầu</button>' +
        '</div>' +
        '<span class="small muted">Đã lưu Sổ học tập ' + E.readJournal(JOURNAL_KEY).length + ' lượt (chỉ điểm & cờ).</span>' +
      '</div>' +
    '</div>';
  }

  // ------------------------------------------------------------------ result (Chặng 5)
  function resultHtml() {
    var ev = E.evaluate(state, content);
    var r = content.result;
    var isDat = ev.status === 'DAT';
    var reasons = ev.reasons.length
      ? ev.reasons.join(' · ') + '.'
      : 'Không có cờ đỏ và tỉ lệ điểm đạt ngưỡng ' + Math.round(state.threshold * 100) + '%.';
    var pct = Math.max(0, Math.min(100, ev.percent));
    var rows = (ev.byChallenge || []).map(function (b) {
      var rot = breakdownIsRot(b, state.threshold);
      return '<tr class="' + (rot ? 'is-rot' : '') + '">' +
        '<td><b>' + esc(b.id) + '</b><div class="small muted">' + esc(b.label) + '</div></td>' +
        '<td class="num-cell">' + b.score + '/' + b.maxPoints + '</td>' +
        '<td class="num-cell">' + pctText(b.percent) + '%</td>' +
        '<td class="num-cell">' + b.yellow + ' <span class="small muted">(sửa ' + b.yellowResolved + ' · giữ ' + b.yellowKept + ')</span></td>' +
        '<td class="num-cell">' + b.red + '</td>' +
        '<td class="num-cell">' + (b.id === 'P3' ? (ev.missingCount || 0) : '—') + '</td>' +
        '<td><span class="mini-stamp ' + (rot ? 'is-rot' : 'is-dat') + '">' + (rot ? 'RỚT' : 'ĐẠT') + '</span></td>' +
      '</tr>';
    }).join('');
    var flagsHtml = state.flags.length
      ? '<ul class="flag-list">' + state.flags.map(U.flagCardHtml).join('') + '</ul>'
      : '<div class="inline-msg is-ok">✓ Không có cờ vàng hay cờ đỏ nào – trọn vẹn 4 chặng!</div>';
    var missingHtml = '';
    if (ev.missingCount) {
      missingHtml = '<div class="inline-msg is-warn">⚠ <b>Dụng cụ còn thiếu trong mâm (' + ev.missingCount + '):</b> ' +
        esc(ev.missingTools.map(function (m) { return m.id + ' – ' + m.text + ' (cần ' + m.need + ', có ' + m.have + ')'; }).join('; ')) +
        '. Đã trừ ' + ev.trayDeduction + ' điểm [ĐX].</div>';
    }
    var affected = (ev.byChallenge || []).filter(function (b) {
      return b.red > 0 || b.yellow > 0 || (b.id === 'P3' && ev.missingCount > 0) || (b.maxPoints > 0 && b.score < b.maxPoints);
    });
    var hintsHtml = affected.length
      ? '<ul class="hint-list">' + affected.map(function (b) {
          var hint = (r.reviewHints && r.reviewHints[b.id]) || '';
          return '<li><span class="hl-id">' + esc(b.id) + '</span><div><b>' + esc(b.label) + '</b><p>' + esc(hint) + '</p></div></li>';
        }).join('') + '</ul>'
      : '<div class="inline-msg is-ok">✓ Không có chặng nào cần ôn tập lại – tất cả các chặng đều đạt điểm tối đa.</div>';
    var reflectHtml = (r.reflections || []).map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('');
    var journalCount = E.readJournal(JOURNAL_KEY).length;
    return '<div class="result-wrap">' +
      '<div class="sheet result-hero ' + (isDat ? 'is-dat' : 'is-rot') + '">' +
        '<div class="stamp-wrap">' +
          '<div class="eyebrow">Chặng 5 / 5 · ' + esc(r.heading) + ' · ' + esc(r.subtitle) + '</div>' +
          '<div class="stamp ' + (isDat ? 'is-dat' : 'is-rot') + '"><span class="st-word">' + (isDat ? '✓ ĐẠT' : '✗ RỚT') + '</span><span class="st-sub">' + esc(r.statusLabels[ev.status]) + ' · Kết quả chính thức</span></div>' +
          '<p class="stamp-reason"><b>' + esc(reasons) + '</b> ' + esc(r.statusNotes[ev.status]) + '</p>' +
        '</div>' +
        '<div>' +
          '<div class="score-big"><span class="num">' + ev.score + '</span><span class="of">/ ' + ev.maxPoints + ' điểm</span><span class="pct">' + pctText(ev.percent) + '%</span></div>' +
          '<div class="bar' + (isDat ? '' : ' is-rot') + '"><i style="width:' + pct + '%"></i></div>' +
          '<div class="bar-meta"><span>' + esc(r.scoreNote) + '</span><span>Ngưỡng đạt: ' + Math.round(state.threshold * 100) + '%</span></div>' +
          '<div class="stat-row stat-row-5">' +
            '<div class="stat-box ' + (ev.yellowCount ? 'is-yellow' : '') + '"><div class="sb-k">Cờ vàng</div><div class="sb-v">' + ev.yellowCount + '</div><div class="small muted">−' + ev.yellowDeduction + ' đ · sửa ' + ev.yellowResolved + ' · giữ ' + ev.yellowKept + '</div></div>' +
            '<div class="stat-box ' + (ev.redCount ? 'is-red' : 'is-ok') + '"><div class="sb-k">Cờ đỏ</div><div class="sb-v">' + ev.redCount + '</div><div class="small muted">' + (ev.redCount ? '→ RỚT' : 'không có') + '</div></div>' +
            '<div class="stat-box ' + (ev.missingCount ? 'is-yellow' : 'is-ok') + '"><div class="sb-k">Dụng cụ thiếu</div><div class="sb-v">' + ev.missingCount + '</div><div class="small muted">−' + ev.trayDeduction + ' đ</div></div>' +
            '<div class="stat-box is-ok"><div class="sb-k">Tỉ lệ đạt</div><div class="sb-v">' + pctText(ev.percent) + '%</div><div class="small muted">' + ev.score + '/' + ev.maxPoints + ' điểm</div></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="result-grid">' +
        '<section class="sheet stack">' +
          '<div class="panel-title"><span class="num">Σ</span>Điểm theo từng chặng</div>' +
          '<div class="table-scroll"><table class="doc-table result-table"><thead><tr><th>Chặng</th><th>Điểm</th><th>Tỉ lệ</th><th>Cờ vàng</th><th>Cờ đỏ</th><th>Thiếu ĐC</th><th>Xếp loại chặng</th></tr></thead>' +
          '<tbody>' + rows + '</tbody>' +
          '<tfoot><tr><td><b>Tổng</b></td><td class="num-cell"><b>' + ev.score + '/' + ev.maxPoints + '</b></td><td class="num-cell"><b>' + pctText(ev.percent) + '%</b></td><td class="num-cell"><b>' + ev.yellowCount + '</b></td><td class="num-cell"><b>' + ev.redCount + '</b></td><td class="num-cell"><b>' + ev.missingCount + '</b></td><td><span class="mini-stamp ' + (isDat ? 'is-dat' : 'is-rot') + '">' + esc(r.statusLabels[ev.status]) + '</span></td></tr></tfoot></table></div>' +
          '<p class="small muted">Xếp loại từng chặng chỉ để tham khảo; xếp loại chính thức dựa trên tổng điểm, ngưỡng 80% và số cờ đỏ của cả lượt.</p>' +
          missingHtml +
          '<div class="panel-title" style="margin-top:6px">Ghi nhận & cờ trong lượt</div>' +
          flagsHtml +
        '</section>' +
        '<div class="stack">' +
          '<section class="sheet stack">' +
            '<div class="panel-title"><span class="num">↺</span>Gợi ý ôn tập theo chặng</div>' +
            hintsHtml +
          '</section>' +
          '<section class="sheet stack">' +
            '<div class="panel-title"><span class="num">✎</span>Câu hỏi suy ngẫm</div>' +
            '<ol class="reflect-list">' + reflectHtml + '</ol>' +
            '<p class="small muted">Tự suy ngẫm – không lưu nội dung trả lời, không thu thập dữ liệu cá nhân.</p>' +
          '</section>' +
        '</div>' +
      '</div>' +
      '<div class="sheet result-note">' +
        '<div class="inline-msg is-info"><b>Lưu ý dữ liệu:</b> ' + esc(r.pendingNote) + '</div>' +
        '<div class="row between wrap">' +
          '<div class="summary-actions">' +
            '<button type="button" class="btn btn-primary" data-action="result-restart">' + esc(r.restartLabel) + '</button>' +
            '<button type="button" class="btn btn-secondary" data-action="result-home">' + esc(r.homeLabel) + '</button>' +
          '</div>' +
          '<span class="small muted">Sổ học tập trên máy: đã lưu ' + journalCount + ' lượt gần nhất (chỉ điểm & cờ, không dữ liệu cá nhân).</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ------------------------------------------------------------------ render
  function render() {
    renderTopbar();
    var scr = state.screen;
    viewEl.className = 'view view-' + scr;
    var key = scr + ':' + state.challengeIndex + ':' + state.stepIndex + ':' + (state.blocked ? state.blocked.stepId : '');
    var keepScroll = key === lastKey ? viewEl.scrollTop : 0;
    var inner;
    if (scr === 'briefing') inner = briefingHtml();
    else if (scr === 'intro') inner = introHtml();
    else if (scr === 'step') inner = stepHtml();
    else if (scr === 'summary') inner = summaryHtml();
    else inner = resultHtml();
    viewEl.innerHTML = '<div class="view-inner">' + inner + '</div>';
    viewEl.scrollTop = keepScroll;
    lastKey = key;
  }

  // ------------------------------------------------------------------ shell modals
  function openFlagsModal() {
    var ev = E.evaluate(state, content);
    var body;
    if (state.flags.length) {
      body = '<ul class="flag-list">' + state.flags.map(U.flagCardHtml).join('') + '</ul>';
    } else {
      body = '<div class="inline-msg is-ok">Chưa có cờ nào. Làm đúng từng bước để giữ trọn ' + state.maxPoints + ' điểm.</div>';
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
    var rows = (ev.byChallenge || []).map(function (b) {
      return chartRow('Chặng ' + b.id + ' (' + b.maxPoints + ' đ)', b.score + '/' + b.maxPoints + ' · vàng ' + b.yellow + ' · đỏ ' + b.red + (b.id === 'P3' ? ' · thiếu ' + (ev.missingCount || 0) : ''));
    }).join('');
    U.openModal({
      kind: 'neutral', ico: 'Σ', title: 'Cách tính điểm – tổng ' + ev.maxPoints + ' điểm [ĐX]',
      bodyHtml: '<div>' +
        rows +
        chartRow('Tổng điểm hiện có', ev.score + '/' + ev.maxPoints + ' (' + pctText(ev.percent) + '%)') +
        chartRow('Cờ vàng (mỗi cờ −1)', ev.yellowCount + ' · đã sửa ' + ev.yellowResolved + ' · chưa sửa ' + ev.yellowKept) +
        chartRow('Cờ đỏ (mỗi cờ 0 điểm)', String(ev.redCount)) +
        chartRow('Dụng cụ thiếu trong mâm (−1/ dụng cụ)', String(ev.missingCount || 0)) +
        chartRow('Xếp loại nếu dừng ở đây', ev.status === 'DAT' ? 'ĐẠT' : 'RỚT') +
        '</div>',
      note: 'Điểm = 54 − cờ vàng (mỗi cờ −1) − dụng cụ thiếu trong mâm [ĐX]. Cờ đỏ không trừ điểm nhưng ≥ 1 cờ đỏ là RỚT; tỉ lệ < 80% cũng RỚT. Điểm chính thức chốt ở Chặng 5 – Kết quả. Các con số [ĐX] đang tạm tính, sẽ cân chỉnh khi chơi thử.',
      buttons: [{ label: 'Đóng', variant: 'btn-secondary' }]
    });
  }

  function openHelpModal() {
    var title = 'Trợ giúp', text = '';
    if (state.screen === 'step') {
      var step = currentStep(), list = steps();
      title = 'Trợ giúp · Bước ' + step.order + '/' + list.length + ' – ' + step.title;
      text = step.hint + ' (Nguồn: ' + step.sourceRef + ')';
      if (state.blocked && state.blocked.stepId === step.id) {
        text = 'Bước này đang bị chặn vì thiếu dụng cụ trong mâm: ' + state.blocked.missing.map(function (m) { return m.id; }).join(', ') + '. Hãy bấm “Quay lại Chặng 3 – lấy bổ sung dụng cụ”.';
      }
    } else if (state.screen === 'briefing') {
      text = 'Một lượt gồm 4 chặng: 1) Nhận định & 5 đúng (8 bước) → 2) Sinh hiệu (5 bước) → 3) Soạn mâm dụng cụ (3 bước) → 4) Kỹ thuật truyền máu (23 bước) → 5) Kết quả (tối đa 54 điểm [ĐX], ngưỡng 80%).';
    } else if (state.screen === 'intro' || state.screen === 'summary') {
      var ch = chapter();
      text = ch.title + ': ' + ch.steps.map(function (s) { return s.order + ') ' + s.title; }).join(' → ');
    } else {
      text = 'Chặng 5 tổng hợp điểm 4 chặng, danh sách cờ, dụng cụ thiếu, gợi ý ôn tập và câu hỏi suy ngẫm. Bấm “' + content.result.restartLabel + '” để luyện lại từ đầu.';
    }
    U.openModal({ kind: 'neutral', ico: '?', title: title, bodyHtml: '<p>' + esc(text) + '</p>', buttons: [{ label: 'Đóng', variant: 'btn-secondary' }] });
  }

  function openPauseModal() {
    U.openModal({
      kind: 'neutral', ico: '❚❚', title: 'Tạm dừng',
      bodyHtml: '<p>Tiến độ đang chơi được lưu tạm trên tab này. Chế độ Luyện tập cho phép làm lại từ đầu bất cứ lúc nào.</p>',
      buttons: [
        { label: 'Làm lại từ đầu', variant: 'btn-secondary', onClick: restartJourney },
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
    if (action === 'start') { startJourney(); return; }
    if (action === 'sum-restart' || action === 'result-restart') { restartJourney(); return; }
    if (action === 'sum-home' || action === 'result-home') { goHome(); return; }
    if (action === 'sum-next') { nextChapter(); return; }
    if (action === 'intro-start') { startIntroChapter(); return; }
    if (action === 'sum-result') { enterResult(); if (viewEl) viewEl.scrollTop = 0; return; }
    if (action === 'go-fix-tools') { goFixTools(); return; }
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
    disclaimerEl.textContent = 'ⓘ Dữ liệu hư cấu cho học tập – không thay thế thực hành lâm sàng có giám sát · Bản v0.4: 4 chặng + Chặng 5 Kết quả · Số liệu [ĐX] chờ Gói 2/3 & chơi thử';

    var loaded = E.loadSession(SESSION_KEY, content);
    if (loaded && loaded.screen) {
      state = loaded;
      state.steps = state.steps || {};
      state.completed = state.completed || {};
      if (!Array.isArray(state.flags)) state.flags = [];
      if (typeof state.challengeIndex !== 'number' || state.challengeIndex < 0 || state.challengeIndex > 3) state.challengeIndex = 0;
      if (state.mode !== 'full') {
        state.mode = 'full';
        state.maxPoints = content.scoring.maxPointsTotal || 54;
      }
      E.ensureTray(state);
      state.vitals = state.vitals || { bp: '', pulse: '', temp: '', saved: false };
      if (state.screen === 'step' && state.stepIndex >= steps().length) state.screen = 'summary';
      if (state.screen === 'briefing') state = newSession('briefing');
      else if (state.screen === 'step') afterEnterStep();
      E.saveSession(SESSION_KEY, state);
    } else {
      state = newSession('briefing');
    }
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
