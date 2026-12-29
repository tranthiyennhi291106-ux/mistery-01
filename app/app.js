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
  var practice = null;        // phiên luyện ngắn trong RAM: { items, idx, stepId, step, state, done, msg, gen }
  var practiceDone = {};      // stepId -> true (chỉ trong RAM, mất khi tải lại)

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

  function findStepDef(stepId) {
    var cs = chapters();
    for (var ci = 0; ci < cs.length; ci++) {
      var list = cs[ci].steps || [];
      for (var si = 0; si < list.length; si++) {
        if (list[si].id === stepId) return { chapterIndex: ci, chapter: cs[ci], step: list[si], index: si };
      }
    }
    return null;
  }
  function stepPoints(step) {
    if (!step) return 0;
    return typeof step.points === 'number' ? step.points : (/^P1-/.test(step.id) ? 1 : 0);
  }

  // ------------------------------------------------------------------ state
  function newSession(screen) {
    var s = E.createState(content, { full: true });
    s.screen = screen || 'briefing';
    s.startedAt = new Date().toISOString();
    s.blockedHistory = [];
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
      var hist = state.blockedHistory || (state.blockedHistory = []);
      var rec = { stepId: step.id, stepTitle: step.title, missing: state.blocked.missing };
      var found = false;
      for (var i = 0; i < hist.length; i++) {
        if (hist[i].stepId === step.id) { hist[i] = rec; found = true; break; }
      }
      if (!found) hist.push(rec);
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
      // Nếu đang quay lại từ P3-02, vẫn đi tiếp P3-03 để lấy đủ dụng cụ rồi mới trở lại Chặng 4.
      if (state.challengeIndex === 2 && step.id === 'P3-02' && state.stepIndex + 1 < steps().length) {
        state.stepIndex += 1;
        state.screen = 'step';
        afterEnterStep();
        commit();
        return;
      }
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
  function fixToolsStepIndex() {
    var tray = (content.tray && content.tray.items) || [];
    var byId = {};
    tray.forEach(function (it) { byId[it.id] = it; });
    var pick = 'P3-03';
    ((state.blocked && state.blocked.missing) || []).forEach(function (m) {
      var it = byId[m.id];
      if (it && it.pickStep === 'P3-02') pick = 'P3-02';
    });
    var list = (content.challenge3 && content.challenge3.steps) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === pick) return i;
    return Math.max(0, list.length - 1);
  }
  function goFixTools() {
    if (!state.blocked) return;
    state.returnTo = { challengeIndex: state.challengeIndex, stepIndex: state.stepIndex };
    state.blocked = null;
    state.challengeIndex = 2;
    state.stepIndex = fixToolsStepIndex();
    state.screen = 'step';
    commit();
    if (viewEl) viewEl.scrollTop = 0;
  }
  function lastStoppedStep() { return { challengeIndex: state.challengeIndex, stepIndex: state.stepIndex }; }

  // ------------------------------------------------------------------ red flags
  function showRedCore(flag, opts) {
    opts = opts || {};
    var isPractice = !!opts.practice;
    var extraHtml = (flag.extra ? '<div class="inline-msg is-red" style="margin-top:8px"><span><b>Chi tiết:</b>&nbsp;' + esc(flag.extra) + '</span></div>' : '') + (opts.extraHtml || '');
    var note = 'Cờ đỏ không trừ điểm nhưng được giữ tới cuối màn: chỉ cần ≥ 1 cờ đỏ là RỚT, bất kể điểm số. Bạn không được sửa cờ đỏ.';
    if (isPractice) note = 'Đang luyện ngắn – không tính điểm: cờ này chỉ ghi trong bản luyện, không ảnh hưởng lượt chính. ' + note;
    U.openModal({
      kind: 'red', ico: '✗',
      title: 'Cờ đỏ ' + flag.id + ' · ' + flag.short,
      bodyHtml: '<p>' + esc(flag.message) + '</p>' + extraHtml,
      note: note,
      onClose: opts.onClose,
      buttons: [{ label: 'Đã hiểu – tiếp tục', variant: 'btn-danger' }]
    });
  }

  function showRed(flag, opts) { showRedCore(flag, opts); }

  function showRedSequenceFor(st, ids, done, isPractice) {
    var queue = ids.slice();
    function next() {
      if (!queue.length) { if (done) done(); return; }
      var id = queue.shift();
      var flag = E.findFlag(st, id);
      if (!flag) { next(); return; }
      showRedCore(flag, isPractice ? { practice: true, onClose: next } : { onClose: next });
    }
    next();
  }

  function showRedSequence(ids, done) { showRedSequenceFor(state, ids, done, false); }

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

  // ------------------------------------------------------------------ luyện ngắn (Chặng 5)
  function practicePlan(ev) {
    var cs = chapters();
    var totalTools = ((content.tray && content.tray.items) || []).filter(function (it) { return !it.distractor; }).length;
    var good = [];
    cs.forEach(function (ch, ci) {
      var doneSteps = (ch.steps || []).filter(function (st) {
        if (st.id === 'P2-04' || stepPoints(st) <= 0 || !state.completed[st.id]) return false;
        return !state.flags.some(function (f) { return f.stepId === st.id; });
      }).map(function (st) { return { code: st.id, title: st.title, order: st.order }; });
      var extra = [];
      if (ch.phaseId === 'P3' && state.tray && state.tray.submitted && ev && ev.missingCount === 0) {
        extra.push({ code: 'P3', title: 'Dụng cụ soạn mâm', text: 'Đủ ' + totalTools + '/' + totalTools + ' dụng cụ' });
      }
      if (doneSteps.length || extra.length) {
        good.push({ chapterIndex: ci, title: 'Chặng ' + (ci + 1) + ' · ' + ch.title, steps: doneSteps, extra: extra });
      }
    });

    var map = {};
    function ensure(stepId) {
      if (map[stepId]) return map[stepId];
      var info = findStepDef(stepId);
      if (!info) return null;
      map[stepId] = {
        stepId: stepId, code: stepId, title: info.step.title,
        chapterIndex: info.chapterIndex, chapterTitle: info.chapter.title,
        order: info.step.order, index: info.index,
        notes: [], blockedMissing: null
      };
      return map[stepId];
    }
    state.flags.forEach(function (f) {
      if (f.stepId === 'P2-04') return;
      var it = ensure(f.stepId);
      if (!it) return;
      if (f.kind === 'yellow') {
        it.notes.push({ kind: 'yellow', text: 'Cờ vàng ' + f.id + ' · ' + (f.status === 'resolved' ? 'đã sửa' : 'chưa sửa') });
      } else {
        it.notes.push({ kind: 'red', text: 'Cờ đỏ ' + f.id + ' · lỗi điểm liệt, không sửa' });
      }
    });
    ((ev && ev.missingTools) || []).forEach(function (m) {
      var toolDef = null;
      ((content.tray && content.tray.items) || []).forEach(function (t) { if (t.id === m.id) toolDef = t; });
      var sid = (toolDef && toolDef.pickStep) || 'P3-03';
      var it = ensure(sid);
      if (!it) return;
      var zdef = null;
      ((content.tray && content.tray.zones) || []).forEach(function (z) { if (z.id === m.zone) zdef = z; });
      it.notes.push({
        kind: 'missing',
        text: 'Thiếu dụng cụ ' + m.id + ' – ' + (m.text || '') + ' (cần ' + m.need + ', có ' + m.have + ') · vùng ' + (zdef ? (zdef.label || zdef.id) : (m.zone || ''))
      });
    });
    (state.blockedHistory || []).forEach(function (h) {
      if (h.stepId === 'P2-04') return;
      var it = ensure(h.stepId);
      if (!it) return;
      var miss = h.missing || [];
      if (!it.blockedMissing || !it.blockedMissing.length) it.blockedMissing = miss;
      it.notes.push({
        kind: 'blocked',
        text: 'Bước từng bị chặn do thiếu ' + miss.map(function (m) { return m.id; }).join(', ') + '.'
      });
    });
    var items = Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) {
      return a.chapterIndex - b.chapterIndex || a.index - b.index;
    });
    return { good: good, items: items };
  }

  function itemForStep(stepId) {
    var info = findStepDef(stepId);
    if (!info) return null;
    return {
      stepId: stepId, code: stepId, title: info.step.title,
      chapterIndex: info.chapterIndex, chapterTitle: info.chapter.title,
      order: info.step.order, index: info.index,
      notes: [], blockedMissing: null
    };
  }
  function ensurePracticeItem(items, stepId) {
    for (var i = 0; i < items.length; i++) if (items[i].stepId === stepId) return i;
    var it = itemForStep(stepId);
    if (!it) return -1;
    items.push(it);
    return items.length - 1;
  }
  function makeSandbox(stepId) {
    var info = findStepDef(stepId);
    if (!info) return null;
    var sb = E.createState(content, { full: true });
    sb.screen = 'step';
    sb.challengeIndex = info.chapterIndex;
    sb.stepIndex = info.index;
    sb.vitals = JSON.parse(JSON.stringify(state.vitals || { bp: '', pulse: '', temp: '', saved: false }));
    if (stepId === 'P3-02' || stepId === 'P3-03') {
      sb.tray = { collected: {}, qty: {}, discarded: {}, submitted: false };
    } else {
      E.ensureTray(state);
      sb.tray = JSON.parse(JSON.stringify(state.tray));
    }
    sb.blocked = null;
    sb.returnTo = null;
    sb.recorded = false;
    sb.blockedHistory = [];
    return sb;
  }
  function currentPracticeItem() {
    return practice && practice.items[practice.idx] ? practice.items[practice.idx] : null;
  }
  function practiceMissingNow() {
    if (!practice || !practice.step) return [];
    var item = currentPracticeItem();
    if (!item || !item.blockedMissing || !item.blockedMissing.length) return [];
    return E.missingTools(practice.state, content, practice.step);
  }
  function practiceApi(sb) {
    return {
      stepState: function (id) {
        if (!sb.steps[id]) sb.steps[id] = {};
        return sb.steps[id];
      },
      refresh: function () { if (practice) render(); },
      complete: function (msg) {
        if (!practice || practice.done) return;
        if (msg) practice.msg = msg;
        practice.done = true;
        practice.state.completed[practice.step.id] = true;
        practiceDone[practice.stepId] = true;
        render();
        if (viewEl) viewEl.scrollTop = 0;
      },
      issueRed: function (id, opts) { return E.issueFlag(sb, content, id, opts); },
      issueYellow: function (id, opts) { return E.issueFlag(sb, content, id, opts); },
      resolveYellow: function (id, via) { return E.resolveYellow(sb, content, id, via); },
      keepYellow: function (id, via) { return E.keepYellow(sb, content, id, via); },
      flag: function (id) { return E.findFlag(sb, id); },
      showRed: function (flag, opts) {
        var o = {};
        if (opts) for (var k in opts) if (Object.prototype.hasOwnProperty.call(opts, k)) o[k] = opts[k];
        o.practice = true;
        showRedCore(flag, o);
      },
      showRedSequence: function (ids, done) { showRedSequenceFor(sb, ids, done, true); }
    };
  }
  function practiceCtx(step) {
    return { state: practice.state, step: step, content: content, api: practiceApi(practice.state) };
  }
  function loadPractice(idx) {
    var item = practice.items[idx];
    if (!item) return false;
    var info = findStepDef(item.stepId);
    if (!info) return false;
    practice.idx = idx;
    practice.stepId = item.stepId;
    practice.step = info.step;
    practice.state = makeSandbox(item.stepId);
    practice.done = false;
    practice.msg = null;
    practice.gen += 1;
    return true;
  }
  function beginPractice(items, idx) {
    if (!items || !items.length) return;
    practice = { items: items.slice(), idx: 0, stepId: '', step: null, state: null, done: false, msg: null, gen: 0 };
    if (!loadPractice(idx || 0)) { practice = null; render(); return; }
    render();
    if (viewEl) viewEl.scrollTop = 0;
  }
  function startPracticeFor(stepId) {
    var items = practicePlan(E.evaluate(state, content)).items;
    var idx = ensurePracticeItem(items, stepId);
    if (idx < 0) return;
    beginPractice(items, idx);
  }
  function startQuickPractice() {
    var items = practicePlan(E.evaluate(state, content)).items;
    if (!items.length) return;
    beginPractice(items, 0);
  }
  function practiceOpen(stepId) {
    if (!practice) { startPracticeFor(stepId); return; }
    var idx = ensurePracticeItem(practice.items, stepId);
    if (idx < 0) return;
    if (!loadPractice(idx)) return;
    render();
    if (viewEl) viewEl.scrollTop = 0;
  }
  function exitPractice() {
    practice = null;
    render();
    var el = viewEl.querySelector('.result-practice');
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'start' });
  }
  function nextPractice() {
    if (!practice || practice.idx + 1 >= practice.items.length) return;
    if (!loadPractice(practice.idx + 1)) return;
    render();
    if (viewEl) viewEl.scrollTop = 0;
  }
  function restartPractice() {
    if (!practice) return;
    if (!loadPractice(practice.idx)) return;
    render();
    if (viewEl) viewEl.scrollTop = 0;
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
      return '<span class="' + cls + '" title="' + esc(p.name) + '"' + (cls.includes('is-current') ? ' aria-current="step"' : '') + '><span class="dot">' + dot + '</span><span class="sp-label">' + esc(p.name) + '</span></span>';
    }).join(sep);

    var scoreShown = scr === 'briefing' ? 0 : cur;
    var scoreLabel = scr === 'result' ? 'Điểm: ' : (scr === 'briefing' ? 'Điểm tạm: ' : 'Điểm tạm: ');
    topbarEl.innerHTML =
      '<div class="brand"><img src="assets/icon.svg" width="36" height="36" alt=""><div class="brand-name">NPSim</div></div>' +
      '<nav class="stepper" aria-label="Tiến độ 5 chặng">' + pills + '</nav>' +
      '<div class="topbar-right">' +
        '<button type="button" class="score-pill" data-action="open-score" title="Xem cách tính điểm" aria-label="' + scoreLabel + scoreShown + ' trên ' + state.maxPoints + '">' + scoreLabel + '<b>' + scoreShown + '/' + state.maxPoints + '</b></button>' +
        '<button type="button" class="flag-counter ' + (ev.yellowCount ? 'is-yellow' : 'is-zero') + '" data-action="open-flags" aria-label="Cờ vàng: ' + ev.yellowCount + '" title="Cờ vàng: ' + ev.yellowCount + ' · lỗi trừ điểm">' + U.FLAG_SVG + '<span>' + ev.yellowCount + '</span></button>' +
        '<button type="button" class="flag-counter ' + (ev.redCount ? 'is-red' : 'is-zero') + '" data-action="open-flags" aria-label="Cờ đỏ: ' + ev.redCount + '" title="Cờ đỏ: ' + ev.redCount + ' · lỗi điểm liệt">' + U.FLAG_SVG + '<span>' + ev.redCount + '</span></button>' +
        '<button type="button" class="icon-btn" data-action="open-help" aria-label="Trợ giúp – gợi ý bước hiện tại" title="Trợ giúp – gợi ý bước hiện tại"><b aria-hidden="true">?</b><span class="ib-label">Trợ giúp</span></button>' +
        '<button type="button" class="icon-btn" data-action="open-pause" aria-label="Tạm dừng" title="Tạm dừng (Esc)"><span aria-hidden="true">❚❚</span><span class="ib-label">Tạm dừng</span></button>' +
      '</div>';
  }

  // Trang mở đầu và hồ sơ do crayon.js quản lý.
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
        '<div class="eyebrow">Chặng ' + (state.challengeIndex + 1) + ' / 4 · ' + esc(ch.title) + '</div>' +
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
      '<div class="inline-msg is-warn">⚠ Dụng cụ thiếu đã bị 0 điểm khi chốt mâm (mỗi dụng cụ −1 điểm [ĐX]). Bạn hãy quay lại Chặng 3 – đúng bước soạn mâm còn thiếu (P3-02/P3-03) để lấy bổ sung, rồi trở lại bước này.</div>' +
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
      var done = i !== state.stepIndex && (i < state.stepIndex || !!state.completed[s.id]);
      var cls = 'rail-item' + (done ? ' is-done' : (i === state.stepIndex ? ' is-current' : '')) + (hasRed ? ' has-red' : (hasYellow ? ' has-yellow' : ''));
      var mark = hasRed ? '<span class="rail-mark red"></span>' : (hasYellow ? '<span class="rail-mark yellow"></span>' : '');
      var inner = done ? '✓' : String(s.order);
      return '<span class="' + cls + '"' + (i === state.stepIndex ? ' aria-current="step"' : '') + ' title="Bước ' + s.order + ': ' + esc(s.title) + '">' + inner + mark + '</span>' +
        (i < list.length - 1 ? '<span class="rail-line' + (i < state.stepIndex - 1 ? ' is-done' : '') + '"></span>' : '');
    }).join('');
    var returnBanner = '';
    if (state.returnTo && state.challengeIndex === 2 && (step.id === 'P3-02' || step.id === 'P3-03')) {
      var rt = state.returnTo;
      var backStep = content.challenge4.steps[rt.stepIndex];
      returnBanner = '<div class="return-banner" role="status"><b>↩ Chế độ quay lại Chặng 3:</b> lấy bổ sung dụng cụ còn thiếu ở bước này' +
        (step.id === 'P3-02' ? ' rồi sang bước 3/3' : '') + ' và hoàn tất soạn mâm để trở lại Chặng 4 – bước ' +
        (backStep ? backStep.order + ' (' + backStep.id + ')' : '') + '.</div>';
    }
    return '<div class="step-wrap" data-step="' + esc(step.id) + '">' +
      '<div class="chapter-progress"><div class="eyebrow">Chặng ' + (state.challengeIndex + 1) + ' · Bước ' + step.order + '/' + list.length + '</div>' +
      '<div class="step-rail" role="group" aria-label="Tiến độ ' + list.length + ' bước ' + esc(ch.title) + '">' + rail + '</div></div>' +
      returnBanner +
      '<header class="step-head">' +
        '<div><h1>' + esc(step.title) + '</h1><p class="step-goal">' + esc(step.goal) + '</p></div>' +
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
        : '<div class="inline-msg is-ok">✓ Đã soạn đủ ' + content.tray.items.filter(function (it) { return !it.distractor; }).length + ' dụng cụ thật trong mâm.</div>';
    }
    var nextInfo = '';
    if (!isLast) {
      var nxt = chapters()[state.challengeIndex + 1];
      nextInfo = '<div class="summary-next"><div class="eyebrow">Chặng kế tiếp</div><b>' + esc(nxt.briefing.heading) + '</b><p>' + esc(nxt.briefing.intro) + '</p></div>';
    } else {
      nextInfo = '<div class="summary-next"><div class="eyebrow">Bước cuối</div><b>Chặng 5 – Kết quả</b><p>' + esc(content.result.intro) + '</p></div>';
    }
    var doneCount = Object.keys(state.completed).filter(function (id) { return E.phaseOfStepId(id) === ch.phaseId; }).length;
    return '<div class="summary"><h1>Hoàn thành chặng ' + (state.challengeIndex + 1) + '</h1>' +
      '<div class="sheet result-card">' +
        '<div class="stamp-wrap">' +
          '<div class="eyebrow">' + esc(ch.title) + ' · Tạm tính</div>' +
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
  function goodListHtml(good) {
    if (!good.length) return '<div class="inline-msg is-info">Chưa có mục nào đạt trọn vẹn để ghi nhận ở lượt này – xem các mục cần luyện lại bên dưới.</div>';
    return '<p class="good-note">Bạn đã giữ đúng các mục này – không có cờ và không thiếu dụng cụ.</p>' +
      '<div class="good-list">' + good.map(function (g) {
        var rows = g.steps.map(function (st) {
          return '<li><span class="hl-id">' + esc(st.code) + '</span><span>' + esc(st.title) + '</span></li>';
        }).join('');
        rows += (g.extra || []).map(function (x) {
          return '<li class="is-extra"><span class="hl-id">' + esc(x.code) + '</span><span>' + esc(x.title) + ' · <b>' + esc(x.text) + '</b></span></li>';
        }).join('');
        return '<div class="good-group"><div class="good-ch">' + esc(g.title) + '</div><ul class="good-items">' + rows + '</ul></div>';
      }).join('') + '</div>';
  }

  function practiceBlockHtml(plan) {
    var items = plan.items;
    var doneCount = items.filter(function (it) { return !!practiceDone[it.stepId]; }).length;
    var list = items.length
      ? '<ul class="practice-list">' + items.map(function (it) {
          var done = !!practiceDone[it.stepId];
          var notes = (it.notes || []).map(function (n) {
            return '<li class="pi-note is-' + esc(n.kind) + '">' + esc(n.text) + '</li>';
          }).join('');
          return '<li class="practice-item' + (done ? ' is-done' : '') + '" data-practice-id="' + esc(it.stepId) + '">' +
            '<div class="pi-main">' +
              '<div class="pi-head"><span class="hl-id">' + esc(it.code) + '</span><b>' + esc(it.title) + '</b><span class="pi-ch">Chặng ' + (it.chapterIndex + 1) + '</span></div>' +
              (notes ? '<ul class="pi-notes">' + notes + '</ul>' : '') +
            '</div>' +
            '<div class="pi-actions">' +
              (done ? '<span class="pi-done">✓ Đã luyện lại</span>' : '') +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="prac-start" data-id="' + esc(it.stepId) + '">Luyện lại</button>' +
            '</div>' +
          '</li>';
        }).join('') + '</ul>'
      : '<div class="inline-msg is-ok">✓ Không có mục nào cần luyện lại.</div>';
    return '<section class="sheet stack result-practice" aria-label="Thao tác làm tốt và mục cần luyện lại">' +
      '<div class="panel-title"><span class="num">✓</span>Thao tác làm tốt</div>' +
      goodListHtml(plan.good) +
      '<div class="panel-title" style="margin-top:6px"><span class="num">↺</span>Mục cần luyện lại</div>' +
      list +
      '<p class="small muted">Luyện ngắn mở thẳng mini-game của từng mục trong bản chạy riêng: không đổi điểm, cờ hay Sổ học tập của lượt chính; dấu “✓ Đã luyện lại” chỉ có trong phiên xem Kết quả này và mất khi tải lại trang.</p>' +
      '<div class="row between wrap">' +
        '<span class="small muted">' + (items.length ? doneCount + '/' + items.length + ' mục đã luyện lại trong phiên này' : 'Không cần luyện thêm') + '</span>' +
        (items.length ? '<button type="button" class="btn btn-primary" data-action="prac-quick">Luyện nhanh ' + items.length + ' mục cần luyện →</button>' : '') +
      '</div>' +
    '</section>';
  }

  function practiceHtml() {
    if (!practice || !practice.step) return '';
    var item = currentPracticeItem();
    var info = findStepDef(practice.stepId);
    var total = practice.items.length;
    var missingNow = practiceMissingNow();
    var banner = '<div class="practice-banner" role="status">' +
      '<div class="pb-main">' +
        '<span class="pb-tag">Đang luyện ngắn · không tính điểm</span>' +
        '<b>' + esc(item ? item.code + ' · ' + item.title : practice.step.title) + '</b>' +
        '<span class="small muted">Mục ' + (practice.idx + 1) + '/' + total + ' · Không thay đổi điểm, cờ hay Sổ học tập của lượt chính.</span>' +
      '</div>' +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="prac-exit">Thoát về Kết quả</button>' +
    '</div>';
    var body;
    if (practice.done) {
      var nextItem = practice.idx + 1 < total ? practice.items[practice.idx + 1] : null;
      body = '<div class="sheet practice-done" role="status" aria-live="polite">' +
        '<div class="practice-done-ico" aria-hidden="true">✓</div>' +
        '<h2>Đã luyện xong mục ' + esc(practice.stepId) + '</h2>' +
        '<p>' + esc(practice.msg || 'Bạn đã hoàn tất lượt luyện ngắn cho mục này.') + '</p>' +
        '<div class="inline-msg is-info">Lượt luyện không thay đổi điểm, cờ hay Sổ học tập của lượt chính. Bấm “Luyện lại mục này” để chạy lại từ đầu.</div>' +
        '<div class="row wrap">' +
          '<button type="button" class="btn btn-secondary" data-action="prac-restart">Luyện lại mục này</button>' +
          (nextItem ? '<button type="button" class="btn btn-primary" data-action="prac-next">Mục tiếp theo: ' + esc(nextItem.code + ' · ' + nextItem.title) + ' →</button>' : '') +
          '<button type="button" class="btn btn-ghost" data-action="prac-exit">Về Kết quả</button>' +
        '</div>' +
      '</div>';
    } else if (missingNow.length) {
      body = '<div class="sheet practice-blocked-note" role="status">' +
        '<div class="panel-title"><span class="num">⛔</span>Bước này cần dụng cụ trong mâm</div>' +
        '<p>Bản luyện hiện chưa có đủ dụng cụ cho bước <b>' + esc(practice.step.title) + '</b>: ' +
          esc(missingNow.map(function (m) { return m.id + ' (cần ' + m.need + ', có ' + m.have + ')'; }).join(', ')) + '.</p>' +
        '<div class="inline-msg is-info">Hãy luyện soạn mâm ở P3-03 trước để có dụng cụ, rồi quay lại Kết quả luyện bước này. Lượt luyện không ảnh hưởng lượt chính.</div>' +
        '<div class="row wrap"><button type="button" class="btn btn-primary" data-action="prac-open" data-id="P3-03">P3-03 · soạn mâm</button></div>' +
      '</div>';
    } else {
      var def = S[practice.step.id];
      var ctx = practiceCtx(practice.step);
      var bodyHtml = def && typeof def.render === 'function'
        ? def.render(ctx)
        : '<div class="sheet">Bước này chưa được dựng.</div>';
      body = '<div class="step-wrap" data-step="' + esc(practice.step.id) + '">' +
        '<div class="chapter-progress"><div class="eyebrow">Luyện ngắn · ' + esc(info ? info.chapter.title : '') + ' · Bước ' + practice.step.order + '/' + (info ? info.chapter.steps.length : 1) + '</div></div>' +
        '<header class="step-head">' +
          '<div><h1>' + esc(practice.step.title) + '</h1><p class="step-goal">' + esc(practice.step.goal) + '</p></div>' +
          '<div class="step-head-side"><span class="ref-chip" title="Nguồn nội dung">' + esc(practice.step.sourceRef) + '</span></div>' +
        '</header>' +
        '<div class="step-body">' + bodyHtml + '</div>' +
      '</div>';
    }
    return '<div class="practice-wrap" data-practice-step="' + esc(practice.stepId) + '">' + banner + body + '</div>';
  }

  function resultHtml() {
    var ev = E.evaluate(state, content);
    var r = content.result;
    var plan = practicePlan(ev);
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
    var reflectHtml = (r.reflections || []).map(function (q) { return '<li>' + esc(q.replace(/^[0-9]+[.]\s*/, '')) + '</li>'; }).join('');
    var journalCount = E.readJournal(JOURNAL_KEY).length;
    return '<div class="result-wrap">' +
      '<div class="sheet result-hero ' + (isDat ? 'is-dat' : 'is-rot') + '">' +
        '<div class="stamp-wrap">' +
          '<h1>' + esc(r.heading) + '</h1>' +
          '<div class="stamp ' + (isDat ? 'is-dat' : 'is-rot') + '"><span class="st-word">' + (isDat ? '✓ ĐẠT' : '✗ RỚT') + '</span><span class="st-sub">' + esc(r.statusLabels[ev.status]) + ' · Kết quả chính thức</span></div>' +
          '<p class="stamp-reason"><b>' + esc(reasons) + '</b></p>' +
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
      practiceBlockHtml(plan) +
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
          '<button type="button" class="btn btn-ghost" data-action="open-journal" aria-haspopup="dialog">Sổ học tập · ' + journalCount + ' lượt</button>' +
        '</div>' +
      '</div>' +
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
    var chCounts = (content.scoring.breakdown || []).map(function (b) { return b.maxPoints; });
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

  // ------------------------------------------------------------------ render
  function centerCurrentStep() {
    var current = viewEl.querySelector('.rail-item[aria-current]');
    if (!current) return;
    var rail = current.parentElement;
    rail.scrollLeft = current.offsetLeft - (rail.clientWidth - current.offsetWidth) / 2;
  }

  function render() {
    renderTopbar();
    var scr = state.screen;
    viewEl.className = 'view view-' + (practice ? 'practice' : scr);
    var key = practice
      ? 'practice:' + practice.stepId + ':' + practice.idx + ':' + (practice.done ? 'done' : 'run') + ':' + practice.gen
      : scr + ':' + state.challengeIndex + ':' + state.stepIndex + ':' + (state.blocked ? state.blocked.stepId : '');
    var keepScroll = key === lastKey ? viewEl.scrollTop : 0;
    var inner;
    if (practice) inner = practiceHtml();
    else if (scr === 'briefing') inner = briefingHtml();
    else if (scr === 'intro') inner = introHtml();
    else if (scr === 'step') inner = stepHtml();
    else if (scr === 'summary') inner = summaryHtml();
    else inner = resultHtml();
    var active = document.activeElement;
    var actionIndex = viewEl.contains(active) ? Array.from(viewEl.querySelectorAll('[data-action]')).indexOf(active) : -1;
    var shelf = viewEl.querySelector('.tray-shelf');
    var shelfScroll = key === lastKey && shelf ? shelf.scrollTop : 0;
    viewEl.innerHTML = '<div class="view-inner">' + inner + '</div>';
    centerCurrentStep();
    if (shelfScroll) {
      var newShelf = viewEl.querySelector('.tray-shelf');
      if (newShelf) newShelf.scrollTop = shelfScroll;
    }
    if (key === lastKey && actionIndex >= 0 && !U.isModalOpen()) {
      var next = viewEl.querySelectorAll('[data-action]')[actionIndex];
      if (next && next.dataset.action === active.dataset.action && !next.disabled) next.focus({ preventScroll: true });
    }
    viewEl.scrollTop = keepScroll;
    if (key !== lastKey) {
      if (scr !== 'step' && !practice) document.getElementById('toast-root').replaceChildren();
      viewEl.firstElementChild.classList.add('arriving');
      if (window.Crayon && typeof window.Crayon.showScreen === 'function') window.Crayon.showScreen(scr);
      if (scr !== 'briefing' || practice) viewEl.focus({ preventScroll: true });
    }
    lastKey = key;
  }

  // ------------------------------------------------------------------ shell modals
  function openJournal() {
    var records = E.readJournal(JOURNAL_KEY).filter(function (r) { return r && typeof r === 'object'; });
    var rows = records.map(function (record) {
      var date = new Date(record.at);
      var label = isNaN(date) ? 'Lượt đã lưu' : date.toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
      var passed = record.status === 'DAT';
      return '<li><div><b>' + esc(label) + '</b><p>' + esc(record.yellow) + ' cờ vàng · ' + esc(record.red) + ' cờ đỏ</p></div>' +
        '<strong>' + esc(record.score) + '/' + esc(record.maxPoints) + '</strong>' +
        '<span class="mini-stamp ' + (passed ? 'is-dat">ĐẠT' : 'is-rot">RỚT') + '</span></li>';
    }).join('');
    U.openModal({
      title: 'Sổ học tập',
      bodyHtml: rows ? '<ol class="journal-list">' + rows + '</ol>' :
        '<p>Bạn chưa hoàn thành lượt nào. Sau khi xem kết quả ở chặng 5, bạn có thể quay lại đây để xem điểm và số cờ.</p>',
      note: 'Sổ lưu tối đa 10 lượt gần nhất trong trình duyệt này, không lưu thông tin người bệnh.',
      buttons: [{ label: 'Đóng', variant: 'btn-secondary' }]
    });
  }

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
      note: 'Điểm = ' + ev.maxPoints + ' − cờ vàng (mỗi cờ −1) − dụng cụ thiếu trong mâm [ĐX]. Cờ đỏ không trừ điểm nhưng ≥ 1 cờ đỏ là RỚT; tỉ lệ < 80% cũng RỚT. Điểm chính thức chốt ở Chặng 5 – Kết quả. Các con số [ĐX] đang tạm tính, sẽ cân chỉnh khi chơi thử.',
      buttons: [{ label: 'Đóng', variant: 'btn-secondary' }]
    });
  }

  function openHelpModal() {
    var title = 'Trợ giúp', text = '';
    if (practice && practice.step) {
      var pstep = practice.step;
      var pText = pstep.hint + ' (Nguồn: ' + pstep.sourceRef + ')';
      var pMiss = practiceMissingNow();
      if (pMiss.length) {
        pText = 'Bản luyện đang thiếu dụng cụ trong mâm: ' + pMiss.map(function (m) { return m.id; }).join(', ') + '. Bấm “P3-03 · soạn mâm” để luyện soạn mâm trước.';
      }
      pText += ' Đây là lượt luyện ngắn: không thay đổi điểm, cờ hay Sổ học tập của lượt chính.';
      U.openModal({
        kind: 'neutral', ico: '?', title: 'Trợ giúp · Luyện ngắn – ' + pstep.title,
        bodyHtml: '<p>' + esc(pText) + '</p>', buttons: [{ label: 'Đóng', variant: 'btn-secondary' }]
      });
      return;
    }
    if (state.screen === 'step') {
      var step = currentStep(), list = steps();
      title = 'Trợ giúp · Bước ' + step.order + '/' + list.length + ' – ' + step.title;
      text = step.hint + ' (Nguồn: ' + step.sourceRef + ')';
      if (state.blocked && state.blocked.stepId === step.id) {
        text = 'Bước này đang bị chặn vì thiếu dụng cụ trong mâm: ' + state.blocked.missing.map(function (m) { return m.id; }).join(', ') + '. Hãy bấm “Quay lại Chặng 3 – lấy bổ sung dụng cụ”.';
      }
    } else if (state.screen === 'briefing') {
      text = 'Một lượt gồm 4 chặng: 1) Nhận định & 5 đúng (8 bước) → 2) Sinh hiệu (5 bước) → 3) Soạn mâm dụng cụ (3 bước) → 4) Kỹ thuật truyền máu (23 bước) → 5) Kết quả (tối đa ' + content.scoring.maxPointsTotal + ' điểm [ĐX], ngưỡng 80%).';
    } else if (state.screen === 'intro' || state.screen === 'summary') {
      var ch = chapter();
      text = ch.title + ': ' + ch.steps.map(function (s) { return s.order + ') ' + s.title; }).join(' → ');
    } else {
      text = 'Chặng 5 tổng hợp điểm 4 chặng, danh sách cờ, dụng cụ thiếu, gợi ý ôn tập và câu hỏi suy ngẫm. Bấm “' + content.result.restartLabel + '” để luyện lại từ đầu.';
    }
    U.openModal({ kind: 'neutral', ico: '?', title: title, bodyHtml: '<p>' + esc(text) + '</p>', buttons: [{ label: 'Đóng', variant: 'btn-secondary' }] });
  }

  function openPauseModal() {
    if (practice) {
      U.openModal({
        kind: 'neutral', ico: '❚❚', title: 'Tạm dừng · Luyện ngắn',
        bodyHtml: '<p>Bạn đang ở vòng luyện ngắn. Thoát về Kết quả không thay đổi điểm, cờ hay Sổ học tập của lượt chính; dấu “✓ Đã luyện lại” đã đạt được giữ nguyên trong phiên này.</p>',
        buttons: [
          { label: 'Thoát về Kết quả', variant: 'btn-secondary', onClick: exitPractice },
          { label: 'Tiếp tục luyện', variant: 'btn-primary' }
        ]
      });
      return;
    }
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
    if (action === 'open-journal') { openJournal(); return true; }
    if (action === 'open-flags') { openFlagsModal(); return true; }
    if (action === 'open-score') { openScoreModal(); return true; }
    if (action === 'open-help') { openHelpModal(); return true; }
    if (action === 'open-pause') { openPauseModal(); return true; }
    return false;
  }

  // ------------------------------------------------------------------ events
  /** Gọi action của bước hiện tại (lượt chính hoặc phiên luyện ngắn). extra: tham số thêm (vd. id thẻ đang kéo-thả). */
  function dispatchStepAction(action, el, extra) {
    if (practice) {
      if (!practice.step || practice.done || practiceMissingNow().length) return;
      var pstep = practice.step;
      var pdef = S[pstep.id];
      if (pdef && typeof pdef.action === 'function') pdef.action(action, el, practiceCtx(pstep), extra);
      return;
    }
    if (state.screen === 'step') {
      var step = currentStep();
      var def = S[step.id];
      if (def && typeof def.action === 'function') def.action(action, el, ctxFor(step), extra);
    }
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el || el.disabled) return;
    var action = el.getAttribute('data-action');
    if (action === 'prac-start') { startPracticeFor(el.getAttribute('data-id')); return; }
    if (action === 'prac-quick') { startQuickPractice(); return; }
    if (action === 'prac-exit') { exitPractice(); return; }
    if (action === 'prac-restart') { restartPractice(); return; }
    if (action === 'prac-next') { nextPractice(); return; }
    if (action === 'prac-open') { practiceOpen(el.getAttribute('data-id')); return; }
    if (action === 'start') { startJourney(); return; }
    if (action === 'sum-restart' || action === 'result-restart') { restartJourney(); return; }
    if (action === 'sum-home' || action === 'result-home') { goHome(); return; }
    if (action === 'sum-next') { nextChapter(); return; }
    if (action === 'intro-start') { startIntroChapter(); return; }
    if (action === 'sum-result') { enterResult(); if (viewEl) viewEl.scrollTop = 0; return; }
    if (action === 'go-fix-tools') { goFixTools(); return; }
    if (handleShellAction(action)) return;
    dispatchStepAction(action, el);
  });

  // Kéo-thả HTML5 cho Chặng 3 (P3-02/P3-03): kéo thẻ .tray-item thả vào .tray-zone.
  // Luôn có fallback bấm chọn thẻ rồi bấm vùng và bàn phím (Enter/Space trên button).
  var dragTrayId = null;
  function clearDragClasses() {
    Array.prototype.forEach.call(viewEl.querySelectorAll('.is-dragging, .is-dragover'), function (n) {
      n.classList.remove('is-dragging');
      n.classList.remove('is-dragover');
    });
  }
  document.addEventListener('dragstart', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('.tray-item') : null;
    if (!el || el.disabled) return;
    var id = el.getAttribute('data-id');
    if (!id) return;
    dragTrayId = id;
    try {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', id);
    } catch (err) { /* IE/Edge cũ */ }
    el.classList.add('is-dragging');
  });
  document.addEventListener('dragover', function (e) {
    if (!dragTrayId) return;
    var zone = e.target && e.target.closest ? e.target.closest('.tray-zone') : null;
    if (!zone) return;
    e.preventDefault();
    try { e.dataTransfer.dropEffect = 'move'; } catch (err) {}
    if (!zone.classList.contains('is-dragover')) {
      Array.prototype.forEach.call(viewEl.querySelectorAll('.tray-zone.is-dragover'), function (n) { n.classList.remove('is-dragover'); });
      zone.classList.add('is-dragover');
    }
  });
  document.addEventListener('dragleave', function (e) {
    var zone = e.target && e.target.closest ? e.target.closest('.tray-zone') : null;
    if (zone && e.relatedTarget && zone.contains(e.relatedTarget)) return;
    if (zone) zone.classList.remove('is-dragover');
  });
  document.addEventListener('drop', function (e) {
    if (!dragTrayId) return;
    var zone = e.target && e.target.closest ? e.target.closest('.tray-zone') : null;
    if (!zone) return;
    e.preventDefault();
    var id = dragTrayId;
    try { id = e.dataTransfer.getData('text/plain') || dragTrayId; } catch (err) {}
    dragTrayId = null;
    clearDragClasses();
    dispatchStepAction('tray-drop', zone, id);
  });
  document.addEventListener('dragend', function () {
    dragTrayId = null;
    clearDragClasses();
  });

  function handleInput(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var field = t.getAttribute('data-step-input');
    if (!field) return;
    if (practice) {
      if (!practice.step || practice.done || practiceMissingNow().length) return;
      var pstep = practice.step;
      var pdef = S[pstep.id];
      if (pdef && typeof pdef.input === 'function') pdef.input(field, t.value, practiceCtx(pstep));
      return;
    }
    if (state.screen !== 'step') return;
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
    if (!e.defaultPrevented && e.key === 'Escape' && !U.isModalOpen() && state && (state.screen === 'step' || practice)) openPauseModal();
  });

  // ------------------------------------------------------------------ init
  function init() {
    topbarEl = document.getElementById('topbar');
    viewEl = document.getElementById('view');
    window.addEventListener('resize', centerCurrentStep);
    disclaimerEl = document.getElementById('disclaimer');
    disclaimerEl.textContent = 'NPSim v0.4 · Ca bệnh hư cấu, số liệu [ĐX] chờ thẩm định. Không thay thế thực hành lâm sàng có giám sát.';

    var loaded = E.loadSession(SESSION_KEY, content);
    if (loaded && loaded.screen) {
      state = loaded;
      state.steps = state.steps || {};
      state.completed = state.completed || {};
      if (!Array.isArray(state.flags)) state.flags = [];
      if (!Array.isArray(state.blockedHistory)) state.blockedHistory = [];
      if (typeof state.challengeIndex !== 'number' || state.challengeIndex < 0 || state.challengeIndex > 3) state.challengeIndex = 0;
      // Luôn đồng bộ cách tính điểm theo content hiện tại (kể cả phiên cũ còn maxPoints = 54).
      state.mode = 'full';
      state.maxPoints = content.scoring.maxPointsTotal || 53;
      state.threshold = content.scoring.passThreshold || 0.8;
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
