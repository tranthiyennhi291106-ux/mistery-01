// Sinh sơ đồ phân nhánh SVG cho Bảng kiểm Truyền máu (NPSim v0.3)
// Cách dùng:  node tools/gen_truyenmau_flow_svg.mjs [duong_dan_svg_ra]
// Muốn sửa chữ: sửa tools/content_a.mjs / tools/content_b.mjs rồi chạy lại,
// hoặc mở thẳng file .svg bằng Notepad / VS Code / Inkscape để sửa từng <text>.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { colsA } from "./content_a.mjs";
import { colsB } from "./content_b.mjs";
import {
  W, M, GAP_X, ROW_GAP, layoutColumn, renderColumn, renderTitle,
  renderConnectors, renderDefs, renderFooter, renderLegend,
} from "./flow_layout.mjs";
import { esc, r1 } from "./svg_kit.mjs";

const OUT = process.argv[2] || fileURLToPath(new URL("../docs/NPSim_BK_TruyenMau_Flow_v0.3.svg", import.meta.url));
const OUT_NAME = path.basename(OUT);

/* ---------- 1. Gắn nhãn liên kết giữa các thẻ trong từng chặng ---------- */
const GAPS = {
  p1: [
    { type: "arrow", label: "đủ định danh → kiểm tra lần 1" },
    { type: "arrow", label: "RẼ NHÁNH A / B · hai test độc lập" },
    { type: "parallel", label: "SONG SONG – phải làm cả Nhánh A và Nhánh B" },
    { type: "arrow", label: "GỘP LẠI → điền Phiếu 5 đúng" },
    { type: "arrow", label: "đủ bằng chứng → qua cổng an toàn" },
  ],
  p2: [
    { type: "arrow", label: "lưu baseline → so sánh bước 19" },
    { type: "arrow", label: "nếu giá trị bất thường" },
    { type: "none" },
  ],
  p3: [
    { type: "arrow", label: "rẽ nhánh: 2 vùng dụng cụ" },
    { type: "parallel", label: "SONG SONG – làm cả 2 vùng (3.2 trong khăn và 3.3 ngoài khăn)" },
    { type: "arrow", label: "gộp lại → kiểm tra lần 2 & hệ quả" },
  ],
  p4: [
    { type: "none" },
    { type: "arrow", label: "đủ bước 1–2 → chuẩn bị túi máu & dây truyền" },
    { type: "arrow", label: "đủ bước 3–8 → đưa kim, cố định, bắt đầu truyền" },
    { type: "arrow", label: "kim đã cố định an toàn → theo dõi" },
    { type: "arrow", label: "theo dõi xong → hoàn tất, ghi hồ sơ" },
  ],
  p5: [{ type: "none" }, { type: "none" }, { type: "none" }, { type: "none" }],
};

/* ---------- 2. Chú giải / hướng dẫn sửa file ---------- */
const legendCard = {
  id: "ghi-chu-noi-dung",
  title: "GHI CHÚ · KÝ HIỆU · CÁCH SỬA FILE",
  items: [
    { t: "strong", text: "Ký hiệu trong sơ đồ" },
    { t: "p", text: "⚠ = ứng viên ĐIỂM LIỆT: làm sai hoặc bỏ sót → RỚT [ĐX – chờ chốt]" },
    { t: "p", text: "★ = mini-game thao tác khi chơi · [vô khuẩn] = bước có rủi ro vô khuẩn, vi phạm → RỚT" },
    { t: "p", text: 'Hai thẻ nối nhau bằng chữ "SONG SONG" (không có mũi tên) = 2 nhánh song song, phải làm cả hai · thẻ viền nét đứt = chưa chốt [HỎI] / [CHỜ]' },
    { t: "p", text: "Mũi tên lớn nối các chặng = trình tự chơi · mũi tên nhỏ trong chặng = trình tự thao tác" },
    { t: "strong", text: "Nhãn nguồn" },
    { t: "p", text: "[PDF] = trích bảng kiểm BK TRUYỀN MÁU -2026 · [BVHV] = theo hướng dẫn BV Hùng Vương (5 đúng, AIDET)" },
    { t: "p", text: "[ĐX] = thiết kế đề xuất của nhóm, chờ chuyên gia điều dưỡng chốt · [HỎI] = cần chị xác nhận · [CHỜ] = đang chờ ảnh / dữ liệu" },
    { t: "strong", text: "Cách xem & sửa" },
    { t: "p", text: "Xem: mở bằng trình duyệt (Edge/Chrome) rồi phóng to. Sửa kéo thả: mở bằng Inkscape / Illustrator / Figma." },
    { t: "p", text: 'Sửa chữ: mở file .svg bằng Notepad / VS Code, tìm dòng <text …>chữ cần sửa</text> và gõ lại. Mỗi thẻ là một khối <g id="p1-c1"> … </g>. Giữ nguyên các dấu ngoặc và dấu " bao quanh.' },
    { t: "note", text: "Hoặc sửa trong tools/content_a.mjs & tools/content_b.mjs rồi chạy lại: node tools/gen_truyenmau_flow_svg.mjs" },
    { t: "warn", text: "Lưu ý: dữ liệu ca bệnh là hư cấu; đây là sản phẩm học tập, không dùng cho quyết định lâm sàng; nội dung cần chuyên gia điều dưỡng thẩm định." },
  ],
};
const legendCol = { id: "ghi-chu", w: 520, color: "#475569", dark: "#1e293b", tint: "#f1f5f9", light: "#cbd5e1", header: "", cards: [] };

/* ---------- 3. Bố cục 3 hàng ---------- */
const chips = [
  { label: "1 · Nhận định & 5 đúng", color: colsA[0].color },
  { label: "2 · Sinh hiệu", color: colsA[1].color },
  { label: "3 · Soạn mâm dụng cụ", color: colsB[0].color },
  { label: "4 · Kỹ thuật 23 bước", color: colsB[1].color },
  { label: "5 · Kết quả & điểm", color: colsB[2].color },
];

const colP1 = { ...colsA[0], gaps: GAPS.p1 };
const colP2 = { ...colsA[1], gaps: GAPS.p2 };
const colP3 = { ...colsB[0], gaps: GAPS.p3 };
const colP4 = { ...colsB[1], gaps: GAPS.p4 };
const colP5 = { ...colsB[2], gaps: GAPS.p5 };

const ROW1_Y = 186;
const X1 = M;                       // 48
const X2 = X1 + colP1.w + GAP_X;    // 804
const X4 = M + colP3.w + GAP_X;     // 664
const X5 = X4;                      // 664

const L1 = layoutColumn(colP1, X1, ROW1_Y);
const L2 = layoutColumn(colP2, X2, ROW1_Y);
const ROW1_BOTTOM = ROW1_Y + Math.max(L1.h, L2.h);
const ROW2_Y = ROW1_BOTTOM + ROW_GAP;
const L3 = layoutColumn(colP3, M, ROW2_Y);
const L4 = layoutColumn(colP4, X4, ROW2_Y);
const ROW3_Y = ROW2_Y + Math.max(L3.h, L4.h) + ROW_GAP;
const L5 = layoutColumn(colP5, X5, ROW3_Y);
const legend = renderLegend(legendCard, legendCol, M, ROW3_Y);
const ROW3_H = Math.max(L5.h, legend.h);
const H = Math.ceil((ROW3_Y + ROW3_H + 46) / 10) * 10;

/* ---------- 4. Ghép SVG ---------- */
const title = "NPSim v0.3 – Bảng kiểm Truyền máu: sơ đồ phân nhánh 5 chặng";
const desc = "Sơ đồ phân nhánh Bảng kiểm Truyền máu (NPSim v0.3): Chặng 1 Nhận định người bệnh & 5 đúng (AIDET, 4 thông tin định danh, kiểm tra phiếu – y lệnh – túi máu, Nhánh A định nhóm máu, Nhánh B phản ứng chéo, phiếu 5 đúng, cổng an toàn); Chặng 2 Sinh hiệu; Chặng 3 Soạn mâm dụng cụ (trong khăn vô khuẩn 5 món, ngoài khăn sạch 13 món); Chặng 4 Kỹ thuật truyền máu 23 bước; Chặng 5 Kết quả, điểm và vô khuẩn. Chữ là <text> để sửa trực tiếp.";

let svg = `<?xml version="1.0" encoding="UTF-8"?>\n`;
svg += `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="'Segoe UI', 'Arial', 'Helvetica Neue', 'Segoe UI Symbol', 'Segoe UI Emoji', sans-serif" role="img" aria-labelledby="svg-title svg-desc">\n`;
svg += `<title id="svg-title">${esc(title)}</title>\n<desc id="svg-desc">${esc(desc)}</desc>\n`;
svg += renderDefs();
svg += `<rect id="nen" x="0" y="0" width="${W}" height="${H}" fill="#f8fafc"/>\n`;
svg += renderTitle(chips);
svg += `<g id="chang-1-nhan-dinh-5-dung">\n${renderColumn(L1)}</g>\n`;
svg += `<g id="chang-2-sinh-hieu">\n${renderColumn(L2)}</g>\n`;
svg += `<g id="chang-3-soan-mam">\n${renderColumn(L3)}</g>\n`;
svg += `<g id="chang-4-ky-thuat-23-buoc">\n${renderColumn(L4)}</g>\n`;
svg += `<g id="chang-5-ket-qua-diem">\n${renderColumn(L5)}</g>\n`;
svg += legend.svg;
svg += renderConnectors(L1, L2, L3, L4, L5, ROW1_BOTTOM);
svg += renderFooter(H, OUT_NAME);
svg += `</svg>\n`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, svg, "utf8");
console.log(`Đã ghi: ${OUT}`);
console.log(`Kích thước: ${W} x ${H} px · ${(Buffer.byteLength(svg, "utf8") / 1024).toFixed(1)} KB`);
console.log(`Cột: p1=${r1(L1.h)} p2=${r1(L2.h)} | p3=${r1(L3.h)} p4=${r1(L4.h)} | p5=${r1(L5.h)} · ghi-chu=${r1(legend.h)}`);
console.log(`Hàng: y1=${ROW1_Y} y2=${ROW2_Y} y3=${ROW3_Y}`);
