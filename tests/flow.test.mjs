// Smoke test luồng Chặng 1 (không cần trình duyệt): node tests/flow.test.mjs
// Nạp các script browser (engine, content, ui, steps-a, steps-b) vào vm và mô phỏng thao tác qua ctx.api.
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
    addEventListener: () => {},
    document: { getElementById: () => null, querySelector: () => null, addEventListener: () => {} }
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  for (const f of ['app/engine.js', 'app/content.js', 'app/ui.js', 'app/kit.js', 'app/steps-a.js', 'app/steps-b.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sandbox, { filename: f });
  }
  return sandbox;
}

function buttonAttrs(html, action, want) {
  const re = /<button\b[^>]*>/g;
  let m;
  while ((m = re.exec(html))) {
    const a = {};
    for (const x of m[0].matchAll(/([a-zA-Z0-9_-]+)="([^"]*)"/g)) a[x[1]] = x[2].replace(/&quot;/g, '"').replace(/&amp;/g, '&');
    if (a['data-action'] !== action) continue;
    let ok = true;
    for (const k of Object.keys(want)) {
      if (k in a && String(a[k]) !== String(want[k])) { ok = false; break; }
    }
    if (ok) return a;
  }
  return null;
}

function makeHarness(app) {
  const E = app.NPSimEngine, S = app.NPSimSteps, U = app.NPSimUI, content = app.NPSIM_CONTENT;
  const toasts = [], redModals = [];
  let state = E.createState(content);
  const api = {
    stepState(id) { if (!state.steps[id]) state.steps[id] = {}; return state.steps[id]; },
    refresh() {},
    complete(msg) {
      if (msg) toasts.push(msg);
      const step = content.challenge1.steps[state.stepIndex];
      state.flags.forEach((f) => { if (f.kind === 'yellow' && f.status === 'open' && f.stepId === step.id) f.status = 'kept'; });
      state.completed[step.id] = true;
      state.stepIndex += 1;
      if (state.stepIndex >= content.challenge1.steps.length) state.screen = 'summary';
    },
    issueRed(id, opts) { const f = E.issueFlag(state, content, id, opts); return f; },
    issueYellow(id, opts) { return E.issueFlag(state, content, id, opts); },
    resolveYellow(id, via) { return E.resolveYellow(state, content, id, via); },
    keepYellow(id, via) { return E.keepYellow(state, content, id, via); },
    flag(id) { return E.findFlag(state, id); },
    showRed(flag, opts) { redModals.push({ flag, opts: opts || {} }); },
    showRedSequence(ids, done) {
      const q = ids.slice();
      const next = () => {
        if (!q.length) { if (done) done(); return; }
        const f = E.findFlag(state, q.shift());
        if (f) redModals.push({ flag: f, opts: { onClose: next } }); else next();
      };
      next();
    }
  };
  const h = {
    E, S, U, content, toasts, redModals,
    get state() { return state; },
    set state(s) { state = s; },
    step() { return content.challenge1.steps[state.stepIndex]; },
    ctx() { return { state, step: h.step(), content, api }; },
    html() { const step = h.step(); return S[step.id].render(h.ctx()); },
    act(action, attrs = {}) {
      const step = h.step();
      const merged = Object.assign({}, attrs);
      const found = buttonAttrs(h.html(), action, attrs);
      if (found) for (const k of Object.keys(found)) if (!(k in merged)) merged[k] = found[k];
      const el = { disabled: false, getAttribute: (k) => (k in merged ? String(merged[k]) : null) };
      const handled = S[step.id].action(action, el, h.ctx());
      assert.notEqual(handled, false, `action ${action} @ ${step.id} phải được xử lý`);
      return handled;
    },
    input(field, value) { const step = h.step(); S[step.id].input(field, value, h.ctx()); },
    flushModals() {
      let guard = 0;
      while (redModals.length) {
        assert.ok(guard++ < 10, 'quá nhiều modal liên tiếp');
        const m = redModals.shift();
        if (m.opts.onClose) m.opts.onClose();
      }
    }
  };
  return h;
}

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (err) { console.error('  ✗ ' + name); console.error(err.stack || err.message); process.exitCode = 1; }
}

const app = loadApp();

// ---------------------------------------------------------------- HÀNH TRÌNH ĐÚNG HẾT
test('Hành trình đúng hết 8 bước → 8/8, ĐẠT', () => {
  const h = makeHarness(app);
  // B1
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  assert.equal(h.step().id, 'P1-02');
  // B2 AIDET – thứ tự tự do
  for (const id of ['A', 'D', 'I', 'E', 'T']) {
    assert.ok(h.html().includes('aidet-card'));
    h.act('aidet-say', { 'data-id': id });
  }
  assert.equal(h.step().id, 'P1-03');
  // B3 định danh
  assert.ok(h.html().includes('Hỏi trực tiếp người bệnh'));
  h.act('id-method', { 'data-id': 'ask-patient' });
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-wb-check');
  assert.ok(h.html().includes('Khớp hồ sơ'));
  h.act('id-confirm', { 'data-idx': 0 });
  assert.equal(h.step().id, 'P1-04');
  // B4 đối chiếu
  const s4 = h.content.challenge1.steps.find((s) => s.id === 'P1-04');
  for (const f of s4.sheetCheck.fields) { h.act('mg-match-a', { 'data-mg-item': f.id }); h.act('mg-match-b', { 'data-mg-item': f.id }); }
  for (const it of s4.orderCheck.items) { h.act('mg-sort-select', { 'data-mg-item': it.id }); h.act('mg-sort-place', { 'data-mg-zone': it.correctVerdict }); }
  h.act('doc-submit');
  assert.equal(h.step().id, 'P1-05');
  // B5 túi máu
  const s5 = h.content.challenge1.steps.find((s) => s.id === 'P1-05');
  for (const c of s5.labelChecks) { h.act('mg-match-a', { 'data-mg-item': c.id }); h.act('mg-match-b', { 'data-mg-item': c.id }); }
  for (const c of s5.qualityChecks) h.act('bag-quality', { 'data-mg-item': c.id });
  h.act('bag-submit');
  assert.equal(h.step().id, 'P1-06');
  // B6 ghi nhãn
  assert.ok(h.html().includes('BẢN XEM TRƯỚC'));
  h.input('nameBirth', 'Trịnh Văn B – 1984');
  h.input('time', '09:00'); h.input('rate', '20 giọt/phút'); h.input('nurse', 'Ngô Thị D');
  h.act('label-submit');
  assert.equal(h.step().id, 'P1-07');
  // B7 test nhóm máu
  const s7 = h.content.challenge1.steps.find((s) => s.id === 'P1-07');
  assert.equal(s7.options.length, 4);
  assert.equal(s7.rhOptions.length, 2);
  h.act('lab-well', { 'data-id': 'A' });
  h.act('lab-well', { 'data-id': 'D' });
  h.act('lab-choose', { 'data-id': 'A' });
  h.act('lab-rh-choose', { 'data-id': 'D+' });
  h.act('lab-submit');
  assert.equal(h.step().id, 'P1-08');
  // B8 phiếu 5 đúng
  const fr = h.content.challenge1.fiveRights.rows;
  for (const row of fr) {
    h.act('fr-select', { 'data-id': row.id });
    for (const evId of row.evidenceIds.slice(0, 2)) h.act('fr-evidence', { 'data-id': evId });
    h.act('fr-confirm', { 'data-id': row.id });
  }
  assert.ok(h.html().includes('Phiếu đã đủ 5 dòng'));
  h.act('fr-submit');
  assert.equal(h.state.screen, 'summary');
  const ev = h.E.evaluate(h.state, h.content);
  assert.equal(ev.score, 8); assert.equal(ev.status, 'DAT'); assert.equal(ev.percent, 100);
  assert.equal(h.state.flags.length, 0);
});

// ---------------------------------------------------------------- CỜ VÀNG
test('Bước 1: bỏ rửa tay → Y01 mở cơ hội sửa → sửa → −1 điểm, ĐẠT 7/8', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  assert.equal(h.E.findFlag(h.state, 'Y01').status, 'open');
  assert.ok(h.html().includes('Cờ vàng Y01'));
  assert.ok(h.html().includes('Đi rửa tay ngay'));
  h.act('hygiene-fix');
  assert.equal(h.E.findFlag(h.state, 'Y01').status, 'resolved');
  assert.equal(h.E.score(h.state, h.content), 7);
  assert.equal(h.step().id, 'P1-02');
});

test('Bước 1: bỏ rửa tay → không sửa → giữ cờ (kept) tới cuối màn, −1 điểm', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  h.act('hygiene-skip');
  assert.equal(h.E.findFlag(h.state, 'Y01').status, 'kept');
  assert.equal(h.E.score(h.state, h.content), 7);
});

test('Bước 2 AIDET: hoàn tất khi thiếu D/E → Y02; nói D rồi E → tự sửa; còn thiếu A/I/T thì chỉ nhắc', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  h.act('aidet-say', { 'data-id': 'A' });
  h.act('aidet-finish'); // thiếu D, E, I, T → ưu tiên cờ Y02 vì thiếu D/E
  assert.equal(h.E.findFlag(h.state, 'Y02').status, 'open');
  assert.ok(h.html().includes('Cờ vàng Y02'));
  assert.ok(h.html().includes('is-missing'));
  h.act('aidet-say', { 'data-id': 'D' });
  assert.equal(h.E.findFlag(h.state, 'Y02').status, 'open', 'mới nói D, còn thiếu E');
  h.act('aidet-say', { 'data-id': 'E' });
  assert.equal(h.E.findFlag(h.state, 'Y02').status, 'resolved');
  assert.equal(h.step().id, 'P1-02', 'chưa nói đủ 5 thành tố thì chưa qua bước');
  // còn thiếu I, T → bấm Hoàn tất chỉ nhắc, không cắm thêm cờ
  h.act('aidet-finish');
  assert.equal(h.step().id, 'P1-02');
  assert.ok(h.html().includes('Còn thiếu lời chào'));
  assert.equal(h.state.flags.length, 1, 'chỉ có Y02 đã sửa, không có cờ mới');
  // nói nốt I, T → tự qua bước
  h.act('aidet-say', { 'data-id': 'I' });
  assert.equal(h.step().id, 'P1-02');
  h.act('aidet-say', { 'data-id': 'T' });
  assert.equal(h.step().id, 'P1-03');
  assert.equal(h.E.score(h.state, h.content), 7);
});

test('Bước 2 AIDET: nói đủ D,E nhưng thiếu A/I/T → chỉ nhắc, không cắm cờ', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['D', 'E']) h.act('aidet-say', { 'data-id': id });
  assert.equal(h.step().id, 'P1-02');
  h.act('aidet-finish');
  assert.equal(h.state.flags.length, 0, 'thiếu A/I/T chỉ nhắc, không cắm cờ');
  assert.equal(h.step().id, 'P1-02');
  assert.ok(h.html().includes('Còn thiếu lời chào'));
  for (const id of ['A', 'I', 'T']) h.act('aidet-say', { 'data-id': id });
  assert.equal(h.step().id, 'P1-03');
  assert.equal(h.E.score(h.state, h.content), 8);
});

test('Bước 2 AIDET: bỏ qua khi thiếu D/E → kept, −1 điểm', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('aidet-finish');
  h.act('aidet-skip');
  assert.equal(h.E.findFlag(h.state, 'Y02').status, 'kept');
  assert.equal(h.step().id, 'P1-03');
});

test('Bước 3: chỉ xem vòng tay → R02; hỏi tuổi, chấp nhận 44 → Y03; hỏi lại năm sinh → Y03 sửa; mồi nhử C → R01', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'D', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  // phương pháp sai
  h.act('id-method', { 'data-id': 'wristband-only' });
  assert.equal(h.E.findFlag(h.state, 'R02').kind, 'red');
  assert.equal(h.redModals.length, 1);
  h.flushModals();
  assert.equal(h.step().id, 'P1-03', 'cờ đỏ không đẩy ra khỏi bước');
  // chọn lại đúng
  h.act('id-method', { 'data-id': 'ask-patient' });
  h.act('id-ask', { 'data-id': 'q-name' });
  h.act('id-ask', { 'data-id': 'q-year' });
  h.act('id-ask', { 'data-id': 'q-address' });
  h.act('id-ask', { 'data-id': 'q-job' });
  // câu dẫn dắt + tuổi âm
  h.act('id-ask', { 'data-id': 'q-decoy' });
  h.act('id-ask', { 'data-id': 'q-age' });
  assert.ok(h.html().includes('44 tuổi'));
  h.act('id-age-accept');
  assert.equal(h.E.findFlag(h.state, 'Y03').status, 'open');
  // xác nhận khi cờ vàng đang mở → bị chặn
  h.act('id-confirm', { 'data-idx': 0 });
  assert.equal(h.step().id, 'P1-03');
  h.act('id-age-fix', { 'data-id': 'ask-year-again' });
  assert.equal(h.E.findFlag(h.state, 'Y03').status, 'resolved');
  // đối chiếu vòng tay phải được làm
  h.act('id-confirm', { 'data-idx': 0 });
  assert.equal(h.step().id, 'P1-03', 'chưa đối chiếu vòng tay thì chưa qua bước');
  assert.ok(h.html().includes('vòng đeo tay'));
  h.act('id-wb-check');
  // chọn người bệnh C (mồi nhử) → R01
  assert.ok(h.html().includes('Trịnh Văn C'));
  h.act('id-confirm', { 'data-idx': 1 });
  assert.equal(h.E.findFlag(h.state, 'R01').kind, 'red');
  h.flushModals();
  h.act('id-confirm', { 'data-idx': 0 });
  assert.equal(h.step().id, 'P1-04');
  const ev = h.E.evaluate(h.state, h.content);
  assert.equal(ev.redCount, 2); assert.equal(ev.score, 7); assert.equal(ev.status, 'ROT');
});

test('Bước 3: không hỏi tuổi thì không có bẫy tuổi âm; thiếu câu bắt buộc → nhắc, không cờ', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'D', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('id-method', { 'data-id': 'ask-patient' });
  h.act('id-ask', { 'data-id': 'q-name' });
  h.act('id-wb-check'); // bị chặn vì chưa hỏi đủ 4 thông tin
  assert.ok(h.html().includes('Đối chiếu vòng đeo tay với thông tin vừa hỏi'));
  h.act('id-confirm', { 'data-idx': 0 });
  assert.equal(h.step().id, 'P1-03');
  assert.ok(h.html().includes('Còn thiếu thông tin bắt buộc'));
  assert.equal(h.state.flags.length, 0);
  for (const q of ['q-year', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-wb-check');
  h.act('id-confirm', { 'data-idx': 0 });
  assert.equal(h.step().id, 'P1-04');
  assert.equal(h.state.flags.length, 0);
});

test('Bước 3: chấp nhận 44 rồi bỏ qua cơ hội sửa → Y03 kept & qua bước', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'D', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('id-method', { 'data-id': 'ask-patient' });
  for (const q of ['q-name', 'q-year', 'q-age', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-age-accept');
  h.act('id-age-skip');
  assert.equal(h.E.findFlag(h.state, 'Y03').status, 'kept');
  assert.equal(h.step().id, 'P1-04');
});

test('Bước 4: bỏ trống phiếu và y lệnh → R03 + R04 (modal nối tiếp) → qua bước, không trừ điểm', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'D', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('id-method', { 'data-id': 'ask-patient' });
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-wb-check'); h.act('id-confirm', { 'data-idx': 0 });
  h.act('doc-submit');
  assert.equal(h.redModals.length, 1);
  assert.equal(h.redModals[0].flag.id, 'R03');
  h.flushModals();
  assert.equal(h.E.findFlag(h.state, 'R04').kind, 'red');
  assert.equal(h.step().id, 'P1-05');
  assert.equal(h.E.score(h.state, h.content), 8, 'cờ đỏ không trừ điểm');
  // kiểm tra đủ 6 trường & 4 mục trước khi submit mới qua
  const s4 = h.content.challenge1.steps.find((s) => s.id === 'P1-04');
  assert.equal(s4.sheetCheck.fields.length, 6);
  assert.equal(s4.orderCheck.items.length, 4);
});

test('Bước 4: kết luận sai 1 mục y lệnh → R04', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'D', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('id-method', { 'data-id': 'ask-patient' });
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-wb-check'); h.act('id-confirm', { 'data-idx': 0 });
  const s4 = h.content.challenge1.steps.find((s) => s.id === 'P1-04');
  for (const f of s4.sheetCheck.fields) { h.act('mg-match-a', { 'data-mg-item': f.id }); h.act('mg-match-b', { 'data-mg-item': f.id }); }
  s4.orderCheck.items.forEach((it, i) => { const v = i === 0 ? 'Sai' : 'Đúng'; h.act('mg-sort-select', { 'data-mg-item': it.id }); h.act('mg-sort-place', { 'data-mg-zone': v }); });
  h.act('doc-submit');
  assert.equal(h.redModals.length, 1);
  assert.equal(h.redModals[0].flag.id, 'R04');
  assert.ok(h.redModals[0].flag.message.includes('kết luận sai') || h.redModals[0].flag.message.includes('Kết luận sai'));
  h.flushModals();
  assert.equal(h.step().id, 'P1-05');
});

test('Bước 5: bỏ kiểm tra túi → R05 + R06; làm đủ → không cờ', () => {
  const h = makeHarness(app);
  // đi nhanh tới bước 5
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'D', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('id-method', { 'data-id': 'ask-patient' });
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-wb-check'); h.act('id-confirm', { 'data-idx': 0 });
  const s4 = h.content.challenge1.steps.find((s) => s.id === 'P1-04');
  for (const f of s4.sheetCheck.fields) { h.act('mg-match-a', { 'data-mg-item': f.id }); h.act('mg-match-b', { 'data-mg-item': f.id }); }
  for (const it of s4.orderCheck.items) { h.act('mg-sort-select', { 'data-mg-item': it.id }); h.act('mg-sort-place', { 'data-mg-zone': it.correctVerdict }); }
  h.act('doc-submit');
  assert.equal(h.step().id, 'P1-05');
  assert.ok(h.html().includes('bagSvg') === false && h.html().includes('bagBloodGrad'));
  h.act('bag-submit');
  assert.equal(h.redModals.length, 1); assert.equal(h.redModals[0].flag.id, 'R05');
  h.flushModals();
  assert.equal(h.E.findFlag(h.state, 'R06').kind, 'red');
  assert.equal(h.step().id, 'P1-06');
});

test('Bước 6: thiếu thông tin → Y04 mở; sửa lại đúng → resolved, −1 điểm; sửa vẫn sai → kept', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'D', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('id-method', { 'data-id': 'ask-patient' });
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-wb-check'); h.act('id-confirm', { 'data-idx': 0 });
  const s4 = h.content.challenge1.steps.find((s) => s.id === 'P1-04');
  for (const f of s4.sheetCheck.fields) { h.act('mg-match-a', { 'data-mg-item': f.id }); h.act('mg-match-b', { 'data-mg-item': f.id }); }
  for (const it of s4.orderCheck.items) { h.act('mg-sort-select', { 'data-mg-item': it.id }); h.act('mg-sort-place', { 'data-mg-zone': it.correctVerdict }); }
  h.act('doc-submit');
  const s5 = h.content.challenge1.steps.find((s) => s.id === 'P1-05');
  for (const c of s5.labelChecks) { h.act('mg-match-a', { 'data-mg-item': c.id }); h.act('mg-match-b', { 'data-mg-item': c.id }); }
  for (const c of s5.qualityChecks) h.act('bag-quality', { 'data-mg-item': c.id });
  h.act('bag-submit');
  assert.equal(h.step().id, 'P1-06');
  // nhập thiếu (sai tên) → Y04
  h.input('nameBirth', 'Trịnh Văn B – 1974'); h.input('time', '08:00'); h.input('rate', '20 giọt/phút'); h.input('nurse', 'Ngô Thị D');
  h.act('label-submit');
  assert.equal(h.E.findFlag(h.state, 'Y04').status, 'open');
  assert.ok(h.html().includes('Sửa lại thông tin trên túi'));
  // chọn sửa
  h.act('label-fix');
  assert.ok(h.html().includes('(lần sửa)'));
  h.input('nameBirth', 'Trinh Van B 1984'); // không dấu vẫn khớp token
  h.input('time', '09:00');
  h.act('label-submit');
  assert.equal(h.E.findFlag(h.state, 'Y04').status, 'resolved');
  assert.equal(h.step().id, 'P1-07');
  assert.equal(h.E.score(h.state, h.content), 7);
});

test('Bước 6: dùng cơ hội sửa mà vẫn sai → kept, −1 điểm, qua bước', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'D', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('id-method', { 'data-id': 'ask-patient' });
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-wb-check'); h.act('id-confirm', { 'data-idx': 0 });
  const s4 = h.content.challenge1.steps.find((s) => s.id === 'P1-04');
  for (const f of s4.sheetCheck.fields) { h.act('mg-match-a', { 'data-mg-item': f.id }); h.act('mg-match-b', { 'data-mg-item': f.id }); }
  for (const it of s4.orderCheck.items) { h.act('mg-sort-select', { 'data-mg-item': it.id }); h.act('mg-sort-place', { 'data-mg-zone': it.correctVerdict }); }
  h.act('doc-submit');
  const s5 = h.content.challenge1.steps.find((s) => s.id === 'P1-05');
  for (const c of s5.labelChecks) { h.act('mg-match-a', { 'data-mg-item': c.id }); h.act('mg-match-b', { 'data-mg-item': c.id }); }
  for (const c of s5.qualityChecks) h.act('bag-quality', { 'data-mg-item': c.id });
  h.act('bag-submit');
  h.act('label-submit'); // bỏ trống cả 4
  h.act('label-fix');
  h.input('time', '10:00');
  h.act('label-submit');
  assert.equal(h.E.findFlag(h.state, 'Y04').status, 'kept');
  assert.equal(h.step().id, 'P1-07');
});

test('Bước 7: chọn sai đáp án → R07 kèm đáp án đã chọn; đúng = Nhóm A', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'D', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('id-method', { 'data-id': 'ask-patient' });
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-wb-check'); h.act('id-confirm', { 'data-idx': 0 });
  const s4 = h.content.challenge1.steps.find((s) => s.id === 'P1-04');
  for (const f of s4.sheetCheck.fields) { h.act('mg-match-a', { 'data-mg-item': f.id }); h.act('mg-match-b', { 'data-mg-item': f.id }); }
  for (const it of s4.orderCheck.items) { h.act('mg-sort-select', { 'data-mg-item': it.id }); h.act('mg-sort-place', { 'data-mg-zone': it.correctVerdict }); }
  h.act('doc-submit');
  const s5 = h.content.challenge1.steps.find((s) => s.id === 'P1-05');
  for (const c of s5.labelChecks) { h.act('mg-match-a', { 'data-mg-item': c.id }); h.act('mg-match-b', { 'data-mg-item': c.id }); }
  for (const c of s5.qualityChecks) h.act('bag-quality', { 'data-mg-item': c.id });
  h.act('bag-submit');
  h.input('nameBirth', 'Trịnh Văn B – 1984'); h.input('time', '09:00'); h.input('rate', '20 giọt/phút'); h.input('nurse', 'Ngô Thị D');
  h.act('label-submit');
  assert.equal(h.step().id, 'P1-07');
  h.act('lab-well', { 'data-id': 'A' });
  h.act('lab-well', { 'data-id': 'D' });
  h.act('lab-choose', { 'data-id': 'B' });
  h.act('lab-rh-choose', { 'data-id': 'D+' });
  h.act('lab-submit');
  assert.equal(h.redModals.length, 1);
  const m = h.redModals[0];
  assert.equal(m.flag.id, 'R07');
  assert.ok(m.flag.message.includes('Nhóm B'));
  assert.ok(m.opts.extraHtml.includes('nhóm A'));
  h.flushModals();
  assert.equal(h.step().id, 'P1-08');
});

test('Bước 7: thiếu chọn Rh (Anti-D) → nhắc, chưa qua bước', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'D', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('id-method', { 'data-id': 'ask-patient' });
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-wb-check'); h.act('id-confirm', { 'data-idx': 0 });
  const s4 = h.content.challenge1.steps.find((s) => s.id === 'P1-04');
  for (const f of s4.sheetCheck.fields) { h.act('mg-match-a', { 'data-mg-item': f.id }); h.act('mg-match-b', { 'data-mg-item': f.id }); }
  for (const it of s4.orderCheck.items) { h.act('mg-sort-select', { 'data-mg-item': it.id }); h.act('mg-sort-place', { 'data-mg-zone': it.correctVerdict }); }
  h.act('doc-submit');
  const s5 = h.content.challenge1.steps.find((s) => s.id === 'P1-05');
  for (const c of s5.labelChecks) { h.act('mg-match-a', { 'data-mg-item': c.id }); h.act('mg-match-b', { 'data-mg-item': c.id }); }
  for (const c of s5.qualityChecks) h.act('bag-quality', { 'data-mg-item': c.id });
  h.act('bag-submit');
  h.input('nameBirth', 'Trịnh Văn B – 1984'); h.input('time', '09:00'); h.input('rate', '20 giọt/phút'); h.input('nurse', 'Ngô Thị D');
  h.act('label-submit');
  assert.equal(h.step().id, 'P1-07');
  h.act('lab-well', { 'data-id': 'A' });
  h.act('lab-well', { 'data-id': 'D' });
  h.act('lab-choose', { 'data-id': 'A' });
  h.act('lab-submit');
  assert.equal(h.step().id, 'P1-07');
  assert.equal(h.state.flags.length, 0);
  assert.ok(h.html().includes('Rh'));
});

test('Bước 8: cần ≥ 2 bằng chứng từ ≥ 2 nguồn khác nhau; 2 thẻ cùng nguồn chưa đủ', () => {
  const h = makeHarness(app);
  h.act('hygiene', { 'data-mg-op': 'item', 'data-mg-item': 'wash' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'hand' });
  h.act('hygiene', { 'data-mg-op': 'target', 'data-mg-target': 'patient' });
  for (const id of ['A', 'I', 'D', 'E', 'T']) h.act('aidet-say', { 'data-id': id });
  h.act('id-method', { 'data-id': 'ask-patient' });
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) h.act('id-ask', { 'data-id': q });
  h.act('id-wb-check'); h.act('id-confirm', { 'data-idx': 0 });
  const s4 = h.content.challenge1.steps.find((s) => s.id === 'P1-04');
  for (const f of s4.sheetCheck.fields) { h.act('mg-match-a', { 'data-mg-item': f.id }); h.act('mg-match-b', { 'data-mg-item': f.id }); }
  for (const it of s4.orderCheck.items) { h.act('mg-sort-select', { 'data-mg-item': it.id }); h.act('mg-sort-place', { 'data-mg-zone': it.correctVerdict }); }
  h.act('doc-submit');
  const s5 = h.content.challenge1.steps.find((s) => s.id === 'P1-05');
  for (const c of s5.labelChecks) { h.act('mg-match-a', { 'data-mg-item': c.id }); h.act('mg-match-b', { 'data-mg-item': c.id }); }
  for (const c of s5.qualityChecks) h.act('bag-quality', { 'data-mg-item': c.id });
  h.act('bag-submit');
  h.input('nameBirth', 'Trịnh Văn B – 1984'); h.input('time', '09:00'); h.input('rate', '20 giọt/phút'); h.input('nurse', 'Ngô Thị D');
  h.act('label-submit');
  h.act('lab-well', { 'data-id': 'A' });
  h.act('lab-well', { 'data-id': 'D' });
  h.act('lab-choose', { 'data-id': 'A' });
  h.act('lab-rh-choose', { 'data-id': 'D+' });
  h.act('lab-submit');
  assert.equal(h.step().id, 'P1-08');
  // Dòng 2: gắn 2 thẻ cùng nguồn 'lab' (ev-lab + ev-crossmatch) → chưa đủ
  h.act('fr-select', { 'data-id': 'FR2' });
  h.act('fr-evidence', { 'data-id': 'ev-lab' });
  h.act('fr-evidence', { 'data-id': 'ev-crossmatch' });
  assert.ok(h.html().includes('Cần ≥ 2 nguồn khác nhau'));
  // Thẻ không thuộc dòng (ev-patient) bị bỏ qua
  h.act('fr-evidence', { 'data-id': 'ev-patient' });
  assert.ok(!h.E.findFlag(h.state, 'X'));
  h.act('fr-confirm', { 'data-id': 'FR2' });
  assert.ok(!h.state.steps['P1-08'].confirmed['FR2'], 'chưa đủ nguồn thì chưa xác nhận');
  h.act('fr-evidence', { 'data-id': 'ev-order' });
  h.act('fr-confirm', { 'data-id': 'FR2' });
  assert.ok(h.state.steps['P1-08'].confirmed['FR2']);
  // Thẻ crossmatch gộp ở dòng 2 và có chip chờ duyệt
  assert.ok(h.html().includes('Phản ứng chéo tại giường'));
  assert.ok(h.html().includes('CHỜ DUYỆT'));
  // Bỏ gắn thẻ khỏi dòng đang chọn
  h.act('fr-select', { 'data-id': 'FR1' });
  h.act('fr-evidence', { 'data-id': 'ev-patient' });
  h.act('fr-evidence', { 'data-id': 'ev-wristband' });
  h.act('fr-detach', { 'data-ev': 'ev-wristband' });
  h.act('fr-confirm', { 'data-id': 'FR1' });
  assert.ok(!h.state.steps['P1-08'].confirmed['FR1'], 'sau khi bỏ gắn còn 1 bằng chứng');
  h.act('fr-evidence', { 'data-id': 'ev-chart' });
  h.act('fr-confirm', { 'data-id': 'FR1' });
  assert.ok(h.state.steps['P1-08'].confirmed['FR1']);
});

test('Xếp loại: 2 cờ vàng → 6/8 = 75% → RỚT dù không có cờ đỏ', () => {
  const h = makeHarness(app);
  h.E.issueFlag(h.state, h.content, 'Y01');
  h.E.issueFlag(h.state, h.content, 'Y03');
  const ev = h.E.evaluate(h.state, h.content);
  assert.equal(ev.score, 6); assert.equal(ev.percent, 75); assert.equal(ev.status, 'ROT');
  assert.equal(ev.yellowCount, 2);
});

test('Nội dung bước & thông điệp không chứa dữ liệu ca cũ (Lê Thị M., 1974, nhóm O, “bà”)', () => {
  const raw = JSON.stringify(app.NPSIM_CONTENT.challenge1);
  assert.ok(!raw.includes('Lê Thị M.'));
  assert.ok(!raw.includes('1974'));
  assert.ok(!/nhóm O/i.test(raw.replace(/Nhóm O/g, (m, off) => raw.slice(off - 60, off + 30).includes('Nhóm AB') ? '' : m)));
  assert.ok(!raw.includes('bà'));
});

console.log('\n' + passed + ' test(s) passed.');
