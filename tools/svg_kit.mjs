// Bộ dựng thẻ + chữ cho sơ đồ SVG (NPSim) – không phụ thuộc thư viện ngoài

export const esc = (s) => String(s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

export const r1 = (v) => Math.round(v * 10) / 10;

function emWidth(ch) {
  if (ch === " ") return 0.28;
  if ("iljtfrI.,:;!|'`()[]".includes(ch)) return 0.31;
  if ("mw".includes(ch)) return 0.82;
  if ("MW".includes(ch)) return 0.88;
  if (ch >= "0" && ch <= "9") return 0.56;
  if ("+−–=×÷±<>≥≤".includes(ch)) return 0.60;
  if ("→↔".includes(ch)) return 0.95;
  if ("⚠★✗✓".includes(ch)) return 0.95;
  if (ch === "·") return 0.42;
  if (ch === "…") return 0.85;
  if (ch === "½" || ch === "¾") return 0.48;
  if (ch === "°") return 0.38;
  if (ch !== ch.toLowerCase()) return 0.67;
  return 0.53;
}

export function tw(str, size, bold = false) {
  let w = 0;
  for (const ch of String(str)) w += emWidth(ch);
  return w * size * (bold ? 1.05 : 1.0);
}

// Ngắt dòng; các dòng tiếp theo thụt vào `indent`
export function wrapFlow(text, size, bold, maxW, indent = 0) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = "";
  let first = true;
  const limit = () => (first ? maxW : maxW - indent);
  for (const w of words) {
    const cand = cur ? cur + " " + w : w;
    if (tw(cand, size, bold) <= limit() || !cur) cur = cand;
    else { lines.push(cur); cur = w; first = false; }
  }
  if (cur) lines.push(cur);
  return lines;
}

export const STYLES = {
  p:      { size: 15,   color: "#334155", lh: 22, bold: false, italic: false },
  strong: { size: 15,   color: "#0f172a", lh: 22, bold: true,  italic: false },
  bullet: { size: 15,   color: "#334155", lh: 22, bold: false, italic: false, bullet: true },
  note:   { size: 14,   color: "#64748b", lh: 20, bold: false, italic: true },
  warn:   { size: 14.5, color: "#b91c1c", lh: 21, bold: true,  italic: false },
};

const TITLE_SIZE = 17;
const TITLE_LH = 24;
const TABLE_ROW = 27;

// Lập kế hoạch nội dung 1 thẻ: trả về { h, titleLines, ops }
export function planCard(card, col) {
  const cw = col.w - 32;            // bề rộng thẻ
  const contentW = cw - 34;         // trừ đệm trái 18 + phải 16
  let badgeW = 0;
  if (card.badge) badgeW = tw(card.badge.text, 12, true) + 22;
  const titleMaxW = contentW - (badgeW ? badgeW + 14 : 0);
  const titleLines = wrapFlow(card.title, TITLE_SIZE, true, titleMaxW);
  const ops = [];
  let cy = 14;
  for (const ln of titleLines) { ops.push({ kind: "title", y: cy + 18, text: ln }); cy += TITLE_LH; }
  cy += 6;
  card.items.forEach((it, idx) => {
    if (idx > 0) cy += 3;
    if (it.t === "table") {
      const h = TABLE_ROW * (1 + it.rows.length);
      ops.push({ kind: "table", y: cy, h, spec: it });
      cy += h;
      return;
    }
    const st = STYLES[it.t] || STYLES.p;
    let text = it.text;
    if (st.bullet) text = "• " + text;
    const indent = st.bullet ? 16 : (/^(\d+\.\s|→|✗)/.test(text) ? 18 : 0);
    const lines = wrapFlow(text, st.size, st.bold, contentW, indent);
    let first = true;
    for (const ln of lines) {
      ops.push({ kind: "line", x: first ? 0 : indent, y: cy + st.size + 2, text: ln,
        size: st.size, fill: st.color, bold: st.bold, italic: st.italic });
      cy += st.lh;
      first = false;
    }
  });
  return { h: cy + 14, titleLines, ops, badgeW };
}

function textEl(x, y, str, size, fill, bold, italic, extra = "") {
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" fill="${fill}"`
    + (bold ? ` font-weight="700"` : "") + (italic ? ` font-style="italic"` : "")
    + `${extra}>${esc(str)}</text>`;
}

// Vẽ 1 thẻ tại (cardX, cardY)
export function renderCard(card, col, cardX, cardY, plan) {
  const cw = col.w - 32;
  const isCallout = card.callout === true;
  const fill = card.fill || (isCallout ? "#fef2f2" : "#ffffff");
  const stroke = card.stroke || (isCallout ? "#ef4444" : col.light);
  const dark = card.dark || (isCallout ? "#b91c1c" : col.dark);
  const accent = card.accent || (isCallout ? "#ef4444" : col.color);
  let s = `<g id="${card.id}">\n`;
  s += `<rect x="${r1(cardX)}" y="${r1(cardY)}" width="${cw}" height="${r1(plan.h)}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="${card.dashed ? 2 : 1.5}"${card.dashed ? ` stroke-dasharray="7 5"` : ""}/>\n`;
  s += `<rect x="${r1(cardX)}" y="${r1(cardY + 10)}" width="5" height="${r1(plan.h - 20)}" rx="2.5" fill="${accent}"/>\n`;
  const tx = cardX + 18;
  if (card.badge) {
    const bw = plan.badgeW;
    const bx = cardX + cw - 14 - bw;
    const by = cardY + 11;
    s += `<rect x="${r1(bx)}" y="${r1(by)}" width="${r1(bw)}" height="22" rx="11" fill="${card.badge.bg}"/>\n`;
    s += `<text x="${r1(bx + bw / 2)}" y="${r1(by + 15.5)}" font-size="12" font-weight="700" fill="${card.badge.fg}" text-anchor="middle">${esc(card.badge.text)}</text>\n`;
  }
  for (const op of plan.ops) {
    if (op.kind === "title") {
      s += textEl(tx, cardY + op.y, op.text, TITLE_SIZE, dark, true, false) + "\n";
    } else if (op.kind === "line") {
      s += textEl(tx + op.x, cardY + op.y, op.text, op.size, op.fill, op.bold, op.italic) + "\n";
    } else if (op.kind === "table") {
      s += renderTable(op.spec, tx, cardY + op.y, col) + "\n";
    }
  }
  s += `</g>\n`;
  return s;
}

function renderTable(spec, tx, ty, col) {
  const { colW, headers, rows } = spec;
  const totalW = colW.reduce((a, b) => a + b, 0);
  const totalH = TABLE_ROW * (1 + rows.length);
  let s = `<g>\n`;
  s += `<rect x="${r1(tx)}" y="${r1(ty)}" width="${totalW}" height="${totalH}" rx="6" fill="#ffffff" stroke="${col.light}" stroke-width="1.2"/>\n`;
  s += `<rect x="${r1(tx)}" y="${r1(ty)}" width="${totalW}" height="${TABLE_ROW}" rx="6" fill="${col.tint}" stroke="${col.light}" stroke-width="1.2"/>\n`;
  // đường kẻ ngang
  for (let i = 1; i < 1 + rows.length; i++) {
    const ly = ty + i * TABLE_ROW;
    s += `<line x1="${r1(tx)}" y1="${r1(ly)}" x2="${r1(tx + totalW)}" y2="${r1(ly)}" stroke="${col.light}" stroke-width="1"/>\n`;
  }
  // đường kẻ dọc
  let acc = 0;
  for (let c = 1; c < colW.length; c++) {
    acc += colW[c - 1];
    s += `<line x1="${r1(tx + acc)}" y1="${r1(ty)}" x2="${r1(tx + acc)}" y2="${r1(ty + totalH)}" stroke="${col.light}" stroke-width="1"/>\n`;
  }
  // chữ tiêu đề cột
  let x = tx;
  headers.forEach((h, c) => {
    s += textEl(x + 10, ty + 18, h, 13, col.dark, true, false) + "\n";
    x += colW[c];
  });
  // chữ các hàng
  rows.forEach((row, ri) => {
    let cx = tx;
    row.forEach((cell, c) => {
      const isPlus = cell.startsWith("+");
      const isMinus = cell.startsWith("−");
      const fill = isPlus ? "#b91c1c" : isMinus ? "#64748b" : "#0f172a";
      s += textEl(cx + 10, ty + (ri + 1) * TABLE_ROW + 18.5, cell, 14, fill, isPlus || c === 0, false) + "\n";
      cx += colW[c];
    });
  });
  s += `</g>`;
  return s;
}

// Vẽ tiêu đề chặng (header)
export function renderHeader(col, x, y, w, h) {
  const lines = wrapFlow(col.header, 20, true, w - 32);
  const lh = 26;
  const startY = y + (h - lines.length * lh) / 2 + 20;
  let s = `<g id="header-${col.id}">\n`;
  s += `<rect x="${r1(x)}" y="${r1(y)}" width="${w}" height="${h}" rx="14" fill="${col.color}"/>\n`;
  lines.forEach((ln, i) => {
    s += `<text x="${r1(x + w / 2)}" y="${r1(startY + i * lh)}" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">${esc(ln)}</text>\n`;
  });
  s += `</g>\n`;
  return s;
}
