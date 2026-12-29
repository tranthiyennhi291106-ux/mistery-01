#!/usr/bin/env node
// NPSim v0.4 – E2E trên trình duyệt thật (Chromium/Brave/Edge/Chrome headless qua CDP).
// Không cần cài package: chỉ dùng fetch + WebSocket có sẵn của Node >= 22.
//
// Cách chạy:
//   node tools/e2e_browser.mjs
//   node tools/e2e_browser.mjs --crayon   # bìa tương tác và bản demo-crayon
//     -> tự dò CDP ở http://127.0.0.1:9333; nếu chưa có và đã đặt NPSIM_BROWSER
//       (đường dẫn brave.exe/chrome.exe/msedge.exe) thì tự mở trình duyệt headless.
//   $env:NPSIM_BROWSER = "C:\...\brave.exe"; node tools/e2e_browser.mjs
//   $env:NPSIM_SHOTS = "D:\...\shots"   # nơi lưu ảnh chụp (mặc định: thư mục tạm)
//
// Kịch bản:
//   A. Hành trình đúng 53/53 = 100% -> ĐẠT (kèm reload, modal trợ giúp/tạm dừng/zoom, làm lại).
//   B. Hỗn hợp: P1 6/8 (Y01 sửa, Y02 giữ, R03-R06) · P2 1/4 (Y05 sửa, Y06 giữ, Y08 sửa)
//      · P3 16/18 lúc chốt mâm (R08, thiếu D10+D14, chặn T17 rồi quay lại lấy bù D14
//      -> P3 lên 17/18, thiếu cuối chỉ còn D10) · P4 23/23
//      -> 47/53 = 88,7% nhưng RỚT vì 5 cờ đỏ.
//   C. P1-P3 đúng hết (53 thu về 41/53 = 77,4%): P4 mở đủ 23 cờ (12 vàng sửa hết + 11 đỏ)
//      -> RỚT cả vì cờ đỏ lẫn tỉ lệ < 80%.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn, spawnSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const entry = process.argv.includes('--crayon') ? 'demo-crayon/index.html' : 'index.html';
const PAGE_URL = process.env.NPSIM_URL || pathToFileURL(path.join(root, entry)).href;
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

async function waitFor(expr, label, timeout = 15000) {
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

await cdp.send('Page.navigate', { url: PAGE_URL });
await waitFor('document.readyState === "complete" && typeof NPSIM_CONTENT !== "undefined" && !!document.querySelector(".briefing, .step-wrap, .summary, .result-wrap, .intro-wrap")', 'trang khởi động');
await sleep(150);
const crayon = await evalJs('!!window.Crayon');
const prefix = crayon ? 'npsim.crayon.' : 'npsim.';
const SESSION_KEY = prefix + 'session.v' + await evalJs('NPSIM_CONTENT.version');
const JOURNAL_KEY = prefix + 'journal.v1';

async function startPractice() {
  if (crayon) {
    await click('#startBtn');
    await waitSel('#stage.is-open #detailBody:not([inert])');
    await evalJs('Promise.all(document.querySelector("#stage").getAnimations({subtree: true}).filter(a => a.effect.getTiming().iterations !== Infinity).map(a => a.finished.catch(() => {}))).then(() => true)');
    ok(await evalJs('document.activeElement.id === "closeBtn"'), 'Crayon mở hồ sơ và chuyển tiêu điểm');
  }
  await click('[data-action="start"]');
  if (crayon) await waitSel('.practicing #app:not([inert])');
}
const getState = async () => JSON.parse(await evalJs(`sessionStorage.getItem(${JSON.stringify(SESSION_KEY)}) || 'null'`));
const getJournal = async () => JSON.parse(await evalJs(`localStorage.getItem(${JSON.stringify(JOURNAL_KEY)}) || '[]'`));
const flag = async (id) => { const s = await getState(); return s && s.flags.find((f) => f.id === id); };
const trayQty = async (id) => { const s = await getState(); return s ? (s.tray.qty[id] || 0) : -1; };
const pill = () => textOf('.score-pill');

async function curStepId() {
  const s = await getState();
  if (!s || s.screen !== 'step') return null;
  return await evalJs(`(() => { const s = JSON.parse(sessionStorage.getItem(${JSON.stringify(SESSION_KEY)}) || 'null'); if (!s) return null; const chs = [NPSIM_CONTENT.challenge1, NPSIM_CONTENT.challenge2, NPSIM_CONTENT.challenge3, NPSIM_CONTENT.challenge4]; const ch = chs[s.challengeIndex]; return ch && ch.steps[s.stepIndex] ? ch.steps[s.stepIndex].id : null; })()`);
}

async function waitStep(id, timeout) {
  await waitFor(`(() => { try { const s = JSON.parse(sessionStorage.getItem(${JSON.stringify(SESSION_KEY)}) || 'null'); if (!s || s.screen !== 'step') return false; const chs = [NPSIM_CONTENT.challenge1, NPSIM_CONTENT.challenge2, NPSIM_CONTENT.challenge3, NPSIM_CONTENT.challenge4]; const ch = chs[s.challengeIndex]; const cur = ch && ch.steps[s.stepIndex] ? ch.steps[s.stepIndex].id : null; return cur === ${JSON.stringify(id)} && !!document.querySelector('.step-wrap') && !document.querySelector('.modal'); } catch (e) { return false; } })()`, 'đến bước ' + id, timeout);
}

async function waitScreen(scr, timeout) {
  const sel = scr === 'briefing' ? '.briefing' : scr === 'intro' ? '.intro-wrap' : scr === 'summary' ? '.summary' : scr === 'result' ? '.result-wrap' : '.step-wrap';
  await waitFor(`(() => { try { const s = JSON.parse(sessionStorage.getItem(${JSON.stringify(SESSION_KEY)}) || 'null'); const sc = s ? s.screen : (document.querySelector('.briefing') ? 'briefing' : null); return sc === ${JSON.stringify(scr)} && !!document.querySelector(${JSON.stringify(sel)}); } catch (e) { return false; } })()`, 'màn hình ' + scr, timeout);
  if (scr === 'briefing') await waitSel('.briefing', timeout);
}

const waitModal = (sub, timeout) => waitFor('(document.querySelector(".modal-title")?.textContent || "").includes(' + JSON.stringify(sub) + ')', 'modal chứa “' + sub + '”', timeout);
const closeModalBtn = (n) => click('.modal-foot [data-modal-btn="' + (n == null ? 0 : n) + '"]');

async function reset() {
  await evalJs(`sessionStorage.removeItem(${JSON.stringify(SESSION_KEY)}); localStorage.removeItem(${JSON.stringify(JOURNAL_KEY)}); true`);
  await cdp.send('Page.navigate', { url: PAGE_URL });
  await waitFor('document.readyState === "complete" && !!document.querySelector(".briefing, .step-wrap, .summary, .result-wrap, .intro-wrap")', 'trang tải lại');
  await sleep(120);
}

const reload = async () => {
  await cdp.send('Page.reload', { ignoreCache: false });
  await waitFor('document.readyState === "complete" && !!document.querySelector(".step-wrap, .summary, .briefing, .result-wrap, .intro-wrap")', 'tải lại trang');
  await sleep(120);
};

async function noOverflow() {
  return evalJs('document.documentElement.scrollWidth <= window.innerWidth + 1 && document.body.scrollWidth <= window.innerWidth + 1');
}

async function checkCrayonPhone(id) {
  if (!crayon) return;
  const resize = async (width, height) => {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await evalJs('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))');
  };
  await resize(390, 844);
  try {
    // Bìa/step có animation chuyển layout khi đổi kích thước: chờ ổn định (tối đa 6s) rồi mới khẳng định.
    if (id === 'cover') {
      await waitFor(`['#sunBtn', '#dropBtn', '.is-yellow.flag-btn', '.is-red.flag-btn', '#startBtn'].every(s => {
        const button = document.querySelector(s);
        if (!button) return false;
        const rect = button.getBoundingClientRect();
        return button.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
      })`, 'Crayon 390px · các nút trên tranh ổn định sau resize');
      ok(true, 'Crayon 390px · các nút trên tranh và nút bắt đầu nhận được thao tác');
    } else {
      await waitFor('document.querySelector("#view").scrollWidth <= innerWidth', 'Crayon 390px · không tràn ngang ở ' + id);
      ok(true, 'Crayon 390px · không tràn ngang ở ' + id);
      await waitFor(`(() => {
        const item = document.querySelector('.rail-item[aria-current]');
        if (!item) return false;
        const current = item.getBoundingClientRect();
        const rail = document.querySelector('.step-rail').getBoundingClientRect();
        return current.left >= rail.left - 1 && current.right <= rail.right + 1;
      })()`, 'Crayon 390px · nhìn thấy bước ' + id + ' sau khi đổi kích thước');
      ok(true, 'Crayon 390px · nhìn thấy bước ' + id + ' sau khi đổi kích thước');
    }
    await shot('mobile-' + id);
  } finally {
    await resize(1280, 720);
  }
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

// Helper cho kit mini-game (Task 2): sort / match / order / hold
async function placeSort(key, item, zone) {
  await click(`.mg-sort-card[data-mg-id="${key}"][data-mg-item="${item}"]`);
  await click(`.mg-zone-head[data-mg-id="${key}"][data-mg-zone="${zone}"]`);
}
async function removeSort(key, item) {
  await click(`.mg-remove-btn[data-mg-id="${key}"][data-mg-op="remove"][data-mg-item="${item}"]`);
}
async function matchPair(key, left, right) {
  await click(`.mg-match-a[data-mg-id="${key}"][data-mg-item="${left}"]`);
  await click(`.mg-match-b[data-mg-id="${key}"][data-mg-item="${right}"]`);
}
async function orderIds(key) {
  return evalJs(`Array.from(document.querySelectorAll('.mg-order[data-mg-id="${key}"] .mg-order-card')).map(function (el) { return el.getAttribute('data-mg-item'); })`);
}
async function orderKit(key, wanted) {
  for (let guard = 0; guard < 80; guard++) {
    const cur = await orderIds(key);
    if (cur.join(',') === wanted.join(',')) return true;
    let i = 0;
    while (i < wanted.length && cur[i] === wanted[i]) i++;
    const pos = cur.indexOf(wanted[i]);
    if (i >= wanted.length || pos === -1) throw new Error('Không sắp được thứ tự ' + key + ' (hiện tại: ' + cur.join(',') + ')');
    await click(`.mg-move-btn[data-mg-id="${key}"][data-mg-op="${pos > i ? 'up' : 'down'}"][data-mg-item="${wanted[i]}"]`);
    await sleep(10);
  }
  throw new Error('Sắp thứ tự ' + key + ' quá số lần cho phép');
}
async function sequenceIds(stepId) {
  return evalJs(`NPSIM_CONTENT.challenge4.steps.find(function (s) { return s.id === ${JSON.stringify(stepId)}; }).sequence.map(function (s) { return s.id; })`);
}
async function holdKit(key) {
  const sel = `.mg-hold-btn[data-mg-id="${key}"]`;
  await waitSel(sel);
  const dur = Number(await evalJs(`document.querySelector(${JSON.stringify(sel)}).getAttribute('data-mg-duration')`)) || 1800;
  await evalJs(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, pointerId: 1, pointerType: 'mouse', isPrimary: true })); return true; })()`);
  await sleep(dur + 350);
  await evalJs(`(() => { document.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, button: 0, pointerId: 1, pointerType: 'mouse', isPrimary: true })); return true; })()`);
  await sleep(60);
}

// ----------------------------------------------------------------- CHẶNG 1 (dùng lại cho cả 3 kịch bản)
// -----------------------------------------------------------------
async function p1Step1Happy() {
  await waitStep('P1-01');
  await click('[data-action="hygiene"][data-mg-mode="item"][data-mg-item="wash"]');
  await click('[data-action="hygiene"][data-mg-mode="target"][data-id="hand"]');
  await click('[data-action="hygiene"][data-mg-mode="target"][data-id="patient"]');
  await waitStep('P1-02');
}
async function p1Step2Happy() {
  await waitStep('P1-02');
  for (const id of ['A', 'D', 'I', 'E', 'T']) await click(`[data-action="aidet-say"][data-id="${id}"]`);
  await waitStep('P1-03');
}
async function p1Step3Happy() {
  await waitStep('P1-03');
  await click('[data-action="id-method"][data-id="ask-patient"]');
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) await click(`[data-action="id-ask"][data-id="${q}"]`);
  await click('[data-action="id-wb-check"]');
  const idx = await evalJs('NPSIM_CONTENT.challenge1.steps.find(function (s) { return s.id === "P1-03"; }).confirmOptions.findIndex(function (o) { return o.correct; })');
  await click(`[data-action="id-confirm"][data-idx="${idx}"]`);
  await waitStep('P1-04');
}
async function p1Step3HappyChecks(tag) {
  await waitStep('P1-03');
  await click('[data-action="id-method"][data-id="ask-patient"]');
  for (const q of ['q-name', 'q-year', 'q-address', 'q-job']) await click(`[data-action="id-ask"][data-id="${q}"]`);
  ok((await textOf('.answer-box')).includes('Làm ruộng'), tag + ' P1-03: hỏi trực tiếp → câu trả lời gần nhất hiện đúng người bệnh');
  ok(await evalJs('document.querySelector(\'[data-action="id-wb-check"]\').disabled') === false, tag + ' P1-03: hỏi đủ 4 thông tin bắt buộc → mở nút Đối chiếu vòng đeo tay');
  await click('[data-action="id-wb-check"]');
  ok((await textOf('.two-col > .sheet > .inline-msg.is-ok')).toLowerCase().includes('khớp'), tag + ' P1-03: đối chiếu vòng đeo tay khớp hồ sơ');
  const idx = await evalJs('NPSIM_CONTENT.challenge1.steps.find(function (s) { return s.id === "P1-03"; }).confirmOptions.findIndex(function (o) { return o.correct; })');
  await click(`[data-action="id-confirm"][data-idx="${idx}"]`);
  await waitStep('P1-04');
}
async function p1Step4Do() {
  await waitStep('P1-04');
  for (const f of await evalJs('NPSIM_CONTENT.challenge1.steps.find(function (s) { return s.id === "P1-04"; }).sheetCheck.fields.map(function (f) { return f.id; })')) {
    await matchPair('sheet', f, f);
  }
  for (const it of await evalJs('NPSIM_CONTENT.challenge1.steps.find(function (s) { return s.id === "P1-04"; }).orderCheck.items.map(function (i) { return { id: i.id, v: i.correctVerdict }; })')) {
    await placeSort('ord', it.id, it.v);
  }
}
async function p1Step4Happy() {
  await p1Step4Do();
  await click('[data-action="doc-submit"]');
  await waitStep('P1-05');
}
async function p1Step5Do() {
  await waitStep('P1-05');
  for (const id of await evalJs('NPSIM_CONTENT.challenge1.steps.find(function (s) { return s.id === "P1-05"; }).qualityChecks.map(function (c) { return c.id; })')) {
    await click(`[data-action="bag-quality"][data-id="${id}"]`);
  }
  for (const id of await evalJs('NPSIM_CONTENT.challenge1.steps.find(function (s) { return s.id === "P1-05"; }).labelChecks.map(function (c) { return c.id; })')) {
    await matchPair('label', id, id);
  }
}
async function p1Step5Happy() {
  await p1Step5Do();
  await click('[data-action="bag-submit"]');
  await waitStep('P1-06');
}
async function p1Step6Happy() {
  await waitStep('P1-06');
  await setField('nameBirth', 'Trịnh Văn B – 1984');
  await setField('time', '09:00');
  await setField('rate', '20 giọt/phút');
  await setField('nurse', 'Ngô Thị D');
  await click('[data-action="label-submit"]');
  await waitStep('P1-07');
}
async function p1Step7Happy() {
  await waitStep('P1-07');
  await click('[data-action="lab-well"][data-id="A"]');
  await click('[data-action="lab-well"][data-id="D"]');
  await click('[data-action="lab-choose"][data-id="A"]');
  await click('[data-action="lab-rh-choose"][data-id="D+"]');
  await click('[data-action="lab-submit"]');
  await waitStep('P1-08');
}
async function p1Step8Happy() {
  await waitStep('P1-08');
  await completeFiveRights(false);
  await click('[data-action="fr-submit"]');
  await waitScreen('summary');
}
async function p1Happy() {
  await p1Step1Happy(); await p1Step2Happy(); await p1Step3Happy();
  await p1Step4Happy(); await p1Step5Happy(); await p1Step6Happy();
  await p1Step7Happy(); await p1Step8Happy();
}

// ----------------------------------------------------------------- CHẶNG 2
// -----------------------------------------------------------------
async function p2Step1Happy() {
  await waitStep('P2-01');
  ok((await evalJs('document.querySelectorAll(".stage-chip").length')) === 5, 'P2-01: đủ 5 giai đoạn đo huyết áp');
  await click('[data-action="bp-pick"][data-opt="rest"]');
  await click('[data-action="bp-pick"][data-opt="upper-arm"]');
  await click('[data-action="bp-pick"][data-opt="brachial"]');
  await click('[data-action="bp-pick"][data-opt="slow"]');
  ok((await textOf('.bp-readout b')) === '110/70', 'P2-01: đọc huyết áp 110/70 mmHg [ĐX]');
  await shot('40-p2-01-bp');
  await click('[data-action="bp-pick"][data-opt="110/70"]');
  await waitStep('P2-02');
}
async function p2Step2Happy() {
  await waitStep('P2-02');
  await click('[data-action="pulse-site"][data-id="radial"]');
  await setField('pulseCount', '86');
  await click('[data-action="pulse-submit"]');
  await waitStep('P2-03');
}
async function p2Step3Happy() {
  await waitStep('P2-03');
  await click('[data-action="temp-pick"][data-opt="axilla"]');
  await waitSel('.mg-hold-btn[data-mg-id="warm"]');
  ok((await textOf('.thermo-readout b')) === '--,-', 'P2-03: chưa giữ đủ 2 phút → nhiệt kế chưa hiện số');
  await holdKit('warm');
  await waitFor('(document.querySelector(".thermo-readout b")?.textContent || "") === "37,0"', 'P2-03 hiện 37,0 °C sau khi giữ');
  ok((await textOf('.thermo-readout b')) === '37,0', 'P2-03: đọc nhiệt độ 37,0 °C [ĐX]');
  await shot('41-p2-03-temp');
  await click('[data-action="temp-pick"][data-opt="37.0"]');
  await waitStep('P2-04');
}
async function p2Step4Assist() {
  await waitStep('P2-04');
  await click('[data-action="void-choose"][data-id="assist"]');
  ok((await textOf('.answer-box')).includes('Cảm ơn'), 'P2-04: hỗ trợ tiểu tiện → người bệnh hưởng ứng tích cực');
  await click('[data-action="void-finish"]');
  await waitStep('P2-05');
}
async function p2Step5Happy() {
  await waitStep('P2-05');
  await setField('bp', '110/70');
  await setField('pulse', '86');
  await setField('temp', '37,0');
  ok((await evalJs('document.querySelectorAll(".vitals-table tbody tr").length')) === 3, 'P2-05: có bảng ngưỡng 3 chỉ số');
  await click('[data-action="vitals-submit"]');
  await waitScreen('summary');
}
async function p2Happy() {
  await p2Step1Happy(); await p2Step2Happy(); await p2Step3Happy(); await p2Step4Assist(); await p2Step5Happy();
}

// ----------------------------------------------------------------- CHẶNG 3
// -----------------------------------------------------------------
async function trayPut(id, zone, times) {
  await click(`[data-action="tray-select"][data-id="${id}"]`);
  for (let i = 0; i < (times || 1); i++) await click(`[data-action="tray-zone"][data-zone="${zone}"]`);
}
async function p3Step1Happy() {
  await waitStep('P3-01');
  await click('[data-action="hyg-mask"]');
  await click('[data-action="hyg-handwash"]');
  ok((await evalJs('document.querySelectorAll(".hyg-card.is-done").length')) === 2, 'P3-01: đã đeo khẩu trang + rửa tay (2/2)');
  await click('[data-action="hyg-enter"]');
  await waitStep('P3-02');
}
const P3_OUTSIDE_TRAY = { D06: 'ngoai-mam', D09: 'ngoai-mam', D11: 'ngoai-mam', D13: 'ngoai-mam', D14: 'ngoai-mam', D16: 'ngoai-mam', D07: 'ngoai-xe', D15: 'ngoai-xe', D17: 'ngoai-xe', D18: 'ngoai-xe' };
async function p3Step2Happy() {
  await waitStep('P3-02');
  ok(await evalJs('document.querySelector(\'[data-action="tray-continue"]\').disabled'), 'P3-02: chưa đủ D01–D05 → nút tiếp bị khóa');
  for (const id of ['D01', 'D02', 'D03', 'D04']) await trayPut(id, 'trong-mam');
  await trayPut('D05', 'ngoai-mam');
  ok((await textOf('.sb-status')).includes('5/5') && (await textOf('.sb-status')).includes('Đã đủ để sang bước 3'), 'P3-02: trạng thái báo đã đủ 5/5 để sang bước 3');
  await shot('42-p3-02-tray');
  await click('[data-action="tray-continue"]');
  await waitStep('P3-03');
}
async function p3Step3Clean(withD10, opts) {
  opts = opts || {};
  await waitStep('P3-03');
  for (const id of Object.keys(P3_OUTSIDE_TRAY)) {
    if (opts.skip && opts.skip.includes(id)) continue;
    await trayPut(id, P3_OUTSIDE_TRAY[id], id === 'D14' ? (opts.d14Qty || 3) : 1);
  }
  if (withD10) await trayPut('D10', 'ngoai-mam');
  if (!opts.skipDistractors) for (let n = 1; n <= 6; n++) await trayPut('X' + String(n).padStart(2, '0'), 'do-nhieu');
  ok((await trayQty('D14')) === (opts.d14Qty || 3), 'P3-03: D14 băng keo ' + (opts.d14Qty || 3) + '/3 miếng');
  if (withD10) ok((await trayQty('D10')) === 1, 'P3-03: D10 gối kê tay đã lấy (1 điểm)');
  ok((await trayQty('D08')) === 0, 'P3-03: D08 đeo sẵn trên tay, không nằm trong tray.qty');
  ok((await textOf('.sb-status')).includes('Đồ nhiễu đã loại:'), 'P3-03: trạng thái có đếm đồ nhiễu đã loại (' + (await textOf('.sb-status')) + ')');
  await shot('43-p3-03-tray');
  await click('[data-action="tray-continue"]');
  if (opts.confirmMissing) { await sleep(80); await click('[data-action="tray-continue"]'); }
  await waitScreen('summary');
}
async function p3Happy() {
  await p3Step1Happy(); await p3Step2Happy(); await p3Step3Clean(true);
}

// ----------------------------------------------------------------- CHẶNG 4 – từng bước đúng
// -----------------------------------------------------------------
async function t01Happy(checkDecoy) {
  await waitStep('T01');
  const actions = await evalJs('NPSIM_CONTENT.challenge4.steps.find(function (s) { return s.id === "T01"; }).actions.map(function (a) { return { id: a.id, required: !!a.required }; })');
  const decoy = await evalJs('NPSIM_CONTENT.challenge4.steps.find(function (s) { return s.id === "T01"; }).decoys[0].id');
  if (checkDecoy) {
    const before = (await getState()).flags.length;
    await placeSort('id3', decoy, 'req');
    await waitSel('.mg-feedback.is-warn');
    ok((await textOf('.mg-feedback.is-warn')).length > 0, 'T01: câu hỏi dẫn dắt chỉ bị nhắc nhở, không cắm cờ');
    const s = await getState();
    ok(s.flags.length === before, 'T01: bấm câu dẫn dắt không sinh thêm cờ (vẫn ' + before + ' cờ)');
    await removeSort('id3', decoy);
  }
  for (const a of actions) await placeSort('id3', a.id, a.required ? 'req' : 'should');
  await placeSort('id3', decoy, 'never');
  await click('[data-action="id3-submit"]');
  await waitStep('T02');
}
async function t02Happy() {
  await waitStep('T02');
  for (const id of ['bp', 'pulse', 'temp']) await matchPair('base', id, id);
  await click('[data-action="t2-confirm"]');
  await click('[data-action="t2-optional"]');
  await click('[data-action="t2-submit"]');
  await waitStep('T03');
}
async function t03Happy() {
  await waitStep('T03');
  await click('[data-action="t3-spot"][data-id="forearm"]');
  ok((await textOf('.spot-detail')).includes('Tĩnh mạch cẳng tay'), 'T03: xem chi tiết vị trí tĩnh mạch cẳng tay');
  await click('[data-action="t3-confirm"]');
  await waitStep('T04');
}
async function t04Happy() {
  await waitStep('T04');
  for (let i = 0; i < 3; i++) await click('[data-action="t4-gentle"]');
  await waitStep('T05');
}
async function t05Happy() {
  await waitStep('T05');
  await click('[data-action="as-choice"][data-opt="aseptic"]');
  await waitStep('T06');
}
async function t06Happy() {
  await waitStep('T06');
  await setField('fillPct', '60');
  const ro = await textOf('#drip-readout');
  ok(ro.includes('60%') && ro.includes('Trong khoảng'), 'T06: bầu giọt 60% trong khoảng ½–⅔ (' + ro + ')');
  await click('[data-action="drip-submit"]');
  await waitStep('T07');
}
async function t07Happy() {
  await waitStep('T07');
  ok(await evalJs('!!document.querySelector(".seq-timeline")'), 'T07: có dòng tiến độ thứ tự thao tác');
  await orderKit('ord', await sequenceIds('T07'));
  await click('[data-action="seq-submit"]');
  await waitStep('T08');
}
async function t08Happy(withPillow) {
  await waitStep('T08');
  const pads = await evalJs('document.querySelectorAll(".pad-card").length');
  if (withPillow) {
    ok(pads === 2, 'T08: có cả giấy lót tay + gối kê tay (D10) → 2 thẻ');
  } else {
    ok(pads === 1, 'T08: thiếu D10 trong mâm → chỉ còn thẻ giấy lót tay');
    ok(await evalJs('!!document.querySelector(".pad-cards.is-single")'), 'T08: khu thẻ co còn 1 thẻ (is-single)');
    ok((await textOf('.inline-msg.is-info')).includes('Chưa có gối kê tay (D10) trong mâm'), 'T08: báo chưa có gối kê tay – mục nếu cần, không chặn bước');
    ok(await evalJs('!document.querySelector(\'[data-action="t8-pillow"]\')'), 'T08: không có nút gối kê tay khi mâm thiếu D10');
  }
  await click('[data-action="t8-paper"]');
  await click('[data-action="t8-place"][data-id="under-arm"]');
  await click('[data-action="t8-submit"]');
  await waitStep('T09');
}
async function t09Happy() {
  await waitStep('T09');
  await click('[data-action="hyg-pick"][data-id="scrub"]');
  await click('[data-action="hyg-pick"][data-id="gloves"]');
  await waitStep('T10');
}
async function t10Happy() {
  await waitStep('T10');
  await setField('garrotCm', '12');
  const ro = await textOf('#garrot-readout');
  ok(ro.includes('12') && ro.includes('Trong khoảng 10–15 cm'), 'T10: garrot cách vị trí tiêm 12 cm trong khoảng 10–15 cm (' + ro + ')');
  await click('[data-action="garrot-submit"]');
  await waitStep('T11');
}
async function t11Happy() {
  await waitStep('T11');
  await click('[data-action="as-choice"][data-opt="correct"]');
  await waitStep('T12');
}
async function t12Happy() {
  await waitStep('T12');
  await click('[data-action="as-choice"][data-opt="correct"]');
  await waitStep('T13');
}
async function t13Happy() {
  await waitStep('T13');
  ok((await textOf('#angle-value')).includes('15'), 'T13: mặc định góc 15° (ngoài khoảng 30–40°)');
  await click('[data-action="ang-cang"]');
  await click('[data-action="ang-depth"][data-val="2/3"]');
  await setField('angle', '35');
  const ro = await textOf('#angle-readout') + ' ' + (await textOf('#angle-value'));
  ok(ro.includes('35'), 'T13: đặt góc 35° (' + ro + ')');
  await shot('44-t13-angle');
  await click('[data-action="ang-submit"]');
  await waitStep('T14');
}
async function t14Happy() {
  await waitStep('T14');
  await orderKit('ord', await sequenceIds('T14'));
  await click('[data-action="seq-submit"]');
  await waitStep('T15');
}
async function t15Happy() {
  await waitStep('T15');
  await orderKit('ord', await sequenceIds('T15'));
  await click('[data-action="seq-submit"]');
  await waitStep('T16');
}
async function t16Happy() {
  await waitStep('T16');
  await holdKit('knob');
  await waitStep('T17');
}
async function t17Happy() {
  await waitStep('T17');
  await orderKit('ord', await sequenceIds('T17'));
  await click('[data-action="seq-submit"]');
  await waitStep('T18');
}
async function t18Happy() {
  await waitStep('T18');
  await click('[data-action="glove-pick"][data-mg-mode="item"][data-mg-item="correct"]');
  await click('[data-action="glove-pick"][data-mg-mode="target"][data-mg-target="bin"]');
  await waitStep('T19');
}
async function t19Happy() {
  await waitStep('T19');
  await click('[data-action="tm-branch"][data-branch="monitor"]');
  await click('[data-action="tm-start"]');
  ok((await textOf('.tm-clock')).includes('15:00'), 'T19: đồng hồ mô phỏng bắt đầu 15:00');
  for (const t of ['consciousness', 'vitals', 'compare']) await click(`[data-action="tm-task"][data-task="${t}"]`);
  await shot('45-t19-monitor');
  await click('[data-action="tm-finish"]');
  await waitStep('T20');
}
async function t20Happy() {
  await waitStep('T20');
  const ro0 = await textOf('#rate-readout');
  ok(ro0.includes('40') && ro0.includes('Nhanh hơn y lệnh'), 'T20: mặc định 40 giọt/phút – nhanh hơn y lệnh 20 (' + ro0 + ')');
  await setField('rate', '20');
  const ro = await textOf('#rate-readout');
  ok(ro.includes('Khớp y lệnh'), 'T20: chỉnh về 20 giọt/phút khớp y lệnh (' + ro + ')');
  await click('[data-action="adj-submit"]');
  await waitStep('T21');
}
async function t21Happy() {
  await waitStep('T21');
  const opts = await evalJs('NPSIM_CONTENT.challenge4.steps.find(function (s) { return s.id === "T21"; }).options.map(function (o) { return { id: o.id, zone: o.correct ? "advise" : "avoid" }; })');
  for (const o of opts) await placeSort('adv', o.id, o.zone);
  await click('[data-action="adv-submit"]');
  await waitStep('T22');
}
async function t22Happy() {
  await waitStep('T22');
  const ids = await evalJs('NPSIM_CONTENT.challenge4.steps.find(function (s) { return s.id === "T22"; }).actions.map(function (a) { return a.id; })');
  for (const id of ids) {
    await click(`[data-action="comf-pick"][data-mg-mode="item"][data-mg-item="${id}"]`);
    await click(`[data-action="comf-pick"][data-mg-mode="target"][data-mg-target="${id}"]`);
  }
  await click('[data-action="comf-submit"]');
  await waitStep('T23');
}
async function t23Happy() {
  await waitStep('T23');
  const wastes = await evalJs('NPSIM_CONTENT.challenge4.steps.find(function (s) { return s.id === "T23"; }).wasteItems.map(function (w) { return { id: w.id, bin: w.correct }; })');
  for (const w of wastes) await placeSort('waste', w.id, w.bin);
  await click('[data-action="cl-handwash"]');
  await setField('chartBp', '110/70');
  await setField('chartPulse', '86');
  await setField('chartTemp', '37,0');
  await shot('46-t23-cleanup');
  await click('[data-action="cl-submit"]');
  await waitScreen('summary');
}
async function p4HappySteps(from, withPillow) {
  // from: 'T01' | 'T07'
  if (from === 'T01') {
    await t01Happy(false); await t02Happy(); await t03Happy(); await t04Happy(); await t05Happy(); await t06Happy();
  }
  if (from === 'T01' || from === 'T07') {
    await t07Happy(); await t08Happy(withPillow); await t09Happy(); await t10Happy();
    await t11Happy(); await t12Happy(); await t13Happy(); await t14Happy(); await t15Happy();
    await t16Happy(); await t17Happy(); await t18Happy(); await t19Happy(); await t20Happy();
    await t21Happy(); await t22Happy(); await t23Happy();
  }
}

// ----------------------------------------------------------------- kiểm tra summary / result dùng chung
async function assertSummary(o) {
  await waitScreen('summary');
  ok(await noOverflow(), o.tag + ' Summary không tràn ngang');
  ok((await textOf('.stamp .st-word')) === o.word, o.tag + ' Summary: tem ' + o.word);
  ok((await textOf('.st-sub')).includes('Tạm tính · ' + o.phase), o.tag + ' Summary: ghi rõ tạm tính · ' + o.phase);
  ok((await textOf('.score-big .num')) === String(o.score) && (await textOf('.score-big .of')).includes('/ ' + o.max) && (await textOf('.score-big .pct')) === o.pct, o.tag + ' Summary: điểm ' + o.score + '/' + o.max + ' · ' + o.pct);
  const reason = await textOf('.stamp-reason');
  for (const sub of o.reasonIncludes) ok(reason.includes(sub), o.tag + ' Summary: lý do chứa “' + sub + '” (thực tế: ' + reason + ')');
  ok((await textOf('.score-pill')) === 'Điểm tạm: ' + o.pill, o.tag + ' Topbar: điểm tạm ' + o.pill);
}
async function resultRows() {
  return evalJs(`Array.from(document.querySelectorAll('.result-table tbody tr')).map(function (tr) { return Array.from(tr.cells).map(function (c) { return c.textContent.replace(/\\s+/g, ' ').trim(); }); })`);
}
async function resultFoot() {
  return evalJs(`(() => { const tr = document.querySelector('.result-table tfoot tr'); return tr ? Array.from(tr.cells).map(function (c) { return c.textContent.replace(/\\s+/g, ' ').trim(); }) : []; })()`);
}
async function statBoxes() {
  return evalJs(`Array.from(document.querySelectorAll('.stat-row-5 .stat-box')).map(function (b) { return (b.querySelector('.sb-k')?.textContent || '') + '|' + (b.querySelector('.sb-v')?.textContent || '') + '|' + (b.querySelector('.small')?.textContent || ''); })`);
}
async function resultFlagCodes() {
  return evalJs(`Array.from(document.querySelectorAll('.result-wrap .flag-line .fl-code')).map(function (e) { return e.textContent.trim(); })`);
}
async function goNextChapterIntro(want) {
  await click('[data-action="sum-next"]');
  await waitScreen('intro');
  ok(await noOverflow(), 'Intro ' + want.phase + ' không tràn ngang');
  const n = await evalJs('document.querySelectorAll(".intro-step-list li").length');
  ok(n === want.steps, 'Intro ' + want.phase + ': đủ ' + want.steps + ' bước (thực tế ' + n + ')');
  const t = await textOf('.intro-main');
  ok(t.includes('Gồm ' + want.steps + ' bước') && t.includes('tối đa ' + want.max + ' điểm'), 'Intro ' + want.phase + ': ghi ' + want.steps + ' bước · tối đa ' + want.max + ' điểm [ĐX]');
  ok((await textOf('.intro-main h1')).includes(want.heading), 'Intro ' + want.phase + ': tiêu đề “' + want.heading + '”');
  await shot('intro-' + want.phase.toLowerCase());
  await click('[data-action="intro-start"]');
  await waitStep(want.first);
}

// =========================================================================
// KỊCH BẢN A – ĐÚNG HẾT 53/53
// =========================================================================
async function runHappy() {
  heading('A. Hành trình đúng 53/53 · 100% · ĐẠT');
  pageErrors.length = 0;

  await reset();
  await waitScreen('briefing');
  ok(await noOverflow(), 'A Briefing không tràn ngang ở 1280px');
  ok(await evalJs(`(() => { const v = document.querySelector('#stage, #view').getBoundingClientRect(); const c = document.querySelector('${crayon ? '#startBtn' : '[data-action="start"]'}').getBoundingClientRect(); return c.top >= v.top && c.bottom <= v.bottom; })()`), 'A Nút “Bắt đầu” nằm trọn trong khung nhìn 1280×720');
  ok(await evalJs('(() => { const v = document.querySelector("#stage, #view"); return v.scrollHeight <= v.clientHeight + 1; })()'), 'A Toàn bộ briefing vừa khung 1280×720, không có thanh cuộn dọc');
  ok((await pill()) === 'Điểm tạm: 0/53', 'A Briefing: điểm tạm 0/53');
  ok((await textOf('.briefing h1')).includes('Truyền máu an toàn'), 'A Briefing: tiêu đề mở đầu đúng v0.4');
  ok((await evalJs('document.querySelectorAll(".home-ch").length')) === 4, 'A Briefing: đủ 4 chặng giới thiệu');
  ok((await evalJs('document.querySelectorAll(".stepper .step-pill").length')) === 5, 'A Topbar: đủ 5 chặng');
  ok((await evalJs('document.querySelectorAll(".flag-legend .legend-item").length')) === 2, 'A Briefing: chú thích đủ cờ vàng + cờ đỏ');
  ok((await textOf('.briefing')).includes('v0.4') || (await evalJs('document.getElementById("disclaimer").textContent')).includes('v0.4'), 'A Chân trang/briefing ghi bản v0.4');
  ok((await evalJs('getComputedStyle(document.querySelector(".disclaimer")).textOverflow')) === 'ellipsis', 'A Chân trang có xử lý tràn chữ');
  await shot('01-briefing-v04');

  await click('[data-action="open-help"]');
  await waitSel('.modal');
  ok((await textOf('.modal-title')).includes('Trợ giúp'), 'A Mở modal Trợ giúp từ topbar');
  ok((await textOf('.modal-body')).includes('53 điểm'), 'A Modal trợ giúp nhắc tổng 53 điểm [ĐX]');
  await pressEscape(); await waitGone('.modal'); ok(true, 'A Phím Esc đóng modal Trợ giúp');
  await click('[data-action="open-pause"]');
  await waitSel('.modal');
  ok((await textOf('.modal-title')).includes('Tạm dừng'), 'A Mở modal Tạm dừng từ topbar');
  ok((await evalJs('document.querySelectorAll(".modal-foot [data-modal-btn]").length')) === 3, 'A Modal tạm dừng đủ 3 nút (làm lại / về mở đầu / tiếp tục)');
  await click('.modal-foot [data-modal-btn="2"]'); await waitGone('.modal'); ok(true, 'A Nút “Tiếp tục” đóng modal Tạm dừng');

  if (crayon) {
    await checkCrayonPhone('cover');
    await click('#guideBtn'); await waitModal('Cách chơi'); await pressEscape();
    await click('.cover-tools [data-action="open-journal"]'); await waitModal('Sổ học tập');
    ok((await textOf('.modal-body')).includes('chưa hoàn thành'), 'Crayon sổ học tập trống');
    await pressEscape();
    await click('.home-ch:last-child button');
    ok(await evalJs('document.querySelector("#route > li:nth-child(4) details").open'), 'Crayon xem trước chặng 4');
    await pressEscape();
    ok(await evalJs('document.activeElement === document.querySelector(".home-ch:last-child button")'), 'Crayon trả tiêu điểm cho mốc vừa mở');
  }
  await startPractice();
  await waitStep('P1-01');
  ok((await textOf('.step-head h1')).includes('Vệ sinh tay'), 'A Bắt đầu → P1-01: Vệ sinh tay trước khi giao tiếp');
  ok((await pill()) === 'Điểm tạm: 53/53', 'A Bước đầu (full): điểm tạm 53/53');
  ok(await noOverflow(), 'A P1-01 không tràn ngang');
  await pressEscape(); await waitSel('.modal');
  ok((await textOf('.modal-title')).includes('Tạm dừng'), 'A Esc khi đang chơi mở modal Tạm dừng');
  await click('.modal-foot [data-modal-btn="2"]'); await waitGone('.modal'); ok(true, 'A Nút “Tiếp tục” đưa lại vào P1-01');
  await shot('02-p1-01');

  // P1-01..P1-03
  await p1Step1Happy(); ok(true, 'A P1-01 rửa tay đúng → P1-02');
  ok(await noOverflow(), 'A P1-02 không tràn ngang');
  await shot('03-p1-02-aidet');
  await p1Step2Happy(); ok(true, 'A P1-02 AIDET đủ 5 thành tố → P1-03');
  ok((await getState()).flags.length === 0, 'A P1-01–02: không có cờ nào');
  ok(await noOverflow(), 'A P1-03 không tràn ngang');
  await shot('04-p1-03');
  await p1Step3HappyChecks('A');
  ok(true, 'A P1-03 xác nhận đúng Trịnh Văn B → P1-04');

  // P1-04
  await checkCrayonPhone('P1-04');
  ok(await noOverflow(), 'A P1-04 không tràn ngang');
  await shot('06-p1-04');
  await p1Step4Do();
  ok((await textOf('.submit-bar')).includes('6/6') && (await textOf('.submit-bar')).includes('4/4'), 'A P1-04: đã đối chiếu 6/6 trường phiếu và 4/4 mục y lệnh');
  await shot('07-p1-04-done');
  await click('[data-action="doc-submit"]');
  await waitStep('P1-05');

  // P1-05 + reload giữa chặng
  ok(await noOverflow(), 'A P1-05 không tràn ngang');
  ok(await evalJs('(() => { const img = document.querySelector(".bag-figure svg"); return !!img && img.getBoundingClientRect().width > 150; })()'), 'A P1-05: hình vẽ túi máu SVG hiển thị');
  await shot('08-p1-05');
  await p1Step5Do();
  { const sb = await textOf('.submit-bar'); ok(sb.includes('Nhãn hòa hợp: 3/3') && sb.includes('Chất lượng túi: 3/3'), 'A P1-05: nhãn hòa hợp 3/3 và chất lượng túi 3/3'); }
  await scrollBottom(); await shot('09-p1-05-bottom'); await scrollTop();
  await reload(); await waitStep('P1-05');
  ok((await textOf('.step-head h1')).includes('Kiểm tra túi máu'), 'A Tải lại trang giữa chặng: vẫn ở P1-05');
  { const sb = await textOf('.submit-bar'); ok(sb.includes('Nhãn hòa hợp: 3/3') && sb.includes('Chất lượng túi: 3/3'), 'A Tải lại trang: kết quả đối chiếu P1-05 còn nguyên'); }
  await click('[data-action="bag-submit"]'); await waitStep('P1-06');

  // P1-06
  ok(await noOverflow(), 'A P1-06 không tràn ngang');
  ok((await textOf('[data-label-preview]')).includes('— chưa ghi —'), 'A P1-06: nhãn xem trước ban đầu còn trống');
  await p1Step6Happy();
  ok(true, 'A P1-06 ghi đủ 4 thông tin → P1-07');

  // P1-07 + zoom
  ok(await noOverflow(), 'A P1-07 không tràn ngang');
  ok(await evalJs('(() => { const img = document.querySelector(".lab-frame img"); return !!img && img.complete && img.naturalWidth === 960; })()'), 'A P1-07: thẻ test nhóm máu tải được (960×700)');
  ok(await evalJs('document.querySelector(\'[data-action="lab-submit"]\').disabled'), 'A P1-07: chưa chọn đáp án → nút Ghi nhận bị khóa');
  await shot('12-p1-07');
  await click('[data-action="lab-zoom"]');
  await waitSel('.modal.is-zoom');
  ok(await evalJs('(() => { const img = document.querySelector(".zoom-img"); return !!img && img.complete && img.naturalWidth === 960; })()'), 'A Modal “Ảnh lớn” hiển thị thẻ test 960×700');
  ok(await evalJs('(() => { const m = document.querySelector(".modal.is-zoom"); const r = m.getBoundingClientRect(); const b = document.querySelector(".modal.is-zoom .modal-foot .btn").getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight && m.scrollHeight <= m.clientHeight + 1 && b.bottom <= r.bottom; })()'), 'A Modal “Ảnh lớn” vừa trọn khung 1280×720, nút Đóng không bị che');
  await shot('13-p1-07-zoom');
  await click('.modal-foot [data-modal-btn="0"]'); await waitGone('.modal'); ok(true, 'A Nút Đóng đóng modal Ảnh lớn');
  await click('[data-action="lab-well"][data-id="A"]');
  await click('[data-action="lab-well"][data-id="D"]');
  await click('[data-action="lab-choose"][data-id="A"]');
  await click('[data-action="lab-rh-choose"][data-id="D+"]');
  ok(!(await evalJs('document.querySelector(\'[data-action="lab-submit"]\').disabled')), 'A P1-07: chọn Nhóm A + Rh D+ → mở nút Ghi nhận');
  await click('[data-action="lab-submit"]'); await waitStep('P1-08');

  // P1-08
  ok(await noOverflow(), 'A P1-08 không tràn ngang');
  ok(await evalJs('document.querySelector(\'[data-action="fr-submit"]\').disabled'), 'A P1-08: chưa đủ 5 dòng → nút Chốt phiếu bị khóa');
  await shot('14-p1-08');
  await completeFiveRights(false);
  ok((await textOf('.submit-bar')).includes('Đã xác nhận 5/5 dòng'), 'A P1-08: submit bar báo đã xác nhận 5/5 dòng');
  await click('[data-action="fr-submit"]');
  await assertSummary({ tag: 'A P1', phase: 'P1', word: '✓ ĐẠT', score: 8, max: 8, pct: '100%', pill: '53/53', reasonIncludes: ['đạt ngưỡng 80%'] });
  ok((await textOf('.summary')).includes('Chặng này chưa có cờ nào.'), 'A P1 Summary: chưa có cờ nào trong chặng');
  ok((await getJournal()).length === 0, 'A P1 Summary: chưa ghi Sổ học tập (chỉ ghi ở Chặng 5)');
  await shot('18-p1-summary');

  // ---- Chặng 2
  await goNextChapterIntro({ phase: 'P2', steps: 5, max: 4, heading: 'Chặng 2 – Lấy sinh hiệu', first: 'P2-01' });
  ok(await noOverflow(), 'A P2-01 không tràn ngang');
  await p2Step1Happy(); ok(true, 'A P2-01 đo HA 110/70 đúng → P2-02');
  ok(await noOverflow(), 'A P2-02 không tràn ngang');
  await p2Step2Happy(); ok(true, 'A P2-02 đếm mạch quay 86 đúng → P2-03');
  await p2Step3Happy(); ok(true, 'A P2-03 đo nhiệt 37,0 °C đúng → P2-04');
  await p2Step4Assist(); ok(true, 'A P2-04 hỗ trợ tiểu tiện → P2-05');
  await p2Step5Happy();
  { const s = await getState(); ok(s.vitals && s.vitals.saved && s.vitals.bp === '110/70' && s.vitals.pulse === '86' && s.vitals.temp === '37,0' && s.vitals.optionalVoid === 'assist', 'A P2-05: baseline đã lưu (110/70 · 86 · 37,0 · assist)'); ok(s.steps['P2-04'].choice === 'assist', 'A P2-04: choice = assist'); }
  await assertSummary({ tag: 'A P2', phase: 'P2', word: '✓ ĐẠT', score: 4, max: 4, pct: '100%', pill: '53/53', reasonIncludes: ['Không có cờ đỏ và tỉ lệ điểm riêng chặng đạt ngưỡng 80%.'] });
  ok((await getState()).flags.length === 0, 'A P2 Summary: vẫn 0 cờ');
  await shot('19-p2-summary');

  // ---- Chặng 3
  await goNextChapterIntro({ phase: 'P3', steps: 3, max: 18, heading: 'Chặng 3 – Soạn mâm dụng cụ', first: 'P3-01' });
  await p3Step1Happy(); ok(true, 'A P3-01 khẩu trang + rửa tay → P3-02');
  await p3Step2Happy(); ok(true, 'A P3-02 xếp 5 dụng cụ vô khuẩn vào khăn → P3-03');
  // soạn P3-03 nhưng reload giữa chừng sau D14
  await waitStep('P3-03');
  for (const id of Object.keys(P3_OUTSIDE_TRAY)) await trayPut(id, P3_OUTSIDE_TRAY[id], id === 'D14' ? 3 : 1);
  await trayPut('D10', 'ngoai-mam');
  for (let n = 1; n <= 6; n++) await trayPut('X' + String(n).padStart(2, '0'), 'do-nhieu');
  await shot('43a-p3-03-before-reload');
  await reload(); await waitStep('P3-03');
  ok((await pill()) === 'Điểm tạm: 53/53', 'A P3-03 reload: điểm tạm vẫn 53/53');
  ok((await trayQty('D14')) === 3, 'A P3-03 reload: D14 vẫn đủ 3 miếng');
  ok(await evalJs('document.querySelector(\'[data-action="tray-select"][data-id="D14"]\').disabled'), 'A P3-03 reload: nút D14 đã khóa (đủ số lượng)');
  ok((await textOf('.sb-status')).includes('Ngoài mâm: 8/8') && (await textOf('.sb-status')).includes('Ngoài xe: 4/4') && (await textOf('.sb-status')).includes('Đồ nhiễu đã loại: 6/6'), 'A P3-03 reload: trạng thái 8/8 · 4/4 · 6/6 (' + (await textOf('.sb-status')) + ')');
  await click('[data-action="tray-continue"]');
  await waitScreen('summary');
  await assertSummary({ tag: 'A P3', phase: 'P3', word: '✓ ĐẠT', score: 18, max: 18, pct: '100%', pill: '53/53', reasonIncludes: ['đạt ngưỡng 80%'] });
  ok((await textOf('.summary')).includes('Đã soạn đủ 17 dụng cụ thật trong mâm.'), 'A P3 Summary: đã soạn đủ 17 dụng cụ thật');
  await shot('20-p3-summary');

  // ---- Chặng 4
  await goNextChapterIntro({ phase: 'P4', steps: 23, max: 23, heading: 'Chặng 4 – Kỹ thuật truyền máu', first: 'T01' });
  await t01Happy(true);
  ok(true, 'A T01 kiểm tra lần 3 đủ việc bắt buộc → T02');
  { const sb = await textOf('.step-wrap'); ok(!sb.includes('Cờ đỏ R09'), 'A T01: không có cờ đỏ R09'); }
  // T02 có hỗ trợ tiểu tiện (assist ở P2-04)
  { const t = await textOf('.two-col > .sheet'); ok(t.includes('Baseline đã lưu từ Chặng 2 (P2-05)') && t.includes('đã hỗ trợ tiểu tiện'), 'A T02: baseline đã lưu + ghi nhận đã hỗ trợ tiểu tiện'); }
  await click('[data-action="t2-remeasure"]');
  await sleep(40);
  ok((await textOf('.mg-feedback.is-warn')).length > 0, 'A T02: bấm “đo lại” chỉ hiện nhắc nhở, không cắm cờ');
  { const s = await getState(); ok(s.flags.length === 0, 'A T02: đo lại không sinh cờ nào'); }
  for (const id of ['bp', 'pulse', 'temp']) await matchPair('base', id, id);
  await click('[data-action="t2-confirm"]');
  await click('[data-action="t2-optional"]');
  await click('[data-action="t2-submit"]');
  await waitStep('T03'); ok(true, 'A T02 xác nhận baseline → T03');
  await t03Happy(); await t04Happy(); await t05Happy(); await t06Happy();
  ok(await noOverflow(), 'A T06 không tràn ngang');
  await t07Happy(); await t08Happy(true);
  ok(true, 'A T07–T08 đúng thứ tự, có gối kê tay → T09');
  await t09Happy(); await t10Happy(); await t11Happy(); await t12Happy();
  await checkCrayonPhone('T13');
  await t13Happy();
  ok(await noOverflow(), 'A T13 không tràn ngang');
  await t14Happy(); await t15Happy(); await t16Happy(); await t17Happy(); await t18Happy();
  await t19Happy();
  ok(await noOverflow(), 'A T19 không tràn ngang');
  await t20Happy(); await t21Happy(); await t22Happy(); await t23Happy();
  await assertSummary({ tag: 'A P4', phase: 'P4', word: '✓ ĐẠT', score: 23, max: 23, pct: '100%', pill: '53/53', reasonIncludes: ['đạt ngưỡng 80%'] });
  ok((await textOf('.summary-next')).includes('Chặng 5 – Kết quả'), 'A P4 Summary: hộp chặng kế tiếp trỏ tới Chặng 5 – Kết quả');
  ok((await textOf('[data-action="sum-result"]')) === 'Xem kết quả Chặng 5 →', 'A P4 Summary: nút Xem kết quả Chặng 5');
  ok((await getJournal()).length === 0, 'A P4 Summary: vẫn chưa ghi Sổ học tập');
  await shot('21-p4-summary');

  // ---- Chặng 5 Kết quả A
  await click('[data-action="sum-result"]');
  await waitScreen('result');
  ok(await noOverflow(), 'A Result không tràn ngang');
  ok(await evalJs('!!document.querySelector(".result-hero.is-dat")'), 'A Result: hero trạng thái ĐẠT');
  ok((await textOf('.result-hero .st-word')) === '✓ ĐẠT', 'A Result: tem ✓ ĐẠT');
  const reasonA = await textOf('.stamp-reason b');
  ok(reasonA.includes('Không có cờ đỏ và tỉ lệ điểm đạt ngưỡng 80%.'), 'A Result: lý do ĐẠT (' + reasonA + ')');
  ok((await textOf('.result-hero .score-big .num')) === '53' && (await textOf('.result-hero .score-big .pct')) === '100%', 'A Result: 53/53 · 100%');
  const boxesA = await statBoxes();
  ok(boxesA.length === 4, 'A Result: đủ 4 ô thống kê');
  ok(boxesA[0].includes('Cờ vàng') && boxesA[0].includes('|0|') && boxesA[0].includes('−0 đ · sửa 0 · giữ 0'), 'A Result ô cờ vàng: 0 · −0 đ · sửa 0 · giữ 0 (' + boxesA[0] + ')');
  ok(boxesA[1].includes('Cờ đỏ') && boxesA[1].includes('không có'), 'A Result ô cờ đỏ: không có');
  ok(boxesA[2].includes('Dụng cụ thiếu') && boxesA[2].includes('|0|') && boxesA[2].includes('−0 đ'), 'A Result ô dụng cụ thiếu: 0 · −0 đ');
  ok(boxesA[3].includes('Tỉ lệ đạt') && boxesA[3].includes('100%') && boxesA[3].includes('53/53 điểm'), 'A Result ô tỉ lệ đạt: 100% · 53/53 điểm');
  const rowsA = await resultRows();
  ok(rowsA.length === 4, 'A Result table: đủ 4 dòng chặng');
  ok(rowsA[0].join(' ').includes('8/8') && rowsA[0].join(' ').includes('100%') && rowsA[0].join(' ').includes('0 (sửa 0 · giữ 0)') && rowsA[0][5] === '—' && rowsA[0].join(' ').includes('ĐẠT'), 'A Result P1: 8/8 100% 0 vàng 0 đỏ thiếu — ĐẠT (' + rowsA[0].join(' | ') + ')');
  ok(rowsA[1].join(' ').includes('4/4') && rowsA[1].join(' ').includes('100%') && rowsA[1][5] === '—' && rowsA[1].join(' ').includes('ĐẠT'), 'A Result P2: 4/4 100% thiếu — ĐẠT (' + rowsA[1].join(' | ') + ')');
  ok(rowsA[2].join(' ').includes('18/18') && rowsA[2].join(' ').includes('100%') && rowsA[2][5] === '0' && rowsA[2].join(' ').includes('ĐẠT'), 'A Result P3: 18/18 100% thiếu 0 ĐẠT (' + rowsA[2].join(' | ') + ')');
  ok(rowsA[3].join(' ').includes('23/23') && rowsA[3].join(' ').includes('100%') && rowsA[3][5] === '—' && rowsA[3].join(' ').includes('ĐẠT'), 'A Result P4: 23/23 100% thiếu — ĐẠT (' + rowsA[3].join(' | ') + ')');
  const footA = await resultFoot();
  ok(footA[0] === 'Tổng' && footA[1] === '53/53' && footA[2] === '100%' && footA[3] === '0' && footA[4] === '0' && footA[5] === '0' && footA[6] === 'ĐẠT', 'A Result tfoot: Tổng 53/53 100% 0/0/0 ĐẠT (' + footA.join(' | ') + ')');
  ok((await evalJs('document.querySelectorAll(".mini-stamp.is-dat").length')) === 5, 'A Result: 5 tem chặng đều ĐẠT (4 dòng + tổng)');
  ok((await evalJs('document.querySelectorAll(".result-wrap .flag-line").length')) === 0, 'A Result: 0 dòng cờ');
  ok((await textOf('.result-wrap')).includes('Không có cờ vàng hay cờ đỏ nào – trọn vẹn 4 chặng!'), 'A Result: thông báo trọn vẹn 4 chặng');
  ok((await evalJs('document.querySelectorAll(".hint-list li").length')) === 0 && (await textOf('.result-wrap')).includes('tất cả các chặng đều đạt điểm tối đa'), 'A Result: không cần ôn tập chặng nào');
  ok((await evalJs('document.querySelectorAll(".reflect-list li").length')) === 3, 'A Result: đủ 3 câu suy ngẫm');
  ok((await pill()) === 'Điểm: 53/53', 'A Topbar Result: Điểm 53/53');
  ok((await evalJs('document.querySelectorAll(".result-wrap .inline-msg.is-warn").length')) === 0, 'A Result: không có cảnh báo thiếu dụng cụ');
  { const j = await getJournal(); ok(j.length === 1 && j[0].score === 53 && j[0].maxPoints === 53 && j[0].percent === 100 && j[0].status === 'DAT' && j[0].yellow === 0 && j[0].yellowResolved === 0 && j[0].yellowKept === 0 && j[0].red === 0 && j[0].missing === 0 && Array.isArray(j[0].flags) && j[0].flags.length === 0 && j[0].byChallenge.length === 4, 'A Sổ học tập: 1 lượt 53/53 100% ĐẠT, 0 cờ'); }
  await scrollTop(); await shot('22-result-dat-top');
  await scrollBottom(); await shot('23-result-dat-bottom'); await scrollTop();
  {
    const rp = await textOf('.result-practice');
    ok(rp.includes('Thao tác làm tốt') && rp.includes('Mục cần luyện lại'), 'A Result: có 2 khối “Thao tác làm tốt” + “Mục cần luyện lại”');
    ok((await evalJs('document.querySelectorAll(".result-practice .inline-msg.is-ok").length')) === 1 && (await textOf('.result-practice .inline-msg.is-ok')).includes('✓ Không có mục nào cần luyện lại.'), 'A Result: không có mục cần luyện lại');
    ok((await evalJs('document.querySelectorAll(".practice-item").length')) === 0 && !(await evalJs('!!document.querySelector(\'[data-action="prac-quick"]\')')), 'A Result: 0 thẻ luyện lại, không có nút Luyện nhanh');
    ok((await evalJs('document.querySelectorAll(".good-group").length')) === 4, 'A Result: đủ 4 nhóm chặng trong Thao tác làm tốt');
    ok(rp.includes('Dụng cụ soạn mâm') && rp.includes('Đủ 17/17 dụng cụ'), 'A Result: nhóm P3 ghi nhận thêm “Dụng cụ soạn mâm · Đủ 17/17 dụng cụ”');
    ok(!rp.includes('P2-04'), 'A Result: không đưa P2-04 vào danh sách luyện');
    ok(rp.includes('Không cần luyện thêm'), 'A Result: ghi “Không cần luyện thêm”');
  }

  await click('[data-action="result-restart"]');
  await waitStep('P1-01');
  { const s = await getState(); ok(s.flags.length === 0 && s.challengeIndex === 0 && s.stepIndex === 0 && s.recorded === false && Object.keys(s.completed).length === 0 && (s.tray.qty.D14 || 0) === 0, 'A Làm lại từ Result: phiên mới sạch'); }
  ok((await pill()) === 'Điểm tạm: 53/53', 'A Làm lại: điểm tạm về 53/53');
  ok((await getJournal()).length === 1, 'A Làm lại không xóa Sổ học tập');
  ok(pageErrors.length === 0, 'A Không có lỗi/truy cảnh báo console trong kịch bản A' + (pageErrors.length ? ': ' + pageErrors.join(' | ') : ''));
}

// =========================================================================
// KỊCH BẢN B – HỖN HỢP 47/53 = 88,7% nhưng RỚT (5 cờ đỏ)
// =========================================================================
async function runMixed() {
  heading('B. Hỗn hợp → 47/53 · 88,7% · RỚT (5 cờ đỏ, lấy bù D14)');
  pageErrors.length = 0;

  await reset(); await waitScreen('briefing');
  await startPractice(); await waitStep('P1-01');

  // P1-01: Y01 trap -> fix
  await click('[data-action="hygiene"][data-mg-mode="target"][data-id="patient"]');
  await waitSel('.flag-card.is-yellow');
  ok((await textOf('.flag-card')).includes('Cờ vàng Y01'), 'B Y01: bỏ vệ sinh tay → cờ vàng Y01');
  ok((await pill()) === 'Điểm tạm: 52/53', 'B Y01: điểm tạm 52/53');
  ok((await textOf('.flag-counter.is-yellow')) === '1', 'B Y01: topbar cờ vàng = 1');
  await click('[data-action="hygiene-fix"]');
  await waitStep('P1-02');
  ok((await flag('Y01')).status === 'resolved' && (await pill()) === 'Điểm tạm: 52/53', 'B Y01 đã sửa → resolved, vẫn −1 điểm (52/53)');

  // P1-02: Y02 kept
  await click('[data-action="aidet-say"][data-id="A"]');
  await click('[data-action="aidet-finish"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y02')).status === 'open', 'B Y02 mở khi hoàn tất AIDET mới nói A');
  await click('[data-action="aidet-skip"]');
  await waitStep('P1-03');
  ok((await flag('Y02')).status === 'kept' && (await pill()) === 'Điểm tạm: 51/53', 'B Y02 bỏ qua → kept, 51/53');

  // P1-03 happy -> P1-04; P1-04 empty -> R03+R04; P1-05 empty -> R05+R06; P1-06 happy; P1-07 A; P1-08
  await p1Step3Happy();
  await click('[data-action="doc-submit"]');
  await waitModal('Cờ đỏ R03');
  ok((await textOf('.modal-title')).includes('Cờ đỏ R03'), 'B R03: bỏ trống đối chiếu → cờ đỏ R03');
  await shot('24-b-r03');
  await closeModalBtn(0);
  await waitModal('Cờ đỏ R04');
  ok((await textOf('.modal-body')).includes('Chi tiết:') && (await textOf('.modal-body')).includes('Chưa kiểm tra:'), 'B R04: modal nêu chi tiết mục y lệnh chưa kiểm tra');
  await closeModalBtn(0);
  await waitStep('P1-05');
  ok((await pill()) === 'Điểm tạm: 51/53', 'B R03/R04 không trừ điểm: vẫn 51/53');

  await click('[data-action="bag-submit"]');
  await waitModal('Cờ đỏ R05');
  ok((await textOf('.modal-body')).includes('Chưa đối chiếu:'), 'B R05: modal nêu nội dung chưa đối chiếu nhãn túi');
  await closeModalBtn(0);
  await waitModal('Cờ đỏ R06');
  ok(true, 'B R06: modal nối tiếp sau R05');
  await closeModalBtn(0);
  await waitStep('P1-06');

  await p1Step6Happy();
  await p1Step7Happy();
  await p1Step8Happy();
  await assertSummary({ tag: 'B P1', phase: 'P1', word: '✗ RỚT', score: 6, max: 8, pct: '75%', pill: '51/53', reasonIncludes: ['Có 4 cờ đỏ trong chặng → tạm tính RỚT.'] });
  ok((await evalJs('document.querySelectorAll(".summary .sheet.stack > .flag-list .flag-line").length')) === 6, 'B P1 Summary: 6 cờ trong chặng (2 vàng + 4 đỏ)');
  { const sr = await textOf('.stat-row'); ok(sr.includes('đã sửa 1') && sr.includes('chưa sửa 1'), 'B P1 Summary: thống kê 1 sửa · 1 chưa sửa (' + sr + ')'); }
  ok((await textOf('.stat-box.is-red .sb-v')) === '4', 'B P1 Summary: ô cờ đỏ chặng = 4');
  ok((await getJournal()).length === 0, 'B P1 Summary: chưa ghi Sổ học tập');
  await shot('25-b-p1-summary');

  // ---- P2 hỗn hợp
  await goNextChapterIntro({ phase: 'P2', steps: 5, max: 4, heading: 'Chặng 2 – Lấy sinh hiệu', first: 'P2-01' });
  await waitStep('P2-01');
  await click('[data-action="bp-pick"][data-opt="stand"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y05')).status === 'open' && (await pill()) === 'Điểm tạm: 50/53', 'B Y05 mở (tư thế đứng): 50/53');
  ok((await textOf('.flag-card')).includes('Cờ vàng Y05'), 'B Y05: thẻ cờ vàng đúng mã');
  ok((await getState()).steps['P2-01'].idx === 0, 'B Y05: vẫn ở thao tác 1 sau khi sai');
  await click('[data-action="bp-pick"][data-opt="rest"]');
  ok((await flag('Y05')).status === 'resolved' && (await pill()) === 'Điểm tạm: 50/53', 'B Y05 đã sửa bằng tư thế nghỉ: resolved, vẫn 50/53');
  await click('[data-action="bp-pick"][data-opt="upper-arm"]');
  await click('[data-action="bp-pick"][data-opt="brachial"]');
  await click('[data-action="bp-pick"][data-opt="slow"]');
  await click('[data-action="bp-pick"][data-opt="110/70"]');
  await waitStep('P2-02');

  await click('[data-action="pulse-site"][data-id="carotid"]');
  await setField('pulseCount', '80');
  await click('[data-action="pulse-submit"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y06')).status === 'open', 'B Y06 mở: sai vị trí/kết quả đếm mạch');
  await click('[data-action="pulse-skip"]');
  await waitStep('P2-03');
  ok((await flag('Y06')).status === 'kept', 'B Y06 bỏ qua → kept');

  await p2Step3Happy();
  // P2-04 lie -> skip (0 điểm, không cờ)
  await waitStep('P2-04');
  await click('[data-action="void-choose"][data-id="lie"]');
  ok((await textOf('.answer-box')).includes('mắc tiểu'), 'B P2-04: chọn “nằm yên” → đáp án mắc tiểu');
  await click('[data-action="void-skip"]');
  await waitStep('P2-05');
  { const s = await getState(); ok(s.steps['P2-04'].choice === 'lie' && !s.flags.some((f) => f.stepId === 'P2-04'), 'B P2-04: choice=lie, không sinh cờ (0 điểm tùy chọn)'); }

  // P2-05 wrong -> Y08 open -> fix
  await setField('bp', '120/80'); await setField('pulse', '80'); await setField('temp', '36,5');
  await click('[data-action="vitals-submit"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y08')).status === 'open' && (await pill()) === 'Điểm tạm: 48/53', 'B Y08 mở (ghi sai cả 3 chỉ số): 48/53');
  ok((await evalJs('document.querySelectorAll(".field.is-error").length')) === 3, 'B Y08: cả 3 ô nhập bị đánh lỗi');
  ok((await curStepId()) === 'P2-05', 'B Y08: vẫn ở P2-05 để sửa');
  await setField('bp', '110/70'); await setField('pulse', '86'); await setField('temp', '37,0');
  await click('[data-action="vitals-submit"]');
  await waitScreen('summary');
  ok((await flag('Y08')).status === 'resolved', 'B Y08 đã sửa khi ghi lại đúng');
  { const s = await getState(); ok(s.vitals.optionalVoid === 'lie' && s.vitals.saved === true, 'B P2-05: baseline lưu với optionalVoid=lie'); }
  await assertSummary({ tag: 'B P2', phase: 'P2', word: '✗ RỚT', score: 1, max: 4, pct: '25%', pill: '48/53', reasonIncludes: ['Tỉ lệ điểm riêng chặng 25% dưới ngưỡng 80%.'] });
  ok((await evalJs('document.querySelectorAll(".summary .sheet.stack > .flag-list .flag-line").length')) === 3, 'B P2 Summary: 3 cờ trong chặng');
  { const sr = await textOf('.stat-row'); ok(sr.includes('đã sửa 2') && sr.includes('chưa sửa 1'), 'B P2 Summary: 2 sửa · 1 chưa sửa (' + sr + ')'); }
  await shot('26-b-p2-summary');

  // ---- P3: R08 + thiếu D10/D14
  await goNextChapterIntro({ phase: 'P3', steps: 3, max: 18, heading: 'Chặng 3 – Soạn mâm dụng cụ', first: 'P3-01' });
  await waitStep('P3-01');
  await click('[data-action="hyg-handwash"]');
  await click('[data-action="hyg-enter"]');
  await waitModal('Cờ đỏ R08');
  ok((await textOf('.modal-body')).toLowerCase().includes('khẩu trang') && (await textOf('.modal-body')).includes('Còn thiếu trước khi soạn mâm'), 'B R08: thiếu khẩu trang trước khi soạn mâm');
  await shot('27-b-r08');
  await closeModalBtn(0);
  await waitStep('P3-02');
  ok((await pill()) === 'Điểm tạm: 48/53', 'B R08 không trừ điểm: vẫn 48/53');

  await p3Step2Happy();
  await waitStep('P3-03');
  const flagCountBefore = (await getState()).flags.length;
  // sai vùng
  await click('[data-action="tray-select"][data-id="D06"]');
  await click('[data-action="tray-zone"][data-zone="trong-mam"]');
  await sleep(60);
  ok((await textOf('.inline-msg.is-warn')).includes('Sai vùng'), 'B P3-03: xếp sai vùng chỉ nhắc nhở');
  ok((await trayQty('D06')) === 0 && (await getState()).flags.length === flagCountBefore, 'B P3-03 sai vùng: D06 chưa được tính, không sinh cờ');
  ok(await evalJs('!document.querySelector(\'[data-action="tray-select"][data-id="D06"].is-selected\')'), 'B P3-03 sai vùng: D06 được trả về kệ để xếp lại');
  await trayPut('D06', 'ngoai-mam');
  ok((await trayQty('D06')) === 1, 'B P3-03: xếp lại D06 đúng vùng Ngoài mâm');
  // đồ nhiễu
  await click('[data-action="tray-select"][data-id="X01"]');
  await click('[data-action="tray-zone"][data-zone="do-nhieu"]');
  await sleep(60);
  { const s = await getState(); ok(s.tray.discarded && s.tray.discarded.X01 === true, 'B P3-03: đồ nhiễu X01 đã loại vào Đồ nhiễu'); }
  ok(await evalJs('(() => { const el = document.querySelector(' + JSON.stringify('[data-action="tray-select"][data-id="X01"]') + '); return !!(el && el.disabled && el.classList.contains("is-done")); })()'), 'B P3-03: thẻ X01 đã loại xong (khóa + is-done)');
  ok((await getState()).flags.length === flagCountBefore, 'B P3-03: sai vùng/đồ nhiễu không sinh cờ');
  // thu thập thiếu D10 (tùy chọn) + D14 (1/3 miếng)
  for (const id of ['D07', 'D09', 'D11', 'D13', 'D15', 'D16', 'D17', 'D18']) await trayPut(id, P3_OUTSIDE_TRAY[id]);
  await trayPut('D14', 'ngoai-mam', 1);
  { const st = await textOf('.sb-status'); ok(st.includes('Thiếu ở bước này (9/11): D10, D14') && st.includes('Đồ nhiễu đã loại:'), 'B P3-03: trạng thái báo thiếu D10, D14 (' + st + ')'); }
  await click('[data-action="tray-continue"]');
  await sleep(80);
  ok((await curStepId()) === 'P3-03', 'B P3-03: bấm hoàn tất lần 1 khi thiếu → vẫn ở P3-03 (xác nhận)');
  { const s = await getState(); ok(s.steps['P3-03'].confirmMissing === true && s.tray.submitted === false, 'B P3-03: confirmMissing=true, mâm chưa chốt'); }
  ok((await textOf('.inline-msg.is-warn')).includes('D14'), 'B P3-03: cảnh báo còn thiếu D14');
  await shot('28-b-p3-confirm');
  await click('[data-action="tray-continue"]');
  await waitScreen('summary');
  await assertSummary({ tag: 'B P3', phase: 'P3', word: '✗ RỚT', score: 16, max: 18, pct: '88,9%', pill: '46/53', reasonIncludes: ['Có 1 cờ đỏ trong chặng → tạm tính RỚT.'] });
  { const t = await textOf('.summary'); ok(t.includes('Thiếu 2 dụng cụ trong mâm: D10 (cần 1, có 0), D14 (cần 3, có 1)'), 'B P3 Summary: nêu thiếu D10 + D14 (cần 3, có 1)'); }
  ok((await evalJs('document.querySelectorAll(".summary .sheet.stack > .flag-list .flag-line").length')) === 1, 'B P3 Summary: 1 cờ trong chặng (R08)');
  { const s = await getState(); ok(s.tray.submitted === true && s.tray.qty.D14 === 1 && (s.tray.qty.D10 || 0) === 0, 'B P3: mâm đã chốt, D14=1, D10=0'); }
  await shot('29-b-p3-summary');

  // ---- P4: T01..T16 happy -> T17 blocked -> quay lại lấy D14
  await goNextChapterIntro({ phase: 'P4', steps: 23, max: 23, heading: 'Chặng 4 – Kỹ thuật truyền máu', first: 'T01' });
  await t01Happy(false);
  await waitStep('T02');
  { const t = await textOf('.two-col > .sheet'); ok(t.includes('Baseline đã lưu từ Chặng 2 (P2-05)') && !t.includes('đã hỗ trợ tiểu tiện'), 'B T02: baseline đã lưu, không ghi hỗ trợ tiểu tiện (đã chọn lie)'); }
  await t02Happy(); await t03Happy(); await t04Happy(); await t05Happy(); await t06Happy();
  await t07Happy(); await t08Happy(false); await t09Happy(); await t10Happy();
  await t11Happy(); await t12Happy(); await t13Happy(); await t14Happy(); await t15Happy(); await t16Happy();
  await waitStep('T17');
  ok((await textOf('.blocked-panel h2')).includes('Thiếu dụng cụ: D14'), 'B T17 bị chặn: thiếu D14');
  { const li = await textOf('.blocked-list'); ok(li.includes('D14') && li.includes('cần 3 · đang có 1'), 'B T17 blocked list: D14 cần 3 · đang có 1 (' + li + ')'); }
  { const s = await getState(); ok(s.blocked && s.blocked.stepId === 'T17' && s.completed['T16'] === true && !s.completed['T17'], 'B T17: blocked.stepId=T17, T16 xong, T17 chưa xong'); }
  ok((await pill()) === 'Điểm tạm: 46/53', 'B T17 blocked: điểm tạm 46/53');
  ok(await evalJs('!document.querySelector(".seq-timeline")'), 'B T17 blocked: không hiện thao tác (chưa lấy đủ D14)');
  await shot('30-b-t17-blocked');

  await click('[data-action="go-fix-tools"]');
  await waitStep('P3-03');
  ok((await textOf('.return-banner')).includes('Chế độ quay lại Chặng 3') && (await textOf('.return-banner')).includes('bước 17 (T17)'), 'B Quay lại: banner chế độ quay lại Chặng 3 – bước 17 (T17)');
  ok((await textOf('[data-action="tray-continue"]')).includes('Hoàn tất & quay lại Chặng 4'), 'B Quay lại: CTA đổi thành Hoàn tất & quay lại Chặng 4');
  { const s = await getState(); ok(s.returnTo && s.returnTo.challengeIndex === 3 && s.returnTo.stepIndex === 16 && s.challengeIndex === 2 && s.stepIndex === 2, 'B Quay lại: returnTo={3,16}, đang ở P3-03'); }
  { const st = await textOf('.sb-status'); ok(st.includes('D14') && st.includes('D10'), 'B Quay lại P3-03: trạng thái cũ còn nguyên (' + st + ')'); }
  ok((await pill()) === 'Điểm tạm: 46/53', 'B Quay lại: điểm tạm vẫn 46/53');
  await shot('31-b-return-p3');

  await trayPut('D14', 'ngoai-mam', 2);
  { const st = await textOf('.sb-status'); ok(st.includes('Thiếu ở bước này (10/11): D10'), 'B Lấy bù D14: D14 đủ 3/3, còn thiếu mỗi D10 (' + st + ')'); }
  await click('[data-action="tray-continue"]');
  await sleep(80);
  ok((await curStepId()) === 'P3-03', 'B Lấy bù: bấm hoàn tất lần 1 vẫn ở P3-03 (còn thiếu D10)');
  ok((await textOf('.inline-msg.is-warn')).includes('Còn thiếu 1') && (await textOf('.inline-msg.is-warn')).includes('D10'), 'B Lấy bù: cảnh báo còn thiếu 1 (D10)');
  await click('[data-action="tray-continue"]');
  await waitStep('T17');
  ok(await evalJs('!!document.querySelector(".seq-timeline") && !document.querySelector(".blocked-panel")'), 'B Trở lại T17: hết chặn, hiện thứ tự thao tác (không qua P3 Summary)');
  { const s = await getState(); ok(s.blocked === null && s.returnTo === null && s.completed['P3-03'] === true && s.tray.submitted === true && s.tray.qty.D14 === 3 && (s.tray.qty.D10 || 0) === 0, 'B Trở lại T17: blocked/returnTo xóa, mâm chốt lại với D14=3'); }
  ok((await pill()) === 'Điểm tạm: 47/53', 'B Lấy bù D14 được cộng lại 1 điểm: 47/53');

  await t17Happy(); await t18Happy(); await t19Happy(); await t20Happy(); await t21Happy(); await t22Happy(); await t23Happy();
  ok(true, 'B T17–T23 qua bước sau khi lấy bù D14 (D10 tùy chọn vẫn thiếu)');
  await assertSummary({ tag: 'B P4', phase: 'P4', word: '✓ ĐẠT', score: 23, max: 23, pct: '100%', pill: '47/53', reasonIncludes: ['đạt ngưỡng 80%'] });
  ok((await getJournal()).length === 0, 'B P4 Summary: chưa ghi Sổ học tập');
  await shot('32-b-p4-summary');

  // ---- Result B
  await click('[data-action="sum-result"]');
  await waitScreen('result');
  ok(await evalJs('!!document.querySelector(".result-hero.is-rot")'), 'B Result: hero RỚT');
  ok((await textOf('.result-hero .st-word')) === '✗ RỚT', 'B Result: tem ✗ RỚT');
  ok((await textOf('.stamp-reason b')).includes('Có 5 cờ đỏ (lỗi điểm liệt): R03, R04, R05, R06, R08.'), 'B Result: lý do liệt kê 5 cờ đỏ R03–R06, R08 (' + (await textOf('.stamp-reason b')) + ')');
  ok((await textOf('.result-hero .score-big .num')) === '47' && (await textOf('.result-hero .score-big .pct')) === '88,7%', 'B Result: 47/53 · 88,7% (lay bu D14: chi con thieu D10)');
  const boxesB = await statBoxes();
  ok(boxesB[0].includes('|5|') && boxesB[0].includes('−5 đ · sửa 3 · giữ 2'), 'B Result ô cờ vàng: 5 · −5 đ · sửa 3 · giữ 2 (' + boxesB[0] + ')');
  ok(boxesB[1].includes('|5|') && boxesB[1].includes('→ RỚT'), 'B Result ô cờ đỏ: 5 → RỚT');
  ok(boxesB[2].includes('|1|') && boxesB[2].includes('−1 đ'), 'B Result ô dụng cụ thiếu: 1 · −1 đ (chi con D10)');
  ok(boxesB[3].includes('88,7%') && boxesB[3].includes('47/53 điểm'), 'B Result ô tỉ lệ: 88,7% · 47/53 điểm');
  const rowsB = await resultRows();
  ok(rowsB[0].join(' ').includes('6/8') && rowsB[0].join(' ').includes('75%') && rowsB[0].join(' ').includes('2 (sửa 1 · giữ 1)') && rowsB[0][4] === '4' && rowsB[0][5] === '—' && rowsB[0].join(' ').includes('RỚT'), 'B Result P1: 6/8 75% 2(1·1) 4 đỏ — RỚT (' + rowsB[0].join(' | ') + ')');
  ok(rowsB[1].join(' ').includes('1/4') && rowsB[1].join(' ').includes('25%') && rowsB[1].join(' ').includes('3 (sửa 2 · giữ 1)') && rowsB[1][4] === '0' && rowsB[1][5] === '—' && rowsB[1].join(' ').includes('RỚT'), 'B Result P2: 1/4 25% 3(2·1) 0 đỏ — RỚT (' + rowsB[1].join(' | ') + ')');
  ok(rowsB[2].join(' ').includes('17/18') && rowsB[2].join(' ').includes('94,4%') && rowsB[2][4] === '1' && rowsB[2][5] === '1' && rowsB[2].join(' ').includes('RỚT'), 'B Result P3: 17/18 94,4% 1 đỏ thiếu 1 (D10) RỚT (' + rowsB[2].join(' | ') + ')');
  ok(rowsB[3].join(' ').includes('23/23') && rowsB[3].join(' ').includes('100%') && rowsB[3][4] === '0' && rowsB[3][5] === '—' && rowsB[3].join(' ').includes('ĐẠT'), 'B Result P4: 23/23 100% 0 đỏ — ĐẠT (' + rowsB[3].join(' | ') + ')');
  const footB = await resultFoot();
  ok(footB[0] === 'Tổng' && footB[1] === '47/53' && footB[2] === '88,7%' && footB[3] === '5' && footB[4] === '5' && footB[5] === '1' && footB[6] === 'RỚT', 'B Result tfoot: Tổng 47/53 88,7% 5/5/1 RỚT (' + footB.join(' | ') + ')');
  ok((await evalJs('document.querySelectorAll(".result-wrap .inline-msg.is-warn").length')) === 1, 'B Result: đúng 1 cảnh báo thiếu dụng cụ');
  { const w = await textOf('.result-wrap .inline-msg.is-warn'); ok(w.includes('Dụng cụ còn thiếu trong mâm (1):') && w.includes('D10 – Gối kê tay (nếu cần) (cần 1, có 0)') && w.includes('Đã trừ 1 điểm [ĐX].'), 'B Result cảnh báo thiếu: chi con D10 (D12 da lay bu), đã trừ 1 điểm (' + w + ')'); }
  const codesB = await resultFlagCodes();
  ok(codesB.join(',') === 'Y01,Y02,R03,R04,R05,R06,Y05,Y06,Y08,R08', 'B Result: 10 cờ đúng thứ tự Y01,Y02,R03–R06,Y05,Y06,Y08,R08 (' + codesB.join(',') + ')');
  ok((await evalJs('Array.from(document.querySelectorAll(".hint-list li .hl-id")).map(function (e) { return e.textContent.trim(); }).join(",")')) === 'P1,P2,P3', 'B Result: gợi ý ôn tập P1,P2,P3');
  ok((await evalJs('document.querySelectorAll(".reflect-list li").length')) === 3, 'B Result: đủ 3 câu suy ngẫm');
  ok((await pill()) === 'Điểm: 47/53', 'B Topbar Result: Điểm 47/53');
  { const j = await getJournal(); ok(j.length === 1 && j[0].score === 47 && j[0].percent === 88.7 && j[0].status === 'ROT' && j[0].yellow === 5 && j[0].yellowResolved === 3 && j[0].yellowKept === 2 && j[0].red === 5 && j[0].missing === 1, 'B Sổ học tập: 47 · 88,7% · ROT · vàng 5 (3 sửa/2 giữ) · đỏ 5 · thiếu 1 (D10)');
    ok(j[0].byChallenge.map((b) => b.id + ':' + b.score + '/' + b.max + ':' + b.yellow + ':' + b.red).join(',') === 'P1:6/8:2:4,P2:1/4:3:0,P3:17/18:0:1,P4:23/23:0:0', 'B Sổ học tập byChallenge đúng (' + JSON.stringify(j[0].byChallenge) + ')');
    ok(j[0].flags.join(',') === 'Y01:resolved,Y02:kept,R03:recorded,R04:recorded,R05:recorded,R06:recorded,Y05:resolved,Y06:kept,Y08:resolved,R08:recorded', 'B Sổ học tập flags đúng (' + j[0].flags.join(',') + ')'); }
  await shot('33-b-result-top');
  await scrollBottom(); await shot('34-b-result-bottom'); await scrollTop();

  // Task 5: Kết quả – Thao tác làm tốt / Mục cần luyện lại + vòng luyện ngắn sandbox
  {
    const ids = await evalJs('Array.from(document.querySelectorAll(".practice-item[data-practice-id]")).map(function (e) { return e.getAttribute("data-practice-id"); })');
    ok(ids.join(',') === 'P1-01,P1-02,P1-04,P1-05,P2-01,P2-02,P2-05,P3-01,P3-03,T17', 'B Result: 10 mục cần luyện lại đúng thứ tự (' + ids.join(',') + ')');
    ok(!ids.includes('P2-04'), 'B Result: không đưa P2-04 vào danh sách luyện');
    ok((await textOf('[data-action="prac-quick"]')) === 'Luyện nhanh 10 mục cần luyện →', 'B Result: nút “Luyện nhanh 10 mục cần luyện →”');
    ok((await evalJs('document.querySelectorAll(".practice-item .pi-note.is-yellow").length')) === 5, 'B Result: 5 ghi chú cờ vàng (Y01,Y02,Y05,Y06,Y08)');
    ok((await evalJs('document.querySelectorAll(".practice-item .pi-note.is-red").length')) === 5, 'B Result: 5 ghi chú cờ đỏ (R03,R04,R05,R06,R08)');
    ok((await evalJs('document.querySelectorAll(".practice-item .pi-note.is-missing").length')) === 1 && (await textOf('.practice-item[data-practice-id="P3-03"] .pi-note.is-missing')).includes('Thiếu dụng cụ D10') && (await textOf('.practice-item[data-practice-id="P3-03"] .pi-note.is-missing')).includes('vùng Ngoài mâm (trên xe)'), 'B Result: P3-03 ghi thiếu D10 – Gối kê tay (nếu cần) · vùng Ngoài mâm (trên xe)');
    ok((await textOf('.practice-item[data-practice-id="P3-01"] .pi-note.is-red')).includes('Cờ đỏ R08'), 'B Result: P3-01 ghi cờ đỏ R08');
    ok((await textOf('.practice-item[data-practice-id="T17"] .pi-note.is-blocked')).includes('Bước từng bị chặn do thiếu D14.'), 'B Result: T17 ghi bước từng bị chặn do thiếu D14');
    const gTitles = await evalJs('Array.from(document.querySelectorAll(".result-practice .good-group .good-ch")).map(function (e) { return e.textContent.trim(); }).join(" | ")');
    ok((await evalJs('document.querySelectorAll(".result-practice .good-group").length')) === 3 && gTitles.includes('Chặng 1') && gTitles.includes('Chặng 2') && gTitles.includes('Chặng 4') && !gTitles.includes('Chặng 3'), 'B Result: Thao tác làm tốt có 3 nhóm chặng P1/P2/P4 (không có P3) (' + gTitles + ')');
  }
  {
    const rawSession = await evalJs(`sessionStorage.getItem(${JSON.stringify(SESSION_KEY)})`);
    const rawJournal = await evalJs(`localStorage.getItem(${JSON.stringify(JOURNAL_KEY)})`);
    const mainPill = await pill();
    const finishPracP101 = async () => {
      await waitSel('.practice-wrap[data-practice-step="P1-01"] .step-wrap[data-step="P1-01"]');
      await click('[data-action="hygiene"][data-mg-mode="item"][data-mg-item="wash"]');
      await click('[data-action="hygiene"][data-mg-mode="target"][data-id="hand"]');
      await click('[data-action="hygiene"][data-mg-mode="target"][data-id="patient"]');
      await waitSel('.practice-done');
    };
    await click('[data-action="prac-start"][data-id="P1-01"]');
    await waitSel('.practice-wrap[data-practice-step="P1-01"] .step-wrap[data-step="P1-01"]');
    ok((await textOf('.practice-banner')).includes('Đang luyện ngắn · không tính điểm') && (await textOf('.practice-banner')).includes('Không thay đổi điểm, cờ hay Sổ học tập'), 'B Luyện P1-01: banner nêu rõ đang luyện ngắn, không tính điểm');
    await finishPracP101();
    ok(await evalJs(`!!document.querySelector('.practice-done [data-action="prac-restart"]') && !!document.querySelector('.practice-done [data-action="prac-next"]') && !!document.querySelector('.practice-done [data-action="prac-exit"]')`), 'B Luyện P1-01: xong hiện “Luyện lại mục này”, “Mục tiếp theo” và “Về Kết quả”');
    ok(await evalJs(`sessionStorage.getItem(${JSON.stringify(SESSION_KEY)})`) === rawSession, 'B Luyện P1-01: không đổi session học tập chính');
    ok(await evalJs(`localStorage.getItem(${JSON.stringify(JOURNAL_KEY)})`) === rawJournal, 'B Luyện P1-01: không ghi Sổ học tập');
    ok((await pill()) === mainPill, 'B Luyện P1-01: điểm/cờ trên topbar giữ nguyên (' + mainPill + ')');
    await click('[data-action="prac-restart"]');
    await waitSel('.practice-wrap[data-practice-step="P1-01"] .step-wrap[data-step="P1-01"]');
    ok(!(await evalJs('!!document.querySelector(".practice-done")')), 'B Luyện P1-01: “Luyện lại mục này” chạy lại từ đầu');
    await pressEscape();
    await waitModal('Tạm dừng · Luyện ngắn');
    ok((await evalJs('document.querySelectorAll(".modal-foot [data-modal-btn]").length')) === 2, 'B Luyện ngắn: Esc mở “Tạm dừng · Luyện ngắn” đúng 2 nút');
    await click('.modal-foot [data-modal-btn="1"]');
    await waitGone('.modal');
    ok(await evalJs('!!document.querySelector(".practice-wrap")'), 'B Luyện ngắn: “Tiếp tục luyện” giữ nguyên trong vòng luyện');
    await click('[data-action="open-help"]');
    await waitModal('Trợ giúp · Luyện ngắn');
    ok((await textOf('.modal-body')).includes('không thay đổi điểm, cờ hay Sổ học tập'), 'B Luyện ngắn: Trợ giúp nêu rõ không đổi điểm/cờ/Sổ');
    await pressEscape(); await waitGone('.modal');
    await finishPracP101();
    ok(await evalJs('!!document.querySelector(".practice-wrap")'), 'B Luyện P1-01: vẫn trong vòng luyện sau khi đóng Trợ giúp');
    await click('[data-action="prac-exit"]');
    await waitSel('.result-wrap .result-practice');
    ok(await evalJs(`!!document.querySelector('.practice-item[data-practice-id="P1-01"].is-done .pi-done') && document.querySelector('.practice-item[data-practice-id="P1-01"] .pi-done').textContent.includes('Đã luyện lại')`), 'B Luyện P1-01: Kết quả đánh dấu “✓ Đã luyện lại”');
    ok((await textOf('.result-practice')).includes('1/10 mục đã luyện lại trong phiên này'), 'B Luyện P1-01: bộ đếm 1/10 mục đã luyện lại trong phiên');
    await click('[data-action="prac-quick"]');
    await waitSel('.practice-wrap[data-practice-step="P1-01"] .step-wrap[data-step="P1-01"]');
    ok((await textOf('.practice-banner')).includes('Mục 1/10') && (await textOf('.practice-banner')).includes('P1-01'), 'B Luyện nhanh: bắt đầu từ mục 1/10 · P1-01');
    await finishPracP101();
    ok((await textOf('.practice-done [data-action="prac-next"]')).includes('P1-02'), 'B Luyện nhanh: nút mục tiếp theo ghi P1-02');
    await click('[data-action="prac-next"]');
    await waitSel('.practice-wrap[data-practice-step="P1-02"] .step-wrap[data-step="P1-02"]');
    await click('.practice-banner [data-action="prac-exit"]');
    await waitSel('.result-wrap .result-practice');
    await reload();
    await waitSel('.result-wrap');
    ok(!(await evalJs(`!!document.querySelector('.practice-item[data-practice-id="P1-01"].is-done')`)), 'B Luyện ngắn: tải lại trang mất dấu “✓ Đã luyện lại” (chỉ trong RAM)');
    ok((await textOf('.result-practice')).includes('0/10 mục đã luyện lại trong phiên này'), 'B Luyện ngắn: sau tải lại bộ đếm về 0/10');
    // Giả lập mâm thiếu D14 (đã từng chặn T17) để kiểm ghi chú chặn trong sandbox
    await evalJs(`(() => { const s = JSON.parse(sessionStorage.getItem(${JSON.stringify(SESSION_KEY)})); s.tray.qty.D14 = 1; delete s.tray.collected.D14; sessionStorage.setItem(${JSON.stringify(SESSION_KEY)}, JSON.stringify(s)); return true; })()`);
    await reload();
    await waitSel('.result-wrap .result-practice');
    await click('[data-action="prac-start"][data-id="T17"]');
    await waitSel('.practice-wrap[data-practice-step="T17"] .practice-blocked-note');
    ok(await evalJs(`!!document.querySelector('.practice-blocked-note [data-action="prac-open"][data-id="P3-03"]') && !document.querySelector('.step-wrap[data-step="T17"]')`), 'B Luyện T17: sandbox thiếu D14 → nêu bước cần dụng cụ + nút P3-03, không mở step');
    await click('[data-action="prac-open"][data-id="P3-03"]');
    await waitSel('.practice-wrap[data-practice-step="P3-03"] .step-wrap[data-step="P3-03"]');
    ok(true, 'B Luyện T17: bấm “P3-03 · soạn mâm” mở thẳng bước P3-03 trong sandbox');
    await evalJs(`sessionStorage.setItem(${JSON.stringify(SESSION_KEY)}, ${JSON.stringify(rawSession)}); true`);
    await reload();
    await waitSel('.result-wrap .result-practice');
    ok(await evalJs(`!!document.querySelector('.practice-item[data-practice-id="T17"] .pi-note.is-blocked') && !document.querySelector('.practice-wrap')`), 'B Luyện ngắn: trả lại session gốc → Kết quả hiển thị lại bình thường');
  }

  await click('[data-action="open-flags"]');
  await waitSel('.modal');
  ok((await textOf('.modal-title')).includes('Cờ đã ghi trong lượt (🟡 5 · 🔴 5)'), 'B Modal cờ: tiêu đề (🟡 5 · 🔴 5)');
  ok((await evalJs('document.querySelectorAll(".modal .flag-line").length')) === 10, 'B Modal cờ: đủ 10 dòng');
  ok((await textOf('.modal .flag-line')).startsWith('Y01') || (await evalJs('document.querySelector(".modal .flag-line .fl-code").textContent.trim()')) === 'Y01', 'B Modal cờ: dòng đầu Y01');
  ok((await evalJs('document.querySelector(".modal-body").scrollTop')) === 0, 'B Modal cờ mở ở đầu danh sách');
  await pressEscape(); await waitGone('.modal'); ok(true, 'B Esc đóng modal cờ');

  await click('[data-action="result-home"]');
  await waitScreen('briefing');
  ok(await evalJs(`sessionStorage.getItem(${JSON.stringify(SESSION_KEY)})`) === null, 'B Về mở đầu: xóa phiên sessionStorage');
  ok((await getJournal()).length === 1, 'B Về mở đầu: Sổ học tập vẫn giữ 1 lượt');
  ok((await pill()) === 'Điểm tạm: 0/53', 'B Về mở đầu: điểm tạm 0/53');
  ok(pageErrors.length === 0, 'B Không có lỗi/truy cảnh báo console trong kịch bản B' + (pageErrors.length ? ': ' + pageErrors.join(' | ') : ''));
}

// =========================================================================
// KỊCH BẢN C – P4 mở đủ 23 cờ -> 41/53 = 77,4% RỚT
// =========================================================================
async function redClose(tag, code, bodyIncludes) {
  await waitModal('Cờ đỏ ' + code);
  const body = await textOf('.modal-body');
  for (const sub of bodyIncludes) ok(body.includes(sub), tag + ' ' + code + ': modal chứa “' + sub + '”');
  await shot('c-' + code.toLowerCase());
  await closeModalBtn(0);
}

async function runP4Flags() {
  heading('C. P1–P3 đúng hết, P4 đủ 23 cờ → 41/53 · 77,4% · RỚT');
  pageErrors.length = 0;

  await reset(); await waitScreen('briefing');
  await startPractice(); await waitStep('P1-01');
  await p1Happy();
  await assertSummary({ tag: 'C P1', phase: 'P1', word: '✓ ĐẠT', score: 8, max: 8, pct: '100%', pill: '53/53', reasonIncludes: ['đạt ngưỡng 80%'] });
  await goNextChapterIntro({ phase: 'P2', steps: 5, max: 4, heading: 'Chặng 2 – Lấy sinh hiệu', first: 'P2-01' });
  await p2Happy();
  await assertSummary({ tag: 'C P2', phase: 'P2', word: '✓ ĐẠT', score: 4, max: 4, pct: '100%', pill: '53/53', reasonIncludes: ['đạt ngưỡng 80%'] });
  await goNextChapterIntro({ phase: 'P3', steps: 3, max: 18, heading: 'Chặng 3 – Soạn mâm dụng cụ', first: 'P3-01' });
  await p3Happy();
  await assertSummary({ tag: 'C P3', phase: 'P3', word: '✓ ĐẠT', score: 18, max: 18, pct: '100%', pill: '53/53', reasonIncludes: ['đạt ngưỡng 80%'] });
  await goNextChapterIntro({ phase: 'P4', steps: 23, max: 23, heading: 'Chặng 4 – Kỹ thuật truyền máu', first: 'T01' });

  // T01: R09
  await waitStep('T01');
  await click('[data-action="id3-submit"]');
  await redClose('C', 'R09', []);
  await waitStep('T02');
  ok((await flag('R09')).status === 'recorded', 'C R09 đã ghi (recorded)');

  // T02: Y09 -> ghép 3 cặp + confirm resolves
  await click('[data-action="t2-submit"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y09')).status === 'open', 'C Y09 mở khi chưa xác nhận baseline');
  for (const id of ['bp', 'pulse', 'temp']) await matchPair('base', id, id);
  await click('[data-action="t2-confirm"]');
  ok((await flag('Y09')).status === 'resolved', 'C Y09 đã sửa bằng xác nhận baseline');
  await click('[data-action="t2-submit"]'); await waitStep('T03');

  // T03: Y10 hand -> forearm
  await click('[data-action="t3-spot"][data-id="hand"]');
  ok((await textOf('.spot-detail')).includes('Mạch mu tay'), 'C T03: chọn mạch mu tay (sai)');
  await click('[data-action="t3-confirm"]');
  await sleep(60);
  ok((await flag('Y10')).status === 'open' && (await curStepId()) === 'T03', 'C Y10 mở, vẫn ở T03');
  await click('[data-action="t3-spot"][data-id="forearm"]');
  await click('[data-action="t3-confirm"]');
  await waitStep('T04');
  ok((await flag('Y10')).status === 'resolved', 'C Y10 đã sửa bằng tĩnh mạch cẳng tay');

  // T04: Y11 hard -> gentle x3
  await click('[data-action="t4-hard"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y11')).status === 'open' && (await textOf('.shake-count b')) === '0', 'C Y11 mở (lắc mạnh), đếm 0 lần');
  for (let i = 0; i < 3; i++) await click('[data-action="t4-gentle"]');
  await waitStep('T05');
  ok((await flag('Y11')).status === 'resolved', 'C Y11 đã sửa sau 3 lần lắc nhẹ');

  // T05: R10 touch
  await click('[data-action="as-choice"][data-opt="touch"]');
  await redClose('C', 'R10', ['Bạn chọn:', 'Chạm tay vào đầu nối']);
  await waitStep('T06');

  // T06: Y12 fill 20 -> 60
  await setField('fillPct', '20');
  { const ro = await textOf('#drip-readout'); ok(ro.includes('20%') && ro.includes('Quá ít'), 'C T06: 20% báo quá ít (' + ro + ')'); }
  await click('[data-action="drip-submit"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y12')).status === 'open' && (await curStepId()) === 'T06', 'C Y12 mở, vẫn ở T06');
  await setField('fillPct', '60');
  await click('[data-action="drip-submit"]');
  await waitStep('T07');
  ok((await flag('Y12')).status === 'resolved', 'C Y12 đã sửa ở 60%');

  // T07: R11 sai thứ tự mặc định
  await click('[data-action="seq-submit"]');
  await redClose('C', 'R11', ['Thao tác đúng kế tiếp', 'Mở khóa dây truyền']);
  await waitStep('T08');

  // T08: Y13 submit no paper -> paper resolves (có D10)
  await waitStep('T08');
  ok(await evalJs('!!document.querySelector(\'[data-action="t8-pillow"]\')'), 'C T08: có gối kê tay (mâm đủ D10)');
  await click('[data-action="t8-submit"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y13')).status === 'open', 'C Y13 mở khi chưa lót giấy tay');
  await click('[data-action="t8-paper"]');
  await click('[data-action="t8-place"][data-id="under-arm"]');
  await click('[data-action="t8-submit"]');
  await waitStep('T09');
  ok((await flag('Y13')).status === 'resolved', 'C Y13 đã sửa bằng lót giấy tay');

  // T09: R12 gloves first
  await click('[data-action="hyg-pick"][data-id="gloves"]');
  await redClose('C', 'R12', ['Thứ tự đúng']);
  await waitStep('T10');

  // T10: Y14 5cm ->12cm
  await setField('garrotCm', '5');
  { const ro = await textOf('#garrot-readout'); ok(ro.includes('Quá gần'), 'C T10: 5 cm báo quá gần (' + ro + ')'); }
  await click('[data-action="garrot-submit"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y14')).status === 'open', 'C Y14 mở (garrot quá gần)');
  await setField('garrotCm', '12');
  await click('[data-action="garrot-submit"]');
  await waitStep('T11');
  ok((await flag('Y14')).status === 'resolved', 'C Y14 đã sửa ở 12 cm');

  // T11: R13 small ; T12: R14 touch
  await click('[data-action="as-choice"][data-opt="small"]');
  await redClose('C', 'R13', []);
  await waitStep('T12');
  await click('[data-action="as-choice"][data-opt="touch"]');
  await redClose('C', 'R14', []);
  await waitStep('T13');

  // T13: R15 defaults
  ok((await textOf('#angle-value')).includes('15'), 'C T13: mặc định 15°');
  await click('[data-action="ang-submit"]');
  await redClose('C', 'R15', ['chưa căng da', 'góc đâm kim 15°', 'chưa luồn kim 2/3']);
  await waitStep('T14');

  // T14: Y15 sai thứ tự mặc định -> sắp lại đúng resolves
  await click('[data-action="seq-submit"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y15')).status === 'open' && (await curStepId()) === 'T14', 'C Y15 mở (sai thứ tự rút máu), vẫn ở T14');
  ok((await textOf('.mg-feedback.is-warn')).length > 0, 'C Y15: báo sai thứ tự trong khung phản hồi');
  await orderKit('ord', await sequenceIds('T14'));
  await click('[data-action="seq-submit"]');
  await waitStep('T15');
  ok((await flag('Y15')).status === 'resolved', 'C Y15 đã sửa bằng đúng thứ tự');

  // T15: R16 sai thứ tự mặc định
  await click('[data-action="seq-submit"]');
  await redClose('C', 'R16', ['Thao tác đúng kế tiếp', 'Tháo bơm tiêm (giữ kim cố định)']);
  await waitStep('T16');

  // T16: Y16 full -> giữ nút mở từ từ
  await click('[data-action="rate-pick"][data-id="full"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y16')).status === 'open', 'C Y16 mở (mở khóa hết cỡ)');
  await holdKit('knob');
  await waitStep('T17');
  ok((await flag('Y16')).status === 'resolved', 'C Y16 đã sửa bằng mở từ từ');

  // T17: R18 nonsterile decoy
  await click('[data-action="seq-pick"][data-id="nonsterile"]');
  await redClose('C', 'R18', ['Bạn chọn:']);
  await waitStep('T18');

  // T18: Y17 forget -> correct
  await click('[data-action="glove-pick"][data-mg-mode="item"][data-mg-item="forget"]');
  await click('[data-action="glove-pick"][data-mg-mode="target"][data-mg-target="bin"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y17')).status === 'open' && (await curStepId()) === 'T18', 'C Y17 mở (quên tháo găng), vẫn ở T18');
  await click('[data-action="glove-pick"][data-mg-mode="item"][data-mg-item="correct"]');
  await click('[data-action="glove-pick"][data-mg-mode="target"][data-mg-target="bin"]');
  await waitStep('T19');
  ok((await flag('Y17')).status === 'resolved', 'C Y17 đã sửa');

  // T19: R17 skip
  await click('[data-action="tm-skip"]');
  await redClose('C', 'R17', []);
  await waitStep('T20');

  // T20: Y18 default 40 -> 20
  await click('[data-action="adj-submit"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y18')).status === 'open' && (await curStepId()) === 'T20', 'C Y18 mở ở 40 giọt/phút, vẫn ở T20');
  await setField('rate', '20');
  await click('[data-action="adj-submit"]');
  await waitStep('T21');
  ok((await flag('Y18')).status === 'resolved', 'C Y18 đã sửa ở 20 giọt/phút');

  // T21: Y19 xếp thiếu -> xếp đủ resolves
  await placeSort('adv', 'report', 'advise');
  await click('[data-action="adv-submit"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y19')).status === 'open' && (await curStepId()) === 'T21', 'C Y19 mở (dặn dò thiếu), vẫn ở T21');
  await placeSort('adv', 'no-adjust', 'advise');
  await placeSort('adv', 'protect', 'advise');
  await placeSort('adv', 'ignore-mild', 'avoid');
  await click('[data-action="adv-submit"]');
  await waitStep('T22');
  ok((await flag('Y19')).status === 'resolved', 'C Y19 đã sửa đủ 3 ý');

  // T22: Y20 empty -> both
  await click('[data-action="comf-submit"]');
  await waitSel('.flag-card.is-yellow');
  ok((await flag('Y20')).status === 'open', 'C Y20 mở (chưa báo xong/chưa hỗ trợ tiện nghi)');
  for (const id of ['report', 'comfort']) {
    await click(`[data-action="comf-pick"][data-mg-mode="item"][data-mg-item="${id}"]`);
    await click(`[data-action="comf-pick"][data-mg-mode="target"][data-mg-target="${id}"]`);
  }
  await click('[data-action="comf-submit"]');
  await waitStep('T23');
  ok((await flag('Y20')).status === 'resolved', 'C Y20 đã sửa đủ 2 việc');

  // T23: R19 empty submit -> P4 summary
  await click('[data-action="cl-submit"]');
  await redClose('C', 'R19', ['chưa phân loại']);
  await waitScreen('summary');
  await assertSummary({ tag: 'C P4', phase: 'P4', word: '✗ RỚT', score: 11, max: 23, pct: '47,8%', pill: '41/53', reasonIncludes: ['Có 11 cờ đỏ trong chặng → tạm tính RỚT.'] });
  ok((await evalJs('document.querySelectorAll(".summary .sheet.stack > .flag-list .flag-line").length')) === 23, 'C P4 Summary: đủ 23 cờ trong chặng');
  { const sr = await textOf('.stat-row'); ok(sr.includes('đã sửa 12') && sr.includes('chưa sửa 0'), 'C P4 Summary: 12 vàng đã sửa hết (' + sr + ')'); }
  ok((await textOf('.stat-box.is-red .sb-v')) === '11', 'C P4 Summary: ô cờ đỏ = 11');
  await shot('35-c-p4-summary');

  // ---- Result C
  await click('[data-action="sum-result"]');
  await waitScreen('result');
  ok(await evalJs('!!document.querySelector(".result-hero.is-rot")'), 'C Result: hero RỚT');
  ok((await textOf('.result-hero .st-word')) === '✗ RỚT', 'C Result: tem ✗ RỚT');
  { const rb = await textOf('.stamp-reason b'); ok(rb.includes('Có 11 cờ đỏ (lỗi điểm liệt): R09, R10, R11, R12, R13, R14, R15, R16, R18, R17, R19') && rb.includes('Tỉ lệ 77,4% < ngưỡng 80%'), 'C Result: lý do nêu 11 cờ đỏ + tỉ lệ 77,4% < 80% (' + rb + ')'); }
  ok((await textOf('.result-hero .score-big .num')) === '41' && (await textOf('.result-hero .score-big .pct')) === '77,4%', 'C Result: 41/53 · 77,4%');
  const boxesC = await statBoxes();
  ok(boxesC[0].includes('|12|') && boxesC[0].includes('−12 đ · sửa 12 · giữ 0'), 'C Result ô cờ vàng: 12 · −12 đ · sửa 12 · giữ 0 (' + boxesC[0] + ')');
  ok(boxesC[1].includes('|11|') && boxesC[1].includes('→ RỚT'), 'C Result ô cờ đỏ: 11 → RỚT');
  ok(boxesC[2].includes('|0|') && boxesC[2].includes('−0 đ'), 'C Result ô dụng cụ thiếu: 0 · −0 đ');
  ok(boxesC[3].includes('77,4%') && boxesC[3].includes('41/53 điểm'), 'C Result ô tỉ lệ: 77,4% · 41/53 điểm');
  const rowsC = await resultRows();
  ok(rowsC[0].join(' ').includes('8/8') && rowsC[0].join(' ').includes('100%') && rowsC[0][5] === '—' && rowsC[0].join(' ').includes('ĐẠT'), 'C Result P1: 8/8 100% ĐẠT (' + rowsC[0].join(' | ') + ')');
  ok(rowsC[1].join(' ').includes('4/4') && rowsC[1].join(' ').includes('100%') && rowsC[1][5] === '—' && rowsC[1].join(' ').includes('ĐẠT'), 'C Result P2: 4/4 100% ĐẠT (' + rowsC[1].join(' | ') + ')');
  ok(rowsC[2].join(' ').includes('18/18') && rowsC[2].join(' ').includes('100%') && rowsC[2][5] === '0' && rowsC[2].join(' ').includes('ĐẠT'), 'C Result P3: 18/18 100% thiếu 0 ĐẠT (' + rowsC[2].join(' | ') + ')');
  ok(rowsC[3].join(' ').includes('11/23') && rowsC[3].join(' ').includes('47,8%') && rowsC[3].join(' ').includes('12 (sửa 12 · giữ 0)') && rowsC[3][4] === '11' && rowsC[3][5] === '—' && rowsC[3].join(' ').includes('RỚT'), 'C Result P4: 11/23 47,8% 12 vàng sửa hết · 11 đỏ RỚT (' + rowsC[3].join(' | ') + ')');
  const footC = await resultFoot();
  ok(footC[0] === 'Tổng' && footC[1] === '41/53' && footC[2] === '77,4%' && footC[3] === '12' && footC[4] === '11' && footC[5] === '0' && footC[6] === 'RỚT', 'C Result tfoot: Tổng 41/53 77,4% 12/11/0 RỚT (' + footC.join(' | ') + ')');
  ok((await evalJs('document.querySelectorAll(".result-wrap .flag-line").length')) === 23, 'C Result: đủ 23 dòng cờ');
  ok((await evalJs('document.querySelectorAll(".result-wrap .flag-line.is-yellow").length')) === 12 && (await evalJs('document.querySelectorAll(".result-wrap .flag-line.is-red").length')) === 11, 'C Result: 12 vàng + 11 đỏ');
  ok((await evalJs('Array.from(document.querySelectorAll(".hint-list li .hl-id")).map(function (e) { return e.textContent.trim(); }).join(",")')) === 'P4', 'C Result: chỉ gợi ý ôn tập P4');
  ok((await evalJs('document.querySelectorAll(".reflect-list li").length')) === 3, 'C Result: đủ 3 câu suy ngẫm');
  ok((await evalJs('document.querySelectorAll(".result-wrap .inline-msg.is-warn").length')) === 0, 'C Result: không cảnh báo thiếu dụng cụ');
  ok((await pill()) === 'Điểm: 41/53', 'C Topbar Result: Điểm 41/53');
  { const s = await getState(); ok(s.flags.map((f) => f.id + ':' + f.status).join(',') === 'R09:recorded,Y09:resolved,Y10:resolved,Y11:resolved,R10:recorded,Y12:resolved,R11:recorded,Y13:resolved,R12:recorded,Y14:resolved,R13:recorded,R14:recorded,R15:recorded,Y15:resolved,R16:recorded,Y16:resolved,R18:recorded,Y17:resolved,R17:recorded,Y18:resolved,Y19:resolved,Y20:resolved,R19:recorded', 'C State flags đúng thứ tự 23 cờ (' + s.flags.map((f) => f.id).join(',') + ')'); }
  { const j = await getJournal(); ok(j.length === 1 && j[0].score === 41 && j[0].percent === 77.4 && j[0].status === 'ROT' && j[0].yellow === 12 && j[0].yellowResolved === 12 && j[0].yellowKept === 0 && j[0].red === 11 && j[0].missing === 0, 'C Sổ học tập: 41 · 77,4% · ROT · vàng 12 sửa hết · đỏ 11');
    ok(j[0].byChallenge.map((b) => b.id + ':' + b.score + '/' + b.max + ':' + b.yellow + ':' + b.red).join(',') === 'P1:8/8:0:0,P2:4/4:0:0,P3:18/18:0:0,P4:11/23:12:11', 'C Sổ học tập byChallenge đúng'); }
  await shot('36-c-result-top');
  await scrollBottom(); await shot('37-c-result-bottom'); await scrollTop();

  {
    const idsC = await evalJs('Array.from(document.querySelectorAll(".practice-item[data-practice-id]")).map(function (e) { return e.getAttribute("data-practice-id"); })');
    ok(idsC.join(',') === 'T01,T02,T03,T04,T05,T06,T07,T08,T09,T10,T11,T12,T13,T14,T15,T16,T17,T18,T19,T20,T21,T22,T23', 'C Result: 23 mục cần luyện lại đúng thứ tự T01–T23');
    ok((await textOf('[data-action="prac-quick"]')) === 'Luyện nhanh 23 mục cần luyện →', 'C Result: nút “Luyện nhanh 23 mục cần luyện →”');
    const gTitlesC = await evalJs('Array.from(document.querySelectorAll(".result-practice .good-group .good-ch")).map(function (e) { return e.textContent.trim(); }).join(" | ")');
    ok((await evalJs('document.querySelectorAll(".result-practice .good-group").length')) === 3 && gTitlesC.includes('Chặng 1') && gTitlesC.includes('Chặng 2') && gTitlesC.includes('Chặng 3') && !gTitlesC.includes('Chặng 4'), 'C Result: Thao tác làm tốt có 3 nhóm chặng P1/P2/P3 (không có P4) (' + gTitlesC + ')');
    const exC = await textOf('.result-practice .good-group .is-extra');
    ok(exC.includes('Dụng cụ soạn mâm') && exC.includes('Đủ 17/17 dụng cụ'), 'C Result: nhóm P3 có “Dụng cụ soạn mâm · Đủ 17/17 dụng cụ” (' + exC + ')');
  }

  await click('[data-action="open-flags"]');
  await waitSel('.modal');
  ok((await evalJs('document.querySelectorAll(".modal .flag-line").length')) === 23, 'C Modal cờ: đủ 23 dòng');
  ok((await evalJs('document.querySelector(".modal .flag-line .fl-code").textContent.trim()')) === 'R09', 'C Modal cờ: dòng đầu R09');
  ok((await textOf('.modal-title')).includes('(🟡 12 · 🔴 11)'), 'C Modal cờ: tiêu đề (🟡 12 · 🔴 11)');
  ok((await evalJs('document.querySelector(".modal-body").scrollTop')) === 0, 'C Modal cờ mở ở đầu danh sách');
  await pressEscape(); await waitGone('.modal'); ok(true, 'C Esc đóng modal cờ');

  await click('[data-action="result-restart"]');
  await waitStep('P1-01');
  { const s = await getState(); ok(s.flags.length === 0 && s.recorded === false, 'C Làm lại từ Result: phiên mới, 0 cờ'); }
  ok((await pill()) === 'Điểm tạm: 53/53', 'C Làm lại: điểm tạm 53/53');
  ok((await getJournal()).length === 1, 'C Làm lại: Sổ học tập vẫn giữ 1 lượt');
  await pressEscape(); await waitSel('.modal');
  ok((await textOf('.modal-title')).includes('Tạm dừng'), 'C Esc khi đang chơi mở modal Tạm dừng');
  await click('.modal-foot [data-modal-btn="1"]');
  await waitScreen('briefing');
  ok(await evalJs(`sessionStorage.getItem(${JSON.stringify(SESSION_KEY)})`) === null, 'C Về màn mở đầu từ tạm dừng: xóa phiên');
  ok((await getJournal()).length === 1, 'C Về màn mở đầu: Sổ học tập vẫn giữ');
  if (crayon) {
    await click('.cover-tools [data-action="open-journal"]'); await waitModal('Sổ học tập');
    ok((await textOf('.journal-list')).includes('41/53'), 'Crayon hiển thị lượt đã lưu khi trở về bìa');
    await pressEscape();
  }
  ok((await pill()) === 'Điểm tạm: 0/53', 'C Về màn mở đầu: điểm tạm 0/53');
  ok(pageErrors.length === 0, 'C Không có lỗi/truy cảnh báo console trong kịch bản C' + (pageErrors.length ? ': ' + pageErrors.join(' | ') : ''));
}

// =========================================================================
// CHẠY
// =========================================================================
try {
  console.log('NPSim v0.4 – E2E trình duyệt thật · khung 1280×720 · ' + PAGE_URL);
  console.log('Ảnh chụp: ' + SHOT_DIR);
  await runHappy();
  await runMixed();
  await runP4Flags();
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
