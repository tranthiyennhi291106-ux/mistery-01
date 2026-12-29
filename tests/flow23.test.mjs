// Kiểm thử luồng đầy đủ 4 chặng + Chặng 5 Kết quả (v0.4) – chạy: node tests/flow23.test.mjs
// Nạp các script browser (engine → steps) vào vm, mô phỏng app.js (advanceStep, afterEnterStep,
// nextChapter, startIntro, goFixTools, enterResult, showRed queue) rồi bấm đúng/sai theo kịch bản.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function loadApp() {
  const sandbox = {
    console,
    document: { getElementById: () => null, querySelector: () => null }
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  for (const f of [
    'app/engine.js', 'app/content.js', 'app/ui.js',
    'app/steps-a.js', 'app/steps-b.js',
    'app/steps-m2.js', 'app/steps-m3a.js', 'app/steps-m3b.js'
  ]) {
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sandbox, { filename: f });
  }
  return sandbox;
}

function makeHarness(app) {
  const E = app.NPSimEngine, S = app.NPSimSteps, U = app.NPSimUI, content = app.NPSIM_CONTENT;
  const toasts = [], redModals = [];
  const chapters = [content.challenge1, content.challenge2, content.challenge3, content.challenge4];
  let state = E.createState(content, { full: true });

  function chapter() { return chapters[state.challengeIndex]; }
  function steps() { return chapter().steps; }
  function step() { return steps()[state.stepIndex]; }

  // --- sao chép đúng app.js: afterEnterStep / advanceStep / chuyển màn
  function afterEnterStep() {
    state.blocked = null;
    if (state.challengeIndex !== 3) return;
    const s = step();
    if (!s) return;
    const missing = E.missingTools(state, content, s);
    if (missing.length) {
      state.blocked = {
        stepId: s.id,
        stepTitle: s.title,
        missing: missing.map(function (m) {
          return { id: m.id, text: m.text, need: m.need, have: m.have, optional: !!m.optional };
        })
      };
    }
  }
  function enterSummary() { state.screen = 'summary'; state.blocked = null; }

  function advanceStep() {
    const s = step();
    state.flags.forEach(function (f) {
      if (f.kind === 'yellow' && f.status === 'open' && f.stepId === s.id) f.status = 'kept';
    });
    state.completed[s.id] = true;
    if (state.returnTo) {
      const rt = state.returnTo;
      state.returnTo = null;
      state.challengeIndex = rt.challengeIndex;
      state.stepIndex = rt.stepIndex;
      state.screen = 'step';
      afterEnterStep();
      return;
    }
    if (state.stepIndex + 1 < steps().length) {
      state.stepIndex += 1;
      state.screen = 'step';
      afterEnterStep();
    } else {
      enterSummary();
    }
  }

  const api = {
    stepState: function (id) { if (!state.steps[id]) state.steps[id] = {}; return state.steps[id]; },
    refresh: function () {},
    complete: function (msg) { if (msg) toasts.push(msg); advanceStep(); },
    issueRed: function (id, o) { return E.issueFlag(state, content, id, o); },
    issueYellow: function (id, o) { return E.issueFlag(state, content, id, o); },
    resolveYellow: function (id, via) { return E.resolveYellow(state, content, id, via); },
    keepYellow: function (id, via) { return E.keepYellow(state, content, id, via); },
    flag: function (id) { return E.findFlag(state, id); },
    showRed: function (flag, o) { redModals.push({ flag: flag, opts: o || {} }); },
    showRedSequence: function (ids, done) {
      const q = ids.slice();
      const next = function () {
        if (!q.length) { if (done) done(); return; }
        const f = E.findFlag(state, q.shift());
        if (f) redModals.push({ flag: f, opts: { onClose: next } }); else next();
      };
      next();
    }
  };

  const h = {
    E: E, S: S, U: U, content: content, toasts: toasts, redModals: redModals,
    get state() { return state; },
    step: function () { return step(); },
    chapter: function () { return chapter(); },
    stepState: function (id) { if (!state.steps[id]) state.steps[id] = {}; return state.steps[id]; },
    ctx: function () { return { state: state, step: step(), content: content, api: api }; },
    html: function () { const s = step(); return S[s.id].render(h.ctx()); },
    act: function (action, attrs) {
      attrs = attrs || {};
      const s = step();
      const def = S[s.id];
      assert.ok(def && typeof def.action === 'function', 'thiếu action ' + action + ' @ ' + s.id);
      const el = { disabled: false, getAttribute: function (k) { return k in attrs ? String(attrs[k]) : null; } };
      const handled = def.action(action, el, h.ctx());
      assert.notEqual(handled, false, 'action ' + action + ' @ ' + s.id + ' phải được xử lý');
      return handled;
    },
    input: function (field, value) {
      const s = step();
      const def = S[s.id];
      assert.equal(typeof def.input, 'function', 'thiếu input ' + field + ' @ ' + s.id);
      const r = def.input(field, value, h.ctx());
      assert.notEqual(r, false, 'input ' + field + ' @ ' + s.id + ' phải được xử lý');
    },
    flushModals: function () {
      let guard = 0;
      while (redModals.length) {
        assert.ok(guard++ < 12, 'quá nhiều modal liên tiếp');
        const m = redModals.shift();
        if (m.opts.onClose) m.opts.onClose();
      }
    },
    // --- điều hướng giống app.js
    startJourney: function () { state = E.createState(content, { full: true }); state.screen = 'step'; afterEnterStep(); },
    nextChapter: function () {
      assert.ok(state.challengeIndex < 3, 'không còn chặng kế');
      state.challengeIndex += 1; state.stepIndex = 0; state.blocked = null; state.screen = 'intro';
    },
    startIntroChapter: function () { state.screen = 'step'; state.stepIndex = 0; afterEnterStep(); },
    goFixTools: function () {
      assert.ok(state.blocked, 'goFixTools cần đang bị chặn');
      state.returnTo = { challengeIndex: state.challengeIndex, stepIndex: state.stepIndex };
      state.blocked = null; state.challengeIndex = 2; state.stepIndex = 2; state.screen = 'step';
    },
    enterResult: function () {
      state.screen = 'result'; state.blocked = null;
      if (!state.recorded) {
        const ev = E.evaluate(state, content);
        state.journalEntry = {
          mode: 'full', score: ev.score, maxPoints: ev.maxPoints, percent: ev.percent, status: ev.status,
          yellow: ev.yellowCount, red: ev.redCount, missing: ev.missingCount
        };
        state.recorded = true;
      }
    },
    evaluate: function () { return E.evaluate(state, content); }
  };
  return h;
}

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (err) { console.error('  ✗ ' + name); console.error(err.stack || err.message); process.exitCode = 1; }
}
const app = loadApp();
// ================================================================ Chặng 1 (giữ nguyên M1)
function playP1(h) {
  assert.equal(h.step().id, 'P1-01');
  h.act('hygiene', { 'data-choice': 'correct' });
  for (const id of ['A', 'D', 'I', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('id-method', { 'data-id': 'ask-patient' });
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-wb-check');
  h.act('id-confirm', { 'data-idx': 0 });
  const s4 = h.content.challenge1.steps.find((s) => s.id === 'P1-04');
  for (const f of s4.sheetCheck.fields) h.act('doc-sheet', { 'data-id': f.id });
  for (const it of s4.orderCheck.items) h.act('doc-verdict', { 'data-id': it.id, 'data-val': it.correctVerdict });
  h.act('doc-submit');
  const s5 = h.content.challenge1.steps.find((s) => s.id === 'P1-05');
  for (const c of s5.labelChecks) h.act('bag-label', { 'data-id': c.id });
  for (const c of s5.qualityChecks) h.act('bag-quality', { 'data-id': c.id });
  h.act('bag-submit');
  h.input('nameBirth', 'Trịnh Văn B – 1984');
  h.input('time', '09:00'); h.input('rate', '20 giọt/phút'); h.input('nurse', 'Ngô Thị D');
  h.act('label-submit');
  h.act('lab-choose', { 'data-id': 'A' });
  h.act('lab-submit');
  for (const row of h.content.challenge1.fiveRights.rows) {
    h.act('fr-select', { 'data-id': row.id });
    for (const evId of row.evidenceIds.slice(0, 2)) h.act('fr-evidence', { 'data-id': evId });
    h.act('fr-confirm', { 'data-id': row.id });
  }
  h.act('fr-submit');
  assert.equal(h.state.screen, 'summary');
  assert.equal(h.state.challengeIndex, 0);
}

// ================================================================ Chặng 2
function wrongP2_01(h) {
  const stage = h.step().stages[h.stepState('P2-01').idx || 0];
  h.act('bp-pick', { 'data-opt': stage.options.find((o) => !o.correct).id });
}
function finishP2_01(h) {
  let guard = 0;
  while (h.step().id === 'P2-01') {
    assert.ok(guard++ < 10, 'P2-01 không tiến');
    const stage = h.step().stages[h.stepState('P2-01').idx || 0];
    h.act('bp-pick', { 'data-opt': stage.options.find((o) => o.correct).id });
  }
}
function wrongP2_02(h) {
  h.act('pulse-site', { 'data-id': 'carotid' });
  h.input('pulseCount', '80');
  h.act('pulse-submit');
}
function finishP2_02(h) {
  h.act('pulse-site', { 'data-id': 'radial' });
  h.input('pulseCount', '86');
  h.act('pulse-submit');
}
function wrongP2_03(h) {
  const stage = h.step().stages[h.stepState('P2-03').idx || 0];
  h.act('temp-pick', { 'data-opt': stage.options.find((o) => !o.correct).id });
}
function finishP2_03(h) {
  let guard = 0;
  while (h.step().id === 'P2-03') {
    assert.ok(guard++ < 10, 'P2-03 không tiến');
    const stage = h.step().stages[h.stepState('P2-03').idx || 0];
    h.act('temp-pick', { 'data-opt': stage.options.find((o) => o.correct).id });
  }
}
function wrongP2_05(h) {
  h.input('bp', '120/80'); h.input('pulse', '80'); h.input('temp', '36,5');
  h.act('vitals-submit');
}
function finishP2_05(h) {
  h.input('bp', '110/70'); h.input('pulse', '86'); h.input('temp', '37,0');
  h.act('vitals-submit');
}

function playP2(h, cfg) {
  cfg = cfg || {};
  const fix = cfg.wrongFix || [], keep = cfg.wrongKeep || [], skip = cfg.wrongSkip || [];
  assert.equal(h.step().id, 'P2-01');

  // P2-01 · Y05
  if (fix.includes('P2-01')) {
    wrongP2_01(h);
    assert.equal(h.step().id, 'P2-01');
    assert.equal(h.E.findFlag(h.state, 'Y05').status, 'open');
    assert.equal(h.stepState('P2-01').idx || 0, 0);
    finishP2_01(h);
    assert.equal(h.E.findFlag(h.state, 'Y05').status, 'resolved');
  } else if (keep.includes('P2-01')) {
    wrongP2_01(h); wrongP2_01(h);
    assert.equal(h.E.findFlag(h.state, 'Y05').status, 'kept');
    finishP2_01(h);
  } else if (skip.includes('P2-01')) {
    wrongP2_01(h); h.act('bp-skip');
    assert.equal(h.E.findFlag(h.state, 'Y05').status, 'kept');
    finishP2_01(h);
  } else {
    finishP2_01(h);
  }
  assert.equal(h.step().id, 'P2-02');

  // P2-02 · Y06
  if (fix.includes('P2-02')) {
    wrongP2_02(h);
    assert.equal(h.step().id, 'P2-02');
    assert.equal(h.E.findFlag(h.state, 'Y06').status, 'open');
    finishP2_02(h);
    assert.equal(h.E.findFlag(h.state, 'Y06').status, 'resolved');
  } else if (keep.includes('P2-02')) {
    wrongP2_02(h); wrongP2_02(h);
    assert.equal(h.E.findFlag(h.state, 'Y06').status, 'kept');
  } else if (skip.includes('P2-02')) {
    wrongP2_02(h); h.act('pulse-skip');
    assert.equal(h.E.findFlag(h.state, 'Y06').status, 'kept');
  } else {
    finishP2_02(h);
  }
  assert.equal(h.step().id, 'P2-03');

  // P2-03 · Y07
  if (fix.includes('P2-03')) {
    wrongP2_03(h);
    assert.equal(h.step().id, 'P2-03');
    assert.equal(h.E.findFlag(h.state, 'Y07').status, 'open');
    finishP2_03(h);
    assert.equal(h.E.findFlag(h.state, 'Y07').status, 'resolved');
  } else if (keep.includes('P2-03')) {
    wrongP2_03(h); wrongP2_03(h);
    assert.equal(h.E.findFlag(h.state, 'Y07').status, 'kept');
    finishP2_03(h);
  } else if (skip.includes('P2-03')) {
    wrongP2_03(h); h.act('temp-skip');
    assert.equal(h.E.findFlag(h.state, 'Y07').status, 'kept');
    finishP2_03(h);
  } else {
    finishP2_03(h);
  }
  assert.equal(h.step().id, 'P2-04');

  // P2-04 · tùy chọn 0 điểm
  if (cfg.assistVoid) {
    h.act('void-choose', { 'data-id': 'assist' });
    h.act('void-finish');
  } else if (cfg.wrongVoid) {
    h.act('void-choose', { 'data-id': 'lie' });
    assert.equal(h.step().id, 'P2-04');
    h.act('void-skip');
  } else {
    h.act('void-skip');
  }
  assert.equal(h.step().id, 'P2-05');

  // P2-05 · Y08
  if (fix.includes('P2-05')) {
    wrongP2_05(h);
    assert.equal(h.step().id, 'P2-05');
    assert.equal(h.E.findFlag(h.state, 'Y08').status, 'open');
    finishP2_05(h);
    assert.equal(h.E.findFlag(h.state, 'Y08').status, 'resolved');
  } else if (keep.includes('P2-05')) {
    wrongP2_05(h); wrongP2_05(h);
    assert.equal(h.E.findFlag(h.state, 'Y08').status, 'kept');
  } else if (skip.includes('P2-05')) {
    wrongP2_05(h); h.act('vitals-skip');
    assert.equal(h.E.findFlag(h.state, 'Y08').status, 'kept');
  } else {
    finishP2_05(h);
  }
  assert.equal(h.state.screen, 'summary');
  assert.equal(h.state.challengeIndex, 1);
  assert.equal(h.state.vitals.saved, true);
  assert.equal(h.state.vitals.bp, '110/70');
  assert.equal(h.state.vitals.pulse, '86');
  assert.equal(h.state.vitals.temp, '37,0');
  assert.equal(h.state.vitals.optionalVoid, cfg.assistVoid ? 'assist' : (cfg.wrongVoid ? 'lie' : 'skip'));
}
// ================================================================ Chặng 3
function collect(h, id, zone, times) {
  times = times || 1;
  for (let i = 0; i < times; i++) {
    h.act('tray-select', { 'data-id': id });
    h.act('tray-zone', { 'data-zone': zone });
  }
}
function playP3_01(h, opts) {
  opts = opts || {};
  assert.equal(h.step().id, 'P3-01');
  if (!opts.skipMask) h.act('hyg-mask');
  if (!opts.skipHandwash) h.act('hyg-handwash');
  h.act('hyg-enter');
  if (opts.skipMask || opts.skipHandwash) {
    const f = h.E.findFlag(h.state, 'R08');
    assert.ok(f && f.kind === 'red', 'thiếu vệ sinh tay/khẩu trang phải cắm cờ đỏ R08');
    assert.equal(h.step().id, 'P3-01'); // chờ đóng modal cảnh báo
    assert.equal(h.redModals.length, 1);
    h.flushModals();
  }
  assert.equal(h.step().id, 'P3-02');
}
function collectAseptic(h) {
  for (const id of ['D01', 'D02', 'D03', 'D04', 'D05']) collect(h, id, 'trong-khan-vo-khuan');
}
function finishP3_02(h) {
  collectAseptic(h);
  h.act('tray-continue');
  assert.equal(h.step().id, 'P3-03');
}
function collectClean(h, opts) {
  opts = opts || {};
  const skip = opts.skip || [];
  const d14Times = opts.d14Qty !== undefined ? opts.d14Qty : 3;
  for (let n = 6; n <= 18; n++) {
    const id = 'D' + String(n).padStart(2, '0');
    if (skip.includes(id)) continue;
    if (id === 'D14') { if (d14Times > 0) collect(h, 'D14', 'ngoai-khan-sach', d14Times); }
    else collect(h, id, 'ngoai-khan-sach');
  }
}
function playP3Happy(h) {
  playP3_01(h);
  finishP3_02(h);
  collectClean(h);
  h.act('tray-continue');
  assert.equal(h.state.screen, 'summary');
  assert.equal(h.state.challengeIndex, 2);
}

// ================================================================ Chặng 4 · từng bước (mode: ok | fix | keep | skip | red)
function openYellow(h, flagId, stepId) {
  assert.equal(h.step().id, stepId, 'sai/bỏ qua lần đầu phải ở lại ' + stepId);
  const f = h.E.findFlag(h.state, flagId);
  assert.ok(f && f.status === 'open', 'cờ vàng ' + flagId + ' phải đang mở cơ hội sửa');
  return f;
}

const P4_PLAY = {
  T01: function (h, mode) {
    if (mode === 'red') {
      h.act('id3-submit');
      assert.equal(h.step().id, 'T01');
      assert.ok(h.E.findFlag(h.state, 'R09'));
      h.flushModals();
      return;
    }
    for (const a of h.step().actions) h.act('id3-toggle', { 'data-id': a.id });
    h.act('id3-submit');
  },

  T02: function (h, mode) {
    if (mode === 'fix') {
      h.act('t2-submit'); openYellow(h, 'Y09', 'T02');
      h.act('t2-confirm');
      assert.equal(h.E.findFlag(h.state, 'Y09').status, 'resolved');
      h.act('t2-submit');
    } else if (mode === 'keep') {
      h.act('t2-submit'); openYellow(h, 'Y09', 'T02');
      h.act('t2-submit');
      assert.equal(h.E.findFlag(h.state, 'Y09').status, 'kept');
    } else if (mode === 'skip') {
      h.act('t2-submit'); openYellow(h, 'Y09', 'T02');
      h.act('t2-skip');
      assert.equal(h.E.findFlag(h.state, 'Y09').status, 'kept');
    } else {
      h.act('t2-confirm'); h.act('t2-submit');
    }
  },

  T03: function (h, mode) {
    if (mode === 'fix') {
      h.act('t3-spot', { 'data-id': 'hand' }); h.act('t3-confirm'); openYellow(h, 'Y10', 'T03');
      h.act('t3-spot', { 'data-id': 'forearm' }); h.act('t3-confirm');
      assert.equal(h.E.findFlag(h.state, 'Y10').status, 'resolved');
    } else if (mode === 'keep') {
      h.act('t3-spot', { 'data-id': 'hand' }); h.act('t3-confirm'); openYellow(h, 'Y10', 'T03');
      h.act('t3-spot', { 'data-id': 'hand' }); h.act('t3-confirm');
      assert.equal(h.E.findFlag(h.state, 'Y10').status, 'kept');
    } else if (mode === 'skip') {
      h.act('t3-spot', { 'data-id': 'hand' }); h.act('t3-confirm'); openYellow(h, 'Y10', 'T03');
      h.act('t3-skip');
      assert.equal(h.E.findFlag(h.state, 'Y10').status, 'kept');
    } else {
      h.act('t3-spot', { 'data-id': 'forearm' }); h.act('t3-confirm');
    }
  },

  T04: function (h, mode) {
    if (mode === 'fix') {
      h.act('t4-hard'); openYellow(h, 'Y11', 'T04');
      for (let i = 0; i < 3; i++) h.act('t4-gentle');
      assert.equal(h.E.findFlag(h.state, 'Y11').status, 'resolved');
    } else if (mode === 'keep') {
      h.act('t4-none'); openYellow(h, 'Y11', 'T04');
      h.act('t4-hard');
      assert.equal(h.E.findFlag(h.state, 'Y11').status, 'kept');
    } else if (mode === 'skip') {
      h.act('t4-hard'); openYellow(h, 'Y11', 'T04');
      h.act('t4-skip');
      assert.equal(h.E.findFlag(h.state, 'Y11').status, 'kept');
    } else {
      for (let i = 0; i < 3; i++) h.act('t4-gentle');
    }
  },

  T05: function (h, mode) {
    if (mode === 'red') {
      h.act('as-choice', { 'data-opt': 'touch' });
      assert.equal(h.step().id, 'T05');
      assert.ok(h.E.findFlag(h.state, 'R10'));
      h.flushModals();
    } else {
      h.act('as-choice', { 'data-opt': 'aseptic' });
    }
  },

  T06: function (h, mode) {
    if (mode === 'fix') {
      h.input('fillPct', 20); h.act('drip-submit'); openYellow(h, 'Y12', 'T06');
      h.input('fillPct', 60); h.act('drip-submit');
      assert.equal(h.E.findFlag(h.state, 'Y12').status, 'resolved');
    } else if (mode === 'keep') {
      h.input('fillPct', 20); h.act('drip-submit'); openYellow(h, 'Y12', 'T06');
      h.act('drip-submit');
      assert.equal(h.E.findFlag(h.state, 'Y12').status, 'kept');
    } else if (mode === 'skip') {
      h.input('fillPct', 20); h.act('drip-submit'); openYellow(h, 'Y12', 'T06');
      h.act('drip-skip');
      assert.equal(h.E.findFlag(h.state, 'Y12').status, 'kept');
    } else {
      h.input('fillPct', 60); h.act('drip-submit');
    }
  },

  T07: function (h, mode) {
    if (mode === 'red') {
      h.act('seq-pick', { 'data-id': 'flush' });
      assert.equal(h.step().id, 'T07');
      assert.ok(h.E.findFlag(h.state, 'R11'));
      h.flushModals();
    } else {
      for (const op of ['open', 'flush', 'close', 'cover']) h.act('seq-pick', { 'data-id': op });
    }
  },

  T08: function (h, mode) {
    const hasPillowBtn = h.html().includes('data-action="t8-pillow"');
    h.lastPillowUi = hasPillowBtn;
    if (mode === 'fix') {
      h.act('t8-submit'); openYellow(h, 'Y13', 'T08');
      h.act('t8-paper'); h.act('t8-submit');
      assert.equal(h.E.findFlag(h.state, 'Y13').status, 'resolved');
    } else if (mode === 'keep') {
      h.act('t8-submit'); openYellow(h, 'Y13', 'T08');
      h.act('t8-submit');
      assert.equal(h.E.findFlag(h.state, 'Y13').status, 'kept');
    } else if (mode === 'skip') {
      h.act('t8-submit'); openYellow(h, 'Y13', 'T08');
      h.act('t8-skip');
      assert.equal(h.E.findFlag(h.state, 'Y13').status, 'kept');
    } else {
      if (hasPillowBtn) h.act('t8-pillow');
      h.act('t8-paper'); h.act('t8-submit');
    }
  },

  T09: function (h, mode) {
    if (mode === 'red') {
      h.act('hyg-pick', { 'data-id': 'gloves' });
      assert.equal(h.step().id, 'T09');
      assert.ok(h.E.findFlag(h.state, 'R12'));
      h.flushModals();
    } else {
      h.act('hyg-pick', { 'data-id': 'scrub' });
      h.act('hyg-pick', { 'data-id': 'gloves' });
    }
  },

  T10: function (h, mode) {
    if (mode === 'fix') {
      h.input('garrotCm', '5'); h.act('garrot-submit'); openYellow(h, 'Y14', 'T10');
      h.input('garrotCm', '12'); h.act('garrot-submit');
      assert.equal(h.E.findFlag(h.state, 'Y14').status, 'resolved');
    } else if (mode === 'keep') {
      h.input('garrotCm', '5'); h.act('garrot-submit'); openYellow(h, 'Y14', 'T10');
      h.input('garrotCm', '25'); h.act('garrot-submit');
      assert.equal(h.E.findFlag(h.state, 'Y14').status, 'kept');
    } else if (mode === 'skip') {
      h.input('garrotCm', '5'); h.act('garrot-submit'); openYellow(h, 'Y14', 'T10');
      h.act('garrot-skip');
      assert.equal(h.E.findFlag(h.state, 'Y14').status, 'kept');
    } else {
      h.input('garrotCm', '12'); h.act('garrot-submit');
    }
  },

  T11: function (h, mode) {
    if (mode === 'red') {
      h.act('as-choice', { 'data-opt': 'small' });
      assert.equal(h.step().id, 'T11');
      assert.ok(h.E.findFlag(h.state, 'R13'));
      h.flushModals();
    } else {
      h.act('as-choice', { 'data-opt': 'correct' });
    }
  },

  T12: function (h, mode) {
    if (mode === 'red') {
      h.act('as-choice', { 'data-opt': 'touch' });
      assert.equal(h.step().id, 'T12');
      assert.ok(h.E.findFlag(h.state, 'R14'));
      h.flushModals();
    } else {
      h.act('as-choice', { 'data-opt': 'correct' });
    }
  },

  T13: function (h, mode) {
    if (mode === 'red') {
      h.act('ang-submit');
      assert.equal(h.step().id, 'T13');
      assert.ok(h.E.findFlag(h.state, 'R15'));
      h.flushModals();
    } else {
      h.act('ang-cang');
      h.act('ang-bevel', { 'data-val': 'up' });
      h.act('ang-depth', { 'data-val': '2/3' });
      h.input('angle', '35');
      h.act('ang-submit');
    }
  },

  T14: function (h, mode) {
    if (mode === 'fix') {
      h.act('seq-pick', { 'data-id': 'garrot' }); openYellow(h, 'Y15', 'T14');
      h.act('seq-pick', { 'data-id': 'retract' });
      h.act('seq-pick', { 'data-id': 'flash' });
      h.act('seq-pick', { 'data-id': 'garrot' });
      assert.equal(h.E.findFlag(h.state, 'Y15').status, 'resolved');
    } else if (mode === 'keep') {
      h.act('seq-pick', { 'data-id': 'garrot' }); openYellow(h, 'Y15', 'T14');
      h.act('seq-pick', { 'data-id': 'garrot' });
      assert.equal(h.E.findFlag(h.state, 'Y15').status, 'kept');
    } else if (mode === 'skip') {
      h.act('seq-pick', { 'data-id': 'garrot' }); openYellow(h, 'Y15', 'T14');
      h.act('seq-skip');
      assert.equal(h.E.findFlag(h.state, 'Y15').status, 'kept');
    } else {
      for (const op of ['retract', 'flash', 'garrot']) h.act('seq-pick', { 'data-id': op });
    }
  },

  T15: function (h, mode) {
    if (mode === 'red') {
      h.act('seq-pick', { 'data-id': 'connect' });
      assert.equal(h.step().id, 'T15');
      assert.ok(h.E.findFlag(h.state, 'R16'));
      h.flushModals();
    } else {
      for (const op of ['remove-syringe', 'connect', 'dispose']) h.act('seq-pick', { 'data-id': op });
    }
  },

  T16: function (h, mode) {
    if (mode === 'fix') {
      h.act('rate-pick', { 'data-id': 'full' }); openYellow(h, 'Y16', 'T16');
      h.act('rate-pick', { 'data-id': 'slow' });
      assert.equal(h.E.findFlag(h.state, 'Y16').status, 'resolved');
    } else if (mode === 'keep') {
      h.act('rate-pick', { 'data-id': 'full' }); openYellow(h, 'Y16', 'T16');
      h.act('rate-pick', { 'data-id': 'full' });
      assert.equal(h.E.findFlag(h.state, 'Y16').status, 'kept');
    } else if (mode === 'skip') {
      h.act('rate-pick', { 'data-id': 'full' }); openYellow(h, 'Y16', 'T16');
      h.act('rate-skip');
      assert.equal(h.E.findFlag(h.state, 'Y16').status, 'kept');
    } else {
      h.act('rate-pick', { 'data-id': 'slow' });
    }
  },

  T17: function (h, mode) {
    if (mode === 'red') {
      h.act('seq-pick', { 'data-id': 'nonsterile' });
      assert.equal(h.step().id, 'T17');
      assert.ok(h.E.findFlag(h.state, 'R18'));
      h.flushModals();
    } else {
      for (const op of ['fix-hub', 'gauze', 'tape']) h.act('seq-pick', { 'data-id': op });
    }
  },

  T18: function (h, mode) {
    if (mode === 'fix') {
      h.act('glove-pick', { 'data-id': 'forget' }); openYellow(h, 'Y17', 'T18');
      h.act('glove-pick', { 'data-id': 'correct' });
      assert.equal(h.E.findFlag(h.state, 'Y17').status, 'resolved');
    } else if (mode === 'keep') {
      h.act('glove-pick', { 'data-id': 'bare' }); openYellow(h, 'Y17', 'T18');
      h.act('glove-pick', { 'data-id': 'bare' });
      assert.equal(h.E.findFlag(h.state, 'Y17').status, 'kept');
    } else if (mode === 'skip') {
      h.act('glove-pick', { 'data-id': 'forget' }); openYellow(h, 'Y17', 'T18');
      h.act('glove-skip');
      assert.equal(h.E.findFlag(h.state, 'Y17').status, 'kept');
    } else {
      h.act('glove-pick', { 'data-id': 'correct' });
    }
  },

  T19: function (h, mode) {
    if (mode === 'red') {
      h.act('tm-skip');
      assert.equal(h.step().id, 'T19');
      assert.ok(h.E.findFlag(h.state, 'R17'));
      h.flushModals();
    } else if (mode === 'oehlecker') {
      h.act('tm-branch', { 'data-branch': 'oehlecker' });
      h.input('oeVolume', '20'); h.input('oeRate', '9');
      h.act('tm-oe-start');
    } else {
      h.act('tm-branch', { 'data-branch': 'monitor' });
      h.act('tm-start');
      for (const t of ['consciousness', 'vitals', 'compare']) h.act('tm-task', { 'data-task': t });
      h.act('tm-finish');
    }
  },

  T20: function (h, mode) {
    if (mode === 'fix') {
      h.input('rate', '30'); h.act('adj-submit'); openYellow(h, 'Y18', 'T20');
      h.input('rate', '20'); h.act('adj-submit');
      assert.equal(h.E.findFlag(h.state, 'Y18').status, 'resolved');
    } else if (mode === 'keep') {
      h.input('rate', '30'); h.act('adj-submit'); openYellow(h, 'Y18', 'T20');
      h.act('adj-submit');
      assert.equal(h.E.findFlag(h.state, 'Y18').status, 'kept');
    } else if (mode === 'skip') {
      h.input('rate', '30'); h.act('adj-submit'); openYellow(h, 'Y18', 'T20');
      h.act('adj-skip');
      assert.equal(h.E.findFlag(h.state, 'Y18').status, 'kept');
    } else {
      h.input('rate', '20'); h.act('adj-submit');
    }
  },

  T21: function (h, mode) {
    if (mode === 'fix') {
      h.act('adv-toggle', { 'data-id': 'report' }); h.act('adv-submit'); openYellow(h, 'Y19', 'T21');
      h.act('adv-toggle', { 'data-id': 'no-adjust' });
      h.act('adv-toggle', { 'data-id': 'protect' });
      h.act('adv-submit');
      assert.equal(h.E.findFlag(h.state, 'Y19').status, 'resolved');
    } else if (mode === 'keep') {
      h.act('adv-toggle', { 'data-id': 'report' }); h.act('adv-submit'); openYellow(h, 'Y19', 'T21');
      h.act('adv-submit');
      assert.equal(h.E.findFlag(h.state, 'Y19').status, 'kept');
    } else if (mode === 'skip') {
      h.act('adv-toggle', { 'data-id': 'report' }); h.act('adv-submit'); openYellow(h, 'Y19', 'T21');
      h.act('adv-skip');
      assert.equal(h.E.findFlag(h.state, 'Y19').status, 'kept');
    } else {
      for (const id of ['report', 'no-adjust', 'protect']) h.act('adv-toggle', { 'data-id': id });
      h.act('adv-submit');
    }
  },

  T22: function (h, mode) {
    if (mode === 'fix') {
      h.act('comf-submit'); openYellow(h, 'Y20', 'T22');
      h.act('comf-toggle', { 'data-id': 'report' });
      h.act('comf-toggle', { 'data-id': 'comfort' });
      h.act('comf-submit');
      assert.equal(h.E.findFlag(h.state, 'Y20').status, 'resolved');
    } else if (mode === 'keep') {
      h.act('comf-submit'); openYellow(h, 'Y20', 'T22');
      h.act('comf-submit');
      assert.equal(h.E.findFlag(h.state, 'Y20').status, 'kept');
    } else if (mode === 'skip') {
      h.act('comf-submit'); openYellow(h, 'Y20', 'T22');
      h.act('comf-skip');
      assert.equal(h.E.findFlag(h.state, 'Y20').status, 'kept');
    } else {
      h.act('comf-toggle', { 'data-id': 'report' });
      h.act('comf-toggle', { 'data-id': 'comfort' });
      h.act('comf-submit');
    }
  },

  T23: function (h, mode) {
    const bins = { 'w-needle': mode === 'red' ? 'bag' : 'sharps', 'w-syringe': 'bag', 'w-gauze': 'bag', 'w-vial': 'bag' };
    for (const item of Object.keys(bins)) h.act('cl-bin', { 'data-item': item, 'data-bin': bins[item] });
    h.act('cl-handwash');
    h.input('chartBp', '110/70'); h.input('chartPulse', '86'); h.input('chartTemp', '37,0');
    h.act('cl-submit');
    if (mode === 'red') {
      assert.equal(h.step().id, 'T23');
      const f = h.E.findFlag(h.state, 'R19');
      assert.ok(f && /bỏ sai nơi/.test(f.extra || ''), 'R19 phải nêu rõ chi tiết lỗi phân loại rác');
      h.flushModals();
    }
  }
};

function playP4(h, opts) {
  opts = opts || {};
  const fix = opts.wrongFix || [], keep = opts.wrongKeep || [], skip = opts.wrongSkip || [], red = opts.wrongRed || [];
  const modes = opts.modes || {};
  let guard = 0;
  while (h.state.challengeIndex === 3 && h.state.screen === 'step' && !h.state.blocked) {
    assert.ok(guard++ < 40, 'Chặng 4 không tiến (kẹt ở ' + h.step().id + ')');
    const id = h.step().id;
    if (opts.stopBefore && id === opts.stopBefore) break;
    let mode = modes[id] || 'ok';
    if (fix.includes(id)) mode = 'fix';
    else if (keep.includes(id)) mode = 'keep';
    else if (skip.includes(id)) mode = 'skip';
    else if (red.includes(id)) mode = 'red';
    const fn = P4_PLAY[id];
    assert.ok(fn, 'chưa có kịch bản cho bước ' + id);
    h.html(); // mọi bước phải render được ở trạng thái hiện tại
    fn(h, mode);
  }
  return h.state.screen;
}

function startNextChapter(h) {
  h.nextChapter();
  assert.equal(h.state.screen, 'intro');
  h.startIntroChapter();
  assert.equal(h.state.screen, 'step');
}
// ================================================================ KỊCH BẢN
function fullJourney(cfg) {
  cfg = cfg || {};
  const h = makeHarness(app);
  h.startJourney();
  assert.equal(h.step().id, 'P1-01');
  playP1(h);
  assert.equal(h.state.screen, 'summary');
  startNextChapter(h);
  assert.equal(h.state.challengeIndex, 1);
  assert.equal(h.step().id, 'P2-01');
  playP2(h, cfg.p2 || {});
  startNextChapter(h);
  assert.equal(h.state.challengeIndex, 2);
  assert.equal(h.step().id, 'P3-01');
  if (cfg.p3) cfg.p3(h); else playP3Happy(h);
  assert.equal(h.state.screen, 'summary');
  startNextChapter(h);
  assert.equal(h.state.challengeIndex, 3);
  assert.equal(h.step().id, 'T01');
  if (cfg.stopAtP4) return h;
  assert.equal(playP4(h, cfg.p4 || {}), 'summary');
  return h;
}

console.log('NPSim flow23 tests – v' + app.NPSIM_CONTENT.version + ' · ' + app.NPSIM_CONTENT.scoring.maxPointsTotal + ' điểm [ĐX]');

test('Hành trình đúng hết 4 chặng: 54/54 = 100%, ĐẠT, không cờ', () => {
  const h = fullJourney();
  assert.equal(h.state.screen, 'summary');
  assert.equal(h.state.challengeIndex, 3);
  const ev = h.evaluate();
  assert.equal(ev.score, 54);
  assert.equal(ev.maxPoints, 54);
  assert.equal(ev.percent, 100);
  assert.equal(ev.status, 'DAT');
  assert.equal(ev.redCount, 0);
  assert.equal(ev.yellowCount, 0);
  assert.equal(ev.missingCount, 0);
  assert.equal(ev.reasons.length, 0);
  assert.equal(ev.byChallenge.map((b) => b.id + ':' + b.score + '/' + b.maxPoints).join(','), 'P1:8/8,P2:4/4,P3:19/19,P4:23/23');
  assert.equal(h.state.flags.length, 0);
  assert.equal(h.lastPillowUi, true, 'có D10 trong mâm thì T08 hiện nút gối kê tay tùy chọn');
  h.enterResult();
  assert.equal(h.state.screen, 'result');
  assert.equal(h.state.recorded, true);
  assert.equal(h.state.journalEntry.score, 54);
  assert.equal(h.state.journalEntry.percent, 100);
  assert.equal(h.state.journalEntry.status, 'DAT');
  assert.equal(h.state.journalEntry.missing, 0);
});

test('10 cờ vàng đã sửa (P2 4 + P4 6) → 44/54 = 81,5% vẫn ĐẠT', () => {
  const h = fullJourney({
    p2: { wrongFix: ['P2-01', 'P2-02', 'P2-03', 'P2-05'] },
    p4: { wrongFix: ['T02', 'T03', 'T04', 'T06', 'T08', 'T10'] }
  });
  assert.equal(h.state.flags.map((f) => f.id + ':' + f.status).join(','),
    'Y05:resolved,Y06:resolved,Y07:resolved,Y08:resolved,Y09:resolved,Y10:resolved,Y11:resolved,Y12:resolved,Y13:resolved,Y14:resolved');
  const ev = h.evaluate();
  assert.equal(ev.score, 44);
  assert.equal(ev.percent, 81.5);
  assert.equal(ev.status, 'DAT');
  assert.equal(ev.reasons.length, 0);
  assert.equal(ev.yellowCount, 10);
  assert.equal(ev.yellowResolved, 10);
  assert.equal(ev.yellowKept, 0);
  assert.equal(ev.redCount, 0);
  assert.equal(ev.byChallenge.map((b) => b.id + ':' + b.score + '/' + b.maxPoints).join(','), 'P1:8/8,P2:0/4,P3:19/19,P4:17/23');
  assert.equal(ev.byChallenge[1].percent, 0);
  assert.equal(ev.byChallenge[3].percent, 73.9);
});

test('11 cờ vàng (thêm T14) → 43/54 = 79,6% → RỚT nêu rõ tỉ lệ dưới ngưỡng', () => {
  const h = fullJourney({
    p2: { wrongFix: ['P2-01', 'P2-02', 'P2-03', 'P2-05'] },
    p4: { wrongFix: ['T02', 'T03', 'T04', 'T06', 'T08', 'T10', 'T14'] }
  });
  const ev = h.evaluate();
  assert.equal(ev.score, 43);
  assert.equal(ev.maxPoints, 54);
  assert.equal(ev.percent, 79.6);
  assert.equal(ev.status, 'ROT');
  assert.equal(ev.redCount, 0);
  assert.equal(ev.yellowCount, 11);
  assert.equal(ev.yellowResolved, 11);
  assert.equal(ev.reasons.length, 1);
  assert.equal(ev.reasons[0], 'Tỉ lệ 79,6% < ngưỡng 80%');
  assert.equal(ev.byChallenge.map((b) => b.id + ':' + b.score + '/' + b.maxPoints).join(','), 'P1:8/8,P2:0/4,P3:19/19,P4:16/23');
});

test('1 cờ đỏ (T05 – R10) không trừ điểm: vẫn 54/54 = 100% nhưng RỚT', () => {
  const h = fullJourney({ p4: { wrongRed: ['T05'] } });
  assert.equal(h.state.flags.map((f) => f.id + ':' + f.status).join(','), 'R10:recorded');
  const ev = h.evaluate();
  assert.equal(ev.score, 54);
  assert.equal(ev.percent, 100);
  assert.equal(ev.status, 'ROT');
  assert.equal(ev.redCount, 1);
  assert.equal(ev.yellowCount, 0);
  assert.equal(ev.reasons.length, 1);
  assert.equal(ev.reasons[0], 'Có 1 cờ đỏ (lỗi điểm liệt): R10');
  assert.equal(ev.byChallenge[3].score, 23);
  assert.equal(ev.byChallenge[3].red, 1);
  h.enterResult();
  assert.equal(h.state.journalEntry.status, 'ROT');
  assert.equal(h.state.journalEntry.score, 54);
  assert.equal(h.state.journalEntry.red, 1);
});
test('P3-01 bỏ khẩu trang → cờ đỏ R08, không trừ điểm nhưng vẫn 54/54 = 100% RỚT', () => {
  const h = fullJourney({
    p3: (hh) => {
      playP3_01(hh, { skipMask: true });
      finishP3_02(hh);
      collectClean(hh);
      hh.act('tray-continue');
    }
  });
  const r08 = h.E.findFlag(h.state, 'R08');
  assert.ok(r08 && r08.kind === 'red' && r08.status === 'recorded');
  assert.match(r08.extra, /khẩu trang/);
  const ev = h.evaluate();
  assert.equal(ev.score, 54);
  assert.equal(ev.percent, 100);
  assert.equal(ev.status, 'ROT');
  assert.equal(ev.redCount, 1);
  assert.equal(ev.yellowCount, 0);
  assert.equal(ev.reasons[0], 'Có 1 cờ đỏ (lỗi điểm liệt): R08');
  assert.equal(ev.byChallenge[2].id, 'P3');
  assert.equal(ev.byChallenge[2].score, 19);
  assert.equal(ev.byChallenge[2].red, 1);
});

test('Giữ / bỏ qua cờ vàng ở Chặng 2 và Chặng 4 → 6 cờ kept, 48/54 = 88,9% vẫn ĐẠT', () => {
  const h = fullJourney({
    p2: { wrongKeep: ['P2-01'], wrongSkip: ['P2-02'] },
    p4: { wrongKeep: ['T02', 'T18'], wrongSkip: ['T04', 'T21'] }
  });
  assert.equal(h.state.flags.map((f) => f.id + ':' + f.status).join(','),
    'Y05:kept,Y06:kept,Y09:kept,Y11:kept,Y17:kept,Y19:kept');
  const ev = h.evaluate();
  assert.equal(ev.score, 48);
  assert.equal(ev.percent, 88.9);
  assert.equal(ev.status, 'DAT');
  assert.equal(ev.redCount, 0);
  assert.equal(ev.yellowCount, 6);
  assert.equal(ev.yellowResolved, 0);
  assert.equal(ev.yellowKept, 6);
  assert.equal(ev.yellowOpen, 0);
  const p2 = ev.byChallenge[1], p4 = ev.byChallenge[3];
  assert.equal(p2.score, 2);
  assert.equal(p2.maxPoints, 4);
  assert.equal(p2.percent, 50);
  assert.equal(p2.yellow, 2);
  assert.equal(p2.yellowKept, 2);
  assert.equal(p4.score, 19);
  assert.equal(p4.maxPoints, 23);
  assert.equal(p4.percent, 82.6);
  assert.equal(p4.yellow, 4);
  assert.equal(p4.yellowKept, 4);
});

test('Mâm thiếu D10 (tùy chọn) + D12: chốt mâm trừ điểm, chặn T07, quay lại Chặng 3 lấy bù rồi hoàn tất', () => {
  const h = makeHarness(app);
  h.startJourney();
  playP1(h);
  startNextChapter(h);
  playP2(h);
  startNextChapter(h);
  playP3_01(h);
  finishP3_02(h);
  collectClean(h, { skip: ['D12', 'D10'] });

  h.act('tray-continue'); // lần 1: xác nhận còn thiếu
  assert.equal(h.step().id, 'P3-03');
  assert.equal(h.stepState('P3-03').confirmMissing, true);
  assert.equal(h.E.ensureTray(h.state).submitted, false);
  assert.equal(h.E.trayMissing(h.state, h.content).length, 2, 'danh sách thiếu có sẵn nhưng chưa tính khi chưa chốt mâm');
  const beforeSubmit = h.evaluate();
  assert.equal(beforeSubmit.missingCount, 0, 'chưa chốt mâm thì chưa tính thiếu');
  assert.equal(beforeSubmit.trayDeduction, 0);
  assert.equal(beforeSubmit.score, 54);
  assert.equal(beforeSubmit.byChallenge[2].score, 19);

  h.act('tray-continue'); // lần 2: chốt mâm dù thiếu
  assert.equal(h.state.screen, 'summary');
  assert.equal(h.state.challengeIndex, 2);
  assert.equal(h.E.ensureTray(h.state).submitted, true);
  let ev = h.evaluate();
  assert.equal(ev.missingTools.map((m) => m.id + ':' + m.need + ':' + m.have).join(','), 'D10:1:0,D12:1:0');
  assert.equal(ev.missingCount, 2);
  assert.equal(ev.trayDeduction, 2);
  assert.equal(ev.score, 52);
  assert.equal(ev.percent, 96.3);
  assert.equal(ev.status, 'DAT');
  assert.equal(ev.byChallenge[2].score, 17);
  assert.equal(ev.byChallenge[2].missing, 2);

  startNextChapter(h);
  assert.equal(h.step().id, 'T01');
  assert.equal(playP4(h), 'step');
  assert.equal(h.step().id, 'T07');
  assert.ok(h.state.blocked && h.state.blocked.stepId === 'T07');
  assert.equal(h.state.blocked.missing.map((m) => m.id).join(','), 'D12');
  assert.equal(h.state.completed.T06, true);
  assert.equal(h.state.completed.T07, undefined);

  h.goFixTools();
  assert.equal(h.state.challengeIndex, 2);
  assert.equal(h.step().id, 'P3-03');
  assert.ok(h.state.returnTo && h.state.returnTo.stepIndex === 6);
  collect(h, 'D12', 'ngoai-khan-sach');
  h.act('tray-continue'); // lần 1: còn thiếu D10 → xác nhận
  assert.equal(h.stepState('P3-03').confirmMissing, true);
  assert.equal(h.state.screen, 'step');
  assert.equal(h.evaluate().score, 53, 'D10 thiếu 1 điểm sau khi đã có D12');
  assert.equal(h.evaluate().byChallenge[2].score, 18);
  h.act('tray-continue'); // lần 2: chốt → quay lại T07
  assert.equal(h.step().id, 'T07');
  assert.equal(h.state.challengeIndex, 3);
  assert.equal(h.state.stepIndex, 6);
  assert.equal(h.state.blocked, null);
  assert.equal(h.state.returnTo, null);

  assert.equal(playP4(h), 'summary');
  assert.equal(h.lastPillowUi, false, 'thiếu D10 nên T08 không hiện nút gối kê tay');
  ev = h.evaluate();
  assert.equal(ev.score, 53);
  assert.equal(ev.percent, 98.1);
  assert.equal(ev.status, 'DAT');
  assert.equal(ev.missingCount, 1);
  assert.equal(ev.missingTools.map((m) => m.id).join(','), 'D10');
  assert.equal(ev.trayDeduction, 1);
  assert.equal(ev.byChallenge.map((b) => b.id + ':' + b.score + '/' + b.maxPoints).join(','), 'P1:8/8,P2:4/4,P3:18/19,P4:23/23');
  h.enterResult();
  assert.equal(h.state.journalEntry.score, 53);
  assert.equal(h.state.journalEntry.percent, 98.1);
  assert.equal(h.state.journalEntry.missing, 1);
  assert.equal(h.state.journalEntry.status, 'DAT');
});

test('Thiếu D14 (cần 3) + cảnh báo sai vùng/đồ nhiễu không trừ điểm; quay lại bổ sung D14 để mở chặn T17', () => {
  const h = makeHarness(app);
  h.startJourney();
  playP1(h);
  startNextChapter(h);
  playP2(h);
  startNextChapter(h);
  playP3_01(h);
  assert.equal(h.step().id, 'P3-02');

  // P3-02: chỉ có D01 → chưa sang bước 3
  collect(h, 'D01', 'trong-khan-vo-khuan');
  h.act('tray-continue');
  assert.equal(h.step().id, 'P3-02');
  assert.match(h.stepState('P3-02').warn, /D02/);
  assert.notEqual(h.state.completed['P3-02'], true);
  for (const id of ['D02', 'D03', 'D04', 'D05']) collect(h, id, 'trong-khan-vo-khuan');
  h.act('tray-continue');
  assert.equal(h.step().id, 'P3-03');

  // Xếp nhầm vùng / đồ nhiễu: chỉ nhắc nhở, không cờ, không trừ điểm
  collect(h, 'D06', 'trong-khan-vo-khuan');
  assert.match(h.stepState('P3-03').warn, /Sai vùng/);
  assert.equal(h.E.trayQty(h.state, 'D06'), 0);
  assert.equal(h.state.flags.length, 0);
  h.act('tray-select', { 'data-id': 'X01' });
  h.act('tray-zone', { 'data-zone': 'ngoai-khan-sach' });
  let trayNow = h.E.ensureTray(h.state);
  assert.equal(trayNow.discarded.X01, true);
  assert.equal(trayNow.qty.X01 || 0, 0);
  assert.equal(trayNow.collected.X01, undefined);
  assert.equal(h.state.flags.length, 0);
  collect(h, 'X02', 'khong-lay');
  assert.equal(h.E.ensureTray(h.state).discarded.X02, true);
  assert.equal(h.state.flags.length, 0);

  collectClean(h, { d14Qty: 1 });
  assert.equal(h.E.trayQty(h.state, 'D14'), 1);
  h.act('tray-continue'); // lần 1: xác nhận thiếu D14
  assert.equal(h.stepState('P3-03').confirmMissing, true);
  assert.equal(h.E.ensureTray(h.state).submitted, false);
  h.act('tray-continue'); // lần 2: chốt mâm
  assert.equal(h.state.screen, 'summary');
  assert.equal(h.state.challengeIndex, 2);
  let ev = h.evaluate();
  assert.equal(ev.missingCount, 1);
  assert.equal(ev.missingTools[0].id, 'D14');
  assert.equal(ev.missingTools[0].need, 3);
  assert.equal(ev.missingTools[0].have, 1);
  assert.equal(ev.trayDeduction, 1);
  assert.equal(ev.score, 53);
  assert.equal(ev.percent, 98.1);
  assert.equal(ev.status, 'DAT');
  assert.equal(ev.yellowCount, 0);
  assert.equal(ev.redCount, 0);
  assert.equal(ev.byChallenge[2].score, 18);
  assert.equal(ev.byChallenge[2].missing, 1);
  assert.equal(h.state.flags.length, 0);

  startNextChapter(h);
  assert.equal(playP4(h), 'step');
  assert.equal(h.step().id, 'T17');
  assert.ok(h.state.blocked && h.state.blocked.stepId === 'T17');
  assert.equal(h.state.blocked.missing.map((m) => m.id + ':' + m.need + ':' + m.have).join(','), 'D14:3:1');
  assert.equal(h.state.completed.T16, true);

  h.goFixTools();
  assert.equal(h.step().id, 'P3-03');
  collect(h, 'D14', 'ngoai-khan-sach', 2);
  assert.equal(h.E.trayQty(h.state, 'D14'), 3);
  assert.equal(h.stepState('P3-03').confirmMissing, false);
  h.act('tray-continue'); // đủ rồi → chốt ngay, không cần xác nhận
  assert.equal(h.step().id, 'T17');
  assert.equal(h.state.challengeIndex, 3);
  assert.equal(h.state.blocked, null);
  ev = h.evaluate();
  assert.equal(ev.missingCount, 0);
  assert.equal(ev.trayDeduction, 0);
  assert.equal(ev.score, 54);
  assert.equal(ev.percent, 100);
  assert.equal(ev.byChallenge[2].score, 19);

  assert.equal(playP4(h), 'summary');
  ev = h.evaluate();
  assert.equal(ev.score, 54);
  assert.equal(ev.maxPoints, 54);
  assert.equal(ev.percent, 100);
  assert.equal(ev.status, 'DAT');
  assert.equal(ev.redCount, 0);
  assert.equal(ev.yellowCount, 0);
  assert.equal(h.state.flags.length, 0);
});
test('P2-04 tùy chọn 0 điểm: hỗ trợ tiểu tiện → T02 ghi nhận; chọn sai rồi bỏ qua → không cờ, P2 vẫn 4/4', () => {
  const h1 = makeHarness(app);
  h1.startJourney();
  playP1(h1);
  startNextChapter(h1);
  playP2(h1, { assistVoid: true });
  assert.equal(h1.state.screen, 'summary');
  assert.equal(h1.state.vitals.optionalVoid, 'assist');
  assert.equal(h1.state.flags.length, 0);
  assert.equal(h1.evaluate().byChallenge[1].score, 4);
  startNextChapter(h1);
  playP3Happy(h1);
  startNextChapter(h1);
  assert.equal(h1.step().id, 'T01');
  assert.equal(playP4(h1, { stopBefore: 'T02' }), 'step');
  assert.equal(h1.step().id, 'T02');
  assert.match(h1.html(), /hỗ trợ tiểu tiện/);
  assert.equal(playP4(h1), 'summary');
  const ev1 = h1.evaluate();
  assert.equal(ev1.score, 54);
  assert.equal(ev1.percent, 100);
  assert.equal(ev1.status, 'DAT');
  assert.equal(ev1.yellowCount, 0);

  const h2 = makeHarness(app);
  h2.startJourney();
  playP1(h2);
  startNextChapter(h2);
  playP2(h2, { wrongVoid: true });
  assert.equal(h2.state.screen, 'summary');
  assert.equal(h2.state.vitals.optionalVoid, 'lie');
  assert.equal(h2.state.flags.length, 0);
  assert.equal(h2.evaluate().byChallenge[1].score, 4);
  assert.equal(h2.evaluate().byChallenge[1].percent, 100);
  assert.equal(h2.evaluate().maxPoints, 54);
});

test('Cảnh báo không cấm: câu dẫn dắt T01, đo lại T02, Oehlecker nhập sai thông số – không cấm, không trừ điểm', () => {
  const h = fullJourney({ stopAtP4: true });
  assert.equal(h.step().id, 'T01');
  h.act('id3-toggle', { 'data-id': 'leading' });
  const st1 = h.stepState('T01');
  assert.match(st1.warn, /dẫn dắt/);
  assert.equal(st1.done.leading, undefined);
  assert.equal(h.state.flags.length, 0);
  assert.equal(h.step().id, 'T01');
  for (const a of h.step().actions) h.act('id3-toggle', { 'data-id': a.id });
  h.act('id3-submit');
  assert.equal(h.step().id, 'T02');

  h.act('t2-remeasure');
  const st2 = h.stepState('T02');
  assert.ok(st2.warn && /Q7/.test(st2.warn));
  assert.equal(h.step().id, 'T02');
  assert.equal(h.state.flags.length, 0);
  h.act('t2-optional');
  assert.equal(h.stepState('T02').optional, true);
  h.act('t2-optional');
  assert.equal(h.stepState('T02').optional, false);
  h.act('t2-confirm');
  h.act('t2-submit');
  assert.equal(h.step().id, 'T03');

  assert.equal(playP4(h, { stopBefore: 'T19' }), 'step');
  assert.equal(h.step().id, 'T19');
  h.act('tm-branch', { 'data-branch': 'oehlecker' });
  h.input('oeVolume', '10');
  h.input('oeRate', '20');
  h.act('tm-oe-start');
  assert.equal(h.step().id, 'T19');
  assert.match(h.stepState('T19').warn, /chưa đúng/);
  assert.equal(h.E.findFlag(h.state, 'R17'), null);
  assert.equal(h.state.flags.length, 0);

  h.input('oeVolume', '20');
  h.input('oeRate', '7');
  h.act('tm-oe-start');
  assert.equal(h.step().id, 'T19');
  assert.match(h.stepState('T19').warn, /chưa đúng/);
  assert.equal(h.E.findFlag(h.state, 'R17'), null);

  h.input('oeRate', '8');
  h.act('tm-oe-start');
  assert.equal(h.step().id, 'T20');
  assert.equal(h.E.findFlag(h.state, 'R17'), null);
  assert.equal(h.state.completed.T19, true);
  assert.equal(h.state.flags.length, 0);

  assert.equal(playP4(h), 'summary');
  const ev = h.evaluate();
  assert.equal(ev.score, 54);
  assert.equal(ev.maxPoints, 54);
  assert.equal(ev.percent, 100);
  assert.equal(ev.status, 'DAT');
  assert.equal(ev.redCount, 0);
  assert.equal(ev.yellowCount, 0);
  assert.equal(h.state.flags.length, 0);
});

test('Đủ 11 cờ đỏ Chặng 4 (T01, T05, T07, T09, T11, T12, T13, T15, T17, T19, T23) → vẫn 54/54 = 100% nhưng RỚT', () => {
  const h = fullJourney({
    p4: { wrongRed: ['T01', 'T05', 'T07', 'T09', 'T11', 'T12', 'T13', 'T15', 'T17', 'T19', 'T23'] }
  });
  assert.equal(h.state.flags.map((f) => f.id + ':' + f.status).join(','),
    'R09:recorded,R10:recorded,R11:recorded,R12:recorded,R13:recorded,R14:recorded,R15:recorded,R16:recorded,R18:recorded,R17:recorded,R19:recorded');
  const r19 = h.E.findFlag(h.state, 'R19');
  assert.match(r19.extra, /bỏ sai nơi/);
  const ev = h.evaluate();
  assert.equal(ev.score, 54);
  assert.equal(ev.percent, 100);
  assert.equal(ev.status, 'ROT');
  assert.equal(ev.redCount, 11);
  assert.equal(ev.yellowCount, 0);
  assert.equal(ev.reasons.length, 1);
  assert.equal(ev.reasons[0], 'Có 11 cờ đỏ (lỗi điểm liệt): R09, R10, R11, R12, R13, R14, R15, R16, R18, R17, R19');
  assert.equal(ev.byChallenge[3].id, 'P4');
  assert.equal(ev.byChallenge[3].score, 23);
  assert.equal(ev.byChallenge[3].red, 11);
  h.enterResult();
  assert.equal(h.state.journalEntry.status, 'ROT');
  assert.equal(h.state.journalEntry.score, 54);
  assert.equal(h.state.journalEntry.red, 11);
});

test('Sửa đủ 5 cờ vàng Y16–Y20 ở Chặng 4 → 49/54 = 90,7% ĐẠT, riêng P4 18/23 = 78,3%', () => {
  const h = fullJourney({ p4: { wrongFix: ['T16', 'T18', 'T20', 'T21', 'T22'] } });
  assert.equal(h.state.flags.map((f) => f.id + ':' + f.status).join(','),
    'Y16:resolved,Y17:resolved,Y18:resolved,Y19:resolved,Y20:resolved');
  const ev = h.evaluate();
  assert.equal(ev.score, 49);
  assert.equal(ev.maxPoints, 54);
  assert.equal(ev.percent, 90.7);
  assert.equal(ev.status, 'DAT');
  assert.equal(ev.redCount, 0);
  assert.equal(ev.yellowCount, 5);
  assert.equal(ev.yellowResolved, 5);
  assert.equal(ev.yellowKept, 0);
  assert.equal(ev.yellowOpen, 0);
  assert.equal(ev.reasons.length, 0);
  const p4 = ev.byChallenge[3];
  assert.equal(p4.score, 18);
  assert.equal(p4.maxPoints, 23);
  assert.equal(p4.percent, 78.3);
  assert.equal(p4.yellow, 5);
  assert.equal(p4.yellowResolved, 5);
});

console.log(passed + ' test(s) passed.');
