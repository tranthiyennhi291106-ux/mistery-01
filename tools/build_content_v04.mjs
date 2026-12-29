// Build NPSim_Content_TruyenMau_v0.4.json từ v0.3 + triển khai M2/M3 (Chặng 2–4, Chặng 5 – Kết quả).
// Các giá trị [ĐX] cho Chặng 2–4 dùng mặc định khi chưa có Gói 2 (C8, K1–K8, Q3, Q7) & Gói 3 (Q6, Q8–Q10).
// Chạy: node tools/build_content_v04.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const v03 = JSON.parse(fs.readFileSync(path.join(root, 'data', 'NPSim_Content_TruyenMau_v0.3.json'), 'utf8'));
const clone = (x) => JSON.parse(JSON.stringify(x));

// ---------------------------------------------------------------------------
// 0. Giữ nguyên Chặng 1 (M1), phases; cập nhật baseline [ĐX]
// ---------------------------------------------------------------------------
const challenge1 = clone(v03.challenge1);
const phases = clone(v03.phases);
const caseData = clone(v03.caseData);

// --- Vòng 1 (29/12/2026): P1-03, P1-06 tên ĐD tự nhập, P1-07 Rh, caseData ---
caseData.bloodBag.rhAssumed = false;
caseData.bloodBag.note = 'Nhóm A, Rh D+ khớp card test hư cấu 4 giếng (Anti-A +, Anti-B −, Anti-D +, Control −).';
caseData.nurse.note = 'Tên điều dưỡng lấy từ ô nhập P1-06 cho nhãn túi máu và thẻ test P1-07; “Ngô Thị D” là mặc định gợi ý cho các mục trước P1-06 (cover/hồ sơ/AIDET giữ tĩnh).';
Object.assign(caseData.labTest, {
  type: 'Định nhóm máu ABO & Rh tại giường',
  imageAlt: 'Card test nhóm máu hư cấu của Trịnh Văn B – 1984 gồm 4 giếng: Anti-A có ngưng kết, Anti-B không ngưng kết, Anti-D có ngưng kết, Control không ngưng kết',
  methodNote: 'Anti-A (+ ngưng kết), Anti-B (−), Anti-D (+ ngưng kết), Control (−)',
  rhQuestion: 'Kết quả Rh từ giếng Anti-D là gì?',
  rhOptions: [
    { id: 'D+', text: 'Rh D+' },
    { id: 'D-', text: 'Rh D−' }
  ],
  correctRhId: 'D+',
  positiveWells: ['A', 'D'],
  explanation: 'Anti-A có ngưng kết (+), Anti-B không ngưng kết (−), Control (−) → nhóm A. Anti-D có ngưng kết (+) → Rh D+.',
  rhNote: 'Đọc kết hợp ABO + Rh: Anti-D (+) → Rh D+; Anti-D (−) → Rh D−. Kết quả card: Nhóm A, Rh D+.',
  redrawDecision: 'R8a – vẽ card hư cấu; không dùng ảnh gốc có chữ “NG. V. HƯNG – 1942”. Bản 29/12/2026 thêm giếng Anti-D và panel cách đọc Rh D+ / Rh D−.'
});
const p103 = challenge1.steps[2];
p103.questions[5].label = '“Ông có phải ông Trịnh Văn C không ạ?”';
p103.confirmOptions[1].label = 'Trịnh Văn C';
const p106 = challenge1.steps[5];
p106.text = 'Ghi lên túi máu: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện (tự nhập)';
p106.hint = 'Nhãn túi máu cần đủ: họ tên và năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện (nhập tự do, bắt buộc, tối đa 60 ký tự).';
p106.fields[3] = {
  id: 'nurse',
  label: 'Tên điều dưỡng thực hiện',
  type: 'text',
  placeholder: 'VD: Ngô Thị D',
  maxLength: 60,
  validate: { kind: 'required', message: 'Vui lòng nhập tên điều dưỡng thực hiện.' }
};
p106.preview = 'Trịnh Văn B – 1984 · 09:00 · 20 giọt/phút · [tên điều dưỡng]';
p106.yellowRule.message = 'Thông tin ghi lên túi máu còn thiếu hoặc chưa đúng. Cần đủ: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện (không để trống).';
const p107 = challenge1.steps[6];
Object.assign(p107, {
  title: 'Đọc kết quả test nhóm máu ABO & Rh',
  text: 'Đọc kết quả test nhóm máu trên card hư cấu 4 giếng (Anti-A, Anti-B, Anti-D, Control): đọc kết hợp ABO + Rh — đúng pass, sai cờ đỏ',
  goal: 'Quan sát card test 4 giếng (Anti-A +, Anti-B −, Anti-D +, Control −), chọn nhóm máu ABO và kết luận Rh.',
  hint: 'Ngưng kết ở Anti-A (+) và Anti-D (+), không ngưng kết ở Anti-B (−) và Control (−) → nhóm máu nào, Rh gì?',
  explanation: 'Anti-A có ngưng kết (+), Anti-B không ngưng kết (−), Control (−) → nhóm A. Anti-D có ngưng kết (+) → Rh D+.',
  imageAlt: 'Card test nhóm máu hư cấu của Trịnh Văn B – 1984 gồm 4 giếng: Anti-A có ngưng kết, Anti-B không ngưng kết, Anti-D có ngưng kết, Control không ngưng kết',
  rhQuestion: 'Kết quả Rh từ giếng Anti-D là gì?',
  rhOptions: [
    { id: 'D+', text: 'Rh D+' },
    { id: 'D-', text: 'Rh D−' }
  ],
  correctRhId: 'D+',
  rhNote: 'Đọc kết hợp ABO + Rh: Anti-D (+) → Rh D+; Anti-D (−) → Rh D−. Kết quả card: Nhóm A, Rh D+.'
});
p107.labels.needChoice = 'Hãy chọn 1 trong 4 đáp án nhóm máu.';
p107.labels.needRh = 'Hãy chọn kết quả Rh (Anti-D).';
p107.redRules.R07 = 'Bạn chọn sai kết quả test nhóm máu ({chosen}). Card test cho thấy Anti-A (+ ngưng kết), Anti-B (−), Anti-D (+ ngưng kết), Control (−) → kết quả đúng là Nhóm A, Rh D+.';
challenge1.evidence[6].lines = [
  'Anti-A (+ ngưng kết) · Anti-B (−)',
  'Anti-D (+ ngưng kết) · Control (−)',
  'Kết luận: nhóm A · Rh D+'
];

const vitals = {
  status: '[ĐX] mặc định M2 – chờ Gói 2 (C8, K1–K8) xác nhận',
  baseline: {
    bloodPressure: '110/70',
    systolic: 110,
    diastolic: 70,
    pulse: 86,
    temperature: 37.0,
    temperatureText: '37,0',
    note: '[ĐX] Baseline cố định cho ca hư cấu Trịnh Văn B – đo 1 lần ở Chặng 2 và dùng lại để so sánh ở T02/T19 (chờ Q7).'
  },
  thresholds: {
    bloodPressure: {
      label: 'Huyết áp', unit: 'mmHg',
      minSys: 90, maxSys: 140, minDia: 60, maxDia: 90,
      normalText: '90/60 – 140/90 mmHg'
    },
    pulse: { label: 'Mạch', unit: 'lần/phút', min: 60, max: 100, normalText: '60–100 lần/phút' },
    temperature: { label: 'Nhiệt độ', unit: '°C', min: 36.5, max: 37.5, normalText: '36,5–37,5 °C' }
  },
  compareNote: '[ĐX] Ngưỡng bình thường tham khảo, chờ Gói 2 (K1–K8) chốt. Giá trị bất thường sẽ kích hoạt tình huống bất thường (chưa bổ sung).',
  measureOnce: '[ĐX] Q7: đo 1 lần ở Chặng 2; T02 xác nhận lại baseline thay vì đo lại 3 lần.'
};
caseData.baselineVitals = {
  placeholder: false,
  status: '[ĐX] chờ Gói 2 (C8) xác nhận',
  bloodPressure: '110/70 mmHg',
  pulse: '86 lần/phút',
  temperature: '37,0 °C',
  systolic: 110, diastolic: 70, pulseValue: 86, temperatureValue: 37.0,
  normalRanges: 'HA 90/60–140/90 mmHg · Mạch 60–100 lần/phút · Nhiệt độ 36,5–37,5 °C',
  note: '[ĐX] Sinh hiệu baseline ca Trịnh Văn B – chờ Gói 2 (C8) xác nhận.'
};
delete caseData.baselineVitals.respiratoryRate;
delete caseData.baselineVitals.spo2;

// ---------------------------------------------------------------------------
// 1. Danh mục cờ v0.4: giữ 11 cờ Chặng 1 + thêm 28 cờ Chặng 2–4 = 39 cờ
// ---------------------------------------------------------------------------
const flagCatalog = clone(v03.flagCatalog);

const newFlags = [
  // --- Chặng 2: sinh hiệu (vàng) ---
  { id: 'Y05', kind: 'yellow', stepId: 'P2-01', short: 'Đo huyết áp sai kỹ thuật', message: 'Đo huyết áp sai kỹ thuật (tư thế, quấn băng, vị trí ống nghe, bơm/xả hoặc đọc số).', fixHint: 'Thực hiện lại kỹ thuật đo huyết áp đúng: tư thế, băng quấn, vị trí ống nghe, bơm/xả chậm, đọc số.' },
  { id: 'Y06', kind: 'yellow', stepId: 'P2-02', short: 'Đếm mạch sai', message: 'Đếm mạch sai vị trí hoặc ghi kết quả không đúng (đếm 30 giây × 2).', fixHint: 'Đếm lại mạch tại động mạch quay trong 30 giây rồi nhân 2: 43 nhịp → 86 lần/phút.' },
  { id: 'Y07', kind: 'yellow', stepId: 'P2-03', short: 'Đo nhiệt độ sai', message: 'Đo nhiệt độ sai kỹ thuật hoặc đọc/ghi sai kết quả.', fixHint: 'Đặt nhiệt kế đúng vị trí, chờ đủ thời gian và đọc 37,0 °C.' },
  { id: 'Y08', kind: 'yellow', stepId: 'P2-05', short: 'Ghi sinh hiệu thiếu/sai', message: 'Ghi sinh hiệu thiếu hoặc sai so với giá trị đã đo (HA 110/70 mmHg, mạch 86 lần/phút, nhiệt độ 37,0 °C).', fixHint: 'Ghi đủ 3 giá trị đã đo và so với ngưỡng bình thường [ĐX] trước khi lưu baseline.' },
  // --- Chặng 3: vô khuẩn (đỏ) ---
  { id: 'R08', kind: 'red', stepId: 'P3-01', short: 'Bỏ khẩu trang/rửa tay khi soạn mâm', message: 'Bỏ qua mang khẩu trang, rửa tay trước khi soạn mâm dụng cụ vô khuẩn (vi phạm vô khuẩn).' },
  // --- Chặng 4: vàng ---
  { id: 'Y09', kind: 'yellow', stepId: 'T02', short: 'Bỏ xác nhận sinh hiệu baseline', message: 'Không xác nhận lại sinh hiệu baseline từ Chặng 2 trước khi tiếp tục truyền máu.', fixHint: 'Đối chiếu và xác nhận baseline Chặng 2 (HA 110/70, mạch 86, nhiệt 37,0 °C).' },
  { id: 'Y10', kind: 'yellow', stepId: 'T03', short: 'Chọn vị trí tiêm sai', message: 'Chọn vị trí tiêm không phù hợp (mạch nhỏ, gần khớp hoặc ngoằn ngoèo) thay vì tĩnh mạch to, rõ, ít di động.', fixHint: 'Chọn tĩnh mạch to, rõ, ít di động ở cẳng tay.' },
  { id: 'Y11', kind: 'yellow', stepId: 'T04', short: 'Không lắc/lắc quá mạnh túi máu', message: 'Không lắc đều hoặc lắc quá mạnh túi máu (nguy cơ vỡ hồng cầu).', fixHint: 'Lắc nhẹ nhàng túi máu 3 lần trước khi cắm dây.' },
  { id: 'Y12', kind: 'yellow', stepId: 'T06', short: 'Bầu đếm giọt ngoài ½–2/3', message: 'Cho máu vào bầu đếm giọt quá ít (< ½) hoặc quá đầy (> ⅔).', fixHint: 'Điều chỉnh mức máu trong bầu đếm giọt trong khoảng ½ đến ⅔.' },
  { id: 'Y13', kind: 'yellow', stepId: 'T08', short: 'Không lót giấy tay', message: 'Không lót giấy tay dưới vùng tiêm trước khi sát khuẩn/đâm kim.', fixHint: 'Lót giấy lót tay dưới vùng tiêm (gối kê tay nếu cần).' },
  { id: 'Y14', kind: 'yellow', stepId: 'T10', short: 'Garrot ngoài 10–15 cm', message: 'Buộc garrot quá gần (< 10 cm) hoặc quá xa (> 15 cm) so với nơi tiêm.', fixHint: 'Điều chỉnh garrot cách nơi tiêm 10–15 cm.' },
  { id: 'Y15', kind: 'yellow', stepId: 'T14', short: 'Tháo garrot trước khi kiểm tra máu về', message: 'Tháo garrot trước khi lùi nòng và kiểm tra máu trở về trong bơm tiêm.', fixHint: 'Lùi nòng → quan sát máu trở về → rồi mới tháo garrot.' },
  { id: 'Y16', kind: 'yellow', stepId: 'T16', short: 'Mở khóa quá nhanh', message: 'Mở khóa dây truyền quá nhanh thay vì mở từ từ cho máu chảy chậm và quan sát.', fixHint: 'Mở khóa từ từ, cho máu chảy chậm và quan sát giọt.' },
  { id: 'Y17', kind: 'yellow', stepId: 'T18', short: 'Quên/sai tháo găng', message: 'Quên tháo găng hoặc tháo găng sai kỹ thuật sau khi hoàn tất thủ thuật.', fixHint: 'Tháo găng đúng kỹ thuật (mặt ngoài chạm mặt ngoài, lộn trong ra ngoài) và bỏ vào túi rác y tế.' },
  { id: 'Y18', kind: 'yellow', stepId: 'T20', short: 'Tốc độ giọt sai y lệnh', message: 'Điều chỉnh tốc độ giọt không khớp y lệnh (20 giọt/phút [ĐX]).', fixHint: 'Đặt tốc độ 20 giọt/phút theo y lệnh.' },
  { id: 'Y19', kind: 'yellow', stepId: 'T21', short: 'Dặn dò thiếu/bỏ qua', message: 'Không dặn dò hoặc dặn dò thiếu những điều cần thiết cho người bệnh.', fixHint: 'Dặn đủ: báo nhân viên khi có dấu hiệu bất thường, không tự chỉnh tốc độ/dây, giữ tay nơi truyền.' },
  { id: 'Y20', kind: 'yellow', stepId: 'T22', short: 'Không báo xong/hỗ trợ tiện nghi', message: 'Không báo cho người bệnh biết việc đã xong hoặc không hỗ trợ người bệnh được thoải mái.', fixHint: 'Báo việc đã xong và hỗ trợ tư thế thoải mái cho người bệnh.' },
  // --- Chặng 4: đỏ ---
  { id: 'R09', kind: 'red', stepId: 'T01', short: 'Kiểm tra lần 3 thiếu thông tin/không giải thích', message: 'Kiểm tra lần 3 tại giường chưa đủ: thiếu thông tin định danh hoặc không giải thích việc sắp làm (nguy cơ sai người bệnh).' },
  { id: 'R10', kind: 'red', stepId: 'T05', short: 'Chạm đầu nối khi cắm dây vào túi', message: 'Chạm tay vào đầu nối dây truyền khi cắm vào túi máu (vi phạm vô khuẩn).' },
  { id: 'R11', kind: 'red', stepId: 'T07', short: 'Đuổi khí sai thứ tự/để đầu dây hở', message: 'Đuổi khí sai thứ tự, để đầu dây hở hoặc chạm bề mặt ngoài (vi phạm vô khuẩn).' },
  { id: 'R12', kind: 'red', stepId: 'T09', short: 'Mang găng trước khi sát khuẩn tay', message: 'Mang găng tay trước rồi mới sát khuẩn tay (vi phạm vô khuẩn).' },
  { id: 'R13', kind: 'red', stepId: 'T11', short: 'Sát khuẩn vùng tiêm < 5 cm/sai kỹ thuật', message: 'Sát khuẩn vùng tiêm < 5 cm, xoay ngược hoặc chạm lại vùng đã sát khuẩn (vi phạm vô khuẩn).' },
  { id: 'R14', kind: 'red', stepId: 'T12', short: 'Chạm thân kim khi gắn bơm tiêm', message: 'Chạm vào thân kim khi gắn kim truyền máu vào bơm tiêm (vi phạm vô khuẩn).' },
  { id: 'R15', kind: 'red', stepId: 'T13', short: 'Đâm kim sai góc/độ sâu/kỹ thuật', message: 'Đâm kim sai kỹ thuật: góc ngoài 30–40°, không căng da, mặt vát sai hướng hoặc không luồn kim 2/3 chiều dài.' },
  { id: 'R16', kind: 'red', stepId: 'T15', short: 'Chạm đầu nối/thân kim khi lắp dây', message: 'Chạm đầu nối hoặc thân kim khi tháo bơm tiêm, lắp dây truyền máu (vi phạm vô khuẩn).' },
  { id: 'R17', kind: 'red', stepId: 'T19', short: 'Bỏ qua theo dõi 15 phút đầu', message: 'Bỏ qua theo dõi người bệnh trong 15 phút đầu (hoặc không làm phản ứng sinh vật Oehlecker) – nguy cơ bỏ sót phản ứng truyền máu.' },
  { id: 'R18', kind: 'red', stepId: 'T17', short: 'Che hở kim/gạc không vô khuẩn', message: 'Cố định kim sai: che hở kim, dùng gạc không vô khuẩn hoặc không cố định dây truyền an toàn (vi phạm vô khuẩn).' },
  { id: 'R19', kind: 'red', stepId: 'T23', short: 'Bỏ kim sai hộp/ghi hồ sơ thiếu-sai', message: 'Thu dọn, phân loại rác sai (kim không vào hộp vật sắc nhọn), không rửa tay hoặc ghi phiếu theo dõi thiếu/sai.' }
];
newFlags.forEach((f) => flagCatalog.push(f));
const fR07 = flagCatalog.find((f) => f.id === 'R07');
if (fR07) fR07.message = 'Chọn sai kết quả test nhóm máu ABO hoặc Rh (card 4 giếng: Anti-A +, Anti-B −, Anti-D +, Control − → Nhóm A, Rh D+).';
const fY07 = flagCatalog.find((f) => f.id === 'Y07');
if (fY07) fY07.fixHint = 'Đặt nhiệt kế đúng vị trí, giữ đủ 2 phút và đọc 37,0 °C.';

// ---------------------------------------------------------------------------
// 2. Chấm điểm v0.4 [ĐX]: P1 8 + P2 4 + P3 18 + P4 23 = 53
// ---------------------------------------------------------------------------
const scoring = clone(v03.scoring);
scoring.maxPointsP2 = 4;
scoring.maxPointsP3 = 18;
scoring.maxPointsP4 = 23;
scoring.maxPointsTotal = 53;
scoring.breakdown = [
  { id: 'P1', label: 'Chặng 1 – Nhận định & 5 đúng', maxPoints: 8, rule: '8 bước × 1 điểm [ĐX]; trừ 1 điểm/cờ vàng.' },
  { id: 'P2', label: 'Chặng 2 – Sinh hiệu', maxPoints: 4, rule: 'P2-01, P2-02, P2-03, P2-05 × 1 điểm; P2-04 tùy chọn 0 điểm [ĐX].' },
  { id: 'P3', label: 'Chặng 3 – Soạn mâm dụng cụ', maxPoints: 18, rule: '17 dụng cụ thật × 1 điểm + 1 điểm vệ sinh (khẩu trang, rửa tay) [ĐX]; thiếu dụng cụ → 0 điểm dụng cụ đó (trừ động).' },
  { id: 'P4', label: 'Chặng 4 – Kỹ thuật truyền máu', maxPoints: 23, rule: '23 bước × 1 điểm [ĐX]; cờ đỏ không trừ điểm nhưng cuối màn RỚT.' }
];
scoring.scoreFormula = 'score = max(0, maxPoints − Σ cờ vàng − số dụng cụ thiếu trong mâm); ratio = score / maxPoints. P3 chỉ trừ dụng cụ thiếu sau khi đã chốt mâm (P3-03).';
scoring.notes = [
  'Cờ vàng: đã sửa → bỏ cờ, ghi −1 điểm; chưa sửa → giữ cờ, cuối màn vẫn −1 điểm/cờ.',
  'Cờ đỏ: cảnh báo nêu lỗi cụ thể, không trừ điểm, không có cơ hội sửa, cuối màn có ≥1 cờ đỏ → RỚT.',
  'Thiếu dụng cụ trong mâm: 0 điểm cho dụng cụ đó (trừ động khi chốt mâm) + chặn bước Chặng 4 cần dụng cụ; quay lại Chặng 3 lấy bổ sung.',
  '[ĐX] Tổng điểm tối đa 53 (8+4+18+23) → ngưỡng 80% = 42,4 điểm: 10 cờ vàng còn 43/53 (81,1%) ĐẠT; 11 cờ vàng còn 42/53 (79,2%) RỚT. Chờ chủ dự án cân chỉnh khi chơi thử (TUNE-1, C1–C5).',
  'Mục tùy chọn: P2-04 không tính điểm/không trừ điểm [ĐX]; T21 vẫn tính 1 điểm trong 23 bước, bỏ qua → cờ vàng Y19 [ĐX]; D10 gối kê tay vẫn tính 1 điểm dụng cụ nhưng không chặn bước T08 [ĐX].',
  'Số liệu (1 điểm/mục, −1/cờ vàng, 80%, tổng 53 điểm) là [ĐX] tạm tính – xem NPSim_QuyTac_CoVaChamDiem_v0.1.md §7.'
];
scoring.placeholder = false;
scoring.status = '[ĐX] mặc định M2/M3 – chờ chủ dự án cân chỉnh khi chơi thử';

// ---------------------------------------------------------------------------
// 3. Mâm dụng cụ Chặng 3: 17 dụng cụ thật + 6 đồ nhiễu [ĐX]
//    4 vùng kéo-thả; bỏ D12 (bồn hạt đậu là thiết bị có sẵn); D08 đeo sẵn trên tay
// ---------------------------------------------------------------------------
const tray = clone(v03.tray);
tray.status = '[ĐX] – danh mục PDF đã bỏ D12 bồn hạt đậu theo xác nhận 29/12/2026; phân 4 vùng Chặng 3 + D08 đeo sẵn trên tay, vẫn tính 1 điểm.';
tray.zones = [
  { id: 'trong-mam', label: 'Trong mâm (vô khuẩn)', hint: '4 dụng cụ vô khuẩn (D01–D04)' },
  { id: 'ngoai-mam', label: 'Ngoài mâm (trên xe)', hint: '8 dụng cụ sạch (D05, D06, D09–D11, D13, D14, D16)' },
  { id: 'ngoai-xe', label: 'Ngoài xe', hint: 'D07 máy đo HA + cây đo nhiệt độ · D15 trụ treo · D17 hộp vật sắc nhọn · D18 túi rác' },
  { id: 'do-nhieu', label: 'Đồ nhiễu (không lấy)', hint: '6 món không thuộc bảng kiểm (X01–X06)' }
];
tray.misplacePolicy = '[ĐX] Đặt sai vùng: cảnh báo, không trừ điểm, không ghi cờ – trả thẻ về kệ để xếp lại. Đồ nhiễu phải được kéo/chọn vào vùng “Đồ nhiễu (không lấy)” – không tự động loại khi thả vùng khác.';
tray.scoringPolicy = '[ĐX] Đúng dụng cụ, đúng vùng, đủ số lượng → +1 điểm/dụng cụ; D08 đồng hồ kim giây đeo sẵn trên tay điều dưỡng (auto, +1 điểm); thiếu dụng cụ → 0 điểm dụng cụ đó + chặn bước dùng dụng cụ; đồ nhiễu vào vùng “Đồ nhiễu” → 0 điểm; D14 băng keo cần đủ 3 miếng.';
tray.distractorPolicy = '[ĐX] Đồ nhiễu (X01–X06) chỉ được xếp vào vùng “Đồ nhiễu (không lấy)”: thả/chọn sai vùng sẽ bị cảnh báo và trả về kệ, không tự động loại.';
const trayIcons = {
  D01: 'gauze', D02: 'syringe', D03: 'cotton', D04: 'tubing', D05: 'forceps',
  D06: 'kit', D07: 'bp', D08: 'clock', D09: 'tourniquet', D10: 'pillow', D11: 'paper',
  D13: 'glove', D14: 'tape', D15: 'pole', D16: 'handrub', D17: 'sharps', D18: 'trash'
};
const trayZones = {
  D01: 'trong-mam', D02: 'trong-mam', D03: 'trong-mam', D04: 'trong-mam',
  D05: 'ngoai-mam', D06: 'ngoai-mam', D07: 'ngoai-xe', D08: 'tren-tay',
  D09: 'ngoai-mam', D10: 'ngoai-mam', D11: 'ngoai-mam', D13: 'ngoai-mam',
  D14: 'ngoai-mam', D15: 'ngoai-xe', D16: 'ngoai-mam', D17: 'ngoai-xe', D18: 'ngoai-xe'
};
const trayPickStep = {
  P3_02: ['D01', 'D02', 'D03', 'D04', 'D05']
};
tray.items = tray.items.filter((it) => it.id !== 'D12');
tray.items.forEach((it) => {
  it.zone = trayZones[it.id] || it.zone;
  it.icon = trayIcons[it.id] || 'tool';
  delete it.image;
  it.sourceStatus = 'PDF BK-1 bước 4–5';
  if (it.id === 'D08') {
    it.carried = true;
    it.auto = true;
    it.note = 'Đeo sẵn trên tay điều dưỡng – không cần lấy trong mâm/xe; vẫn tính 1 điểm dụng cụ. Vùng “tren-tay” là vùng ảo ngoài tray.zones (carried/auto).';
  }
  if (!it.carried) it.pickStep = trayPickStep.P3_02.includes(it.id) ? 'P3-02' : 'P3-03';
  if (it.id === 'D10') { it.optional = true; it.note = 'Mục tùy chọn “nếu cần”: vẫn tính 1 điểm dụng cụ nhưng không chặn T08 [ĐX] – chờ Gói 3 (Q8/T3).'; }
  if (it.id === 'D14') { it.note = 'Cần kéo/chọn 3 lần (đủ 3 miếng) mới tính là đã lấy (minQty = 3).'; }
  if (it.id === 'D18') { it.note = '[ĐX] Q8: dùng 1 túi gộp rác y tế/sinh hoạt; chờ chủ dự án chốt 1 hay 2 túi.'; }
});
const distractors = [
  { id: 'X01', text: 'Túi chườm nóng', icon: 'heat', note: 'Đồ nhiễu hư cấu – không thuộc danh mục soạn mâm truyền máu [ĐX].' },
  { id: 'X02', text: 'Khăn mặt của người bệnh', icon: 'towel', note: 'Đồ nhiễu hư cấu – không thuộc danh mục soạn mâm truyền máu [ĐX].' },
  { id: 'X03', text: 'Chai Glucose 5% 500 ml', icon: 'bottle', note: 'Đồ nhiễu hư cấu – không thuộc y lệnh truyền máu [ĐX].' },
  { id: 'X04', text: 'Ống hút đờm', icon: 'suction', note: 'Đồ nhiễu hư cấu – không thuộc danh mục soạn mâm truyền máu [ĐX].' },
  { id: 'X05', text: 'Bộ dây truyền dịch thường', icon: 'tubingAlt', note: 'Đồ nhiễu hư cấu – không phải bộ dây truyền máu có bầu lọc [ĐX].' },
  { id: 'X06', text: 'Băng cuộn vải', icon: 'bandage', note: 'Đồ nhiễu hư cấu – không thuộc danh mục soạn mâm truyền máu [ĐX].' }
];
distractors.forEach((d) => {
  tray.items.push({
    id: d.id, text: d.text, zone: 'do-nhieu', minQty: 1, points: 0,
    distractor: true, icon: d.icon, note: d.note, sourceStatus: '[ĐX] đồ nhiễu M2', pickStep: 'P3-03'
  });
});
tray.counts = { real: 17, aseptic: 4, clean: 8, outsideCart: 4, carried: 1, distractors: 6, total: 23, minQtyNotes: 'D14 cần 3 miếng; D10 tùy chọn [ĐX]; D08 đeo sẵn (auto)' };

// ---------------------------------------------------------------------------
// 4. CHẶNG 2 – Sinh hiệu (P2-01..P2-05) [ĐX] chờ Gói 2
// ---------------------------------------------------------------------------
const challenge2 = {
  phaseId: 'P2',
  title: 'Sinh hiệu',
  subtitle: 'Đo huyết áp · đếm mạch · đo nhiệt độ · ghi sinh hiệu & so ngưỡng',
  briefing: {
    heading: 'Chặng 2 – Lấy sinh hiệu',
    intro: 'Bạn đo huyết áp, đếm mạch và đo nhiệt độ cho ông Trịnh Văn B, ghi các giá trị vào bảng sinh hiệu, so với ngưỡng bình thường [ĐX] rồi lưu làm baseline cho theo dõi ở Chặng 4. Mục hỏi và hỗ trợ tiểu tiện (nếu được) là tùy chọn, không trừ điểm [ĐX].',
    facts: [
      { label: 'Người bệnh', value: 'Trịnh Văn B · Nam · 12/03/1984 · BN-0003' },
      { label: 'Dụng cụ tại khoa', value: 'Máy đo huyết áp, cây đo nhiệt độ (D07) · Đồng hồ kim giây (D08)' },
      { label: 'Cần lấy', value: 'Huyết áp · Mạch · Nhiệt độ · Hỏi tiểu tiện (nếu được)' },
      { label: 'Phân bổ điểm [ĐX]', value: '4 điểm: P2-01, P2-02, P2-03, P2-05 × 1 điểm · P2-04 tùy chọn 0 điểm' }
    ],
    note: 'Giá trị, ngưỡng bình thường và cách tính điểm là [ĐX], chờ Gói 2 (C8, K1–K8) xác nhận.'
  },
  steps: [
    {
      id: 'P2-01', order: 1, phase: 'P2', sourceRef: 'BK-2 bước 2; KS 2', template: 'measure-bp',
      title: 'Đo huyết áp', goal: 'Thực hiện đúng kỹ thuật đo huyết áp và đọc đúng trị số huyết áp của ông B.',
      hint: 'Nhớ 5 bước kỹ thuật: tư thế → quấn băng → vị trí ống nghe → bơm/xả → đọc số. Sai kỹ thuật → cờ vàng Y05, được sửa 1 lần.',
      points: 1, critical: false, aseptic: 'none', requiresToolIds: [], dependsOn: [],
      yellowId: 'Y05', wardTools: ['D07'],
      stages: [
        {
          id: 'posture', label: 'Tư thế', prompt: 'Chuẩn bị tư thế người bệnh trước khi đo huyết áp:',
          options: [
            { id: 'rest', text: 'Ngồi nghỉ 5 phút, lưng tựa ghế, tay đặt ngang tim, lòng bàn tay ngửa', correct: true },
            { id: 'stand', text: 'Đứng ngay sau khi đi bộ, tay buông thấp dọc thân', correct: false },
            { id: 'lie', text: 'Nằm sấp, tay co lên trên đầu', correct: false }
          ]
        },
        {
          id: 'cuff', label: 'Quấn băng', prompt: 'Quấn băng đo huyết áp như thế nào?',
          options: [
            { id: 'upper-arm', text: 'Quấn vừa sát cánh tay trên, mép dưới cách nếp khuỷu 2–3 cm, ống dẫn ngang động mạch cánh tay', correct: true },
            { id: 'loose', text: 'Quấn lỏng quanh cẳng tay, cách khuỷu 10 cm', correct: false },
            { id: 'tight', text: 'Quấn thật chặt đến mức người bệnh thấy đau', correct: false }
          ]
        },
        {
          id: 'stethoscope', label: 'Ống nghe', prompt: 'Đặt màng ống nghe ở vị trí nào?',
          options: [
            { id: 'brachial', text: 'Trên động mạch cánh tay, ngay dưới mép băng (không nhét màng vào trong băng)', correct: true },
            { id: 'inside', text: 'Nhét màng ống nghe vào dưới băng cho chắc', correct: false },
            { id: 'wrist', text: 'Đặt trên mạch quay ở cổ tay', correct: false }
          ]
        },
        {
          id: 'pump', label: 'Bơm & xả', prompt: 'Cách bơm và xả bóng đo huyết áp:',
          options: [
            { id: 'slow', text: 'Bơm cao hơn mức mất mạch khoảng 20–30 mmHg rồi xả chậm 2–3 mmHg/giây', correct: true },
            { id: 'fast', text: 'Bơm thật cao rồi xả hết thật nhanh để đỡ mệt', correct: false },
            { id: 'noPump', text: 'Bơm nhẹ đến khi nghe tiếng đập đầu tiên rồi xả ngay', correct: false }
          ]
        },
        {
          id: 'reading', label: 'Đọc số', prompt: 'Áp kế dừng ở 110 khi nghe tiếng Korotkoff đầu tiên và 70 khi tiếng cuối mất. Trị số huyết áp là:',
          options: [
            { id: '110/70', text: '110/70 mmHg', correct: true },
            { id: '70/110', text: '70/110 mmHg', correct: false },
            { id: '110/90', text: '110/90 mmHg', correct: false },
            { id: '120/70', text: '120/70 mmHg', correct: false }
          ]
        }
      ],
      reading: { systolic: 110, diastolic: 70, display: '110/70', unit: 'mmHg' },
      feedbackDone: 'Đã đo huyết áp: 110/70 mmHg [ĐX] – lưu vào baseline Chặng 2.',
      feedbackWrong: 'Sai kỹ thuật đo huyết áp → nhắc kỹ thuật, cho sửa 1 lần (cờ vàng Y05).'
    },
    {
      id: 'P2-02', order: 2, phase: 'P2', sourceRef: 'BK-2 bước 2; KS 2', template: 'count-pulse',
      title: 'Đếm mạch', goal: 'Chọn đúng vị trí đếm mạch, đếm trong 30 giây và tính mạch theo lần/phút.',
      hint: 'Đếm mạch tại động mạch quay trong 30 giây rồi nhân 2. Ghi kết quả vào ô và bấm “Ghi kết quả”.',
      points: 1, critical: false, aseptic: 'none', requiresToolIds: [], dependsOn: [], yellowId: 'Y06', wardTools: ['D08'],
      sites: [
        { id: 'radial', label: 'Động mạch quay (cổ tay)', correct: true, note: 'Dễ sờ, an toàn – vị trí chuẩn để đếm mạch.' },
        { id: 'carotid', label: 'Động mạch cảnh (cổ)', correct: false, note: 'Không dùng đếm mạch thường quy; dễ gây khó chịu.' },
        { id: 'popliteal', label: 'Động mạch khoeo (sau khoeo)', correct: false, note: 'Khó sờ, không phải vị trí đếm mạch chuẩn.' }
      ],
      count: { seconds: 30, beats: 43, expected: 86, unit: 'lần/phút', prompt: 'Đồng hồ kim giây (D08): đếm được 43 nhịp trong 30 giây. Mạch trong 1 phút là bao nhiêu?' },
      feedbackDone: 'Đã đếm mạch: 86 lần/phút [ĐX] – lưu vào baseline Chặng 2.',
      feedbackWrong: 'Sai vị trí hoặc kết quả đếm mạch → cờ vàng Y06, cho sửa 1 lần.'
    },
    {
      id: 'P2-03', order: 3, phase: 'P2', sourceRef: 'BK-2 bước 2; KS 2', template: 'measure-temp',
      title: 'Đo nhiệt độ', goal: 'Đặt nhiệt kế đúng vị trí, chờ đủ thời gian và đọc đúng kết quả nhiệt độ.',
      hint: 'Đo nhiệt độ ở hõm nách: kẹp sát cánh tay, giữ đủ 2 phút rồi đọc số. Sai → cờ vàng Y07, được sửa 1 lần.',
      points: 1, critical: false, aseptic: 'none', requiresToolIds: [], dependsOn: [], yellowId: 'Y07', wardTools: ['D07'],
      stages: [
        {
          id: 'site', label: 'Đặt nhiệt kế', prompt: 'Chọn cách đặt nhiệt kế đúng khi đo nhiệt độ cho ông B:',
          options: [
            { id: 'axilla', text: 'Đặt nhiệt kế ở hõm nách, kẹp sát cánh tay, giữ đủ 2 phút', correct: true },
            { id: 'quick', text: 'Đặt nhiệt kế vào hõm nách rồi rút ra đọc ngay', correct: false },
            { id: 'forehead-sweat', text: 'Đặt nhiệt kế lên trán người bệnh đang đổ mồ hôi', correct: false }
          ]
        },
        {
          id: 'read', label: 'Đọc kết quả', prompt: 'Nhiệt kế điện tử hiển thị sau khi đo ở hõm nách. Chọn kết quả đúng:',
          options: [
            { id: '37.0', text: '37,0 °C', correct: true },
            { id: '36.0', text: '36,0 °C', correct: false },
            { id: '37.8', text: '37,8 °C', correct: false },
            { id: '38.5', text: '38,5 °C', correct: false }
          ]
        }
      ],
      reading: { value: 37.0, display: '37,0', unit: '°C' },
      feedbackDone: 'Đã đo nhiệt độ: 37,0 °C [ĐX] – lưu vào baseline Chặng 2.',
      feedbackWrong: 'Đặt nhiệt kế sai vị trí hoặc đọc sai số → cờ vàng Y07, cho sửa 1 lần.'
    },
    {
      id: 'P2-04', order: 4, phase: 'P2', sourceRef: 'BK-2 bước 2; [ĐX]', template: 'void-dialogue',
      title: 'Hỏi và hỗ trợ người bệnh tiêu tiểu (nếu được)',
      goal: 'Hỏi nhu cầu tiêu tiểu và hỗ trợ ông B đi tiểu trước khi truyền máu (mục tùy chọn “nếu được”).',
      hint: 'Mục tùy chọn [ĐX]: không trừ điểm nếu bỏ qua; nên hỏi và hỗ trợ để ông B thoải mái khi truyền máu.',
      points: 0, optional: true, critical: false, aseptic: 'none', requiresToolIds: [], dependsOn: [],
      prompt: 'Trước khi bắt đầu truyền máu, bạn hỏi ông B: “Bác có muốn đi tiểu trước khi truyền máu không ạ?”',
      choices: [
        { id: 'assist', label: 'Hỗ trợ ông B đi tiểu (hoặc dùng bô) trước khi truyền máu', correct: true, response: 'Ông B: “Cảm ơn điều dưỡng, cho tôi đi trước một chút.”' },
        { id: 'lie', label: 'Bảo ông B: “Bác cứ nằm yên, không cần đi tiểu đâu.”', correct: false, response: 'Ông B: “Nhưng tôi hơi mắc tiểu…”' }
      ],
      skipLabel: 'Bỏ qua mục tùy chọn (nếu được) – không trừ điểm [ĐX]'
    },
    {
      id: 'P2-05', order: 5, phase: 'P2', sourceRef: 'KS 2; [ĐX]', template: 'vitals-form',
      title: 'Ghi sinh hiệu & so ngưỡng → lưu baseline', goal: 'Ghi đủ 3 giá trị sinh hiệu đã đo vào bảng, so ngưỡng bình thường [ĐX] và lưu baseline cho Chặng 4.',
      hint: 'Ghi đúng giá trị đã đo ở P2-01..P2-03 (HA 110/70 mmHg · mạch 86 lần/phút · nhiệt độ 37,0 °C) rồi bấm “So ngưỡng & lưu baseline”. Thiếu/sai → cờ vàng Y08, được sửa 1 lần.',
      points: 1, critical: false, aseptic: 'none', requiresToolIds: [], dependsOn: ['P2-01', 'P2-02', 'P2-03'], yellowId: 'Y08',
      fields: [
        { id: 'bp', label: 'Huyết áp', unit: 'mmHg', placeholder: 'VD: 110/70', kind: 'bp' },
        { id: 'pulse', label: 'Mạch', unit: 'lần/phút', placeholder: 'VD: 86', kind: 'pulse' },
        { id: 'temp', label: 'Nhiệt độ', unit: '°C', placeholder: 'VD: 37,0', kind: 'temp' }
      ],
      thresholds: [
        { label: 'Huyết áp', range: '90/60 – 140/90', unit: 'mmHg', measured: '110/70', normal: true },
        { label: 'Mạch', range: '60 – 100', unit: 'lần/phút', measured: '86', normal: true },
        { label: 'Nhiệt độ', range: '36,5 – 37,5', unit: '°C', measured: '37,0', normal: true }
      ],
      feedbackDone: 'Đã ghi sinh hiệu, so ngưỡng bình thường [ĐX] và lưu baseline cho Chặng 4.',
      feedbackWrong: 'Ghi sinh hiệu thiếu/sai so với giá trị đã đo → cờ vàng Y08, cho sửa 1 lần.'
    }
  ]
};

// ---------------------------------------------------------------------------
// 5. CHẶNG 3 – Soạn mâm dụng cụ (P3-01..P3-03) [ĐX] chờ Gói 3 (T4, Q8)
// ---------------------------------------------------------------------------
const challenge3 = {
  phaseId: 'P3',
  title: 'Soạn mâm dụng cụ',
  subtitle: 'Mang khẩu trang, rửa tay · trải khăn · xếp dụng cụ vào 4 vùng',
  briefing: {
    heading: 'Chặng 3 – Soạn mâm dụng cụ',
    intro: 'Bạn mang khẩu trang, rửa tay rồi trải khăn sạch và xếp 17 dụng cụ thật vào đúng vùng: 4 dụng cụ vô khuẩn trong mâm (D01–D04), 8 dụng cụ trên xe ngoài mâm (D05, D06, D09–D11, D13, D14, D16), 4 dụng cụ/máy ngoài xe (D07, D15, D17, D18); D08 đồng hồ kim giây đeo sẵn trên tay điều dưỡng. Có 6 món đồ nhiễu (X01–X06) phải kéo vào vùng “Đồ nhiễu (không lấy)”. Thiếu dụng cụ sẽ chặn bước tương ứng ở Chặng 4 và bạn có thể quay lại lấy bổ sung.',
    facts: [
      { label: 'Vùng 1', value: 'Trong mâm (vô khuẩn): D01–D04 (4 dụng cụ)' },
      { label: 'Vùng 2', value: 'Ngoài mâm (trên xe): D05, D06, D09–D11, D13, D14, D16 (8 dụng cụ; D14 cần đủ 3 miếng)' },
      { label: 'Vùng 3', value: 'Ngoài xe: D07, D15, D17, D18 (4 dụng cụ/máy)' },
      { label: 'Vùng 4', value: 'Đồ nhiễu (không lấy): X01–X06 (6 món)' },
      { label: 'Trên tay', value: 'D08 đồng hồ kim giây đeo sẵn trên tay điều dưỡng (auto, vẫn tính 1 điểm)' },
      { label: 'Phân bổ điểm [ĐX]', value: '17 dụng cụ × 1 điểm + 1 điểm vệ sinh = 18 điểm; đặt nhầm vùng chỉ nhắc nhở, không trừ điểm [ĐX]' }
    ],
    note: 'Đặt dụng cụ nhầm vùng hoặc thả đồ nhiễu sai vùng: chỉ nhắc nhở, trả thẻ về kệ, không trừ điểm [ĐX]. Bỏ khẩu trang/rửa tay → cờ đỏ R08.'
  },
  steps: [
    {
      id: 'P3-01', order: 1, phase: 'P3', sourceRef: 'BK-1 bước 3', template: 'hygiene-step',
      title: 'Mang khẩu trang, rửa tay', goal: 'Mang khẩu trang và rửa/sát khuẩn tay trước khi soạn mâm dụng cụ vô khuẩn.',
      hint: 'Bấm lần lượt “Mang khẩu trang” và “Rửa tay/sát khuẩn tay”, sau đó bấm “Vào soạn mâm”. Bỏ qua → cờ đỏ R08 (vi phạm vô khuẩn).',
      points: 1, critical: true, aseptic: 'critical', redId: 'R08', requiresToolIds: [], dependsOn: [],
      actions: [
        { id: 'mask', label: 'Mang khẩu trang che mũi – miệng', doneLabel: 'Đã mang khẩu trang' },
        { id: 'handwash', label: 'Rửa tay / sát khuẩn tay nhanh', doneLabel: 'Đã rửa / sát khuẩn tay' }
      ],
      cta: 'Vào soạn mâm',
      feedbackDone: 'Đã mang khẩu trang và rửa tay trước khi soạn mâm ✓',
      feedbackWrong: 'Bỏ qua mang khẩu trang/rửa tay trước khi soạn dụng cụ → cờ đỏ R08 (vi phạm vô khuẩn).'
    },
    {
      id: 'P3-02', order: 2, phase: 'P3', sourceRef: 'BK-1 bước 4', template: 'tray-sort', stage: 'P3-02',
      title: 'Trải khăn sạch, soạn dụng cụ vô khuẩn trong mâm', goal: 'Trải khăn sạch, xếp 4 dụng cụ vô khuẩn (D01–D04) vào vùng “Trong mâm (vô khuẩn)” và D05 bình kềm vào vùng “Ngoài mâm (trên xe)”.',
      hint: 'Kéo thẻ từ kệ vào vùng (hoặc chọn thẻ rồi bấm vùng). Đặt nhầm vùng chỉ bị nhắc nhở, không trừ điểm [ĐX]. Đủ D01–D04 trong mâm + D05 ngoài mâm mới sang bước 3.',
      points: 0, critical: false, aseptic: 'none', requiresToolIds: [], dependsOn: ['P3-01'],
      requiredIds: ['D01', 'D02', 'D03', 'D04', 'D05'],
      cta: 'Tiếp: Soạn dụng cụ còn lại →',
      feedbackDone: 'Đã trải khăn sạch, xếp D01–D04 vào trong mâm và D05 ra ngoài mâm ✓'
    },
    {
      id: 'P3-03', order: 3, phase: 'P3', sourceRef: 'BK-1 bước 5', template: 'tray-sort', stage: 'P3-03',
      title: 'Soạn dụng cụ sạch còn lại & loại đồ nhiễu', goal: 'Xếp 7 dụng cụ còn lại vào “Ngoài mâm (trên xe)”, 4 dụng cụ/máy vào “Ngoài xe” và 6 đồ nhiễu vào “Đồ nhiễu (không lấy)”.',
      hint: 'Kéo thẻ vào vùng hoặc chọn thẻ rồi bấm vùng. D14 băng keo cần kéo 3 lần. D10 gối kê tay là mục “nếu cần” nhưng vẫn tính điểm [ĐX]. Đồ nhiễu chỉ xếp vào vùng “Đồ nhiễu (không lấy)”. Đủ dụng cụ rồi bấm “Hoàn tất soạn mâm”.',
      points: 0, critical: false, aseptic: 'none', requiresToolIds: [], dependsOn: ['P3-01'],
      cta: 'Hoàn tất soạn mâm',
      returnCta: 'Hoàn tất & quay lại Chặng 4',
      feedbackDone: 'Đã soạn mâm dụng cụ và chốt danh sách dụng cụ lấy được ✓',
      requiredIds: ['D06', 'D07', 'D09', 'D10', 'D11', 'D13', 'D14', 'D15', 'D16', 'D17', 'D18']
    }
  ]
};

// ---------------------------------------------------------------------------
// 6. CHẶNG 4 – 23 bước kỹ thuật truyền máu (T01–T23) [ĐX] chờ Gói 3
// ---------------------------------------------------------------------------
const challenge4 = {
  phaseId: 'P4',
  title: 'Kỹ thuật truyền máu',
  subtitle: '23 bước theo bảng kiểm BK-2 · cờ đỏ cho lỗi vô khuẩn/an toàn',
  briefing: {
    heading: 'Chặng 4 – Kỹ thuật truyền máu',
    intro: 'Bạn thực hiện 23 bước truyền máu cho ông Trịnh Văn B theo bảng kiểm BK-2. Mỗi bước phải làm đúng thứ tự; lỗi vô khuẩn/an toàn ghi cờ đỏ (không trừ điểm nhưng cuối màn RỚT), lỗi khác ghi cờ vàng (−1 điểm, được sửa 1 lần). Nếu thiếu dụng cụ trong mâm, bước cần dụng cụ đó sẽ bị chặn và bạn quay lại Chặng 3 để lấy bổ sung.',
    facts: [
      { label: 'Số bước', value: '23 bước (T01–T23) · 23 điểm [ĐX]' },
      { label: 'Cờ đỏ Chặng 4', value: 'R09–R19 (11 lỗi điểm liệt: định danh, vô khuẩn, theo dõi, ghi hồ sơ)' },
      { label: 'Cờ vàng Chặng 4', value: 'Y09–Y20 (12 lỗi trừ điểm, mỗi lỗi 1 cơ hội sửa)' },
      { label: 'Y lệnh', value: 'Hồng cầu khối nhóm A · 250 ml · 09:00 · 20 giọt/phút · theo dõi 15 phút đầu [ĐX]' },
      { label: 'Theo dõi bước 19', value: 'Chọn 1 trong 2 nhánh [ĐX]: Oehlecker (20 ml, 8–10 giọt/phút, 5 phút) HOẶC theo dõi 15 phút đầu' }
    ],
    note: 'Các bước, ngưỡng, y lệnh và mức cờ là [ĐX] – chờ Gói 3 (T1–T7, Q6, Q8–Q10) xác nhận.'
  },
  steps: []
};

challenge4.steps.push(
  {
    id: 'T01', order: 1, phase: 'P4', sourceRef: 'BK-2 bước 1', template: 'identify-check',
    title: 'Chào hỏi, xác định đúng người bệnh, báo và giải thích việc sắp làm',
    goal: 'Kiểm tra lần 3 tại giường: hỏi đủ 4 thông tin định danh bằng câu hỏi mở, đối chiếu vòng đeo tay và giải thích việc sắp làm.',
    hint: 'Bấm vào từng việc bạn thực hiện. Cần đủ: 4 câu hỏi mở (họ tên, năm sinh, địa chỉ, nghề nghiệp) + đối chiếu vòng đeo tay + giải thích việc sắp làm. Tránh câu hỏi dẫn dắt. Thiếu → cờ đỏ R09.',
    points: 1, critical: true, aseptic: 'none', requiresToolIds: [], dependsOn: [], redId: 'R09',
    prompt: 'Trước khi bắt đầu truyền máu, bạn kiểm tra lần 3 tại giường. Bấm vào từng việc bạn thực hiện:',
    actions: [
      { id: 'greet', label: 'Chào hỏi, giới thiệu bản thân (A – Acknowledge)', required: false },
      { id: 'q-name', label: 'Hỏi họ tên bằng câu hỏi mở', required: true, answer: 'Trịnh Văn B' },
      { id: 'q-birth', label: 'Hỏi năm sinh', required: true, answer: 'Năm 1984 (tuổi dương 42)' },
      { id: 'q-address', label: 'Hỏi địa chỉ', required: true, answer: 'Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An' },
      { id: 'q-job', label: 'Hỏi nghề nghiệp', required: true, answer: 'Làm ruộng' },
      { id: 'wristband', label: 'Đối chiếu vòng đeo tay: Trịnh Văn B · 12/03/1984 · Nam · BN-0003', required: true },
      { id: 'explain', label: 'Thông báo & giải thích việc sắp làm: truyền 250 ml hồng cầu khối nhóm A khoảng 4 giờ (~20 giọt/phút), ở lại theo dõi 15 phút đầu', required: true }
    ],
    decoys: [
      { id: 'leading', label: 'Hỏi dẫn dắt: “Bác là ông Trịnh Văn B phải không ạ?”', warn: 'Câu hỏi dẫn dắt dễ làm bạn xác nhận sai người bệnh – hãy hỏi câu hỏi mở (họ tên, năm sinh, địa chỉ, nghề nghiệp).' }
    ],
    submitLabel: 'Xác nhận kiểm tra lần 3',
    feedbackDone: 'Đã chào hỏi, xác định đúng người bệnh và giải thích việc sắp làm (kiểm tra lần 3) ✓',
    feedbackWrong: 'Kiểm tra lần 3 thiếu thông tin định danh hoặc không giải thích việc sắp làm → cờ đỏ R09.'
  },
  {
    id: 'T02', order: 2, phase: 'P4', sourceRef: 'BK-2 bước 2', template: 'confirm-baseline',
    title: 'Đo huyết áp, đếm mạch, đo nhiệt độ, cho người bệnh tiểu tiểu (nếu được)',
    goal: 'Xác nhận lại sinh hiệu baseline từ Chặng 2 (không đo lại 3 lần [ĐX]) và hỏi nhu cầu tiểu tiện (nếu được).',
    hint: 'Đối chiếu bảng sinh hiệu Chặng 2 rồi bấm “Xác nhận baseline”, sau đó bấm “Ghi nhận bước 2”. Bỏ xác nhận → cờ vàng Y09, được sửa 1 lần.',
    points: 1, critical: false, aseptic: 'none', requiresToolIds: ['D07', 'D08'], dependsOn: ['T01'], yellowId: 'Y09',
    confirmLabel: 'Xác nhận lại sinh hiệu baseline từ Chặng 2',
    optionalLabel: 'Hỏi và hỗ trợ người bệnh tiêu tiểu (nếu được)',
    decoyLabel: 'Đo lại huyết áp, mạch, nhiệt độ từ đầu (3 lần)',
    decoyNote: '[ĐX] Q7: đã có baseline từ Chặng 2 – chỉ cần xác nhận lại, không đo lại 3 lần.',
    submitLabel: 'Ghi nhận bước 2', skipLabel: 'Bỏ qua – giữ cờ',
    feedbackDone: 'Đã xác nhận sinh hiệu baseline từ Chặng 2 và ghi nhận vào bước 2 ✓',
    feedbackWrong: 'Bỏ xác nhận sinh hiệu baseline trước khi truyền → cờ vàng Y09.'
  },
  {
    id: 'T03', order: 3, phase: 'P4', sourceRef: 'BK-2 bước 3', template: 'vein-select',
    title: 'Để lộ vùng tiêm, xác định vị trí tiêm truyền (tĩnh mạch to, rõ, ít di động)',
    goal: 'Để lộ vùng tiêm và chọn tĩnh mạch to, rõ, ít di động làm vị trí tiêm truyền.',
    hint: 'Bấm vào vị trí tĩnh mạch trên hình cánh tay để xem đặc điểm, rồi bấm “Chọn vị trí này”. Chọn mạch nhỏ/gần khớp/ngoằn ngoèo → cờ vàng Y10, được sửa 1 lần.',
    points: 1, critical: false, aseptic: 'none', requiresToolIds: [], dependsOn: ['T02'], yellowId: 'Y10',
    spots: [
      { id: 'hand', label: 'Mạch mu tay', desc: 'Mạch nhỏ, dễ lăn khi cố định.', correct: false },
      { id: 'wrist', label: 'Mạch cổ tay', desc: 'Mạch nhỏ, sát khớp – dễ đau, khó cố định.', correct: false },
      { id: 'forearm', label: 'Tĩnh mạch cẳng tay (đầu xương quay)', desc: 'Tĩnh mạch to, rõ, ít di động – vị trí thuận lợi.', correct: true },
      { id: 'elbow', label: 'Mạch khuỷu tay', desc: 'Gần khớp – dễ gấp, dễ di lệch kim.', correct: false }
    ],
    submitLabel: 'Chọn vị trí này',
    feedbackDone: 'Đã chọn tĩnh mạch cẳng tay to, rõ, ít di động làm vị trí tiêm ✓',
    feedbackWrong: 'Chọn mạch nhỏ/gần khớp/ngoằn ngoèo → cờ vàng Y10.'
  },
  {
    id: 'T04', order: 4, phase: 'P4', sourceRef: 'BK-2 bước 4', template: 'shake',
    title: 'Lắc đều túi máu nhẹ nhàng', goal: 'Lắc nhẹ nhàng túi máu 3 lần để hòa đều hồng cầu khối trước khi cắm dây.',
    hint: 'Bấm “Lắc nhẹ nhàng” 3 lần. Lắc quá mạnh hoặc không lắc → cờ vàng Y11, được sửa 1 lần.',
    points: 1, critical: false, aseptic: 'none', requiresToolIds: [], dependsOn: ['T03'], yellowId: 'Y11', gentleNeeded: 3,
    gentleLabel: 'Lắc nhẹ nhàng túi máu', hardLabel: 'Lắc thật mạnh túi máu', noneLabel: 'Không lắc – treo túi luôn',
    feedbackDone: 'Đã lắc đều túi máu nhẹ nhàng 3 lần ✓',
    feedbackWrong: 'Không lắc hoặc lắc quá mạnh túi máu → cờ vàng Y11.'
  },
  {
    id: 'T05', order: 5, phase: 'P4', sourceRef: 'BK-2 bước 5', template: 'aseptic-choice',
    title: 'Cắm dây truyền máu vào túi máu', goal: 'Cắm bộ dây truyền máu (D04) vào cổng túi máu đúng kỹ thuật, giữ vô khuẩn đầu nối.',
    hint: 'Chọn thao tác đúng. Chạm tay vào đầu nối hoặc thổi vào đầu dây → cờ đỏ R10 (vi phạm vô khuẩn).',
    points: 1, critical: false, aseptic: 'critical', requiresToolIds: ['D04'], dependsOn: ['T04'], redId: 'R10',
    prompt: 'Cắm dây truyền máu vào túi máu – chọn thao tác đúng:',
    options: [
      { id: 'aseptic', label: 'Cắm đầu dây truyền vào cổng túi, giữ vô khuẩn – không chạm tay vào đầu nối', correct: true },
      { id: 'touch', label: 'Chạm tay vào đầu nối dây truyền để cắm cho chắc', correct: false, extra: 'Bạn đã chạm tay vào đầu nối khi cắm dây vào túi máu.' },
      { id: 'blow', label: 'Thổi vào đầu dây cho thông trước khi cắm', correct: false, extra: 'Thổi vào đầu dây làm nhiễm khuẩn đầu nối.' }
    ],
    feedbackDone: 'Đã cắm dây truyền máu vào túi máu đúng cổng, giữ vô khuẩn đầu nối ✓',
    feedbackWrong: 'Chạm đầu nối khi cắm dây vào túi → cờ đỏ R10 (vi phạm vô khuẩn).'
  },
  {
    id: 'T06', order: 6, phase: 'P4', sourceRef: 'BK-2 bước 6', template: 'drip-chamber',
    title: 'Treo túi máu lên trụ, cho máu vào ½ hoặc 2/3 bầu đếm giọt',
    goal: 'Treo túi máu lên trụ (D15) và điều chỉnh mức máu trong bầu đếm giọt từ ½ đến ⅔ bằng thanh trượt dọc ngay cạnh bầu đếm giọt.',
    hint: 'Kéo thanh trượt dọc ngay cạnh bầu đếm giọt (hoặc dùng phím mũi tên) cho mức máu vào vùng ½–⅔ (50%–67%) rồi bấm “Treo túi & kiểm tra bầu đếm giọt”. Quá ít hoặc quá đầy → cờ vàng Y12, được sửa 1 lần.',
    points: 1, critical: false, aseptic: 'none', requiresToolIds: ['D15', 'D04'], dependsOn: ['T05'], yellowId: 'Y12',
    minPct: 50, maxPct: 67, defaultPct: 0, submitLabel: 'Treo túi & kiểm tra bầu đếm giọt',
    feedbackDone: 'Đã treo túi máu lên trụ và cho máu vào bầu đếm giọt trong khoảng ½–⅔ ✓',
    feedbackWrong: 'Bóp quá đầy (> ⅔) hoặc quá ít (< ½) bầu đếm giọt → cờ vàng Y12.'
  },
  {
    id: 'T07', order: 7, phase: 'P4', sourceRef: 'BK-2 bước 7', template: 'procedure-order', flagKind: 'red', flagId: 'R11',
    title: 'Đuổi khí vào bồn hạt đậu có chứa dung dịch khử khuẩn, khóa lại, che chở đầu dây truyền an toàn',
    goal: 'Thực hiện đúng thứ tự: mở khóa → đuổi khí vào bồn hạt đậu → khóa lại → che đầu dây an toàn.',
    hint: 'Bấm các thao tác theo đúng thứ tự. Sai thứ tự hoặc để đầu dây hở/chạm bề mặt ngoài → cờ đỏ R11 (vi phạm vô khuẩn).',
    trayNote: 'Bồn hạt đậu có dung dịch khử khuẩn là thiết bị có sẵn tại khu vực thực hành, không thuộc mâm dụng cụ (Chặng 3).',
    points: 1, critical: true, aseptic: 'critical', requiresToolIds: ['D04'], dependsOn: ['T05', 'T06'], redId: 'R11',
    prompt: 'Đuổi khí dây truyền – chọn thao tác kế tiếp đúng thứ tự:',
    sequence: [
      { id: 'open', label: 'Mở khóa dây truyền' },
      { id: 'flush', label: 'Cho khí/dịch chảy vào bồn hạt đậu có dung dịch khử khuẩn đến khi hết bọt khí' },
      { id: 'close', label: 'Khóa dây truyền lại' },
      { id: 'cover', label: 'Che/chụp đầu dây truyền an toàn, không để hở' }
    ],
    display: ['flush', 'cover', 'open', 'close'],
    wrongExtra: 'Thao tác sai thứ tự hoặc để đầu dây hở/chạm bề mặt ngoài (vi phạm vô khuẩn).',
    feedbackDone: 'Đã đuổi khí vào bồn hạt đậu, khóa lại và che đầu dây truyền an toàn ✓',
    feedbackWrong: 'Đuổi khí sai thứ tự/để đầu dây hở → cờ đỏ R11 (vi phạm vô khuẩn).'
  },
  {
    id: 'T08', order: 8, phase: 'P4', sourceRef: 'BK-2 bước 8', template: 'pad-step',
    title: 'Lót giấy và đặt gối kê tay dưới vùng tiêm (nếu cần)', goal: 'Lót giấy lót tay (D11) dưới vùng tiêm; đặt gối kê tay (D10) nếu cần.',
    hint: 'Bấm “Lót giấy lót tay”, đặt gối kê tay nếu có (tùy chọn), rồi bấm “Hoàn tất bước 8”. Không lót giấy → cờ vàng Y13, được sửa 1 lần.',
    points: 1, critical: false, aseptic: 'none', requiresToolIds: ['D11'], dependsOn: ['T07'], yellowId: 'Y13',
    paperLabel: 'Lót giấy lót tay (D11) dưới vùng tiêm', pillowLabel: 'Đặt gối kê tay (D10 – nếu cần)',
    submitLabel: 'Hoàn tất bước 8', skipLabel: 'Bỏ qua – giữ cờ',
    feedbackDone: 'Đã lót giấy dưới vùng tiêm (và đặt gối kê tay nếu cần) ✓',
    feedbackWrong: 'Bỏ qua lót giấy tay dưới vùng tiêm → cờ vàng Y13.'
  },
  {
    id: 'T09', order: 9, phase: 'P4', sourceRef: 'BK-2 bước 9', template: 'hygiene-ordered', flagKind: 'red', flagId: 'R12',
    title: 'Sát khuẩn tay. Mang găng sạch', goal: 'Thực hiện đúng thứ tự: sát khuẩn tay nhanh (D16) rồi mang găng tay sạch (D13).',
    hint: 'Bấm “Sát khuẩn tay nhanh” trước rồi mới “Mang găng tay sạch”. Mang găng trước rồi sát khuẩn tay → cờ đỏ R12 (vi phạm vô khuẩn).',
    points: 1, critical: true, aseptic: 'critical', requiresToolIds: ['D13', 'D16'], dependsOn: ['T08'], redId: 'R12',
    steps: [
      { id: 'scrub', label: 'Sát khuẩn tay nhanh (D16)' },
      { id: 'gloves', label: 'Mang găng tay sạch (D13)' }
    ],
    wrongExtra: 'Bạn mang găng tay trước rồi mới sát khuẩn tay (vi phạm vô khuẩn).',
    feedbackDone: 'Đã sát khuẩn tay rồi mang găng sạch đúng thứ tự ✓',
    feedbackWrong: 'Mang găng trước rồi mới sát khuẩn tay → cờ đỏ R12 (vi phạm vô khuẩn).'
  },
  {
    id: 'T10', order: 10, phase: 'P4', sourceRef: 'BK-2 bước 10', template: 'garrot-distance',
    title: 'Buộc garrot cách nơi tiêm 10–15 cm', goal: 'Buộc garrot (D09) cách nơi tiêm 10–15 cm để làm nổi tĩnh mạch.',
    hint: 'Kéo thanh khoảng cách đến 10–15 cm rồi bấm “Buộc garrot”. Quá gần (<10 cm) hoặc quá xa (>15 cm) → cờ vàng Y14, được sửa 1 lần.',
    points: 1, critical: false, aseptic: 'none', requiresToolIds: ['D09'], dependsOn: ['T09'], yellowId: 'Y14',
    minCm: 10, maxCm: 15, defaultCm: 0, submitLabel: 'Buộc garrot',
    feedbackDone: 'Đã buộc garrot cách nơi tiêm trong khoảng 10–15 cm ✓',
    feedbackWrong: 'Garrot quá gần (<10 cm) hoặc quá xa (>15 cm) → cờ vàng Y14.'
  },
  {
    id: 'T11', order: 11, phase: 'P4', sourceRef: 'BK-2 bước 11', template: 'aseptic-choice',
    title: 'Sát khuẩn vùng tiêm rộng 5 cm', goal: 'Chọn kỹ thuật sát khuẩn vùng tiêm đúng: rộng ≥ 5 cm, xoáy ốc/vuốt từ trong ra ngoài, không chạm lại.',
    hint: 'Chọn 1 đáp án đúng. Sát khuẩn < 5 cm, xoay ngược hoặc chạm lại vùng đã sát khuẩn → cờ đỏ R13 (vi phạm vô khuẩn).',
    points: 1, critical: true, aseptic: 'critical', requiresToolIds: ['D03', 'D05'], dependsOn: ['T10'], redId: 'R13',
    prompt: 'Chọn kỹ thuật sát khuẩn vùng tiêm đúng:',
    options: [
      { id: 'correct', label: 'Sát khuẩn vùng rộng ≥ 5 cm quanh điểm tiêm, xoáy ốc hoặc vuốt từ trong ra ngoài, để khô tự nhiên', correct: true },
      { id: 'small', label: 'Sát khuẩn vùng nhỏ 2–3 cm quanh điểm tiêm cho tiết kiệm bông', correct: false, extra: 'Vùng sát khuẩn < 5 cm.' },
      { id: 'reverse', label: 'Sát khuẩn từ ngoài vào trong rồi chạm lại vùng vừa sát khuẩn', correct: false, extra: 'Xoay ngược chiều và chạm lại vùng đã sát khuẩn.' },
      { id: 'blow', label: 'Sát khuẩn xong thổi cho khô thật nhanh', correct: false, extra: 'Thổi làm nhiễm khuẩn vùng đã sát khuẩn.' }
    ],
    feedbackDone: 'Đã sát khuẩn vùng tiêm rộng ≥ 5 cm theo vòng xoắn ốc từ trong ra ngoài ✓',
    feedbackWrong: 'Sát khuẩn vùng tiêm < 5 cm/sai kỹ thuật → cờ đỏ R13 (vi phạm vô khuẩn).'
  },
  {
    id: 'T12', order: 12, phase: 'P4', sourceRef: 'BK-2 bước 12', template: 'aseptic-choice',
    title: 'Dùng bơm tiêm gắn kim truyền máu vào', goal: 'Gắn kim truyền máu (cỡ 18–21 G) vào bơm tiêm (D02) mà không chạm thân kim.',
    hint: 'Chọn thao tác đúng. Chạm thân kim hoặc đặt thân kim lên bề mặt không vô khuẩn → cờ đỏ R14 (vi phạm vô khuẩn).',
    points: 1, critical: false, aseptic: 'critical', requiresToolIds: ['D02'], dependsOn: ['T11'], redId: 'R14',
    prompt: 'Gắn kim truyền máu vào bơm tiêm – chọn thao tác đúng:',
    options: [
      { id: 'correct', label: 'Gắn kim vào đốc bơm tiêm, chỉ cầm phần đốc/nắp chụp kim – không chạm thân kim', correct: true },
      { id: 'touch', label: 'Cầm thân kim bằng tay đã mang găng để xoay vào bơm tiêm', correct: false, extra: 'Bạn đã chạm thân kim khi gắn vào bơm tiêm.' },
      { id: 'tray', label: 'Đặt thân kim lên khay sạch (không vô khuẩn) rồi mới gắn vào bơm tiêm', correct: false, extra: 'Thân kim chạm bề mặt không vô khuẩn.' }
    ],
    feedbackDone: 'Đã gắn kim truyền máu vào bơm tiêm mà không chạm thân kim ✓',
    feedbackWrong: 'Chạm thân kim khi gắn bơm tiêm → cờ đỏ R14 (vi phạm vô khuẩn).'
  }
);

challenge4.steps.push(
  {
    id: 'T13', order: 13, phase: 'P4', sourceRef: 'BK-2 bước 13', template: 'angle-game',
    title: 'Căng da, để mặt vát kim lên trên, đâm kim qua da góc 30–40°, hạ góc tiêm xuống, luồn kim vào tĩnh mạch 2/3 chiều dài kim',
    goal: 'Thực hiện đúng kỹ thuật đâm kim: căng da, mặt vát kim hướng lên, góc 30–40°, luồn kim 2/3 chiều dài.',
    hint: 'Bật “Căng da”, chọn “Mặt vát hướng lên”, đặt góc kim trong khoảng 30–40° và chọn độ sâu 2/3 chiều dài kim, rồi bấm “Đâm kim & luồn kim”. Sai → cờ đỏ R15.',
    points: 1, critical: true, aseptic: 'none', requiresToolIds: ['D02'], dependsOn: ['T12'], redId: 'R15',
    angleMin: 30, angleMax: 40, cangLabel: 'Căng da vùng tiêm', bevelUpLabel: 'Mặt vát kim hướng lên', bevelDownLabel: 'Mặt vát kim hướng xuống',
    depths: [
      { id: '1/3', label: 'Luồn kim 1/3 chiều dài' },
      { id: '2/3', label: 'Luồn kim 2/3 chiều dài' },
      { id: 'full', label: 'Luồn hết chiều dài kim' }
    ],
    submitLabel: 'Đâm kim & luồn kim',
    feedbackDone: 'Đã thực hiện đúng mô phỏng: căng da → mặt vát kim hướng lên → góc 30–40° → luồn kim 2/3 chiều dài ✓',
    feedbackWrong: 'Đâm kim sai kỹ thuật (góc ngoài 30–40°, không căng da, mặt vát sai hướng hoặc không luồn 2/3 chiều dài kim) → cờ đỏ R15.'
  },
  {
    id: 'T14', order: 14, phase: 'P4', sourceRef: 'BK-2 bước 14', template: 'procedure-order', flagKind: 'yellow', flagId: 'Y15',
    title: 'Lùi nòng, kiểm tra có máu, tháo garrot', goal: 'Lùi nòng bơm tiêm, quan sát máu trở về trong bơm tiêm rồi mới tháo garrot.',
    hint: 'Bấm thao tác theo đúng thứ tự: lùi nòng → thấy máu về → tháo garrot. Tháo garrot trước khi kiểm tra máu về → cờ vàng Y15, được sửa 1 lần.',
    points: 1, critical: false, aseptic: 'none', requiresToolIds: ['D09', 'D02'], dependsOn: ['T13'], yellowId: 'Y15',
    prompt: 'Kiểm tra máu về và tháo garrot – chọn thao tác kế tiếp đúng thứ tự:',
    sequence: [
      { id: 'retract', label: 'Lùi nòng bơm tiêm' },
      { id: 'flash', label: 'Quan sát máu trở về trong bơm tiêm' },
      { id: 'garrot', label: 'Tháo garrot' }
    ],
    display: ['garrot', 'retract', 'flash'],
    wrongExtra: 'Tháo garrot trước khi lùi nòng/kiểm tra máu trở về.',
    skipLabel: 'Bỏ qua – giữ cờ',
    feedbackDone: 'Đã lùi nòng, thấy máu trở về trong bơm tiêm rồi tháo garrot đúng thứ tự ✓',
    feedbackWrong: 'Tháo garrot trước khi kiểm tra máu về → cờ vàng Y15.'
  },
  {
    id: 'T15', order: 15, phase: 'P4', sourceRef: 'BK-2 bước 15', template: 'procedure-order', flagKind: 'red', flagId: 'R16',
    title: 'Tháo bơm tiêm, lắp dây truyền máu vào kim an toàn', goal: 'Tháo bơm tiêm (giữ kim cố định), lắp dây truyền máu vào kim an toàn và thải bỏ đúng nơi.',
    hint: 'Bấm thao tác theo đúng thứ tự: tháo bơm tiêm → lắp dây truyền máu → thải bỏ an toàn. Chạm đầu nối/thân kim hoặc sai thứ tự → cờ đỏ R16.',
    points: 1, critical: true, aseptic: 'critical', requiresToolIds: ['D04', 'D02'], dependsOn: ['T14'], redId: 'R16',
    prompt: 'Lắp dây truyền máu vào kim – chọn thao tác kế tiếp đúng thứ tự:',
    sequence: [
      { id: 'remove-syringe', label: 'Tháo bơm tiêm (giữ kim cố định)' },
      { id: 'connect', label: 'Lắp dây truyền máu vào đuôi kim, giữ vô khuẩn đầu nối' },
      { id: 'dispose', label: 'Thải bỏ bơm tiêm, kim đúng nơi an toàn' }
    ],
    display: ['connect', 'dispose', 'remove-syringe'],
    wrongExtra: 'Chạm đầu nối/thân kim hoặc thải bỏ sai thứ tự (vi phạm vô khuẩn).',
    feedbackDone: 'Đã tháo bơm tiêm, lắp dây truyền máu vào kim an toàn và thải bỏ đúng nơi ✓',
    feedbackWrong: 'Chạm đầu nối/thân kim khi lắp dây → cờ đỏ R16 (vi phạm vô khuẩn).'
  },
  {
    id: 'T16', order: 16, phase: 'P4', sourceRef: 'BK-2 bước 16', template: 'toggle-rate',
    title: 'Mở khóa cho máu chảy vào với tốc độ chậm', goal: 'Mở khóa dây truyền từ từ cho máu chảy vào chậm và quan sát giọt.',
    hint: 'Chọn “Mở khóa từ từ…”. Mở hết cỡ ngay → cờ vàng Y16, được sửa 1 lần.',
    points: 1, critical: false, aseptic: 'none', requiresToolIds: ['D04'], dependsOn: ['T15'], yellowId: 'Y16',
    prompt: 'Mở khóa dây truyền máu – chọn cách làm đúng:',
    choices: [
      { id: 'slow', label: 'Mở khóa từ từ, cho máu chảy chậm và quan sát giọt', correct: true },
      { id: 'full', label: 'Mở khóa hết cỡ cho máu chảy nhanh', correct: false }
    ],
    skipLabel: 'Bỏ qua – giữ cờ',
    feedbackDone: 'Đã mở khóa từ từ cho máu chảy chậm và quan sát giọt ✓',
    feedbackWrong: 'Mở khóa quá nhanh (hết cỡ) → cờ vàng Y16.'
  },
  {
    id: 'T17', order: 17, phase: 'P4', sourceRef: 'BK-2 bước 17', template: 'procedure-order', flagKind: 'red', flagId: 'R18',
    title: 'Cố định đốc kim, che thân kim bằng gạc vô khuẩn, cố định dây truyền an toàn',
    goal: 'Cố định đốc kim, che thân kim bằng gạc vô khuẩn (D01) và cố định dây truyền bằng băng keo (D14, đủ 3 miếng).',
    hint: 'Bấm thao tác theo đúng thứ tự: cố định đốc kim → che thân kim bằng gạc vô khuẩn → cố định dây truyền bằng băng keo. Chọn gạc không vô khuẩn/che hở kim → cờ đỏ R18.',
    points: 1, critical: false, aseptic: 'critical', requiresToolIds: ['D01', 'D14'], dependsOn: ['T16'], redId: 'R18',
    prompt: 'Cố định kim và dây truyền – chọn thao tác kế tiếp đúng thứ tự:',
    sequence: [
      { id: 'fix-hub', label: 'Cố định đốc kim' },
      { id: 'gauze', label: 'Che thân kim bằng gạc vô khuẩn (D01)' },
      { id: 'tape', label: 'Cố định dây truyền bằng băng keo (D14 – đủ 3 miếng)' }
    ],
    display: ['gauze', 'fix-hub', 'tape'],
    decoys: [
      { id: 'nonsterile', label: 'Dùng gạc thường (không vô khuẩn) che thân kim cho nhanh' }
    ],
    wrongExtra: 'Che hở kim, dùng gạc không vô khuẩn hoặc cố định sai thứ tự (vi phạm vô khuẩn).',
    feedbackDone: 'Đã cố định đốc kim, che thân kim bằng gạc vô khuẩn và cố định dây truyền bằng băng keo ✓',
    feedbackWrong: 'Che hở kim/gạc không vô khuẩn → cờ đỏ R18 (vi phạm vô khuẩn).'
  },
  {
    id: 'T18', order: 18, phase: 'P4', sourceRef: 'BK-2 bước 18', template: 'glove-remove',
    title: 'Tháo găng tay', goal: 'Tháo găng tay đúng kỹ thuật sau khi hoàn tất thao tác cố định kim.',
    hint: 'Chọn cách tháo găng đúng. Quên tháo găng hoặc tháo sai kỹ thuật → cờ vàng Y17, được sửa 1 lần.',
    points: 1, critical: false, aseptic: 'minor', requiresToolIds: [], dependsOn: ['T17'], yellowId: 'Y17',
    prompt: 'Chọn cách tháo găng tay đúng:',
    options: [
      { id: 'correct', label: 'Mặt ngoài găng này chạm mặt ngoài găng kia, lộn trong ra ngoài, bỏ vào túi rác y tế', correct: true },
      { id: 'forget', label: 'Quên tháo găng – giữ nguyên găng để làm tiếp việc khác', correct: false },
      { id: 'bare', label: 'Kéo găng bằng tay trần, chạm mặt ngoài rồi bỏ vào túi rác sinh hoạt', correct: false }
    ],
    skipLabel: 'Bỏ qua – giữ cờ',
    feedbackDone: 'Đã tháo găng tay đúng kỹ thuật ✓',
    feedbackWrong: 'Quên tháo găng hoặc tháo sai kỹ thuật → cờ vàng Y17.'
  }
);

challenge4.steps.push(
  {
    id: 'T19', order: 19, phase: 'P4', sourceRef: 'BK-2 bước 19', template: 'timed-monitor',
    title: 'Làm phản ứng sinh vật (Oehlecker) hoặc theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu',
    goal: 'Chọn 1 trong 2 nhánh hợp lệ [ĐX] và hoàn tất theo dõi 15 phút đầu; tuyệt đối không bỏ qua theo dõi.',
    hint: 'Chọn nhánh theo dõi 15 phút (bật đồng hồ mô phỏng + làm đủ 3 việc so baseline) hoặc nhánh Oehlecker (20 ml, 8–10 giọt/phút trong 5 phút). Bỏ qua theo dõi → cờ đỏ R17.',
    points: 1, critical: true, aseptic: 'none', requiresToolIds: ['D07', 'D08'], dependsOn: ['T18'], redId: 'R17',
    branches: [
      {
        id: 'monitor', label: 'Nhánh 1 – Theo dõi 15 phút đầu',
        desc: 'Theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu (tính từ khi bắt đầu truyền máu) và so với baseline Chặng 2.',
        minutes: 15, startLabel: 'Bắt đầu theo dõi (đồng hồ mô phỏng)', finishLabel: 'Hoàn tất theo dõi 15 phút',
        tasks: [
          { id: 'consciousness', label: 'Theo dõi tri giác người bệnh' },
          { id: 'vitals', label: 'Theo dõi dấu sinh hiệu (huyết áp, mạch, nhiệt độ)' },
          { id: 'compare', label: 'So sánh với baseline Chặng 2 – phát hiện dấu hiệu bất thường' }
        ]
      },
      {
        id: 'oehlecker', label: 'Nhánh 2 – Phản ứng sinh vật (Oehlecker)',
        desc: 'Chảy theo y lệnh khoảng 20 ml máu; chảy chậm 8–10 giọt/phút trong 5 phút.',
        minutes: 5, volumeMl: 20, rateMin: 8, rateMax: 10,
        startLabel: 'Bắt đầu chảy 5 phút (mô phỏng)'
      }
    ],
    trapLabel: 'Bỏ qua theo dõi – chuyển sang bước 20',
    feedbackDone: 'Đã hoàn tất theo dõi 15 phút đầu / phản ứng sinh vật và so với baseline – chưa phát hiện bất thường [ĐX].',
    feedbackWrong: 'Bỏ qua theo dõi 15 phút đầu → cờ đỏ R17 (lỗi điểm liệt an toàn).'
  },
  {
    id: 'T20', order: 20, phase: 'P4', sourceRef: 'BK-2 bước 20', template: 'adjust-rate',
    title: 'Điều chỉnh giọt theo y lệnh', goal: 'Điều chỉnh tốc độ truyền máu khớp y lệnh: 20 giọt/phút [ĐX].',
    hint: 'Kéo thanh tốc độ giọt về đúng y lệnh 20 giọt/phút rồi bấm “Áp dụng tốc độ”. Sai → cờ vàng Y18, được sửa 1 lần.',
    points: 1, critical: false, aseptic: 'none', requiresToolIds: ['D04'], dependsOn: ['T19'], yellowId: 'Y18',
    orderRate: 20, min: 0, max: 60, step: 5, defaultRate: 40, unit: 'giọt/phút',
    submitLabel: 'Áp dụng tốc độ', skipLabel: 'Bỏ qua – giữ cờ',
    feedbackDone: 'Đã điều chỉnh tốc độ giọt 20 giọt/phút khớp y lệnh ✓ [ĐX]',
    feedbackWrong: 'Tốc độ giọt sai y lệnh → cờ vàng Y18.'
  },
  {
    id: 'T21', order: 21, phase: 'P4', sourceRef: 'BK-2 bước 21', template: 'advice-multi',
    title: 'Dặn dò người bệnh những điều cần thiết (nếu được)',
    goal: 'Chọn đủ những điều cần dặn ông B trong lúc truyền máu (nội dung [ĐX], chờ duyệt).',
    hint: 'Chọn đúng 3 điều cần dặn dò rồi bấm “Hoàn tất dặn dò”. Chọn thiếu/sai hoặc bỏ qua → cờ vàng Y19, được sửa 1 lần.',
    points: 1, optional: true, critical: false, aseptic: 'none', requiresToolIds: [], dependsOn: ['T20'], yellowId: 'Y19',
    prompt: 'Chọn những điều cần dặn dò ông B (chọn 3 ý đúng):',
    options: [
      { id: 'report', text: 'Báo điều dưỡng ngay khi thấy ớn lạnh, sốt, khó thở, đau ngực, ngứa, nổi mẩn', correct: true },
      { id: 'no-adjust', text: 'Không tự ý chỉnh tốc độ truyền hoặc khóa dây', correct: true },
      { id: 'protect', text: 'Giữ tay nơi truyền, tránh gập/đè dây, gọi nhân viên khi cần đi vệ sinh', correct: true },
      { id: 'ignore-mild', text: 'Không cần báo nếu chỉ thấy hơi mệt nhẹ', correct: false }
    ],
    submitLabel: 'Hoàn tất dặn dò', skipLabel: 'Bỏ qua – giữ cờ',
    feedbackDone: 'Đã dặn dò đầy đủ những điều cần thiết cho người bệnh ✓',
    feedbackWrong: 'Dặn dò thiếu hoặc bỏ qua → cờ vàng Y19.'
  },
  {
    id: 'T22', order: 22, phase: 'P4', sourceRef: 'BK-2 bước 22', template: 'dialogue-comfort',
    title: 'Báo cho người bệnh biết việc đã xong, giúp người bệnh tiện nghi',
    goal: 'Báo cho ông B biết việc truyền máu đã xong và hỗ trợ ông được thoải mái, tiện nghi.',
    hint: 'Bấm đủ 2 việc: báo việc đã xong + hỗ trợ tư thế thoải mái, rồi bấm “Hoàn tất bước 22”. Thiếu → cờ vàng Y20, được sửa 1 lần.',
    points: 1, critical: false, aseptic: 'none', requiresToolIds: [], dependsOn: ['T21'], yellowId: 'Y20',
    prompt: 'Sau khi truyền máu xong, bạn làm gì cho ông B?',
    actions: [
      { id: 'report', label: 'Báo cho ông B biết việc truyền máu đã xong' },
      { id: 'comfort', label: 'Hỏi và giúp ông B nằm thoải mái (kê gối, đắp chăn, để chuông gọi trong tầm tay)' }
    ],
    submitLabel: 'Hoàn tất bước 22', skipLabel: 'Bỏ qua – giữ cờ',
    feedbackDone: 'Đã báo cho người bệnh biết việc đã xong và giúp người bệnh được thoải mái, tiện nghi ✓',
    feedbackWrong: 'Không báo việc đã xong hoặc không hỗ trợ tiện nghi → cờ vàng Y20.'
  },
  {
    id: 'T23', order: 23, phase: 'P4', sourceRef: 'BK-2 bước 23', template: 'cleanup-sequence',
    title: 'Thu dọn dụng cụ, rửa tay, ghi hồ sơ', goal: 'Phân loại rác đúng nơi, rửa tay và ghi phiếu theo dõi bằng số liệu đã đo.',
    hint: 'Chọn đúng nơi cho từng loại rác (kim → hộp vật sắc nhọn; bơm tiêm/gạc/vỏ chai → túi rác [ĐX]), bấm rửa tay và ghi đủ 3 giá trị phiếu theo dõi (HA 110/70, mạch 86, nhiệt 37,0 °C). Sai/thiếu → cờ đỏ R19.',
    points: 1, critical: false, aseptic: 'minor', requiresToolIds: ['D17', 'D18', 'D16'], dependsOn: ['T22'], redId: 'R19',
    wasteItems: [
      { id: 'w-needle', label: 'Kim truyền máu đã tháo', correct: 'sharps' },
      { id: 'w-syringe', label: 'Bơm tiêm đã qua sử dụng', correct: 'bag' },
      { id: 'w-gauze', label: 'Gạc/bông đã dùng', correct: 'bag' },
      { id: 'w-vial', label: 'Vỏ chai/ống dung dịch', correct: 'bag' }
    ],
    bins: [
      { id: 'sharps', label: 'Hộp đựng vật sắc nhọn (D17)' },
      { id: 'bag', label: 'Túi rác thải y tế/sinh hoạt (D18) [ĐX]' }
    ],
    handwashLabel: 'Rửa tay / sát khuẩn tay sau khi tháo găng (D16)',
    chartFields: [
      { id: 'chartBp', label: 'Huyết áp sau truyền (mmHg)', placeholder: 'VD: 110/70' },
      { id: 'chartPulse', label: 'Mạch (lần/phút)', placeholder: 'VD: 86' },
      { id: 'chartTemp', label: 'Nhiệt độ (°C)', placeholder: 'VD: 37,0' }
    ],
    submitLabel: 'Hoàn tất bước 23',
    feedbackDone: 'Đã thu dọn, phân loại rác đúng nơi, rửa tay và ghi phiếu theo dõi đầy đủ ✓',
    feedbackWrong: 'Bỏ kim sai hộp/ghi hồ sơ thiếu-sai/không rửa tay → cờ đỏ R19.'
  }
);

// ---------------------------------------------------------------------------
// 7. Mở đầu, Chặng 5 – Kết quả, siêu dữ liệu
// ---------------------------------------------------------------------------
challenge1.briefing = challenge1.briefing || {};
const home = {
  eyebrow: 'Hành trình 4 chặng · Chặng 5 – Kết quả',
  heading: 'Truyền máu an toàn – từ nhận định đến kết quả',
  intro: 'Bạn là điều dưỡng thực hiện truyền máu cho ông Trịnh Văn B (nam, 1984, phòng D.401, giường 3, BN-0003; nôn ra máu – xuất huyết tiêu hóa). Hành trình gồm 4 chặng: Nhận định & 5 đúng → Sinh hiệu → Soạn mâm dụng cụ → Kỹ thuật truyền máu, rồi chốt ở Chặng 5 – Kết quả. Mọi lỗi được ghi bằng cờ vàng (trừ điểm, được sửa 1 lần) hoặc cờ đỏ (lỗi điểm liệt, không trừ điểm nhưng cuối màn RỚT).',
  facts: clone(v03.challenge1.briefing.facts).concat([
    { label: 'Tổng điểm tối đa', value: '53 điểm [ĐX] · P1 8 + P2 4 + P3 18 + P4 23' }
  ]),
  flagLegend: clone(v03.challenge1.briefing.flagsIntro),
  startCta: 'Bắt đầu Chặng 1',
  note: 'Một lượt 4 chặng khoảng 15–25 phút trên máy tính · Ca bệnh, tên, túi máu đều hư cấu · Điểm, ngưỡng 80% và các giá trị [ĐX] tạm tính, sẽ cân chỉnh khi chơi thử.'
};
const result = {
  phaseId: 'P5', order: 5, title: 'Kết quả', heading: 'Chặng 5 – Kết quả',
  subtitle: 'Chốt điểm & xếp loại sau 4 chặng',
  intro: 'Đây là kết quả chính thức của cả lượt chơi: tổng điểm theo 4 chặng, danh sách cờ vàng/cờ đỏ, dụng cụ còn thiếu trong mâm, bước bị chặn và gợi ý ôn tập.',
  statusLabels: { DAT: 'ĐẠT', ROT: 'RỚT' },
  statusNotes: {
    DAT: 'Không có cờ đỏ và tỉ lệ điểm đạt ngưỡng 80% [ĐX].',
    ROT: 'Có ít nhất 1 cờ đỏ hoặc tỉ lệ điểm dưới ngưỡng 80% [ĐX].'
  },
  scoreNote: 'Điểm = 53 − cờ vàng (−1/cờ) − dụng cụ thiếu trong mâm [ĐX]. Cờ đỏ không trừ điểm nhưng bất kỳ cờ đỏ nào cũng làm RỚT.',
  pendingNote: 'Toàn bộ số liệu sinh hiệu, y lệnh, ngưỡng, danh mục đồ nhiễu, tốc độ giọt và cách tính điểm (53 điểm, −1/cờ vàng, ngưỡng 80%) là [ĐX] đang chờ chủ dự án cân chỉnh khi chơi thử và chờ Gói 2 (C8, K1–K8, Q3, Q7) / Gói 3 (T1–T7, Q6, Q8–Q10).',
  reviewHints: {
    P1: 'Ôn lại quy tắc định danh (hỏi trực tiếp, ≥ 2 định danh), AIDET, đối chiếu phiếu truyền máu – y lệnh – túi máu, đọc test nhóm máu và Phiếu “5 đúng”.',
    P2: 'Ôn kỹ thuật đo huyết áp, đếm mạch 30 giây × 2, đo nhiệt độ đúng vị trí và ngưỡng sinh hiệu bình thường [ĐX].',
    P3: 'Ôn danh mục soạn mâm: 4 dụng cụ vô khuẩn trong mâm + 8 dụng cụ sạch ngoài mâm + 4 dụng cụ/máy ngoài xe (D08 đồng hồ kim giây đeo sẵn trên tay), nguyên tắc vô khuẩn và cách loại 6 đồ nhiễu.',
    P4: 'Ôn thứ tự 23 bước kỹ thuật truyền máu, các thao tác vô khuẩn (đầu nối, thân kim, sát khuẩn ≥ 5 cm, gạc vô khuẩn), theo dõi 15 phút đầu và ghi hồ sơ.'
  },
  reflections: [
    '1. Điều gì giúp bạn xác định đúng người bệnh và đúng túi máu ở lần kiểm tra thứ 3 tại giường?',
    '2. Hành vi nào ở Chặng 3–4 bạn thấy dễ vi phạm vô khuẩn nhất? Bạn sẽ làm gì để phòng tránh?',
    '3. Nếu người bệnh có dấu hiệu bất thường trong 15 phút đầu, bạn sẽ kiểm tra gì và báo ai trước tiên?'
  ],
  restartLabel: 'Làm lại từ đầu (4 chặng)', homeLabel: 'Về màn mở đầu'
};

const flow = clone(v03.flow);
flow.scope = 'MVP: 4 chặng + Kết quả (khối Truyền máu). M1: Chặng 1; M2: Chặng 2–3; M3: Chặng 4 + Chặng 5 – Kết quả đầy đủ.';
flow.trayConsequence = 'Thiếu dụng cụ trong mâm → 0 điểm dụng cụ đó + bước Chặng 4 cần dụng cụ bị chặn, báo “Thiếu dụng cụ: …”; người chơi quay lại Chặng 3 để lấy bổ sung rồi trở lại bước đang dở.';
flow.chapterFlow = ['briefing (màn mở đầu)', 'Chặng 1: 8 bước → tổng kết chặng tạm tính', 'Chặng 2: 5 bước → tổng kết chặng tạm tính', 'Chặng 3: 3 bước → tổng kết chặng tạm tính', 'Chặng 4: 23 bước → tổng kết chặng tạm tính', 'Chặng 5: Kết quả đầy đủ (ĐẠT/RỚT)'];
flow.scoringRule = 'Cờ vàng = −1 điểm/cờ (sửa được 1 lần; đã sửa → bỏ cờ + ghi −1; chưa sửa → giữ cờ + cuối màn −1). Cờ đỏ = 0 điểm trừ, cảnh báo lỗi cụ thể, cuối màn ≥1 cờ đỏ → RỚT. Thiếu dụng cụ trong mâm (sau khi chốt ở P3-03) = −1 điểm/dụng cụ. Tỉ lệ < 80% → RỚT.';

const openItems = clone(v03.openItems);
openItems.push(
  { id: 'TUNE-4', topic: 'Chốt tổng điểm & ngưỡng v0.4', question: 'Tổng 53 điểm [ĐX] (P1 8 + P2 4 + P3 18 + P4 23), ngưỡng 80% = 42,4 → 43/53 ĐẠT; 10 cờ vàng còn 43/53 (ĐẠT), 11 cờ vàng còn 42/53 (RỚT). Có giữ không?', status: 'cho-ban-khi-choi-thu-M2-M3', ref: 'NPSim_QuyTac_CoVaChamDiem_v0.1.md §7' },
  { id: 'GOI-2', topic: 'Gói 2 – sinh hiệu & ngưỡng (C8, K1–K8, Q3, Q7)', question: 'Bảng kiểm kỹ thuật đo huyết áp, cách đếm mạch/đo nhiệt độ, ngưỡng bình thường, baseline 110/70 · 86 · 37,0 °C, đo 1 lần rồi xác nhận ở T02.', status: 'cho-goi-2' },
  { id: 'GOI-3', topic: 'Gói 3 – Chặng 4 (T1–T7, Q6, Q8–Q10)', question: 'Nội dung dặn dò T21, nhánh T19 (Oehlecker/theo dõi 15 phút), rác 1 hay 2 túi, tốc độ y lệnh 20 giọt/phút, danh mục điểm liệt & mức cờ R09–R19/Y09–Y20.', status: 'cho-goi-3' },
  { id: 'DX-M2-M3', topic: 'Xác nhận mặc định [ĐX] của M2–M3', question: 'P2-04 0 điểm không trừ; T21 vẫn 1 điểm trong 23 bước (bỏ qua → Y19); D10 gối kê tay vẫn tính 1 điểm dụng cụ nhưng không chặn T08; đặt nhầm dụng cụ chỉ nhắc nhở, không trừ điểm; 6 món đồ nhiễu; D18 dùng 1 túi gộp; T19 chấp nhận cả 2 nhánh; T20 y lệnh 20 giọt/phút; R08 cho bỏ khẩu trang/rửa tay.', status: 'cho-chu-du-an-xac-nhan' }
);

const baseChangelog = clone(v03.changelog);
baseChangelog[3] = 'Test nhóm máu: ảnh thật → card hư cấu assets/lab/dinh-nhom-mau-card.svg (4 giếng: Anti-A, Anti-B, Anti-D, Control); đọc kết hợp ABO + Rh (ABO 4 đáp án + Rh D+/D−; sai → cờ đỏ R07).';
baseChangelog[5] = 'Túi máu: nhóm O → nhóm A; Rh D+ khớp card test 4 giếng (Anti-D +); y lệnh 09:00 · 20 giọt/phút · 250 ml · BS. Lê Minh K; tên điều dưỡng nhập tự do ở P1-06 (mặc định gợi ý “Ngô Thị D” cho các mục trước P1-06).';
const changelog = baseChangelog.concat([
  'v0.4 (M2/M3): thêm Chặng 2 – Sinh hiệu (P2-01..P2-05; baseline [ĐX] HA 110/70 mmHg · mạch 86 lần/phút · nhiệt độ 37,0 °C; ngưỡng 90/60–140/90 · 60–100 · 36,5–37,5 °C), Chặng 3 – Soạn mâm (P3-01..P3-03; 18 dụng cụ thật + 6 đồ nhiễu, 3 vùng), Chặng 4 – Kỹ thuật truyền máu (T01–T23) và Chặng 5 – Kết quả đầy đủ. [Đã cập nhật ở mục 12–13: Chặng 3 còn 17 dụng cụ thật (bỏ D12), 4 vùng kéo-thả.]',
  'Danh mục cờ v0.4: 39 mã – 20 cờ vàng (Y01–Y20) + 19 cờ đỏ (R01–R19); Y05–Y08 & R08 cho Chặng 2–3, Y09–Y20 & R09–R19 cho Chặng 4.',
  'Chấm điểm [ĐX]: P1 8 + P2 4 + P3 19 + P4 23 = 54 điểm; trừ động dụng cụ thiếu sau khi chốt mâm (P3-03); cờ đỏ 0 điểm trừ; ngưỡng 80%. [Đã cập nhật ở mục 13: P3 18 điểm, tổng 53 điểm.]',
  'Dữ liệu P2–P4 legacy v0.2 (placeholder, “bà”, ảnh assets/tools/*.png chưa có) đã thay bằng cấu hình mới cho steps-m2.js/steps-m3.js; icon dụng cụ vẽ SVG nội tuyến hư cấu.',
  'Chặng 2 đo 1 lần, T02 xác nhận baseline (Q7 [ĐX]); T19 chấp nhận 2 nhánh; T20 y lệnh 20 giọt/phút; D18 1 túi gộp (Q8 [ĐX]).',
  'Cập nhật demo-crayon 29/12/2026: P1-07 thêm giếng Anti-D + câu hỏi Rh, đọc kết hợp ABO + Rh, tên điều dưỡng P1-06 hiển thị trên thẻ test; P1-06 đổi tên điều dưỡng sang ô nhập text bắt buộc (trim, tối đa 60 ký tự); P2-03 đổi “3–5 phút / chờ tiếng bíp” thành giữ đủ 2 phút; P1-03 bỏ chữ “câu dẫn dắt” khỏi 2 nhãn; Chặng 3 chia 4 vùng kéo-thả (Trong mâm / Ngoài mâm / Ngoài xe / Đồ nhiễu), D08 đeo sẵn trên tay, D12 [ĐX] xếp Ngoài xe – đã bỏ ở mục 13; T06 thanh trượt dọc ngang tầm bầu đếm giọt.',
  'Cập nhật demo-crayon 29/12/2026 (vòng 2 – xác nhận của chủ dự án): bỏ D12 bồn hạt đậu khỏi danh mục Chặng 3 (còn 17 dụng cụ thật: 4 trong mâm, 8 ngoài mâm, 4 ngoài xe + D08 đeo sẵn trên tay); P3 còn 18 điểm, tổng 53 điểm; T07 vẫn mô tả thao tác đuổi khí vào bồn hạt đậu (thiết bị có sẵn) nhưng không còn yêu cầu D12 trong mâm.',
  'Đồng bộ nguồn chuẩn & app 29/12/2026 (A+B): chốt logic game (bỏ D12, 17 dụng cụ thật, P3 18, tổng 53, ngưỡng 80% = 42,4 → 43/53 ĐẠT – 42/53 RỚT); T07 ghi chú bồn hạt đậu là thiết bị có sẵn, không thuộc mâm dụng cụ; D08 zone “tren-tay” là vùng ảo ngoài tray.zones; sửa phiên cũ còn maxPoints 54; breakdown trừ theo item.points; goFixTools chọn đúng P3-02/P3-03.'
]);
const assumptions = [
  'Chặng 1 giữ nguyên nội dung Gói 1 + vòng 2 (25/12/2026) và 8 bước đã kiểm thử M1.',
  '4 dòng 2–5 của “5 đúng” vẫn là đề xuất [ĐX] (chip CHỜ DUYỆT) – R7 giữ giả định, chờ chuyên gia duyệt (Gói 3).',
  'M2/M3 dùng mặc định [ĐX] khi chưa có Gói 2 (C8, K1–K8, Q3, Q7) & Gói 3 (T1–T7, Q6, Q8–Q10): sinh hiệu baseline & ngưỡng; 6 đồ nhiễu; đặt nhầm dụng cụ chỉ nhắc nhở không trừ điểm; P2-04 0 điểm; T21 1 điểm (bỏ qua → Y19); D10 tính điểm nhưng không chặn T08; D18 1 túi gộp; T19 cho phép cả 2 nhánh; T20 20 giọt/phút; toàn bộ cờ Y05–Y20/R08–R19.',
  'Ảnh dụng cụ thật (assets/tools/*.png) chưa có → dùng icon SVG nội tuyến hư cấu cho mâm dụng cụ; không dùng ảnh thật.',
  'Tổng điểm 53, −1/cờ vàng, 80% và các số liệu lâm sàng là [ĐX] tạm tính – sẽ cân chỉnh khi chủ dự án chơi thử.',
  'P3 chỉ trừ dụng cụ thiếu sau khi chốt mâm ở P3-03; quay lại Chặng 3 lấy bổ sung sẽ được tính lại (trừ động).',
  'Demo-crayon 29/12/2026 (vòng 2): D12 bồn hạt đậu đã bỏ khỏi danh mục Chặng 3 theo xác nhận của chủ dự án (còn 17 dụng cụ thật; T07 vẫn mô tả đuổi khí vào bồn hạt đậu nhưng không yêu cầu D12 trong mâm); D08 đồng hồ kim giây đeo sẵn trên tay điều dưỡng (auto, vẫn tính 1 điểm); T01 giữ nguyên 3 vùng Bắt buộc / Nên làm / Không làm.',
  'T07: bồn hạt đậu có dung dịch khử khuẩn là thiết bị có sẵn tại khu vực thực hành, không thuộc mâm dụng cụ (Chặng 3); D08 có zone “tren-tay” là vùng ảo ngoài tray.zones (carried/auto, vẫn tính 1 điểm).'
];

const interactions = clone(v03.interactions.filter((i) => !/^int-(p2|p3|step)/.test(i.id)));
const newItems = [];
[...challenge2.steps, ...challenge3.steps, ...challenge4.steps].forEach((s) => {
  const it = {
    id: s.id, phase: s.phase, order: s.order, text: s.title, kind: s.template === 'tray-sort' ? 'tray-sort' : 'step',
    template: s.template, sourceRef: s.sourceRef, points: s.points, critical: !!s.critical,
    aseptic: s.aseptic || 'none', dependsOn: s.dependsOn || [], requiresTools: s.requiresToolIds || [],
    feedbackDone: s.feedbackDone, feedbackWrong: s.feedbackWrong, status: '[ĐX] mặc định v0.4'
  };
  if (s.optional) it.optional = true;
  newItems.push(it);
});
const items = clone(v03.items.filter((i) => /^P1-/.test(i.id))).concat(newItems);
{
  const it06 = items.find((i) => i.id === 'P1-06');
  if (it06) it06.text = p106.text;
  const it07 = items.find((i) => i.id === 'P1-07');
  if (it07) { it07.title = p107.title; it07.text = p107.text; }
}

const out = {
  schemaVersion: '0.4',
  version: '0.4',
  updatedAt: '2026-12-29',
  status: 'M2-M3-da-trien-khai-theo-DX',
  procedureId: v03.procedureId,
  title: 'Quy trình truyền máu – Dữ liệu nội dung v0.4 (Chặng 1–4 + Kết quả, mặc định [ĐX])',
  sourceDoc: v03.sourceDoc,
  sourceSpec: clone(v03.sourceSpec),
  supersedes: 'NPSim_Content_TruyenMau_v0.3.json',
  disclaimer: v03.disclaimer,
  changelog,
  assumptions,
  caseData,
  phases,
  flow,
  home,
  result,
  challenges: [clone(challenge1), challenge2, challenge3, challenge4],
  items,
  challenge1,
  challenge2,
  challenge3,
  challenge4,
  tray,
  vitals,
  events: [],
  eventsNote: 'Chưa bổ sung tình huống bất thường (sinh hiệu bất thường, phản ứng truyền máu) – chờ Gói 2/3; nhánh T19 hiện ghi nhận “chưa phát hiện bất thường” [ĐX].',
  scoring,
  flagCatalog,
  interactions,
  interactionsNote: 'P1 giữ từ v0.3; P2–P4 dựng trực tiếp trong app/steps-m2.js & app/steps-m3.js (cấu hình nằm trong challenge2–4).',
  openItems
};

fs.writeFileSync(path.join(root, 'data', 'NPSim_Content_TruyenMau_v0.4.json'), JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log('Wrote data/NPSim_Content_TruyenMau_v0.4.json (' + fs.statSync(path.join(root, 'data', 'NPSim_Content_TruyenMau_v0.4.json')).size + ' bytes)');
console.log('flagCatalog:', flagCatalog.length, '(yellow', flagCatalog.filter((f) => f.kind === 'yellow').length + ', red', flagCatalog.filter((f) => f.kind === 'red').length + ')');
console.log('steps:', 'P1=' + challenge1.steps.length, 'P2=' + challenge2.steps.length, 'P3=' + challenge3.steps.length, 'P4=' + challenge4.steps.length);
console.log('tray items:', tray.items.length, '(real', tray.items.filter((i) => !i.distractor).length + ', distractors', tray.items.filter((i) => i.distractor).length + ')');
console.log('maxPointsTotal:', scoring.maxPointsTotal, '| items:', items.length);




