// Kiểm thử engine cờ vàng / cờ đỏ + mâm dụng cụ + lưu phiên/Sổ học tập – chạy: node tests/engine.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);
const E = require(path.join(root, 'app', 'engine.js'));
const content = JSON.parse(fs.readFileSync(path.join(root, 'data', 'NPSim_Content_TruyenMau_v0.4.json'), 'utf8'));

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (err) { console.error('  ✗ ' + name); console.error(err.stack || err.message); process.exitCode = 1; }
}

const ALL_STEPS = ['challenge1', 'challenge2', 'challenge3', 'challenge4'].flatMap((k) => content[k].steps);
function stepOf(id) { const s = ALL_STEPS.find((x) => x.id === id); assert.ok(s, 'không thấy bước ' + id); return s; }
function fresh() { return E.createState(content); }
function freshFull() { return E.createState(content, { full: true }); }
function trayOf(state) { return E.ensureTray(state); }
function fillTray(state, opts) {
  opts = opts || {};
  const skip = opts.skip || [];
  const qty = opts.qty || {};
  const tray = trayOf(state);
  for (const it of content.tray.items) {
    if (it.distractor || skip.includes(it.id)) continue;
    const need = typeof it.minQty === 'number' ? it.minQty : 1;
    const n = typeof qty[it.id] === 'number' ? qty[it.id] : need;
    if (n <= 0) continue;
    tray.collected[it.id] = true;
    tray.qty[it.id] = n;
  }
  return tray;
}
function storeMock() {
  const map = new Map();
  return {
    map,
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(k, String(v)); },
    removeItem(k) { map.delete(k); },
    clear() { map.clear(); }
  };
}
function withStorage(name, value, fn) {
  const desc = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  try { fn(); } finally {
    if (desc) Object.defineProperty(globalThis, name, desc);
    else delete globalThis[name];
  }
}

console.log('NPSim engine tests – nội dung v' + content.version + ' | mode:', content.scoring.mode, '| max 53 [ĐX]');

// ------------------------------------------------------------------ Chặng 1 (chế độ p1 mặc định)
test('Chặng 1 (mặc định p1): không cờ → 8/8 = 100% ĐẠT', () => {
  const s = fresh();
  assert.equal(s.mode, 'p1'); assert.equal(s.maxPoints, 8);
  const r = E.evaluate(s, content);
  assert.equal(r.score, 8); assert.equal(r.maxPoints, 8); assert.equal(r.percent, 100); assert.equal(r.status, 'DAT');
  assert.equal(r.reasons.length, 0);
  assert.equal(r.byChallenge.length, 1);
  assert.equal(r.byChallenge[0].id + ':' + r.byChallenge[0].score + '/' + r.byChallenge[0].maxPoints, 'P1:8/8');
});

test('Chặng 1: 1 cờ vàng → 7/8 = 87,5% ĐẠT; 2 cờ vàng → 6/8 = 75% RỚT', () => {
  let s = fresh(); E.issueFlag(s, content, 'Y01');
  let r = E.evaluate(s, content);
  assert.equal(r.score, 7); assert.equal(r.percent, 87.5); assert.equal(r.status, 'DAT');
  s = fresh(); E.issueFlag(s, content, 'Y01'); E.issueFlag(s, content, 'Y02');
  r = E.evaluate(s, content);
  assert.equal(r.score, 6); assert.equal(r.percent, 75); assert.equal(r.status, 'ROT');
  assert.equal(r.reasons.length, 1);
  assert.equal(r.reasons[0], 'Tỉ lệ 75% < ngưỡng 80%');
});

test('Cờ vàng đã sửa: bỏ treo nhưng vẫn −1 điểm; không sửa được lần 2', () => {
  const s = fresh(); E.issueFlag(s, content, 'Y01');
  assert.equal(E.findFlag(s, 'Y01').status, 'open');
  assert.equal(E.resolveYellow(s, content, 'Y01', 'hand-wash'), true);
  const f = E.findFlag(s, 'Y01');
  assert.equal(f.status, 'resolved'); assert.equal(f.resolvedBy, 'hand-wash'); assert.equal(f.kind, 'yellow');
  assert.equal(E.resolveYellow(s, content, 'Y01', 'again'), false);
  assert.equal(E.score(s, content), 7);
  const r = E.evaluate(s, content);
  assert.equal(r.yellowCount, 1); assert.equal(r.yellowResolved, 1); assert.equal(r.yellowKept, 0);
  // chế độ đầy đủ: Y05 đã sửa → 52/53 = 98,1% ĐẠT
  const fs = freshFull(); E.issueFlag(fs, content, 'Y05');
  assert.equal(E.resolveYellow(fs, content, 'Y05', 'bp-fixed'), true);
  const fr = E.evaluate(fs, content);
  assert.equal(fr.score, 52); assert.equal(fr.percent, 98.1); assert.equal(fr.status, 'DAT');
  assert.equal(fr.yellowResolved, 1); assert.equal(fr.byChallenge[1].score, 3);
});

test('Cờ vàng bỏ qua / giữ: status kept, vẫn −1 điểm, không sửa được nữa', () => {
  const s = fresh(); E.issueFlag(s, content, 'Y04');
  assert.equal(E.keepYellow(s, content, 'Y04', 'skip'), true);
  assert.equal(E.findFlag(s, 'Y04').status, 'kept');
  assert.equal(E.keepYellow(s, content, 'Y04', 'again'), false);
  assert.equal(E.resolveYellow(s, content, 'Y04', 'late-fix'), false);
  assert.equal(E.findFlag(s, 'Y04').status, 'kept');
  assert.equal(E.score(s, content), 7);
  const r = E.evaluate(s, content);
  assert.equal(r.yellowResolved, 0); assert.equal(r.yellowKept, 1); assert.equal(r.yellowOpen, 0);
  // cờ đỏ không nhận resolve/keep
  E.issueFlag(s, content, 'R01');
  assert.equal(E.resolveYellow(s, content, 'R01'), false);
  assert.equal(E.keepYellow(s, content, 'R01'), false);
  assert.equal(E.findFlag(s, 'R01').status, 'recorded');
});

test('Cờ đỏ không trừ điểm nhưng 1 cờ đỏ → RỚT; 1 đỏ + 2 vàng → 6/8 = 75% RỚT nêu cả 2 lý do', () => {
  let s = fresh(); E.issueFlag(s, content, 'R01');
  let r = E.evaluate(s, content);
  assert.equal(r.score, 8); assert.equal(r.percent, 100); assert.equal(r.status, 'ROT');
  assert.equal(r.redCount, 1); assert.equal(r.reasons[0], 'Có 1 cờ đỏ (lỗi điểm liệt): R01');
  s = fresh();
  E.issueFlag(s, content, 'R07'); E.issueFlag(s, content, 'Y01'); E.issueFlag(s, content, 'Y02');
  r = E.evaluate(s, content);
  assert.equal(r.score, 6); assert.equal(r.percent, 75); assert.equal(r.status, 'ROT');
  assert.equal(r.reasons.length, 2);
  assert.equal(r.reasons[0], 'Có 1 cờ đỏ (lỗi điểm liệt): R07');
  assert.equal(r.reasons[1], 'Tỉ lệ 75% < ngưỡng 80%');
});

test('Cắm trùng mã cờ không nhân đôi khoản trừ; điểm không bao giờ âm', () => {
  const s = fresh(); E.issueFlag(s, content, 'Y02'); E.issueFlag(s, content, 'Y02');
  assert.equal(E.score(s, content), 7);
  ['Y01', 'Y03', 'Y04', 'R01'].forEach((id) => E.issueFlag(s, content, id));
  assert.equal(E.score(s, content), 4);
  s.maxPoints = 2;
  assert.equal(E.score(s, content), 0);
  // chế độ đầy đủ: 4 vàng P1 + 4 vàng P2 + 12 vàng P4 = 20 cờ → 33/53
  const f = freshFull();
  for (let i = 1; i <= 20; i++) E.issueFlag(f, content, 'Y' + String(i).padStart(2, '0'));
  const r = E.evaluate(f, content);
  assert.equal(r.yellowCount, 20);
  assert.equal(r.byChallenge[0].score, 4);
  assert.equal(r.byChallenge[1].score, 0); // chặn dưới 0 dù 4 cờ = 4 điểm
  assert.equal(r.byChallenge[2].score, 18); // không có cờ ở P3
  assert.equal(r.byChallenge[3].score, 11); // 23 − 12
  assert.equal(r.score, 33);
  assert.equal(r.percent, 62.3); // 33/53 = 62.26 → 62,3
  assert.equal(r.status, 'ROT');
  assert.equal(r.reasons[0], 'Tỉ lệ 62,3% < ngưỡng 80%');
});

// ------------------------------------------------------------------ Chế độ đầy đủ 4 chặng
test('Full mode: 53 điểm = P1 8 + P2 4 + P3 18 + P4 23; không cờ → 53/53 = 100% ĐẠT', () => {
  const s = freshFull();
  assert.equal(s.mode, 'full'); assert.equal(s.maxPoints, 53); assert.equal(s.threshold, 0.8);
  assert.ok(s.tray && s.tray.submitted === false);
  assert.equal(s.vitals.saved, false);
  const r = E.evaluate(s, content);
  assert.equal(r.score, 53); assert.equal(r.maxPoints, 53); assert.equal(r.percent, 100); assert.equal(r.status, 'DAT');
  assert.equal(r.byChallenge.map((b) => b.id + ':' + b.score + '/' + b.maxPoints).join(','), 'P1:8/8,P2:4/4,P3:18/18,P4:23/23');
  assert.equal(r.byChallenge.map((b) => b.percent).join(','), '100,100,100,100');
  assert.deepEqual(r.byChallenge.map((b) => b.maxPoints), [8, 4, 18, 23]);
  assert.equal(r.missingCount, 0); assert.equal(r.trayDeduction, 0); assert.equal(r.reasons.length, 0);
});

test('Full mode: 10 cờ vàng → 43/53 = 81,1% ĐẠT; thêm cờ thứ 11 → 42/53 = 79,2% RỚT', () => {
  const s = freshFull();
  ['Y05', 'Y06', 'Y07', 'Y08', 'Y09', 'Y10', 'Y11', 'Y12', 'Y13', 'Y14'].forEach((id) => E.issueFlag(s, content, id));
  let r = E.evaluate(s, content);
  assert.equal(r.score, 43); assert.equal(r.percent, 81.1); assert.equal(r.status, 'DAT');
  assert.equal(r.yellowCount, 10); assert.equal(r.yellowDeduction, 10);
  assert.equal(r.byChallenge[1].score, 0); assert.equal(r.byChallenge[1].percent, 0);
  assert.equal(r.byChallenge[3].score, 17); assert.equal(r.byChallenge[3].percent, 73.9);
  assert.equal(r.reasons.length, 0);
  E.issueFlag(s, content, 'Y15');
  r = E.evaluate(s, content);
  assert.equal(r.score, 42); assert.equal(r.percent, 79.2); assert.equal(r.status, 'ROT');
  assert.equal(r.yellowCount, 11); assert.equal(r.redCount, 0);
  assert.equal(r.reasons.length, 1);
  assert.equal(r.reasons[0], 'Tỉ lệ 79,2% < ngưỡng 80%');
  assert.equal(r.byChallenge[3].score, 16); assert.equal(r.byChallenge[3].percent, 69.6);
});

test('Full mode: cờ đỏ không trừ điểm nhưng ≥1 cờ đỏ → RỚT; liệt kê mã cờ theo thứ tự ghi', () => {
  const s = freshFull();
  E.issueFlag(s, content, 'R10');
  let r = E.evaluate(s, content);
  assert.equal(r.score, 53); assert.equal(r.percent, 100); assert.equal(r.status, 'ROT');
  assert.equal(r.redCount, 1); assert.equal(r.reasons[0], 'Có 1 cờ đỏ (lỗi điểm liệt): R10');
  assert.equal(r.byChallenge[3].score, 23); assert.equal(r.byChallenge[3].red, 1);
  E.issueFlag(s, content, 'R08');
  E.issueFlag(s, content, 'R19');
  r = E.evaluate(s, content);
  assert.equal(r.score, 53); assert.equal(r.status, 'ROT'); assert.equal(r.redCount, 3);
  assert.equal(r.reasons[0], 'Có 3 cờ đỏ (lỗi điểm liệt): R10, R08, R19');
  assert.equal(r.byChallenge[2].red, 1); assert.equal(r.byChallenge[3].red, 2);
});
// ------------------------------------------------------------------ Mâm dụng cụ
test('Mâm dụng cụ: đủ 16 dụng cụ cần lấy (+ D08 đeo sẵn) → trayMissing rỗng; chưa chốt mâm thì thiếu chưa trừ điểm', () => {
  const s = freshFull();
  let tray = fillTray(s);
  assert.equal(Object.keys(tray.collected).length, 17);
  assert.equal(E.trayQty(s, 'D14'), 3);
  assert.equal(E.trayQty(s, 'D10'), 1);
  assert.equal(E.trayQty(s, 'D08'), 1);
  assert.equal(E.trayMissing(s, content).length, 0);
  assert.equal(E.trayQty(s, 'X01'), 0);
  // thiếu D10 (tùy chọn) nhưng chưa chốt mâm
  const s2 = freshFull();
  fillTray(s2, { skip: ['D10'] });
  assert.equal(E.trayMissing(s2, content).map((m) => m.id).join(','), 'D10');
  assert.equal(E.deduction(s2, content), 0);
  const r = E.evaluate(s2, content);
  assert.equal(r.missingCount, 0); assert.equal(r.trayDeduction, 0);
  assert.equal(r.score, 53); assert.equal(r.percent, 100); assert.equal(r.status, 'DAT');
  assert.equal(r.byChallenge[2].score, 18); assert.equal(r.byChallenge[2].missing, 0);
});

test('Mâm dụng cụ: chốt mâm thiếu D10 (tùy chọn) → −1 điểm, P3 17/18; lấy bù → 18/18', () => {
  const s = freshFull();
  const tray = fillTray(s, { skip: ['D10'] });
  tray.submitted = true;
  assert.equal(E.deduction(s, content), 1);
  let r = E.evaluate(s, content);
  assert.equal(r.missingCount, 1);
  assert.equal(r.missingTools.map((m) => m.id + ':' + m.need + ':' + m.have + ':' + m.optional + ':' + m.points).join(','), 'D10:1:0:true:1');
  assert.equal(r.trayDeduction, 1);
  assert.equal(r.score, 52); assert.equal(r.percent, 98.1); assert.equal(r.status, 'DAT');
  assert.equal(r.byChallenge[2].score, 17); assert.equal(r.byChallenge[2].missing, 1); assert.equal(r.byChallenge[2].missingPoints, 1); assert.equal(r.byChallenge[2].percent, 94.4);
  tray.collected.D10 = true; tray.qty.D10 = 1;
  r = E.evaluate(s, content);
  assert.equal(r.missingCount, 0); assert.equal(r.trayDeduction, 0); assert.equal(r.score, 53); assert.equal(r.percent, 100);
  assert.equal(r.byChallenge[2].score, 18); assert.equal(r.byChallenge[2].missingPoints, 0); assert.equal(r.byChallenge[2].percent, 100);
});

test('Mâm dụng cụ: D14 cần đủ 3 miếng – thiếu vẫn chỉ −1 điểm cho dụng cụ D14, bổ sung động khi đã chốt', () => {
  const s = freshFull();
  const tray = fillTray(s, { qty: { D14: 1 } });
  assert.equal(tray.qty.D14, 1);
  tray.submitted = true;
  let r = E.evaluate(s, content);
  assert.equal(r.missingCount, 1);
  assert.equal(r.missingTools.map((m) => m.id + ':' + m.need + ':' + m.have).join(','), 'D14:3:1');
  assert.equal(r.trayDeduction, 1);
  assert.equal(r.score, 52); assert.equal(r.percent, 98.1); assert.equal(r.status, 'DAT');
  assert.equal(r.byChallenge[2].score, 17); assert.equal(r.byChallenge[2].missing, 1); assert.equal(r.byChallenge[2].missingPoints, 1);
  tray.qty.D14 = 3;
  r = E.evaluate(s, content);
  assert.equal(r.missingCount, 0); assert.equal(r.trayDeduction, 0); assert.equal(r.score, 53); assert.equal(r.byChallenge[2].score, 18);
});

// ------------------------------------------------------------------ Dụng cụ cần cho từng bước Chặng 4
test('missingTools theo requiresToolIds từng bước; thiếu D10 (tùy chọn) không chặn T08', () => {
  const s = freshFull();
  const expected = {
    T02: 'D07', T05: 'D04', T06: 'D15,D04', T07: 'D04', T08: 'D11',
    T09: 'D13,D16', T10: 'D09', T11: 'D03,D05', T12: 'D02', T13: 'D02',
    T14: 'D09,D02', T15: 'D04,D02', T16: 'D04', T17: 'D01,D14', T19: 'D07',
    T20: 'D04', T23: 'D17,D18,D16'
  };
  for (const id of Object.keys(expected)) {
    const miss = E.missingTools(s, content, stepOf(id));
    assert.equal(miss.map((m) => m.id).join(','), expected[id], 'thiếu dụng cụ ' + id);
  }
  const m17 = E.missingTools(s, content, stepOf('T17'));
  assert.equal(m17.find((m) => m.id === 'D14').need, 3);
  assert.equal(m17.find((m) => m.id === 'D01').need, 1);
  const m08 = E.missingTools(s, content, stepOf('T08'));
  assert.equal(m08.map((m) => m.id).join(','), 'D11');
  assert.equal(m08[0].optional, false);
  for (const id of ['T01', 'T03', 'T04', 'T18', 'T21', 'T22']) {
    assert.deepEqual(E.missingTools(s, content, stepOf(id)), []);
  }
  assert.deepEqual(E.missingTools(s, content, { id: 'X' }), []);
  // có D11 nhưng thiếu D10 → T08 không bị chặn, T17 đủ D01 + D14×3
  fillTray(s, { skip: ['D10'] });
  assert.deepEqual(E.missingTools(s, content, stepOf('T08')), []);
  for (const id of Object.keys(expected)) {
    assert.equal(E.missingTools(s, content, stepOf(id)).length, 0, 'đã đủ cho ' + id);
  }
});

test('phaseOfStepId: P1/P2/P3/P4 và null', () => {
  assert.equal(E.phaseOfStepId('P1-01'), 'P1');
  assert.equal(E.phaseOfStepId('P2-05'), 'P2');
  assert.equal(E.phaseOfStepId('P3-02'), 'P3');
  assert.equal(E.phaseOfStepId('T23'), 'P4');
  assert.equal(E.phaseOfStepId('X-01'), null);
  assert.equal(E.phaseOfStepId(null), null);
  assert.equal(E.flagDef(content, 'Y20').kind, 'yellow');
  assert.equal(E.flagDef(content, 'R19').kind, 'red');
  assert.equal(E.flagDef(content, 'ZZ99'), null);
});
// ------------------------------------------------------------------ Lưu phiên (sessionStorage)
test('Lưu / đọc / xóa phiên: đúng schema v0.4, full challengeIndex 0..3, chặn dữ liệu sai', () => {
  const KEY = 'npsim.session.v0.4';
  const mock = storeMock();
  withStorage('sessionStorage', mock, () => {
    const s = freshFull();
    s.challengeIndex = 2; s.stepIndex = 2; s.screen = 'step';
    s.tray.collected.D01 = true; s.tray.qty.D01 = 1;
    E.saveSession(KEY, s);
    const loaded = E.loadSession(KEY, content);
    assert.ok(loaded);
    assert.equal(loaded.schema, '0.4'); assert.equal(loaded.mode, 'full');
    assert.equal(loaded.challengeIndex, 2); assert.equal(loaded.stepIndex, 2);
    assert.equal(loaded.tray.qty.D01, 1); assert.equal(loaded.maxPoints, 53);
    // phiên cũ còn maxPoints 54 / threshold 0.7 → tự đồng bộ theo nội dung
    E.saveSession(KEY, Object.assign({}, s, { maxPoints: 54, threshold: 0.7 }));
    const migrated = E.loadSession(KEY, content);
    assert.equal(migrated.maxPoints, 53); assert.equal(migrated.threshold, 0.8);
    // chặn schema cũ / sai kiểu
    E.saveSession(KEY, Object.assign({}, s, { schema: '0.3' }));
    assert.equal(E.loadSession(KEY, content), null);
    E.saveSession(KEY, Object.assign({}, s, { stepIndex: '2' }));
    assert.equal(E.loadSession(KEY, content), null);
    // chặn challengeIndex ngoài 0..3 ở chế độ full
    E.saveSession(KEY, Object.assign({}, s, { challengeIndex: 4 }));
    assert.equal(E.loadSession(KEY, content), null);
    E.saveSession(KEY, Object.assign({}, s, { challengeIndex: -1 }));
    assert.equal(E.loadSession(KEY, content), null);
    E.saveSession(KEY, Object.assign({}, s, { challengeIndex: 3 }));
    assert.equal(E.loadSession(KEY, content).challengeIndex, 3);
    // JSON hỏng / thiếu khóa / đã xóa
    mock.map.set(KEY, '{bad');
    assert.equal(E.loadSession(KEY, content), null);
    E.clearSession(KEY);
    assert.equal(E.loadSession(KEY, content), null);
    // chế độ p1 vẫn lưu/đọc được
    E.saveSession(KEY, fresh());
    const lp1 = E.loadSession(KEY, content);
    assert.equal(lp1.mode, 'p1'); assert.equal(lp1.maxPoints, 8);
  });
});

test('Storage thiếu hoặc lỗi: lưu/đọc phiên và Sổ học tập không ném lỗi', () => {
  const KEY = 'npsim.session.v0.4';
  const JKEY = 'npsim.journal.v0.4';
  withStorage('sessionStorage', undefined, () => {
    assert.doesNotThrow(() => E.saveSession(KEY, freshFull()));
    assert.equal(E.loadSession(KEY, content), null);
    assert.doesNotThrow(() => E.clearSession(KEY));
  });
  withStorage('localStorage', undefined, () => {
    assert.deepEqual(E.readJournal(JKEY), []);
    assert.deepEqual(E.recordJournal(JKEY, { score: 1 }), []);
  });
  const bad = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
    removeItem() { throw new Error('blocked'); }
  };
  withStorage('sessionStorage', bad, () => {
    assert.doesNotThrow(() => E.saveSession(KEY, freshFull()));
    assert.equal(E.loadSession(KEY, content), null);
    assert.doesNotThrow(() => E.clearSession(KEY));
  });
  withStorage('localStorage', bad, () => {
    assert.deepEqual(E.readJournal(JKEY), []);
    assert.deepEqual(E.recordJournal(JKEY, { score: 1 }), []);
  });
});

// ------------------------------------------------------------------ Sổ học tập (localStorage)
test('Sổ học tập: tối đa 10 lượt, mới nhất đứng đầu, dữ liệu hỏng tự khôi phục', () => {
  const KEY = 'npsim.journal.v0.4';
  const mock = storeMock();
  withStorage('localStorage', mock, () => {
    assert.deepEqual(E.readJournal(KEY), []);
    for (let i = 1; i <= 12; i++) E.recordJournal(KEY, { n: i, score: 40 + i });
    const list = E.readJournal(KEY);
    assert.equal(list.length, 10);
    assert.equal(list.map((e) => e.n).join(','), '12,11,10,9,8,7,6,5,4,3');
    assert.equal(list[0].score, 52);
    mock.map.set(KEY, '{bad');
    assert.deepEqual(E.readJournal(KEY), []);
    const after = E.recordJournal(KEY, { n: 99 });
    assert.equal(after.length, 1); assert.equal(after[0].n, 99);
    mock.map.set(KEY, JSON.stringify({ not: 'array' }));
    assert.deepEqual(E.readJournal(KEY), []);
    E.recordJournal(KEY, { n: 100 });
    assert.equal(E.readJournal(KEY)[0].n, 100);
  });
});

// ------------------------------------------------------------------ Nội dung v0.4
test('Nội dung v0.4: 39 cờ (20 vàng Y01–Y20 + 19 đỏ R01–R19), 39 bước, 53 điểm [ĐX]', () => {
  assert.equal(content.version, '0.4'); assert.equal(content.schemaVersion, '0.4');
  const seq = (p, n) => Array.from({ length: n }, (_, i) => p + String(i + 1).padStart(2, '0'));
  assert.equal(content.flagCatalog.length, 39);
  assert.deepEqual(content.flagCatalog.filter((f) => f.kind === 'yellow').map((f) => f.id), seq('Y', 20));
  assert.deepEqual(content.flagCatalog.filter((f) => f.kind === 'red').map((f) => f.id), seq('R', 19));
  assert.ok(content.flagCatalog.every((f) => f.message && f.short && f.stepId));
  assert.deepEqual([content.challenge1.steps.length, content.challenge2.steps.length, content.challenge3.steps.length, content.challenge4.steps.length], [8, 5, 3, 23]);
  assert.deepEqual(content.challenge2.steps.map((s) => s.id), ['P2-01', 'P2-02', 'P2-03', 'P2-04', 'P2-05']);
  assert.deepEqual(content.challenge3.steps.map((s) => s.id), ['P3-01', 'P3-02', 'P3-03']);
  assert.deepEqual(content.challenge4.steps.map((s) => s.id), seq('T', 23));
  assert.equal(content.phases.map((p) => p.id + ':' + p.order).join(','), 'P1:1,P2:2,P3:3,P4:4,P5:5');
  assert.equal(content.phases[4].kind, 'result');
  assert.equal(content.scoring.maxPointsP1, 8);
  assert.equal(content.scoring.maxPointsP2, 4);
  assert.equal(content.scoring.maxPointsP3, 18);
  assert.equal(content.scoring.maxPointsP4, 23);
  assert.equal(content.scoring.maxPointsTotal, 53);
  assert.equal(content.scoring.passThreshold, 0.8);
  assert.equal(content.scoring.yellowFlag.deduction, 1);
  assert.equal(content.scoring.yellowFlag.unfixedDeduction, 1);
  assert.equal(content.scoring.yellowFlag.retryChances, 1);
  assert.equal(content.scoring.redFlag.deduction, 0);
  assert.equal(content.scoring.redFlag.retryChances, 0);
  assert.deepEqual(content.scoring.breakdown.map((b) => b.id + ':' + b.maxPoints), ['P1:8', 'P2:4', 'P3:18', 'P4:23']);
  assert.equal(content.scoring.tuningPending, true);
});

test('Mâm dụng cụ v0.4: 17 dụng cụ thật (4 trong-mâm, 8 ngoài-mâm, 4 ngoài-xe, D08 đeo sẵn) + 6 nhiễu X01–X06; D14 cần 3 miếng; D10 tùy chọn', () => {
  const items = content.tray.items;
  assert.equal(items.length, 23);
  assert.equal(content.tray.counts.total, 23);
  assert.equal(content.tray.counts.real, 17);
  assert.equal(content.tray.counts.distractors, 6);
  assert.equal(content.tray.zones.length, 4);
  assert.equal(content.tray.zones.map((z) => z.id).join(','), 'trong-mam,ngoai-mam,ngoai-xe,do-nhieu');
  const real = items.filter((it) => !it.distractor);
  const dist = items.filter((it) => it.distractor);
  assert.deepEqual(real.map((it) => it.id), 'D01 D02 D03 D04 D05 D06 D07 D08 D09 D10 D11 D13 D14 D15 D16 D17 D18'.split(' '));
  assert.ok(!real.some((it) => it.id === 'D12'), 'D12 đã bỏ khỏi danh mục');
  assert.deepEqual(dist.map((it) => it.id), Array.from({ length: 6 }, (_, i) => 'X' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(real.filter((it) => it.zone === 'trong-mam').map((it) => it.id), ['D01', 'D02', 'D03', 'D04']);
  assert.deepEqual(real.filter((it) => it.zone === 'ngoai-xe').map((it) => it.id), ['D07', 'D15', 'D17', 'D18']);
  assert.equal(real.filter((it) => it.zone === 'ngoai-mam').length, 8);
  assert.ok(real.every((it) => it.points === 1 && it.text));
  assert.ok(dist.every((it) => it.points === 0 && it.zone === 'do-nhieu'));
  const d08 = items.find((it) => it.id === 'D08');
  assert.equal(d08.carried, true); assert.equal(d08.zone, 'tren-tay');
  assert.ok(!content.tray.zones.some((z) => z.id === 'tren-tay'), 'tren-tay là vùng ảo ngoài tray.zones');
  const d14 = items.find((it) => it.id === 'D14');
  assert.equal(d14.minQty, 3);
  const d10 = items.find((it) => it.id === 'D10');
  assert.equal(d10.optional, true); assert.equal(d10.zone, 'ngoai-mam'); assert.equal(d10.points, 1);
  assert.equal(real.filter((it) => it.optional).map((it) => it.id).join(','), 'D10');
  assert.deepEqual(content.challenge3.steps.find((x) => x.id === 'P3-02').requiredIds, ['D01', 'D02', 'D03', 'D04', 'D05']);
  assert.equal(content.challenge3.steps.find((x) => x.id === 'P3-03').requiredIds.length, 11);
});

test('Chặng 2 v0.4: P2-01 HA 110/70, P2-02 mạch 86, P2-03 nhiệt 37,0 °C, P2-04 tùy chọn 0 điểm, baseline', () => {
  const s1 = stepOf('P2-01'), s2 = stepOf('P2-02'), s3 = stepOf('P2-03'), s4 = stepOf('P2-04');
  assert.equal(s1.stages.length, 5);
  assert.deepEqual(s1.stages.map((st) => st.options.filter((o) => o.correct).map((o) => o.id).join('+')), ['rest', 'upper-arm', 'brachial', 'slow', '110/70']);
  assert.equal(s2.count.expected, 86); assert.equal(s2.count.beats, 43); assert.equal(s2.count.seconds, 30);
  assert.deepEqual(s2.sites.filter((x) => x.correct).map((x) => x.id), ['radial']);
  assert.deepEqual(s3.stages.map((st) => st.options.filter((o) => o.correct).map((o) => o.id).join('+')), ['axilla', '37.0']);
  assert.equal(s4.optional, true); assert.equal(s4.points, 0);
  assert.equal(stepOf('P2-05').points, 1);
  assert.equal(stepOf('P2-05').thresholds.map((t) => t.measured).join('|'), '110/70|86|37,0');
  assert.equal(content.vitals.baseline.systolic, 110); assert.equal(content.vitals.baseline.diastolic, 70);
  assert.equal(content.vitals.baseline.pulse, 86); assert.equal(content.vitals.baseline.temperature, 37);
  assert.equal(content.vitals.baseline.temperatureText, '37,0');
});

test('Chặng 4 v0.4: đủ 12 cờ vàng + 11 cờ đỏ đúng bước, T19 hai nhánh, T23 phân loại rác', () => {
  const yellow = { T02: 'Y09', T03: 'Y10', T04: 'Y11', T06: 'Y12', T08: 'Y13', T10: 'Y14', T14: 'Y15', T16: 'Y16', T18: 'Y17', T20: 'Y18', T21: 'Y19', T22: 'Y20' };
  const red = { T01: 'R09', T05: 'R10', T07: 'R11', T09: 'R12', T11: 'R13', T12: 'R14', T13: 'R15', T15: 'R16', T17: 'R18', T19: 'R17', T23: 'R19' };
  for (const id of Object.keys(yellow)) {
    const st = stepOf(id), def = content.flagCatalog.find((f) => f.id === yellow[id]);
    assert.equal(st.yellowId, yellow[id]); assert.equal(st.redId, undefined);
    assert.equal(def.kind, 'yellow'); assert.equal(def.stepId, id);
  }
  for (const id of Object.keys(red)) {
    const st = stepOf(id), def = content.flagCatalog.find((f) => f.id === red[id]);
    assert.equal(st.redId, red[id]); assert.equal(st.yellowId, undefined);
    assert.equal(def.kind, 'red'); assert.equal(def.stepId, id);
  }
  assert.equal(stepOf('T07').flagKind, 'red');
  assert.equal(stepOf('T09').flagKind, 'red');
  assert.equal(stepOf('T15').flagKind, 'red');
  assert.equal(stepOf('T17').flagKind, 'red');
  assert.equal(stepOf('T14').flagKind, 'yellow');
  const t01 = stepOf('T01');
  assert.deepEqual(t01.actions.filter((a) => a.required).map((a) => a.id), ['q-name', 'q-birth', 'q-address', 'q-job', 'wristband', 'explain']);
  assert.deepEqual(t01.decoys.map((d) => d.id), ['leading']);
  assert.match(t01.decoys[0].warn, /dẫn dắt/);
  const t07 = stepOf('T07');
  assert.deepEqual(t07.sequence.map((x) => x.id), ['open', 'flush', 'close', 'cover']);
  assert.deepEqual(t07.requiresToolIds, ['D04']);
  assert.ok(t07.trayNote && t07.trayNote.includes('thiết bị có sẵn'));
  assert.ok(content.changelog.some((c) => c.includes('chốt logic game')));
  assert.ok(content.assumptions.some((a) => a.includes('bồn hạt đậu')));
  assert.ok(stepOf('T17').requiresToolIds.includes('D14'));
  const t19 = stepOf('T19');
  assert.deepEqual(t19.branches.map((b) => b.id), ['monitor', 'oehlecker']);
  assert.equal(t19.branches[0].tasks.length, 3);
  assert.equal(t19.branches[1].volumeMl, 20);
  assert.equal(t19.branches[1].rateMin, 8);
  assert.equal(t19.branches[1].rateMax, 10);
  const t23 = stepOf('T23');
  assert.deepEqual(t23.wasteItems.map((w) => w.id + '>' + w.correct), ['w-needle>sharps', 'w-syringe>bag', 'w-gauze>bag', 'w-vial>bag']);
  assert.deepEqual(t23.chartFields.map((f) => f.id), ['chartBp', 'chartPulse', 'chartTemp']);
});

test('Chặng 1 giữ nguyên: P1-07 4 đáp án đúng A, 8 bằng chứng, 5 quyền mỗi quyền ≥2 bằng chứng', () => {
  const lab = stepOf('P1-07');
  assert.deepEqual(lab.options.map((o) => o.id), ['A', 'B', 'AB', 'O']);
  assert.equal(lab.correctOptionId, 'A');
  assert.equal(content.challenge1.evidence.length, 8);
  const ev = content.challenge1.evidence.find((e) => e.id === 'ev-crossmatch');
  assert.equal(ev.fromStep, 'P1-08');
  const fr = content.challenge1.fiveRights.rows;
  assert.equal(fr.length, 5);
  assert.ok(fr[1].evidenceIds.includes('ev-crossmatch'));
  fr.forEach((row) => assert.ok(row.evidenceIds.length >= 2));
});

test('Ca bệnh v0.4 hư cấu (Trịnh Văn B, 1984, BN-0003, HC-0001) – các chặng không chứa dữ liệu ca cũ', () => {
  const cd = content.caseData;
  assert.equal(cd.fictional, true);
  const p = cd.patient;
  assert.equal(p.name, 'Trịnh Văn B'); assert.equal(p.sex, 'Nam'); assert.equal(p.dob, '12/03/1984');
  assert.equal(p.birthYear, 1984); assert.equal(p.ageDuong, 42); assert.equal(p.ageAm, 44);
  assert.equal(p.job, 'Làm ruộng');
  assert.equal(p.address, 'Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An');
  assert.equal(p.room, 'D.401'); assert.equal(p.bed, '3'); assert.equal(p.idCode, 'BN-0003');
  assert.equal(p.wristband, 'Trịnh Văn B · 12/03/1984 · Nam · BN-0003');
  assert.equal(p.relative, 'Trịnh Thị C (con)');
  assert.equal(p.weightKg, 50); assert.equal(p.heightCm, 170);
  assert.equal(cd.bloodBag.id, 'HC-0001'); assert.equal(cd.bloodBag.lot, 'L-2612A');
  assert.equal(cd.bloodBag.abo, 'A'); assert.equal(cd.bloodBag.rh, 'D+');
  assert.equal(cd.bloodBag.volumeMl, 250); assert.equal(cd.bloodBag.expiry, '31/12/2026');
  assert.equal(cd.order.startTime, '09:00'); assert.equal(cd.order.rateDropsPerMin, 20);
  assert.equal(cd.order.rateMlPerHour, 60);
  assert.match(cd.order.doctor, /BS\. Lê Minh K/);
  assert.match(cd.nurse.name, /Ngô Thị D/);
  assert.equal(cd.labTest.correctOptionId, 'A');
  assert.equal(cd.labTest.image, 'assets/lab/dinh-nhom-mau-card.svg');
  for (const k of ['challenge1', 'challenge2', 'challenge3', 'challenge4']) {
    const raw = JSON.stringify(content[k]);
    assert.equal(raw.includes('Lê Thị M.'), false, k + ' còn tên ca cũ');
    assert.equal(raw.includes('1974'), false, k + ' còn năm sinh cũ');
  }
});

test('Chặng 5 Kết quả: nhãn ĐẠT/RỚT, gợi ý ôn tập P1–P4, câu suy ngẫm, trang mở đầu', () => {
  assert.deepEqual(content.result.statusLabels, { DAT: 'ĐẠT', ROT: 'RỚT' });
  assert.deepEqual(Object.keys(content.result.reviewHints), ['P1', 'P2', 'P3', 'P4']);
  for (const k of ['P1', 'P2', 'P3', 'P4']) assert.ok(content.result.reviewHints[k].length > 10);
  assert.ok(content.result.reflections.length >= 1);
  assert.ok(Array.isArray(content.home.facts) && content.home.facts.length >= 2);
  assert.ok(content.challenge2.briefing && content.challenge3.briefing && content.challenge4.briefing);
});

console.log(passed + ' test(s) passed.');
