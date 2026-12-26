// Kiểm thử engine cờ vàng / cờ đỏ – chạy: node tests/engine.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);
const E = require(path.join(root, 'app', 'engine.js'));
const content = JSON.parse(fs.readFileSync(path.join(root, 'data', 'NPSim_Content_TruyenMau_v0.3.json'), 'utf8'));

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (err) { console.error('  ✗ ' + name); console.error(err.message); process.exitCode = 1; }
}

function fresh() { return E.createState(content); }

console.log('NPSim engine tests – scoring mode:', content.scoring.mode, '| maxPointsP1:', content.scoring.maxPointsP1);

test('Không cờ → 8/8, 100%, ĐẠT', () => {
  const r = E.evaluate(fresh(), content);
  assert.equal(r.score, 8); assert.equal(r.percent, 100); assert.equal(r.status, 'DAT');
});

test('1 cờ vàng → 7/8 = 87,5% → ĐẠT', () => {
  const s = fresh(); E.issueFlag(s, content, 'Y01');
  const r = E.evaluate(s, content);
  assert.equal(r.score, 7); assert.equal(r.status, 'DAT');
});

test('2 cờ vàng → 6/8 = 75% → RỚT', () => {
  const s = fresh(); E.issueFlag(s, content, 'Y01'); E.issueFlag(s, content, 'Y02');
  const r = E.evaluate(s, content);
  assert.equal(r.score, 6); assert.equal(r.status, 'ROT');
  assert.match(r.reasons.join(' '), /75%/);
});

test('Cờ vàng đã sửa: bỏ trạng thái treo nhưng vẫn −1 điểm', () => {
  const s = fresh(); E.issueFlag(s, content, 'Y01');
  assert.equal(E.findFlag(s, 'Y01').status, 'open');
  assert.equal(E.resolveYellow(s, content, 'Y01', 'hand-wash'), true);
  const f = E.findFlag(s, 'Y01');
  assert.equal(f.status, 'resolved'); assert.equal(E.findFlag(s, 'Y01').kind, 'yellow');
  assert.equal(E.score(s, content), 7);
  const r = E.evaluate(s, content);
  assert.equal(r.yellowResolved, 1); assert.equal(r.yellowKept, 0);
});

test('Cờ vàng chưa sửa (bỏ qua): giữ cờ, vẫn −1 điểm, không sửa được nữa', () => {
  const s = fresh(); E.issueFlag(s, content, 'Y04');
  assert.equal(E.keepYellow(s, content, 'Y04', 'skip'), true);
  assert.equal(E.findFlag(s, 'Y04').status, 'kept');
  assert.equal(E.resolveYellow(s, content, 'Y04', 'late-fix'), false); // chỉ 1 cơ hội
  assert.equal(E.findFlag(s, 'Y04').status, 'kept');
  assert.equal(E.score(s, content), 7);
});

test('Không thể sửa cờ đỏ; cờ đỏ không trừ điểm', () => {
  const s = fresh(); E.issueFlag(s, content, 'R01');
  assert.equal(E.findFlag(s, 'R01').status, 'recorded');
  assert.equal(E.resolveYellow(s, content, 'R01'), false);
  assert.equal(E.keepYellow(s, content, 'R01'), false);
  assert.equal(E.score(s, content), 8);
  const r = E.evaluate(s, content);
  assert.equal(r.status, 'ROT'); assert.equal(r.score, 8); assert.equal(r.percent, 100);
});

test('1 cờ đỏ + 1 cờ vàng → 7/8 nhưng vẫn RỚT do cờ đỏ', () => {
  const s = fresh(); E.issueFlag(s, content, 'R07'); E.issueFlag(s, content, 'Y02');
  const r = E.evaluate(s, content);
  assert.equal(r.score, 7); assert.equal(r.status, 'ROT'); assert.equal(r.percent, 88);
});

test('Cắm trùng mã cờ không nhân đôi khoản trừ', () => {
  const s = fresh(); E.issueFlag(s, content, 'Y02'); E.issueFlag(s, content, 'Y02');
  assert.equal(E.score(s, content), 7);
});

test('Điểm không bao giờ âm', () => {
  const s = fresh(); ['Y01', 'Y02', 'Y03', 'Y04', 'R01'].forEach((id) => E.issueFlag(s, content, id));
  assert.equal(E.score(s, content), 4);
  s.maxPoints = 2; assert.equal(E.score(s, content), 0);
});

test('Danh mục cờ khớp 8 bước Chặng 1: 4 vàng + 7 đỏ', () => {
  const y = content.flagCatalog.filter((f) => f.kind === 'yellow').map((f) => f.id);
  const r = content.flagCatalog.filter((f) => f.kind === 'red').map((f) => f.id);
  assert.deepEqual(y, ['Y01', 'Y02', 'Y03', 'Y04']);
  assert.deepEqual(r, ['R01', 'R02', 'R03', 'R04', 'R05', 'R06', 'R07']);
  assert.equal(content.challenge1.steps.length, 8);
  assert.equal(content.scoring.maxPointsP1, 8);
});

test('JSON v0.3: câu test nhóm máu 4 đáp án, đúng = A; có 8 bằng chứng, phản ứng chéo gộp bước 8', () => {
  const lab = content.challenge1.steps.find((s) => s.id === 'P1-07');
  assert.deepEqual(lab.options.map((o) => o.id), ['A', 'B', 'AB', 'O']);
  assert.equal(lab.correctOptionId, 'A');
  const ev = content.challenge1.evidence.find((e) => e.id === 'ev-crossmatch');
  assert.equal(ev.fromStep, 'P1-08');
  const fr = content.challenge1.fiveRights.rows;
  assert.equal(fr.length, 5);
  assert.ok(fr[1].evidenceIds.includes('ev-crossmatch'));
  fr.forEach((row) => assert.ok(row.evidenceIds.length >= 2));
});

console.log(passed + ' test(s) passed.');
