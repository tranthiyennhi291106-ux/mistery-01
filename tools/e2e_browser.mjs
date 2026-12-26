#!/usr/bin/env node
// NPSim M1 – E2E trên trình duyệt thật (Chromium/Brave/Edge/Chrome headless qua CDP).
// Không cần cài package: chỉ dùng fetch + WebSocket có sẵn của Node ≥ 22.
//
// Cách chạy:
//   node tools/e2e_browser.mjs
//     → tự dò CDP ở http://127.0.0.1:9333; nếu chưa có và đã đặt NPSIM_BROWSER
//       (đường dẫn brave.exe/chrome.exe/msedge.exe) thì tự mở trình duyệt headless.
//   $env:NPSIM_BROWSER = "C:\...\brave.exe"; node tools/e2e_browser.mjs
//   $env:NPSIM_SHOTS = "D:\...\shots"   # nơi lưu ảnh chụp (mặc định: thư mục tạm)
//
// Kịch bản:
//   A. Hành trình đúng 8 bước → 8/8, ĐẠT (kèm reload giữa chặng, modal trợ giúp/tạm dừng/zoom, làm lại).
//   B. Nhánh cờ: mở đủ 11 cờ (Y01–Y04, R01–R07), sửa/bỏ qua cờ vàng, modal cờ đỏ nối tiếp → 4/8 = 50%, RỚT.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn, spawnSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const PAGE_URL = process.env.NPSIM_URL || pathToFileURL(path.join(root, 'index.html')).href;
const PORT = process.env.NPSIM_CDP_PORT || '9333';
const CDP_BASE = process.env.NPSIM_CDP || 'http://127.0.0.1:' + PORT;
const SHOT_DIR = process.env.NPSIM_SHOTS || path.join(os.tmpdir(), 'npsim-e2e-shots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ----------------------------------------------------------------- trình duyệt
let browserProc = null;
let profileDir = null;

async function cdpReachable() {
  try { const r = await fetch(CDP_BASE + '/json/version'); return r.ok; } catch (e) { return false; }
}

async function ensureBrowser() {
  if (await cdpReachable()) return;
  const bin = process.env.NPSIM_BROWSER;
  if (!bin) {
    console.error('Không thấy CDP tại ' + CDP_BASE + '.\nHãy đặt NPSIM_BROWSER = đường dẫn brave.exe / chrome.exe / msedge.exe để tự mở, hoặc tự chạy trình duyệt với --remote-debugging-port=' + PORT + '.');
    process.exit(2);
  }
  profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'npsim-e2e-profile-'));
  browserProc = spawn(bin, [
    '--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profileDir,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--window-size=1280,720', 'about:blank'
  ], { stdio: 'ignore' });
  for (let i = 0; i < 80; i++) { if (await cdpReachable()) return; await sleep(250); }
  throw new Error('Trình duyệt không mở cổng CDP ' + CDP_BASE);
}

function stopBrowser() {
  if (!browserProc || !browserProc.pid) return;
  try { spawnSync('taskkill', ['/PID', String(browserProc.pid), '/T', '/F'], { stdio: 'ignore' }); } catch (e) {}
  browserProc = null;
}

// ----------------------------------------------------------------- CDP client
class CDP {
  constructor(url) { this.url = url; this.id = 0; this.pending = new Map(); this.handlers = new Map(); }
  async open() {
    this.ws = new WebSocket(this.url);
    await new Promise((res, rej) => { this.ws.onopen = res; this.ws.onerror = () => rej(new Error('Không kết nối được WebSocket CDP')); });
    this.ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id) {
        const p = this.pending.get(msg.id);
        if (p) { this.pending.delete(msg.id); if (msg.error) p.reject(new Error(msg.error.message + ' ' + (msg.error.data || ''))); else p.resolve(msg.result); }
      } else {
        (this.handlers.get(msg.method) || []).forEach((h) => { try { h(msg.params); } catch (e) {} });
      }
    };
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => { this.pending.set(id, { resolve, reject }); this.ws.send(JSON.stringify({ id, method, params })); });
  }
  on(method, fn) { const a = this.handlers.get(method) || []; a.push(fn); this.handlers.set(method, a); }
}

await ensureBrowser();
const targets = await (await fetch(CDP_BASE + '/json/list')).json();
const target = targets.find((t) => t.type === 'page');
if (!target) throw new Error('Không có tab page nào trong trình duyệt');
const cdp = new CDP(target.webSocketDebuggerUrl);
await cdp.open();

const pageErrors = [];
cdp.on('Runtime.exceptionThrown', (p) => pageErrors.push('EXC: ' + (p.exceptionDetails.exception?.description || p.exceptionDetails.text)));
cdp.on('Runtime.consoleAPICalled', (p) => { if (p.type === 'error' || p.type === 'warning') pageErrors.push('CONSOLE.' + p.type + ': ' + p.args.map((a) => a.value ?? a.description).join(' ')); });
cdp.on('Log.entryAdded', (p) => { if (p.entry.level === 'error') pageErrors.push('LOG: ' + p.entry.text + ' ' + (p.entry.url || '')); });

await cdp.send('Page.enable');
await cdp.send('Runtime.enable');
await cdp.send('Log.enable');
await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });

// ----------------------------------------------------------------- tiện ích
async function evalJs(expression) {
  const r = await cdp.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('Lỗi JS trong trang: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text) + '\n  expr: ' + expression.slice(0, 160));
  return r.result.value;
}

async function waitFor(expr, label, timeout = 4000) {
  const t0 = Date.now();
  let lastErr = null;
  while (Date.now() - t0 < timeout) {
    try { if (await evalJs(expr)) return; } catch (e) { lastErr = e; }
    await sleep(40);
  }
  throw new Error('Hết thời gian chờ: ' + (label || expr) + (lastErr ? ' (' + lastErr.message + ')' : ''));
}
const waitSel = (sel, timeout) => waitFor('!!document.querySelector(' + JSON.stringify(sel) + ')', 'xuất hiện ' + sel, timeout);
const waitGone = (sel, timeout) => waitFor('!document.querySelector(' + JSON.stringify(sel) + ')', 'biến mất ' + sel, timeout);
const waitText = (sel, sub, timeout) => waitFor('(document.querySelector(' + JSON.stringify(sel) + ')?.textContent || "").includes(' + JSON.stringify(sub) + ')', sel + ' chứa “' + sub + '”', timeout);

async function click(sel) {
  const res = await evalJs(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return 'NOT_FOUND'; if (el.disabled) return 'DISABLED'; el.click(); return 'CLICKED'; })()`);
  if (res !== 'CLICKED') throw new Error('Không bấm được ' + sel + ' (' + res + ')');
  await sleep(15);
}

async function pressEscape() {
  for (const type of ['keyDown', 'keyUp']) {
    await cdp.send('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  }
  await sleep(40);
}

const textOf = async (sel) => (await evalJs(`(document.querySelector(${JSON.stringify(sel)})?.textContent || '').replace(/\\s+/g, ' ').trim()`));

async function setField(field, value) {
  const res = await evalJs(`(() => { const el = document.getElementById(${JSON.stringify('f-' + field)}); if (!el) return 'NOT_FOUND'; if (el.disabled) return 'DISABLED'; const proto = el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, ${JSON.stringify(value)}); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); return el.value; })()`);
  if (res === 'NOT_FOUND' || res === 'DISABLED') throw new Error('Không nhập được trường ' + field + ' (' + res + ')');
  await sleep(20);
}

const SESSION_KEY = await evalJs("'npsim.m1.session.v' + NPSIM_CONTENT.version");
const getState = async () => JSON.parse(await evalJs(`localStorage.__noop, sessionStorage.getItem(${JSON.stringify(SESSION_KEY)}) || 'null'`));
const flag = async (id) => { const s = await getState(); return s && s.flags.find((f) => f.id === id); };

async function reset() {
  await evalJs('try { sessionStorage.clear(); localStorage.clear(); } catch (e) {} true');
  await cdp.send('Page.navigate', { url: PAGE_URL });
  await waitFor('document.readyState === "complete" && !!document.querySelector(".briefing, .step-wrap, .summary")', 'trang tải lại');
  await sleep(120);
}

const reload = async () => {
  await cdp.send('Page.reload', { ignoreCache: false });
  await waitFor('document.readyState === "complete" && !!document.querySelector(".step-wrap, .summary, .briefing")', 'tải lại trang');
  await sleep(120);
};

async function noOverflow() {
  return evalJs('document.documentElement.scrollWidth <= window.innerWidth + 1 && document.body.scrollWidth <= window.innerWidth + 1');
}
const scrollBottom = async () => { await evalJs('(() => { const v = document.getElementById("view"); v.scrollTop = v.scrollHeight; })()'); await sleep(80); };
const scrollTop = async () => { await evalJs('(() => { const v = document.getElementById("view"); v.scrollTop = 0; })()'); await sleep(60); };

let shotCount = 0;
async function shot(name) {
  await sleep(260); // chờ animation modal/toast ổn định để ảnh chụp phản ánh đúng trạng thái
  const r = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(SHOT_DIR, name + '.png'), Buffer.from(r.data, 'base64'));
  shotCount++;
}

let passed = 0;
function ok(cond, msg) {
  if (!cond) { console.log('  ✗ ' + msg); throw new Error('Kiểm tra thất bại: ' + msg); }
  passed++;
  console.log('  ✓ ' + msg);
}
function heading(t) { console.log('\n── ' + t + ' ──'); }

// Xác nhận đủ 5 dòng của Phiếu “5 đúng”. Nếu specialFr2 = true: dòng 2 gắn phản ứng chéo + y lệnh và kiểm tra nút khóa.
async function completeFiveRights(specialFr2) {
  const evMeta = await evalJs('NPSIM_CONTENT.challenge1.evidence.map(function (e) { return { id: e.id, src: e.sourceKey }; })');
  const rows = await evalJs('NPSIM_CONTENT.challenge1.fiveRights.rows.map(function (r) { return { id: r.id, order: r.order, ev: r.evidenceIds }; })');
  for (const row of rows) {
    const active = await evalJs('document.querySelector(".fr-row.is-active .fr-row-head")?.getAttribute("data-id") || null');
    ok(active === row.id, `Dòng ${row.order} (${row.id}) tự động được chọn để gắn bằng chứng`);
    let picks;
    if (row.id === 'FR2' && specialFr2) {
      await click('[data-action="fr-evidence"][data-id="ev-crossmatch"]');
      ok(await evalJs('document.querySelector(\'[data-action="fr-confirm"][data-id="FR2"]\').disabled'), 'FR2: mới gắn 1 bằng chứng → nút Xác nhận vẫn khóa');
      ok(await evalJs('document.querySelector(\'.ev-card[data-id="ev-crossmatch"]\').classList.contains("is-attached")'), 'FR2: thẻ phản ứng chéo ở trạng thái “Đang gắn”');
      ok((await textOf('.fr-row.is-active .fr-attached')).includes('Kết quả xét nghiệm'), 'FR2: chip bằng chứng hiển thị nguồn “Kết quả xét nghiệm”');
      await shot('15-step8-fr2-one-evidence');
      picks = ['ev-order'];
    } else {
      picks = [];
      for (const id of row.ev) {
        const m = evMeta.find((x) => x.id === id);
        if (!m) continue;
        if (!picks.some((p) => evMeta.find((x) => x.id === p).src === m.src)) picks.push(id);
        if (picks.length === 2) break;
      }
    }
    for (const id of picks) await click(`[data-action="fr-evidence"][data-id="${id}"]`);
    ok((await evalJs('document.querySelectorAll(".ev-card.is-disallowed[disabled]").length')) > 0, `Dòng ${row.order}: các thẻ bằng chứng không thuộc dòng bị khóa (disabled)`);
    ok(!(await evalJs(`document.querySelector('[data-action="fr-confirm"][data-id="${row.id}"]').disabled`)), `Dòng ${row.order}: đủ 2 bằng chứng từ 2 nguồn khác nhau → mở nút Xác nhận`);
    if (row.id === 'FR2' && specialFr2) await shot('16-step8-fr2-ready');
    await click(`[data-action="fr-confirm"][data-id="${row.id}"]`);
    ok(await evalJs(`!!document.querySelector('.fr-row.is-confirmed .fr-row-head[data-id="${row.id}"]')`), `Dòng ${row.order} đã xác nhận ✓`);
  }
}

// =========================================================================
// KỊCH BẢN A – HÀNH TRÌNH ĐÚNG
// =========================================================================
async function runHappy() {
  heading('A. Hành trình đúng 8 bước → 8/8 · 100% · ĐẠT');

  await reset();
  await waitSel('.briefing');
  ok(await noOverflow(), 'Briefing không tràn ngang ở 1280px');
  ok(await evalJs('(() => { const v = document.getElementById("view").getBoundingClientRect(); const c = document.querySelector(\'[data-action="start"]\').getBoundingClientRect(); return c.top >= v.top && c.bottom <= v.bottom; })()'), 'Nút “Bắt đầu” nằm trọn trong khung nhìn 1280×720 (không cần cuộn)');
  ok(await evalJs('(() => { const v = document.getElementById("view"); return v.scrollHeight <= v.clientHeight + 1; })()'), 'Toàn bộ briefing vừa khung 1280×720, không có thanh cuộn dọc');
  ok((await textOf('.score-pill')) === 'Điểm tạm: 0/8', 'Briefing: điểm tạm hiển thị 0/8');
  ok((await textOf('.briefing h1')).includes('Xác định đúng người bệnh'), 'Briefing: tiêu đề Chặng 1 đúng');
  ok((await evalJs('document.querySelectorAll(".stepper .step-pill").length')) === 5, 'Topbar: đủ 5 chặng');
  ok((await evalJs('getComputedStyle(document.querySelector(".disclaimer")).textOverflow')) === 'ellipsis', 'Chân trang có xử lý tràn chữ');
  await shot('01-briefing');

  await click('[data-action="open-help"]');
  await waitSel('.modal');
  ok((await textOf('.modal-title')).includes('Trợ giúp'), 'Mở modal Trợ giúp từ topbar');
  await pressEscape();
  await waitGone('.modal');
  ok(true, 'Phím Esc đóng modal Trợ giúp');
  await click('[data-action="open-pause"]');
  await waitSel('.modal');
  ok((await textOf('.modal-title')).includes('Tạm dừng'), 'Mở modal Tạm dừng từ topbar');
  await click('.modal-foot [data-modal-btn="2"]');
  await waitGone('.modal');
  ok(true, 'Nút “Tiếp tục” đóng modal Tạm dừng');

  // ---- Bước 1
  await click('[data-action="start"]');
  await waitSel('.step-wrap');
  ok((await textOf('.step-head h1')).includes('Vệ sinh tay'), 'Bắt đầu → Bước 1: Vệ sinh tay trước khi giao tiếp');
  ok((await textOf('.score-pill')) === 'Điểm tạm: 8/8', 'Bước 1: điểm tạm 8/8');
  ok(await noOverflow(), 'Bước 1 không tràn ngang');
  await pressEscape();
  await waitSel('.modal');
  ok((await textOf('.modal-title')).includes('Tạm dừng'), 'Esc khi đang chơi mở modal Tạm dừng');
  await click('.modal-foot [data-modal-btn="2"]');
  await waitGone('.modal');
  ok(true, 'Nút “Tiếp tục” đưa lại vào Bước 1');
  await shot('02-step1');
  await click('[data-action="hygiene"][data-choice="correct"]');
  await waitText('.step-head h1', 'AIDET');
  ok(true, 'Chọn rửa tay đúng → Bước 2: AIDET');

  // ---- Bước 2
  ok(await noOverflow(), 'Bước 2 không tràn ngang');
  await shot('03-step2-aidet');
  for (const id of ['A', 'D', 'I', 'E', 'T']) await click(`[data-action="aidet-say"][data-id="${id}"]`);
  await waitText('.step-head h1', 'Định danh');
  ok(true, 'Nói đủ 5 thành tố AIDET (A → D → I → E → T, thứ tự tự do) → Bước 3');
  ok((await getState()).flags.length === 0, 'Bước 1–2: không có cờ nào');

  // ---- Bước 3
  ok(await noOverflow(), 'Bước 3 không tràn ngang');
  await shot('04-step3');
  await click('[data-action="id-method"][data-id="ask-patient"]');
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) await click(`[data-action="id-ask"][data-id="${q}"]`);
  ok((await textOf('.answer-box')).includes('Làm ruộng'), 'Hỏi trực tiếp: câu trả lời gần nhất hiện đúng người bệnh');
  ok(await evalJs('document.querySelector(\'[data-action="id-wb-check"]\').disabled') === false, 'Hỏi đủ 4 thông tin bắt buộc → mở nút Đối chiếu vòng đeo tay');
  await click('[data-action="id-wb-check"]');
  ok((await textOf('.two-col > .sheet > .inline-msg.is-ok')).toLowerCase().includes('khớp'), 'Đối chiếu vòng đeo tay: khớp hồ sơ');
  await shot('05-step3-filled');
  const idx = await evalJs('NPSIM_CONTENT.challenge1.steps.find(function (s) { return s.id === "P1-03"; }).confirmOptions.findIndex(function (o) { return o.correct; })');
  await click(`[data-action="id-confirm"][data-idx="${idx}"]`);
  await waitText('.step-head h1', 'Đối chiếu hồ sơ');
  ok(true, 'Xác nhận đúng người bệnh Trịnh Văn B → Bước 4');

  // ---- Bước 4
  ok(await noOverflow(), 'Bước 4 không tràn ngang');
  await shot('06-step4');
  for (const f of await evalJs('NPSIM_CONTENT.challenge1.steps.find(function (s) { return s.id === "P1-04"; }).sheetCheck.fields.map(function (f) { return f.id; })')) {
    await click(`[data-action="doc-sheet"][data-id="${f}"]`);
  }
  for (const it of await evalJs('NPSIM_CONTENT.challenge1.steps.find(function (s) { return s.id === "P1-04"; }).orderCheck.items.map(function (i) { return { id: i.id, v: i.correctVerdict }; })')) {
    await click(`[data-action="doc-verdict"][data-id="${it.id}"][data-val="${it.v}"]`);
  }
  ok((await textOf('.submit-bar')).includes('6/6') && (await textOf('.submit-bar')).includes('4/4'), 'Đã đối chiếu 6/6 trường phiếu truyền máu và 4/4 mục y lệnh');
  await shot('07-step4-done');
  await click('[data-action="doc-submit"]');
  await waitText('.step-head h1', 'Kiểm tra túi máu');
  ok(true, 'Nộp đủ đối chiếu → Bước 5');

  // ---- Bước 5
  ok(await noOverflow(), 'Bước 5 không tràn ngang');
  ok(await evalJs('(() => { const img = document.querySelector(".bag-figure svg"); return !!img && img.getBoundingClientRect().width > 150; })()'), 'Hình vẽ túi máu SVG hiển thị trong bước 5');
  await shot('08-step5');
  for (const id of await evalJs('NPSIM_CONTENT.challenge1.steps.find(function (s) { return s.id === "P1-05"; }).labelChecks.map(function (c) { return c.id; })')) {
    await click(`[data-action="bag-label"][data-id="${id}"]`);
  }
  for (const id of await evalJs('NPSIM_CONTENT.challenge1.steps.find(function (s) { return s.id === "P1-05"; }).qualityChecks.map(function (c) { return c.id; })')) {
    await click(`[data-action="bag-quality"][data-id="${id}"]`);
  }
  {
    const sb = await textOf('.submit-bar');
    ok(sb.includes('Nhãn hòa hợp: 3/3') && sb.includes('Chất lượng túi: 3/3'), 'Đã kiểm tra nhãn hòa hợp 3/3 và chất lượng túi 3/3');
  }
  await scrollBottom();
  await shot('09-step5-done-bottom');
  await scrollTop();

  // ---- Tải lại trang giữa chặng: phiên & kết quả bước phải còn nguyên
  await reload();
  await waitSel('.step-wrap');
  ok((await textOf('.step-head h1')).includes('Kiểm tra túi máu'), 'Tải lại trang giữa chặng: vẫn ở Bước 5');
  {
    const sb = await textOf('.submit-bar');
    ok(sb.includes('Nhãn hòa hợp: 3/3') && sb.includes('Chất lượng túi: 3/3'), 'Tải lại trang: kết quả đã đối chiếu ở Bước 5 còn nguyên');
  }
  await click('[data-action="bag-submit"]');
  await waitText('.step-head h1', 'Ghi thông tin');
  ok(true, 'Nộp đủ kiểm tra túi → Bước 6');

  // ---- Bước 6
  ok(await noOverflow(), 'Bước 6 không tràn ngang');
  ok((await textOf('[data-label-preview]')).includes('— chưa ghi —'), 'Bước 6: nhãn xem trước ban đầu còn trống');
  await shot('10-step6-empty');
  await setField('nameBirth', 'Trịnh Văn B – 1984');
  await setField('time', '09:00');
  await setField('rate', '20 giọt/phút');
  await setField('nurse', 'Ngô Thị D');
  const prev = await textOf('[data-label-preview]');
  ok(prev.includes('Trịnh Văn B – 1984') && prev.includes('09:00') && prev.includes('20 giọt/phút') && prev.includes('Ngô Thị D'), 'Bản xem trước nhãn cập nhật trực tiếp khi nhập (cả ô chữ và ô chọn)');
  await shot('11-step6-filled');
  await click('[data-action="label-submit"]');
  await waitText('.step-head h1', 'test nhóm máu');
  ok(true, 'Ghi đủ 4 thông tin lên túi → Bước 7');

  // ---- Bước 7
  ok(await noOverflow(), 'Bước 7 không tràn ngang');
  ok(await evalJs('(() => { const img = document.querySelector(".lab-frame img"); return !!img && img.complete && img.naturalWidth === 800; })()'), 'Thẻ test nhóm máu SVG (800×480) tải được trong bước 7');
  ok(await evalJs('document.querySelector(\'[data-action="lab-submit"]\').disabled'), 'Bước 7: chưa chọn đáp án → nút Ghi nhận bị khóa');
  await shot('12-step7');
  await click('[data-action="lab-zoom"]');
  await waitSel('.modal.is-zoom');
  ok(await evalJs('(() => { const img = document.querySelector(".zoom-img"); return !!img && img.complete && img.naturalWidth === 800; })()'), 'Modal “Ảnh lớn” hiển thị thẻ test 800×480');
  ok(await evalJs('(() => { const m = document.querySelector(".modal.is-zoom"); const r = m.getBoundingClientRect(); const b = document.querySelector(".modal.is-zoom .modal-foot .btn").getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight && m.scrollHeight <= m.clientHeight + 1 && b.bottom <= r.bottom; })()'), 'Modal “Ảnh lớn” vừa trọn khung 1280×720, không phải cuộn, nút Đóng không bị che');
  await shot('13-step7-zoom');
  await click('.modal-foot [data-modal-btn="0"]');
  await waitGone('.modal');
  ok(true, 'Nút Đóng đóng modal Ảnh lớn');
  await click('[data-action="lab-choose"][data-id="A"]');
  ok(!(await evalJs('document.querySelector(\'[data-action="lab-submit"]\').disabled')), 'Chọn đáp án Nhóm A → mở nút Ghi nhận');
  await click('[data-action="lab-submit"]');
  await waitText('.step-head h1', '5 đúng');
  ok(true, 'Đọc đúng Anti-A (+) → Nhóm A → Bước 8');

  // ---- Bước 8
  ok(await noOverflow(), 'Bước 8 không tràn ngang');
  ok(await evalJs('document.querySelector(\'[data-action="fr-submit"]\').disabled'), 'Bước 8: chưa đủ 5 dòng → nút Chốt phiếu bị khóa');
  ok((await textOf('.fr-row.is-active .fr-label')).includes('Đúng người bệnh'), 'Bước 8: dòng 1 được chọn sẵn');
  await shot('14-step8-initial');
  await completeFiveRights(true);
  ok((await textOf('.submit-bar')).includes('Đã xác nhận 5/5 dòng'), 'Submit bar báo đã xác nhận 5/5 dòng');
  ok((await textOf('.ev-card[data-id="ev-crossmatch"]')).includes('CHỜ DUYỆT'), 'Thẻ phản ứng chéo tại giường mang nhãn CHỜ DUYỆT');
  await scrollBottom();
  await shot('17-step8-done-bottom');
  await scrollTop();
  await click('[data-action="fr-submit"]');
  await waitSel('.summary');
  ok(true, 'Chốt Phiếu “5 đúng” → màn Kết quả tạm tính');

  // ---- Tổng kết
  ok(await noOverflow(), 'Màn tổng kết không tràn ngang');
  ok((await textOf('.stamp .st-word')) === '✓ ĐẠT', 'Tem kết quả: ✓ ĐẠT');
  ok((await textOf('.score-big .num')) === '8' && (await textOf('.score-big .of')).includes('/ 8') && (await textOf('.score-big .pct')) === '100%', 'Điểm 8/8 · 100%');
  ok((await textOf('.summary')).includes('Không ghi nhận cờ nào'), 'Không có cờ nào trong danh sách');
  ok((await textOf('.summary')).includes('TẠM TÍNH'), 'Nêu rõ đây là kết quả tạm tính Chặng 1');
  ok((await textOf('.score-pill')) === 'Điểm tạm: 8/8', 'Topbar màn tổng kết: Điểm tạm 8/8');
  const journal = JSON.parse(await evalJs('localStorage.getItem("npsim.journal.v1") || "[]"'));
  ok(journal.length === 1 && journal[0].score === 8 && journal[0].status === 'DAT' && journal[0].percent === 100, 'Sổ học tập localStorage: 1 lượt · 8 điểm · 100% · ĐẠT');
  await shot('18-summary-dat');
  await scrollBottom();
  await shot('19-summary-dat-bottom');
  await scrollTop();

  await click('[data-action="sum-restart"]');
  await waitSel('.step-wrap');
  ok((await textOf('.step-head h1')).includes('Vệ sinh tay'), '“Làm lại Chặng 1” → quay về Bước 1');
  const s2 = await getState();
  ok(s2.flags.length === 0 && s2.stepIndex === 0 && s2.screen === 'step', 'Làm lại: phiên mới, 0 cờ, ở bước 0');
  ok((await textOf('.score-pill')) === 'Điểm tạm: 8/8', 'Làm lại: điểm tạm về 8/8');
  ok((JSON.parse(await evalJs('localStorage.getItem("npsim.journal.v1") || "[]"'))).length === 1, 'Làm lại không xóa Sổ học tập trên máy');

  ok(pageErrors.length === 0, 'Không có lỗi/truy cảnh báo console trong kịch bản A' + (pageErrors.length ? ': ' + pageErrors.join(' | ') : ''));
}

// =========================================================================
// KỊCH BẢN B – CỜ VÀNG / CỜ ĐỎ
// =========================================================================
async function runFlags() {
  heading('B. Nhánh cờ vàng / cờ đỏ (đủ 11 cờ) → 4/8 · 50% · RỚT');
  pageErrors.length = 0;

  await reset();
  await waitSel('.briefing');
  await click('[data-action="start"]');
  await waitSel('.step-wrap');

  // ---- Bước 1: Y01
  await click('[data-action="hygiene"][data-choice="trap"]');
  await waitSel('.flag-card.is-yellow');
  ok((await textOf('.flag-card')).includes('Cờ vàng Y01'), 'Y01: cắm cờ vàng khi bỏ vệ sinh tay trước giao tiếp');
  ok(await evalJs('!!document.querySelector(\'[data-action="hygiene-fix"]\') && !!document.querySelector(\'[data-action="hygiene-skip"]\')'), 'Y01: mở 1 cơ hội sửa (Đi rửa tay ngay / Tiếp tục không rửa tay)');
  ok(await evalJs('document.querySelector(\'[data-action="hygiene"][data-choice="correct"]\').disabled && document.querySelector(\'[data-action="hygiene"][data-choice="trap"]\').disabled'), 'Y01 đang mở: khóa thẻ lựa chọn ban đầu');
  ok((await textOf('.score-pill')) === 'Điểm tạm: 7/8', 'Y01: điểm tạm giảm ngay còn 7/8');
  ok((await textOf('.flag-counter.is-yellow')) === '1' && (await textOf('.flag-counter.is-zero')) === '0', 'Topbar: bộ đếm cờ vàng = 1, cờ đỏ = 0');
  await shot('20-y01-flag');
  await click('[data-action="hygiene-fix"]');
  await waitText('.step-head h1', 'AIDET');
  ok((await flag('Y01')).status === 'resolved' && (await textOf('.score-pill')) === 'Điểm tạm: 7/8', 'Y01 đã sửa → cờ chuyển resolved, vẫn −1 điểm, sang Bước 2');
  ok((await textOf('.flag-counter.is-yellow')) === '1', 'Topbar vẫn đếm cờ vàng đã sửa (1)');

  // ---- Bước 2: Y02
  await click('[data-action="aidet-say"][data-id="A"]');
  await click('[data-action="aidet-finish"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y02')).status === 'open', 'Y02 mở khi Hoàn tất AIDET mà thiếu D/E');
  ok((await textOf('.flag-card')).includes('Cờ vàng Y02'), 'Thẻ cờ vàng Y02 hiện đúng mã + trạng thái đang mở');
  ok(await evalJs('!!document.querySelector(".aidet-card.is-missing[data-id=\\"D\\"]") && !!document.querySelector(".aidet-card.is-missing[data-id=\\"E\\"]")'), 'Hai thẻ D và E còn thiếu được đánh dấu nhấp nháy');
  await shot('21-y02-flag');
  await click('[data-action="aidet-say"][data-id="D"]');
  ok((await flag('Y02')).status === 'open', 'Y02: mới nói bổ sung D → vẫn mở (còn thiếu E)');
  await click('[data-action="aidet-say"][data-id="E"]');
  ok((await flag('Y02')).status === 'resolved', 'Y02: nói đủ D và E → tự chuyển resolved');
  ok(!(await evalJs('!!document.querySelector(".aidet-card.is-missing")')), 'Hết thẻ nhấp nháy sau khi sửa Y02');
  await click('[data-action="aidet-finish"]');
  ok((await getState()).stepIndex === 1, 'Thiếu A/I/T sau khi sửa Y02: chỉ nhắc, chưa qua bước');
  ok((await textOf('.inline-msg.is-warn')).includes('Còn thiếu lời chào'), 'Hiện lời nhắc thiếu A/I/T (không cắm cờ)');
  ok((await getState()).flags.length === 2, 'Không sinh thêm cờ nào cho A/I/T');
  await click('[data-action="aidet-say"][data-id="I"]');
  await click('[data-action="aidet-say"][data-id="T"]');
  await waitText('.step-head h1', 'Định danh');
  ok(true, 'Nói nốt I, T → qua Bước 3');

  // ---- Bước 3: R02
  await click('[data-action="id-method"][data-id="wristband-only"]');
  await waitSel('.modal.is-red');
  ok((await textOf('.modal-title')).includes('Cờ đỏ R02'), 'R02: cảnh báo cờ đỏ “Không hỏi trực tiếp người bệnh”');
  ok((await textOf('.modal-body')).toLowerCase().includes('xác định sai thông tin người bệnh'), 'R02: modal nêu rõ hành vi sai');
  ok((await textOf('.modal-note')).includes('không trừ điểm') && (await textOf('.modal-note')).includes('RỚT'), 'Modal cờ đỏ nhắc luật: không trừ điểm nhưng ≥1 cờ đỏ là RỚT');
  await shot('22-r02-modal');
  await click('.modal-foot [data-modal-btn="0"]');
  await waitGone('.modal');
  ok((await getState()).stepIndex === 2 && (await getState()).flags.filter((f) => f.kind === 'red').length === 1, 'R02: đóng cảnh báo, vẫn ở Bước 3, đã ghi 1 cờ đỏ');
  ok((await textOf('.score-pill')) === 'Điểm tạm: 6/8', 'Cờ đỏ không trừ điểm: 2 cờ vàng → 6/8');

  // ---- Bước 3: Y03 + R01
  await click('[data-action="id-method"][data-id="ask-patient"]');
  for (const q of ['q-name', 'q-year', 'q-age', 'q-decoy']) await click(`[data-action="id-ask"][data-id="${q}"]`);
  ok((await textOf('.answer-box')).includes('chắc vậy') && (await textOf('.answer-box')).includes('Câu dẫn dắt'), 'Câu dẫn dắt hiện câu trả lời mơ hồ kèm chú thích');
  await click('[data-action="id-age-accept"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y03')).status === 'open', 'Y03 mở khi chấp nhận tuổi âm 44 làm thông tin xác định');
  ok(await evalJs('!!document.querySelector(\'[data-action="id-age-fix"][data-id="ask-year-again"]\') && !!document.querySelector(\'[data-action="id-age-fix"][data-id="ask-solar-age"]\')'), 'Y03: mở 2 cách sửa (hỏi lại năm sinh / tuổi dương lịch)');
  await shot('23-y03-flag');
  await click('[data-action="id-age-fix"][data-id="ask-year-again"]');
  ok((await flag('Y03')).status === 'resolved', 'Y03 sửa bằng cách hỏi lại năm sinh');
  ok((await textOf('.two-col .inline-msg.is-ok')).includes('Năm 1984'), 'Thông báo đã sửa Y03 nêu năm sinh 1984 (tuổi dương 42)');
  ok((await textOf('.score-pill')) === 'Điểm tạm: 5/8', '3 cờ vàng (đều đã sửa) → 5/8');
  await click('[data-action="id-confirm"][data-idx="0"]');
  ok((await textOf('.two-col .inline-msg.is-warn')).includes('Còn thiếu thông tin bắt buộc'), 'Xác nhận khi còn thiếu câu bắt buộc (địa chỉ, nghề nghiệp): nhắc, không cắm cờ');
  ok((await evalJs('document.querySelectorAll(".q-chip.is-req-missing").length')) === 2, 'Hai câu bắt buộc còn thiếu được tô viền cảnh báo');
  ok((await getState()).stepIndex === 2 && (await getState()).flags.length === 4, 'Thiếu câu bắt buộc: vẫn ở Bước 3, không sinh thêm cờ');
  await shot('24-step3-missing-required');
  await click('[data-action="id-ask"][data-id="q-address"]');
  ok((await textOf('.two-col .inline-msg.is-warn')).includes('làm nghề gì') && !(await textOf('.two-col .inline-msg.is-warn')).includes('ở đâu'), 'Hỏi địa chỉ → lời nhắc cập nhật chỉ còn thiếu câu hỏi nghề nghiệp');
  await click('[data-action="id-ask"][data-id="q-job"]');
  ok((await evalJs('document.querySelectorAll(".q-chip.is-req-missing").length')) === 0 && !(await evalJs('!!document.querySelector(".two-col .inline-msg.is-warn")')), 'Hỏi đủ địa chỉ và nghề nghiệp → hết cảnh báo thiếu');
  await click('[data-action="id-wb-check"]');
  ok((await textOf('.two-col > .sheet > .inline-msg.is-ok')).toLowerCase().includes('khớp'), 'Đủ câu bắt buộc → đối chiếu vòng đeo tay khớp');
  await click('[data-action="id-confirm"][data-idx="1"]');
  await waitSel('.modal.is-red');
  ok((await textOf('.modal-title')).includes('Cờ đỏ R01'), 'R01: chọn “Trịnh Văn C (theo câu dẫn dắt)” → cảnh báo cờ đỏ R01');
  ok((await textOf('.modal-body')).includes('Trịnh Văn C'), 'R01: modal chỉ rõ sai người bệnh');
  await shot('25-r01-modal');
  await click('.modal-foot [data-modal-btn="0"]');
  await waitGone('.modal');
  ok((await getState()).stepIndex === 2, 'R01: vẫn ở Bước 3 sau cảnh báo');
  await click('[data-action="id-confirm"][data-idx="0"]');
  await waitText('.step-head h1', 'Đối chiếu hồ sơ');
  ok(true, 'Chọn lại đúng Trịnh Văn B – 1984 · BN-0003 → Bước 4');

  // ---- Bước 4: R03 + R04 (chuỗi 2 modal)
  await click('[data-action="doc-submit"]');
  await waitSel('.modal.is-red');
  ok((await textOf('.modal-title')).includes('Cờ đỏ R03'), 'R03: bỏ trống phiếu truyền máu → cảnh báo R03');
  await shot('26-r03-modal');
  await click('.modal-foot [data-modal-btn="0"]');
  await waitFor('(document.querySelector(".modal-title")?.textContent || "").includes("Cờ đỏ R04")', 'modal R04 nối tiếp');
  ok((await textOf('.modal-title')).includes('Cờ đỏ R04'), 'R04: hết R03 tự mở cảnh báo R04');
  ok((await textOf('.modal-body')).includes('Chi tiết:') && (await textOf('.modal-body')).includes('Chưa kiểm tra:'), 'R04: modal nêu chi tiết các mục y lệnh chưa kiểm tra');
  await shot('27-r04-modal');
  await click('.modal-foot [data-modal-btn="0"]');
  await waitGone('.modal');
  await waitText('.step-head h1', 'Kiểm tra túi máu');
  ok((await getState()).flags.filter((f) => f.kind === 'red').length === 4, 'Bước 4: đã ghi R01, R02, R03, R04 (4 cờ đỏ) rồi qua Bước 5');
  ok((await textOf('.score-pill')) === 'Điểm tạm: 5/8', 'Cờ đỏ không trừ điểm: vẫn 5/8');

  // ---- Bước 5: R05 + R06
  await click('[data-action="bag-submit"]');
  await waitSel('.modal.is-red');
  ok((await textOf('.modal-title')).includes('Cờ đỏ R05'), 'R05: bỏ kiểm tra nhãn túi máu → cảnh báo R05');
  ok((await textOf('.modal-body')).includes('Chưa đối chiếu:'), 'R05: modal nêu chi tiết nội dung chưa đối chiếu');
  await shot('28-r05-modal');
  await click('.modal-foot [data-modal-btn="0"]');
  await waitFor('(document.querySelector(".modal-title")?.textContent || "").includes("Cờ đỏ R06")', 'modal R06 nối tiếp');
  ok((await textOf('.modal-title')).includes('Cờ đỏ R06'), 'R06: hết R05 tự mở cảnh báo R06 (bỏ kiểm tra chất lượng túi)');
  await shot('29-r06-modal');
  await click('.modal-foot [data-modal-btn="0"]');
  await waitGone('.modal');
  await waitText('.step-head h1', 'Ghi thông tin');
  ok((await getState()).flags.filter((f) => f.kind === 'red').length === 6, 'Bước 5: đã ghi R05, R06 (tổng 6 cờ đỏ) rồi qua Bước 6');

  // ---- Bước 6: Y04 (bỏ qua)
  await click('[data-action="label-submit"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y04')).status === 'open', 'Y04 mở khi ghi thiếu cả 4 thông tin lên túi');
  ok(await evalJs('document.querySelector("#f-nameBirth").disabled && document.querySelector("#f-time").disabled && document.querySelector("#f-rate").disabled && document.querySelector("#f-nurse").disabled'), 'Y04 đang mở: khóa biểu mẫu tới khi chọn sửa hoặc bỏ qua');
  ok(await evalJs('!!document.querySelector(\'[data-action="label-fix"]\') && !!document.querySelector(\'[data-action="label-skip"]\')'), 'Y04: mở 1 cơ hội sửa hoặc bỏ qua');
  ok((await textOf('.score-pill')) === 'Điểm tạm: 4/8', 'Y04: 4 cờ vàng → 4/8');
  await shot('30-y04-flag');
  await click('[data-action="label-skip"]');
  await waitText('.step-head h1', 'test nhóm máu');
  ok((await flag('Y04')).status === 'kept', 'Y04 bỏ qua → giữ cờ trạng thái kept tới cuối màn');

  // ---- Bước 7: R07
  await click('[data-action="lab-choose"][data-id="B"]');
  await click('[data-action="lab-submit"]');
  await waitSel('.modal.is-red');
  ok((await textOf('.modal-title')).includes('Cờ đỏ R07'), 'R07: chọn sai “Nhóm B” → cảnh báo cờ đỏ R07');
  const r07 = await textOf('.modal-body');
  ok(r07.includes('Nhóm B') && r07.includes('Nhóm A'), 'R07: modal nêu đáp án đã chọn (Nhóm B) và đáp án đúng (Nhóm A)');
  await shot('31-r07-modal');
  await click('.modal-foot [data-modal-btn="0"]');
  await waitGone('.modal');
  await waitText('.step-head h1', '5 đúng');
  ok((await getState()).flags.filter((f) => f.kind === 'red').length === 7, 'Bước 7: đã ghi R07 (tổng 7 cờ đỏ) rồi qua Bước 8');

  // ---- Bước 8
  ok(await evalJs('document.querySelector(\'[data-action="fr-submit"]\').disabled'), 'Bước 8: nút Chốt phiếu bị khóa khi chưa đủ 5 dòng');
  await completeFiveRights(false);
  await click('[data-action="fr-submit"]');
  await waitSel('.summary');

  // ---- Tổng kết RỚT
  await scrollTop();
  ok((await textOf('.stamp .st-word')) === '✗ RỚT', 'Tem kết quả: ✗ RỚT');
  ok((await textOf('.score-big .num')) === '4' && (await textOf('.score-big .of')).includes('/ 8') && (await textOf('.score-big .pct')) === '50%', 'Điểm 4/8 · 50% (8 − 4 cờ vàng, cờ đỏ không trừ điểm)');
  const reason = await textOf('.stamp-reason');
  ok(reason.includes('7 cờ đỏ') && reason.includes('50%') && reason.includes('80%'), 'Nêu lý do RỚT: 7 cờ đỏ + tỉ lệ 50% < ngưỡng 80%');
  ok((await evalJs('document.querySelectorAll(".flag-line").length')) === 11, 'Danh sách cờ đủ 11 dòng (4 vàng + 7 đỏ)');
  ok((await evalJs('document.querySelectorAll(".flag-line.is-yellow").length')) === 4 && (await evalJs('document.querySelectorAll(".flag-line.is-red").length')) === 7, 'Phân loại đúng 4 cờ vàng / 7 cờ đỏ');
  ok(await evalJs('Array.from(document.querySelectorAll(".flag-line .flag-ico")).every(function (s) { var r = s.getBoundingClientRect(); return r.width >= 12 && r.width <= 20 && r.height <= 20; })'), 'Icon cờ trong danh sách có kích thước gọn (≤ 20px), không phóng to');
  ok((await textOf('.stat-row')).includes('đã sửa 3') && (await textOf('.stat-row')).includes('chưa sửa 1'), 'Thống kê: 3 cờ vàng đã sửa, 1 cờ vàng chưa sửa (Y04)');
  await shot('32-summary-rot-top');
  await scrollBottom();
  await shot('33-summary-rot-bottom');
  const journal = JSON.parse(await evalJs('localStorage.getItem("npsim.journal.v1") || "[]"'));
  ok(journal.length === 1 && journal[0].score === 4 && journal[0].status === 'ROT' && journal[0].red === 7 && journal[0].yellow === 4 && journal[0].yellowResolved === 3 && journal[0].yellowKept === 1, 'Sổ học tập: 1 lượt · 4 điểm · RỚT · 7 đỏ / 4 vàng (3 sửa, 1 giữ)');

  // ---- Modal danh sách cờ trên topbar
  await scrollTop();
  await click('[data-action="open-flags"]');
  await waitSel('.modal');
  ok((await evalJs('document.querySelectorAll(".modal .flag-line").length')) === 11, 'Modal “Cờ đã ghi trong lượt” liệt kê đủ 11 cờ');
  ok((await evalJs('document.querySelector(".modal-body").scrollTop')) === 0 && (await textOf('.modal .flag-line')).startsWith('Y01'), 'Modal danh sách cờ mở ở đầu danh sách (Y01), không bị cuộn xuống cuối');
  await shot('34-flags-modal');
  await pressEscape();
  await waitGone('.modal');

  // ---- Về màn mở đầu
  await click('[data-action="sum-home"]');
  await waitSel('.briefing');
  ok((await textOf('.score-pill')) === 'Điểm tạm: 0/8', 'Về màn mở đầu: điểm tạm trở về 0/8');
  ok((await evalJs(`sessionStorage.getItem(${JSON.stringify(SESSION_KEY)})`)) === null, 'Về màn mở đầu: xóa phiên đang chơi trong sessionStorage');
  ok((JSON.parse(await evalJs('localStorage.getItem("npsim.journal.v1") || "[]"'))).length === 1, 'Sổ học tập vẫn giữ lượt vừa chơi');

  ok(pageErrors.length === 0, 'Không có lỗi/truy cảnh báo console trong kịch bản B' + (pageErrors.length ? ': ' + pageErrors.join(' | ') : ''));
}

// =========================================================================
// CHẠY
// =========================================================================
try {
  console.log('NPSim M1 – E2E trình duyệt thật · khung 1280×720 · ' + PAGE_URL);
  console.log('Ảnh chụp: ' + SHOT_DIR);
  await runHappy();
  await runFlags();
  console.log('\n' + passed + ' kiểm tra đã qua · ' + shotCount + ' ảnh chụp · 0 lỗi.');
} catch (err) {
  console.error('\n✗ DỪNG: ' + (err && err.message ? err.message : err));
  if (pageErrors.length) console.error('Lỗi trang đã ghi: ' + pageErrors.join(' | '));
  process.exitCode = 1;
  try { await shot('zz-fail-state'); } catch (e) {}
} finally {
  try { cdp.ws.close(); } catch (e) {}
  stopBrowser();
  process.exit(process.exitCode || 0);
}
