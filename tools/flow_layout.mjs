// Bố cục + vẽ sơ đồ 5 chặng (NPSim – Bảng kiểm Truyền máu v0.3)
import { planCard, renderCard, renderHeader, wrapFlow, esc, r1, tw } from "./svg_kit.mjs";

export const W = 1600;
export const M = 48;
export const GAP_X = 96;
export const ROW_GAP = 96;
export const CARD_GAP = 26;
export const HEADER_H = 64;
export const HDR_FONT = 20;
const ARROW = "#64748b";

const text = (x, y, str, size, fill, opts = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" fill="${fill}"`
  + (opts.bold ? ` font-weight="700"` : "")
  + (opts.anchor ? ` text-anchor="${opts.anchor}"` : "")
  + (opts.ls ? ` letter-spacing="${opts.ls}"` : "")
  + `>${esc(str)}</text>`;

/* ---------- Tiêu đề + dải màu 5 chặng ---------- */
export function renderTitle(chips) {
  let s = `<g id="tieu-de">\n`;
  s += `<rect x="0" y="0" width="${W}" height="${W}" fill="none"/>\n`;
  s += text(M, 42, "NPSim · NURSING PROCESS SIMULATOR · BẢN THIẾT KẾ CƠ CHẾ v0.3", 12.5, "#64748b", { bold: true, ls: 1.4 });
  s += text(M, 84, "BẢNG KIỂM TRUYỀN MÁU – SƠ ĐỒ PHÂN NHÁNH", 32, "#0f172a", { bold: true });
  s += text(W - M, 62, "Bản nháp v0.3 · cập nhật 25/12/2026", 13.5, "#334155", { bold: true, anchor: "end" });
  s += text(W - M, 84, "Nguồn: BK TRUYỀN MÁU -2026 [PDF] · BV Hùng Vương [BVHV] · đề xuất [ĐX]", 12.5, "#64748b", { anchor: "end" });
  s += text(M, 114, "Chơi đúng trình tự bảng kiểm · mỗi chặng một màu · mọi chữ là <text> nên sửa trực tiếp được · thẻ viền nét đứt = chưa chốt", 14.5, "#475569");
  // dải chíp
  const yTop = 130, h = 30;
  let x = M;
  s += text(x, yTop + 20, "DÒNG CHƠI:", 12.5, "#475569", { bold: true });
  x += tw("DÒNG CHƠI:", 12.5, true) + 12;
  chips.forEach((c, i) => {
    const cw = tw(c.label, 13.5, true) + 30;
    s += `<rect x="${r1(x)}" y="${yTop}" width="${r1(cw)}" height="${h}" rx="15" fill="${c.color}"/>\n`;
    s += text(x + cw / 2, yTop + 19.8, c.label, 13.5, "#ffffff", { bold: true, anchor: "middle" });
    x += cw;
    if (i < chips.length - 1) {
      s += text(x + 9, yTop + 20.5, "→", 16, "#94a3b8", { bold: true });
      x += 32;
    }
  });
  s += `</g>\n`;
  return s;
}

/* ---------- Cột (chặng) ---------- */
export function layoutColumn(col, x, y) {
  const hdrLines = wrapFlow(col.header, HDR_FONT, true, col.w - 16 - 32);
  const headerH = Math.max(HEADER_H, hdrLines.length * 26 + 28);
  let cy = y + 8 + headerH + 16;
  const cards = [];
  for (const card of col.cards) {
    const plan = planCard(card, col);
    cards.push({ card, plan, x: x + 16, y: cy, h: plan.h });
    cy += plan.h + CARD_GAP;
  }
  const h = (cy - CARD_GAP + 18) - y;
  return { col, x, y, w: col.w, h, headerH, headerX: x + 8, headerY: y + 8, headerW: col.w - 16, cards };
}

function renderGap(col, L, i, cur, next) {
  const spec = (col.gaps && col.gaps[i]) || { type: "arrow" };
  const y1 = cur.y + cur.h;
  const mid = y1 + CARD_GAP / 2;
  const cx = L.x + L.w / 2;
  let s = "";
  if (spec.type === "none") return s;
  if (spec.type === "parallel") {
    const label = spec.label || "SONG SONG – làm cả hai nhánh";
    const half = tw(label, 12.5, true) / 2;
    s += `<g class="nhanh-song-song">\n`;
    // nét đứt 2 bên (bỏ qua nếu chạm mép panel) – không bao giờ đè lên chữ
    for (const side of [-1, 1]) {
      const x1 = cx + side * (half + 12), x2 = cx + side * (half + 34);
      if (Math.min(x1, x2) > L.x + 10 && Math.max(x1, x2) < L.x + L.w - 10) {
        s += `<line x1="${r1(x1)}" y1="${r1(mid)}" x2="${r1(x2)}" y2="${r1(mid)}" stroke="${col.color}" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="3 4"/>\n`;
      }
    }
    s += text(cx, mid + 4.4, label, 12.5, col.dark, { bold: true, anchor: "middle" });
    s += `</g>\n`;
    return s;
  }
  // mũi tên xuống
  s += `<g class="mui-ten-noi-bo">\n`;
  s += `<line x1="${r1(cx)}" y1="${r1(y1 + 4)}" x2="${r1(cx)}" y2="${r1(y1 + CARD_GAP - 5)}" stroke="${col.color}" stroke-width="2" marker-end="url(#arr-col)"/>\n`;
  if (spec.label) {
    s += text(cx + 12, mid + 4.4, spec.label, 12.5, col.dark, { bold: true });
  }
  s += `</g>\n`;
  return s;
}

export function renderColumn(L) {
  const { col, x, y, w, h } = L;
  let s = `<g id="col-${col.id}">\n`;
  s += `<rect x="${r1(x)}" y="${r1(y)}" width="${w}" height="${r1(h)}" rx="20" fill="${col.tint}" stroke="${col.light}" stroke-width="1.5"/>\n`;
  s += renderHeader(col, L.headerX, L.headerY, L.headerW, L.headerH);
  L.cards.forEach((c, i) => {
    s += renderCard(c.card, col, c.x, c.y, c.plan);
    if (i < L.cards.length - 1) s += renderGap(col, L, i, c, L.cards[i + 1]);
  });
  s += `</g>\n`;
  return s;
}

/* ---------- Ghi chú / chú giải (cột trái hàng 3) ---------- */
export function renderLegend(card, col, x, y) {
  const plan = planCard(card, col);
  const panelH = plan.h + 16;
  let s = `<g id="ghi-chu">\n`;
  s += `<rect x="${r1(x)}" y="${r1(y)}" width="${col.w}" height="${r1(panelH)}" rx="20" fill="${col.tint}" stroke="${col.light}" stroke-width="1.5"/>\n`;
  s += renderCard(card, col, x + 16, y + 8, plan) + `\n`;
  s += `</g>\n`;
  return { svg: s, h: panelH };
}

/* ---------- Liên kết giữa các chặng ---------- */
export function renderConnectors(L1, L2, L3, L4, L5, row1Bottom) {
  const midOf = (L) => L.y + 8 + L.headerH / 2;
  let s = `<g id="lien-ket-giua-cac-chang">\n`;
  // 1 → 2
  {
    const y = midOf(L1);
    const xa = L1.x + L1.w + 4, xb = L2.x - 4;
    s += `<path d="M ${r1(xa)} ${r1(y)} L ${r1(xb)} ${r1(y)}" fill="none" stroke="${ARROW}" stroke-width="2.6" marker-end="url(#arr-big)"/>\n`;
    s += text((xa + xb) / 2, y - 10, "xong Chặng 1", 12.5, "#475569", { bold: true, anchor: "middle" });
  }
  // 2 → 3 (khuỷu: xuống – sang trái – xuống)
  {
    const xa = L2.x + L2.w / 2;
    const ys = L2.y + L2.h + 4;
    // đi hết xuống đáy hàng 1 rồi mới rẽ trái, tránh đè lên cột Chặng 1
    const midY = row1Bottom + ROW_GAP / 2;
    const xb = L3.x + L3.w / 2;
    const ye = L3.y - 4;
    const r = 16;
    const d = `M ${r1(xa)} ${r1(ys)} L ${r1(xa)} ${r1(midY - r)} Q ${r1(xa)} ${r1(midY)} ${r1(xa - r)} ${r1(midY)} `
      + `L ${r1(xb + r)} ${r1(midY)} Q ${r1(xb)} ${r1(midY)} ${r1(xb)} ${r1(midY + r)} L ${r1(xb)} ${r1(ye)}`;
    s += `<path d="${d}" fill="none" stroke="${ARROW}" stroke-width="2.6" marker-end="url(#arr-big)"/>\n`;
    s += text((xa + xb) / 2, midY - 12, "Sang Chặng 3 · mang baseline sinh hiệu (dùng để so sánh ở bước 19)", 13, "#334155", { bold: true, anchor: "middle" });
  }
  // 3 → 4
  {
    const y = midOf(L3);
    const xa = L3.x + L3.w + 4, xb = L4.x - 4;
    s += `<path d="M ${r1(xa)} ${r1(y)} L ${r1(xb)} ${r1(y)}" fill="none" stroke="${ARROW}" stroke-width="2.6" marker-end="url(#arr-big)"/>\n`;
    s += text((xa + xb) / 2, y - 10, "đủ dụng cụ", 12.5, "#475569", { bold: true, anchor: "middle" });
  }
  // 4 → 5 (thẳng đứng)
  {
    const x = L4.x + L4.w / 2;
    const ys = L4.y + L4.h + 4, ye = L5.y - 4;
    const midY = (ys + ye) / 2;
    s += `<path d="M ${r1(x)} ${r1(ys)} L ${r1(x)} ${r1(ye)}" fill="none" stroke="${ARROW}" stroke-width="2.6" marker-end="url(#arr-big)"/>\n`;
    s += text(x + 12, midY + 4.5, "Tổng kết hành trình → tính điểm, xếp trạng thái", 13, "#334155", { bold: true });
  }
  s += `</g>\n`;
  return s;
}

/* ---------- defs + khung nền + chân trang ---------- */
export function renderDefs() {
  return `<defs>\n`
    + `<marker id="arr-big" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 Z" fill="${ARROW}"/></marker>\n`
    + `<marker id="arr-col" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 Z" fill="#94a3b8"/></marker>\n`
    + `</defs>\n`;
}

export function renderFooter(H, outName) {
  return `<g id="chan-trang">\n`
    + text(W / 2, H - 18, `NPSim v0.3 · Sơ đồ phân nhánh Bảng kiểm Truyền máu · tệp ${outName} · sinh tự động bởi tools/gen_truyenmau_flow_svg.mjs`, 12, "#94a3b8", { anchor: "middle" })
    + `\n</g>\n`;
}
