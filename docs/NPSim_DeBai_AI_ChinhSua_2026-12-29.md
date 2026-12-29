# NPSim “Mistery:01” — Đề bài bàn giao cho AI chỉnh sửa

- **Ngày lập:** 2026-12-29
- **Trạng thái:** Đã khảo sát, ghi đề bài và **triển khai xong trên `demo-crayon/`** (29/12/2026) — chi tiết ở **mục 7**. Không sửa `app/`, không sửa tài liệu kế hoạch khác.
- **Quy ước nhãn:**
  - `[PDF]`: thông tin đọc trực tiếp từ bảng kiểm gốc `docs/references/BK TRUYỀN MÁU -2026.pdf` (2 trang).
  - `[ĐX]`: đề xuất thiết kế của AI, **chưa được duyệt**.
  - `[HỎI]`: điểm chưa rõ, cần người dùng chốt trước khi sửa.

---

## 0. Prompt copy-paste cho AI

```text
Bạn là kỹ sư front-end/nội dung cho game mô phỏng NPSim “Mistery:01” tại
D:\project\2026\tesst\mistery-01 (tiếng Việt, chạy trực tiếp qua file://, desktop 1280×720+).

TRƯỚC KHI LÀM:
1. Đọc kỹ docs/NPSim_DeBai_AI_ChinhSua_2026-12-29.md.
2. Đọc README.md, data/NPSim_Content_TruyenMau_v0.4.json và các file app/steps-*.js liên quan.
3. Không tự sửa file game cho tới khi người dùng trả lời các câu [HỎI] — đặc biệt mục 5 (Chặng 1 bước 8)
   đang thiếu nội dung yêu cầu.

NHIỆM VỤ (9 mục theo yêu cầu gốc):
1. P1-07: bổ sung test nhóm máu Rh+ / Rh−.
2. P1-06: tên điều dưỡng cho phép tự nhập.
3. P2-03: đổi thời gian đo nhiệt độ thành 2 phút.
4. P1-03: bỏ phần “câu dẫn dắt” khỏi câu hỏi/đáp án.
5. P1-08: chờ người dùng bổ sung yêu cầu còn thiếu.
6. Chặng 3 (P3-02/P3-03): chuyển sang kéo-thả, chia 4 vùng: Trong mâm / Ngoài mâm / Ngoài xe / Đồ nhiễu.
7. Tài liệu bảng kiểm & xe dụng cụ: đối chiếu PDF, liệt kê vật phẩm, thiết kế xe 3 vị trí (chờ người dùng phân vùng).
8. T01: làm rõ đâu là nên làm / không nên làm và cờ đỏ R09.
9. T06: thanh phần trăm bầu đếm giọt đổi thành thanh thẳng đứng, căn tương đương bầu đếm giọt
   (xác nhận lại T06 hay T07).

RÀNG BUỘC:
- Giữ nguyên mô hình 54 điểm [ĐX] (P1 8 + P2 4 + P3 19 + P4 23), 39 bước, 39 cờ (19 đỏ, 20 vàng),
  ngưỡng 80% = 44/54, quy tắc “có ≥1 cờ đỏ = RỚT” nếu người dùng chưa đồng ý đổi.
- Không tự ý sửa docs/ thiết kế; nếu cần sửa docs thì hỏi trước.
- Nội dung sinh từ tools/build_content_v03.mjs / build_content_v04.mjs rồi build app/content.js;
  nếu sửa cả demo-crayon thì phải đồng bộ demo-crayon/simulation/content.js và các steps-* tương ứng.
- Chạy lại 3 bộ test Node và e2e_browser (app + --crayon nếu sửa cả hai).
- Trả lời bằng tiếng Việt, ngắn gọn, nêu rõ giả định [ĐX] và câu hỏi [HỎI].
```

---

## 1. Tóm tắt nhanh 9 yêu cầu

| # | Yêu cầu người dùng | Vị trí hiện tại | Đề xuất `[ĐX]` | Cần chốt `[HỎI]` |
|---|---|---|---|---|
| 1 | Thêm test nhóm máu RH+ / RH− | P1-07 chỉ đọc ABO, card 3 giếng Anti-A / Anti-B / Control; Rh D+ là giả định `[ĐX]` trên túi máu | Thêm giếng Anti-D; đọc kết hợp ABO + Rh; giữ 1 điểm/R07 | Ca giữ Rh D+ hay đổi Rh−? Ký hiệu `Rh+`/`Rh−` hay `Rh D+`/`Rh D−`? Hỏi gộp hay 2 câu? |
| 2 | Tên điều dưỡng có thể tự nhập | P1-06 là `<select>` 3 lựa chọn; tên “Ngô Thị D” hard-code ở nhiều nơi | Đổi thành ô nhập text, trim/escape, bắt buộc, mặc định “Ngô Thị D” | Chỉ ở P1-06 hay dùng xuyên suốt (AIDET P1-02, nhãn túi, thẻ SVG)? Lưu phiên hay lâu dài? |
| 3 | Đo nhiệt độ trong 2 phút | P2-03 app: 2 stage không có timer; văn bản ghi 3–5 phút. Demo có stage giữ 3–5 phút | Đổi toàn bộ thành 2 phút; ưu tiên thêm stage giữ 2 phút mô phỏng (không chờ thật) | Chỉ sửa chữ hay thêm stage giữ? Giữ “hoặc đến khi có tiếng bíp”? |
| 4 | P1-03: bỏ “(câu dẫn dắt)” | Còn trong nhãn câu hỏi, nhãn đáp án, chip UI, feedback và hint | Bỏ khỏi nhãn hiển thị; giữ logic `role: "decoy"` / `onlyIfDecoy` | Có bỏ luôn chip “Câu dẫn dắt”, feedback và hint không? |
| 5 | P1-08 (nội dung bị thiếu) | “Phiếu 5 đúng”, 5 dòng bằng chứng; chưa có yêu cầu cụ thể | Chưa đề xuất gì cho tới khi có yêu cầu | **Cần người dùng gõ tiếp:** “Chặng 1 bước 8, …” muốn sửa/thêm gì? |
| 6 | Chặng 3: kéo-thả, 4 vùng, đồ nhiễu bên ngoài | P3-02/P3-03: chọn-rồi-chạm, 3 vùng, 18 dụng cụ + 6 đồ nhiễu | 4 vùng: Trong mâm / Ngoài mâm (trên xe) / Ngoài xe / Đồ nhiễu; DnD + click/keyboard fallback | Tên vùng, phân vùng 13 dụng cụ sạch, giữ 2 bước hay gộp, chính sách sai vùng/đồ nhiễu, D14? |
| 7 | Đọc tài liệu, thiết kế xe tiêm, liệt kê vật phẩm | PDF không nhắc “xe tiêm”/3 vị trí; chỉ có 18 dụng cụ; docs chỉ ghi “xe dụng cụ 2 tầng bên phải” | Liệt kê 18 dụng cụ + gợi ý 3 vị trí trên xe và sơ đồ | Người dùng tự phân vùng 3 vị trí; xác nhận “xe tiêm” = “xe dụng cụ” |
| 8 | Chặng 4 bước 1 (T01) chưa rõ | T01: 7 thẻ bật/tắt + 1 thẻ dẫn dắt; R09 chỉ khi thiếu mục bắt buộc | Làm rõ 3 nhóm: Bắt buộc / Nên làm / Không nên làm; ghi rõ R09 | Giữ toggle hay chuyển xếp 3 vùng? Câu dẫn dắt có kích R09 không? “Chào hỏi” vẫn tùy chọn? |
| 9 | Chặng 4 bước 7: thanh % bầu đếm giọt thành thanh đứng | Thanh % nằm ở **T06**, không phải T07; đang nằm ngang bên phải SVG | Đặt thanh dọc cạnh bầu đếm giọt, căn vạch 0% / ½ / ⅔ / 100%, đồng bộ SVG | Xác nhận T06 hay T07? Giữ ID/action cũ và ngưỡng 50–67%? |

> **Lưu ý về cách đánh số:** yêu cầu gốc có 9 ý; mục 6 (kéo-thả 4 vùng) và mục 7 (xe dụng cụ 3 vị trí) cùng thuộc Chặng 3 nên phần phân tích chi tiết gộp ở mục 3.6.

---

## 2. Kiến trúc game, nguồn dữ liệu & quy tắc bất biến

### 2.1 Cấu trúc & luồng game

- Game mô phỏng quy trình truyền máu tiếng Việt **“Mistery:01 — NPSim”**, gồm 5 chặng:
  - **P1** Nhận định & 5 đúng: 8 bước `P1-01` → `P1-08`, tối đa **8 điểm**.
  - **P2** Sinh hiệu: 5 bước `P2-01` → `P2-05`, tối đa **4 điểm** (`P2-04` tùy chọn 0 điểm `[ĐX]`).
  - **P3** Soạn mâm dụng cụ: 3 bước `P3-01` → `P3-03`, tối đa **19 điểm** (P3-01 1 điểm + 18 dụng cụ × 1 điểm).
  - **P4** Kỹ thuật truyền máu: 23 bước `T01` → `T23`, tối đa **23 điểm**.
  - **P5** Kết quả: màn kết quả ĐẠT / RỚT.
- Tổng: **54 điểm `[ĐX]`**, **39 bước**, **39 cờ** trong `flagCatalog` (19 đỏ + 20 vàng).
- Công thức điểm: `score = 54 − Σ cờ vàng − số dụng cụ thiếu trong mâm` (không âm).
- **Cờ đỏ:** trừ 0 điểm nhưng **bất kỳ cờ đỏ nào = RỚT**; **cờ vàng:** −1 điểm; ngưỡng ĐẠT: **≥ 80% = 44/54**.
- Chạy trực tiếp `index.html` qua `file://`; không có backend.

### 2.2 Hai bản game cần phân biệt

| Bản | Đường dẫn chính | Ghi chú |
|---|---|---|
| **Game chính (app)** | `index.html`, `app/app.js`, `app/engine.js`, `app/content.js`, `app/ui.js`, `app/steps-a.js`, `app/steps-b.js`, `app/steps-m2.js`, `app/steps-m3a.js`, `app/steps-m3b.js`, `app/styles.css` | Bản chuẩn để test `e2e_browser.mjs` |
| **Demo crayon** | `demo-crayon/index.html`, `demo-crayon/crayon.js`, `demo-crayon/crayon.css`, `demo-crayon/simulation/*` | Fork giao diện riêng; có thêm lớp tương tác `mg-*`, guide/remember, hold-to-confirm ở P2-03, hotspot giếng test ở P1-07 |

- `engine.js`, `content.js`, `ui.js` hiện là bản sao giống nhau giữa `app/` và `demo-crayon/simulation/`.
- **`steps-a.js`, `steps-b.js`, `steps-m2.js`, `steps-m3a.js`, `steps-m3b.js` khác nhau giữa hai bản.** Không giả định sửa app là demo tự động nhận.
- `demo-crayon/assets/lab/dinh-nhom-mau-card.svg` cũng là bản sao của `assets/lab/dinh-nhom-mau-card.svg`.
- **`[HỎI]` Phạm vi sửa:** chỉ `app/`, chỉ `demo-crayon/`, hay cả hai? Mặc định đề xuất `[ĐX]`: sửa cả hai nếu người dùng muốn demo và game chính đồng bộ.

### 2.3 Pipeline nội dung — cực kỳ quan trọng

```
tools/build_content_v03.mjs  ──(node)──►  data/NPSim_Content_TruyenMau_v0.3.json
                                                │
tools/build_content_v04.mjs  ◄──────────────────┘  (clone Chặng 1 từ v0.3; dựng Chặng 2–4)
        │
        ▼
data/NPSim_Content_TruyenMau_v0.4.json   ← nguồn nội dung hiện hành
        │  node tools/build_content_js.mjs
        ▼
app/content.js  ──(copy thủ công nếu cần)──►  demo-crayon/simulation/content.js
```

- `app/content.js` **tự sinh** từ JSON v0.4; không sửa tay file này.
- `tools/build_content_v04.mjs` **đọc lại v0.3** để clone Chặng 1. Nếu sửa trực tiếp JSON v0.4 rồi chạy lại `build_content_v04.mjs`, thay đổi sẽ bị ghi đè.
- Vì vậy khi sửa nội dung:
  - Nội dung **Chặng 1 (P1)**: sửa `tools/build_content_v03.mjs` → chạy `node tools/build_content_v03.mjs` → chạy `node tools/build_content_v04.mjs` → chạy `node tools/build_content_js.mjs`.
  - Nội dung **Chặng 2–4 (P2–P4)**: sửa `tools/build_content_v04.mjs` → chạy `node tools/build_content_v04.mjs` → chạy `node tools/build_content_js.mjs`.
  - Sau đó copy `app/content.js` sang `demo-crayon/simulation/content.js` nếu sửa demo.
- Một số chuỗi hiển thị vẫn hard-code trong `steps-*.js`, `demo-crayon/index.html`, SVG nên phải rà cả hai phía.

### 2.4 Kiểm thử hiện có

Chạy tại thư mục gốc repo:

```powershell
node tests/engine.test.mjs       # 24 test engine, điểm 54, mâm dụng cụ, dữ liệu v0.4
node tests/flow.test.mjs         # 18 test luồng Chặng 1
node tests/flow23.test.mjs       # 12 test luồng Chặng 2–4 + Kết quả
$env:NPSIM_BROWSER = 'C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe' # theo README, dùng Chromium
node tools/e2e_browser.mjs       # e2e game chính
node tools/e2e_browser.mjs --crayon  # e2e demo crayon
```

- Trước khi sửa nên chạy baseline; sau khi sửa phải cập nhật test cho hành vi mới và chạy lại toàn bộ.
- `tools/e2e_browser.mjs` có các chỗ phụ thuộc id/field, ví dụ `setField('nurse', 'Ngô Thị D')`, `setField('fillPct', ...)`, `#drip-readout`.

---

## 3. Phân tích chi tiết từng hạng mục

### 3.1. P1-07 — Bổ sung test nhóm máu Rh+ / Rh−

**Hiện trạng mã:**

- `challenge1.steps[P1-07]` là trắc nghiệm ABO 4 đáp án `A / B / AB / O`, đáp án đúng `A`; sai → cờ đỏ **R07**.
- Card hư cấu `assets/lab/dinh-nhom-mau-card.svg` có **3 giếng**: Anti-A (có ngưng kết `+`), Anti-B (`−`), Control (`−`). Chưa có Anti-D; tiêu đề/alt/desc cũng chỉ mô tả 3 giếng.
- `caseData.bloodBag`:
  - `abo: "A"`, `rh: "D+"`, `rhAssumed: true`.
  - `note`: “Nhóm A khớp card test hư cấu (Anti-A +, Anti-B −, Control −). Rh D+ là giả định `[ĐX]` – ảnh test chỉ đọc ABO (R8e).”
- `caseData.labTest`: `type: "Định nhóm máu ABO tại giường"`, `methodNote`, `options`, `explanation` chỉ nói ABO; `rhNote`: “Chỉ đọc ABO từ card; Rh D+ là giả định `[ĐX]` trên nhãn túi/hồ sơ.”
- Bằng chứng `ev-lab.lines`: `Anti-A (+ ngưng kết)`, `Anti-B (−) · Control (−)`, `Kết luận: nhóm A`.
- Tài liệu `docs/NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md` mục C9/R8e ghi Rh D+ là giả định trên nhãn túi/hồ sơ; ảnh/card chỉ đọc ABO.
- Demo `demo-crayon/simulation/steps-b.js` P1-07 có thêm 3 hotspot tương ứng 3 giếng (toạ độ xấp xỉ `A: 21.25, y: 36.7`; `B: 50, y: 36.7`; `C: 78.75, y: 36.7`) và phần zoom ảnh; `demo-crayon/assets/lab/dinh-nhom-mau-card.svg` cũng là card 3 giếng.

**Đề xuất `[ĐX]`:**

- Thêm giếng **Anti-D** vào card (4 giếng: Anti-A, Anti-B, Anti-D, Control) và cập nhật `desc`/`alt`/`title` SVG.
- Cách đọc `[ĐX]`:
  - Anti-A (+) → có kháng nguyên A; Anti-B (+) → có kháng nguyên B; Control phải (−).
  - Anti-D (+) → Rh D+; Anti-D (−) kèm Control (−) → Rh D−.
- Cho người chơi chọn kết quả **ABO + Rh** (ví dụ `Nhóm A, Rh D+` / `Nhóm A, Rh−`…), có thể gộp 1 câu hỏi hoặc 2 câu con; giữ **1 điểm cho P1-07** và cờ đỏ **R07** nếu chọn sai, cập nhật thông điệp R07 tương ứng `[HỎI]`.
- Cập nhật đồng bộ: `bloodBag` (`rh`, `rhAssumed` nếu không còn là giả định), `labTest` (`type`, `imageAlt`, `methodNote`, `question`, `options`, `correctOptionId`, `explanation`, `rhNote`), `P1-07.goal/hint/text/redRules.R07`, `ev-lab.lines`, `assets/lab/dinh-nhom-mau-card.svg` cả hai bản, hotspot/zoom/remember/wellNames trong `demo-crayon/simulation/steps-b.js`.
- Cực đại `P1` vẫn là 8 điểm; tổng 54 giữ nguyên.

**`[HỎI]` cần chốt:**

1. Ca bệnh vẫn giữ **Rh D+** (khớp túi máu hiện tại) hay đổi sang **Rh−** (khi đó phải sửa cả túi máu/nhãn/phiếu truyền máu)?
2. Ký hiệu hiển thị thống nhất: `Rh+` / `Rh−` hay `Rh D+` / `Rh D−`?
3. Một câu hỏi gộp ABO + Rh (4 đáp án ABO × Rh) hay hai câu hỏi nhỏ (ABO rồi Rh)? Có giữ đúng 1 điểm và R07 không?
4. Có giữ “Control (−)” là bắt buộc để kết luận Rh− không? (đề xuất `[ĐX]`: có)

---

### 3.2. P1-06 — Tên điều dưỡng có thể tự nhập

**Hiện trạng mã:**

- `caseData.nurse = { name: "Điều dưỡng Ngô Thị D", shortName: "Ngô Thị D", assumed: true }`.
- `P1-06` trong JSON có trường `nurse` dạng **chọn** (`select`) với 3 lựa chọn `["Ngô Thị D", "Trịnh Văn B", "Lê Minh K"]`, đáp án đúng `"Ngô Thị D"`.
- `app/steps-b.js`:
  - `LABEL_FIELD_NAMES.nurse = 'Tên điều dưỡng thực hiện'`.
  - `labelPreview` hiển thị `v.nurse` trong nhãn túi máu.
  - `steps-b.js` đã có nhánh render `f.type === 'text'` nhưng P1-06 chưa dùng.
- Tên “Ngô Thị D” còn hard-code ở:
  - `data/NPSim_Content_TruyenMau_v0.4.json` (caseData, P1-02 AIDET `Con là điều dưỡng Ngô Thị D...`, P1-06 options/answer, một số câu chữ khác).
  - Generator `tools/build_content_v03.mjs` (và có thể `build_content_v04.mjs` khi clone).
  - `assets/lab/dinh-nhom-mau-card.svg` (dòng chữ “Điều dưỡng Ngô Thị D”) và bản sao trong demo.
  - `demo-crayon/index.html` (hard-code ở phần giới thiệu/khác).
  - Test: `tests/flow.test.mjs`, `tests/flow23.test.mjs`, `tests/engine.test.mjs`, `tools/e2e_browser.mjs`.
- Trong demo, `demo-crayon/simulation/steps-b.js` P1-06 cũng dùng select/tương tự.

**Đề xuất `[ĐX]`:**

- Đổi trường `nurse` của P1-06 thành ô nhập text:
  - `type="text"`, `maxlength="60"`, `autocomplete="off"`, trim trước khi lưu, escape khi render (chống XSS).
  - Bắt buộc không rỗng; nếu để trống hiển thị lỗi “Vui lòng nhập tên điều dưỡng thực hiện”.
  - Giá trị mặc định gợi ý: `Ngô Thị D` (hoặc placeholder) để không phá luồng nếu người chơi không đổi.
- Lưu trong `state` của phiên hiện tại (sessionStorage), **không** đưa vào Sổ học tập/localStorage nếu chưa có yêu cầu; không log tên tùy ý ra ngoài.
- `labelPreview` tiếp tục lấy `v.nurse`; nếu rỗng hiển thị “— chưa ghi —”.
- Không còn coi “Ngô Thị D” là đáp án đúng duy nhất của câu hỏi; mọi tên hợp lệ đều được chấp nhận (trừ rỗng/toàn khoảng trắng).
- Cập nhật test/e2e: thay thao tác chọn select bằng nhập text; kiểm tra trim/không rỗng và fallback.

**`[HỎI]` cần chốt:**

1. Tên điều dưỡng tự nhập chỉ áp dụng cho **nhãn túi máu P1-06**, hay dùng xuyên suốt cả game?
   - Nếu dùng ở **AIDET P1-02** (xảy ra *trước* P1-06): phải cho nhập tên từ đầu P1-02 hoặc dùng mặc định ở P1-02 rồi mới đổi ở P1-06.
   - Nếu dùng trên **thẻ test nhóm máu SVG**: ảnh SVG tĩnh không tự đổi chữ; cần inline SVG/overlay hoặc giữ tên mẫu trên card.
2. Có giữ **giới hạn độ dài** (đề xuất 60 ký tự) và kiểm tra ký tự đặc biệt không?
3. Có cần **nhớ tên giữa các phiên** (localStorage) hay chỉ trong phiên hiện tại (sessionStorage)?
4. Tên mặc định khi bỏ trống/không nhập có phải “Ngô Thị D” không?

---

### 3.3. P2-03 — Đo nhiệt độ trong 2 phút

**Hiện trạng mã:**

- Game chính `app/steps-m2.js` P2-03 có **2 stage trắc nghiệm**:
  1. Chọn vị trí/cách đặt nhiệt kế.
  2. Đọc kết quả `37,0 °C`.
  - Không có timer/chờ thật; chữ hướng dẫn và lựa chọn ghi **3–5 phút (hoặc đến khi có tiếng bíp)**, ghi chú trong `steps-m2.js` cũng vậy.
- Demo `demo-crayon/simulation/steps-m2.js` P2-03 có **3 stage**:
  1. Chọn vị trí đặt nhiệt kế.
  2. Giữ 3–5 phút (hold-to-confirm mô phỏng): `idleLabel: 'Giữ để kẹp nhiệt kế 3–5 phút (mô phỏng)'`, `doneLabel: 'Đã giữ đủ 3–5 phút ✓'`.
  3. Đọc kết quả.
- `[PDF]` BK-2 bước 2 chỉ ghi: “Đo huyết áp, đếm mạch, đo nhiệt độ, cho người bệnh tiêu tiểu (nếu được)” — **không quy định thời gian 2 phút hay 3–5 phút**. Mốc “2 phút” là yêu cầu người dùng, không phải trích từ PDF.

**Đề xuất `[ĐX]`:**

- Thay toàn bộ chuỗi “3–5 phút” liên quan P2-03 thành **2 phút** (kể cả ghi chú, guide, remember, feedback, idleLabel/doneLabel, hint, text).
- Ưu tiên thêm stage **giữ 2 phút mô phỏng** (hold-to-confirm hoặc bộ đếm thời gian mô phỏng, không bắt người chơi chờ thật) ở cả app và demo; nếu không, ít nhất sửa toàn bộ văn bản thành 2 phút.
- Giữ nguyên kết quả `37,0 °C`, số bước P2-03 và 1 điểm của P2-03 (không đổi 54 điểm).
- Cập nhật test `flow23.test.mjs` và `e2e_browser.mjs` nếu số stage/label thay đổi.

**`[HỎI]` cần chốt:**

1. Chỉ sửa **chữ** thành 2 phút, hay thêm **stage giữ 2 phút mô phỏng**? (đề xuất `[ĐX]`: thêm stage mô phỏng)
2. Có giữ cụm “**hoặc đến khi có tiếng bíp**” không? (ví dụ “Giữ 2 phút (hoặc đến khi có tiếng bíp)”)
3. Có áp dụng thay đổi này cho cả **demo-crayon** không?

---

### 3.4. P1-03 — Bỏ “câu dẫn dắt” khỏi phần hiển thị

**Hiện trạng mã:**

- Trong JSON `challenge1.steps[P1-03].questions`, câu mồi có:
  - `label: "“Ông có phải ông Trịnh Văn C không ạ?” (câu dẫn dắt)"`.
- `confirmOptions` có lựa chọn:
  - `label: "Trịnh Văn C (theo câu dẫn dắt)"`.
- `app/steps-a.js`:
  - Chip trạng thái thẻ câu hỏi: `q.role === 'decoy' ? 'Câu dẫn dắt' : 'Tùy chọn'` (với câu không bắt buộc).
  - Feedback sau khi hỏi câu mồi: “Người bệnh trả lời chưa rõ. **Câu dẫn dắt** dễ làm bạn gật đầu sai — hãy đối chiếu vòng đeo tay và hồ sơ.”
  - `P1-03.hint` trong JSON có câu: “Cẩn thận **câu dẫn dắt** tên gần giống.” (hiển thị ở modal trợ giúp / gợi ý bước).
- Demo `demo-crayon/simulation/steps-a.js` cũng có cùng chip `Câu dẫn dắt` và feedback tương tự.
- Logic quan trọng cần giữ: `role: "decoy"`, `onlyIfDecoy`, điều kiện xác nhận “Trịnh Văn C” và hành vi cờ đỏ **R01**; không được vô tình làm câu mồi thành đáp án đúng.

**Đề xuất `[ĐX]`:**

- Đổi nhãn câu hỏi mồi thành: `“Ông có phải ông Trịnh Văn C không ạ?”`.
- Đổi nhãn lựa chọn xác nhận thành: `Trịnh Văn C`.
- Đổi chip hiển thị `Câu dẫn dắt` thành `Tùy chọn` (hoặc bỏ hẳn chip) — **không đổi** `role: "decoy"` trong dữ liệu/logic.
- Cân nhắc làm trung tính feedback sau khi hỏi câu mồi, ví dụ: “Người bệnh trả lời chưa rõ — hãy đối chiếu vòng đeo tay và hồ sơ.” (bỏ chữ “câu dẫn dắt”).
- Cân nhắc bỏ/ẩn cụm “cẩn thận câu dẫn dắt” trong `hint` nếu người dùng muốn không để lộ gợi ý.

**`[HỎI]` cần chốt:**

1. Chỉ bỏ “(câu dẫn dắt)” khỏi **nhãn câu hỏi và đáp án**, hay bỏ luôn chữ “câu dẫn dắt” ở **chip UI, feedback, hint**? (đề xuất `[ĐX]`: bỏ khỏi toàn bộ chữ hiển thị, giữ logic nội bộ)
2. Nhãn đáp án mong muốn là `Trịnh Văn C` hay còn ghi chú khác (ví dụ “Trịnh Văn C — chưa đối chiếu”)?

---

### 3.5. P1-08 — Yêu cầu bị thiếu nội dung

**Hiện trạng mã:**

- `P1-08` là **“Phiếu đối chiếu 5 đúng”** (`challenge1.fiveRights`), 5 dòng:
  1. **FR1 — Đúng người bệnh** (`approved: true`, không chờ duyệt)
     - Bằng chứng: `ev-patient`, `ev-wristband`, `ev-chart`, `ev-sheet`.
  2. **FR2 — Đúng chế phẩm máu** (`pendingApproval: true`)
     - Bằng chứng: `ev-sheet`, `ev-order`, `ev-bag`, `ev-lab`, `ev-crossmatch`.
  3. **FR3** (`pendingApproval: true`)
     - Bằng chứng: `ev-order`, `ev-bag`, `ev-sheet`.
  4. **FR4** (`pendingApproval: true`)
     - Bằng chứng: `ev-order`, `ev-sheet`.
  5. **FR5** (`pendingApproval: true`)
     - Bằng chứng: `ev-order`, `ev-sheet`, `ev-bag`.
- Luật hiện tại: mỗi dòng cần **≥ 2 bằng chứng** từ **≥ 2 nguồn khác nhau** (`minEvidencePerRow: 2`, `minDistinctSources: 2`), sau đó bấm xác nhận từng dòng; đủ 5 dòng mới bật nút nộp; có cổng an toàn trước khi qua bước.
- `ev-crossmatch` đang là bằng chứng **chờ duyệt** (`CHỜ DUYỆT · [ĐX]`); 4 dòng sau chưa được duyệt (`approved: false`).
- `challenge1.fiveRights.note` nói: dòng FR1 theo rubric Q1 (25/12/2026); 4 dòng còn lại giữ đề xuất QuyTrinh v0.3 §2.6 `[ĐX]` – R7 chốt giữ giả định; vẫn gắn chip `[CHỜ DUYỆT]` tới khi chuyên gia duyệt. `crossMatchNote` nói phản ứng chéo tại giường được gộp vào bước 8 theo R8d, chưa có ảnh → chờ duyệt.
- `openItems` trong JSON có `TUNE-2` về cách hiểu “gộp chung phản ứng chéo vào bước 8” (hiện gộp vào P1-08; nếu gộp vào P1-07 thì chuyển thẻ).

**`[HỎI]` — bắt buộc:**

> Tin nhắn người dùng dừng ở: **“Chặng 1 bước 8,”**. Chưa có nội dung yêu cầu cụ thể.

Cần người dùng cho biết một trong các hướng (hoặc mô tả khác):

- Muốn thêm/bớt/sửa **bằng chứng** cho dòng nào?
- Muốn bỏ trạng thái `CHỜ DUYỆT` / cập nhật nội dung **phản ứng chéo**?
- Muốn thêm ảnh/minh chứng cho `ev-crossmatch`?
- Muốn đổi cách tính **điểm/cờ** của P1-08?
- Hay đang gặp **lỗi UI/luồng** cụ thể ở bước 8?

Cho tới khi có thông tin, **không tự sửa P1-08**.

---

### 3.6. Chặng 3 (P3-02/P3-03) — Kéo-thả 4 vùng + nghiên cứu xe dụng cụ

#### 3.6.1. Hiện trạng

- P3 gồm:
  - **P3-01**: vệ sinh tay / mang khẩu trang — 1 điểm, sai → cờ đỏ **R08**.
  - **P3-02**: soạn dụng cụ **trong khăn vô khuẩn** — 5 dụng cụ `D01–D05`, 0 điểm bước (điểm tính theo từng dụng cụ).
  - **P3-03**: soạn dụng cụ **ngoài khăn sạch** — 13 dụng cụ `D06–D18` + 6 đồ nhiễu `X01–X06`, 0 điểm bước.
- Tổng điểm mâm: **18 dụng cụ thật × 1 điểm = 18 điểm**; P3 = 1 + 18 = **19 điểm**.
- Tương tác hiện tại: **chọn thẻ dụng cụ → chạm nút vùng** (select-then-tap), **không phải kéo-thả**.
- 3 vùng hiện tại trong `content.tray.zones`:
  - `trong-khan-vo-khuan` — “Trong khăn – vô khuẩn” (5 dụng cụ).
  - `ngoai-khan-sach` — “Ngoài khăn – sạch” (13 dụng cụ).
  - `khong-lay` — “Không lấy (đồ nhiễu)” (6 món).
- Đồ nhiễu hiện được tự động đưa vào `discarded`/`khong-lay` dù người chơi bấm vùng nào.
- Đặt sai vùng hiện chỉ **cảnh báo**, chưa trừ điểm `[ĐX]`.
- Trạng thái mâm trong `state.tray`: `{ collected, qty, discarded, submitted }`; `engine.js` dùng `trayMissing()` để kiểm tra thiếu dụng cụ và chặn bước tương ứng; `D14` có `minQty: 3`; `D10` có `optional: true` (vẫn 1 điểm dụng cụ nhưng không chặn T08 `[ĐX]`).
- Demo crayon có thêm lớp `mg-*`/guide/remember; không dùng chung code step với app.

#### 3.6.2. Đối chiếu tài liệu bảng kiểm `[PDF]`

- File gốc: `docs/references/BK TRUYỀN MÁU -2026.pdf` (2 trang).
- **Không tìm thấy** cụm “xe tiêm”, “xe dụng cụ”, “3 vị trí” hoặc sơ đồ xe trong PDF.
- `[PDF]` BK-1 chỉ có:
  - Bước 3: “Mang khẩu trang, rửa tay”.
  - Bước 4: “Trải khăn sạch, soạn dụng cụ vô khuẩn trong khăn:” → **5 dụng cụ**.
  - Bước 5: “Soạn dụng cụ sạch ngoài khăn:” → **13 dụng cụ**.
- PDF ghi “Hộp đựng vật sắt nhọn”; game chuẩn hóa thành “Hộp đựng vật sắc nhọn”.
- Các tài liệu thiết kế game chỉ nhắc:
  - `docs/NPSim_DesignDirection_v0.1.md`: “xe dụng cụ 2 tầng bên phải”, “bồn hạt đậu trên xe”, “hộp vật sắc nhọn & túi rác” — **không có sơ đồ 3 vị trí**.
  - `docs/NPSim_Wireframe_4ManHinh_v0.2.md`: sơ đồ chỉ có `[xe dụng cụ] [trụ treo]`.
  - `docs/NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md`: chỉ chia 5 dụng cụ vô khuẩn trong khăn / 13 dụng cụ sạch ngoài khăn.
- **Kết luận:** thiết kế xe 3 vị trí và cách phân vùng 13 dụng cụ sạch là **đề xuất `[ĐX]`**, không phải trích từ bảng kiểm PDF. Người dùng sẽ tự chốt phân vùng 3 vị trí.

#### 3.6.3. Danh mục 18 dụng cụ thật + 6 đồ nhiễu

| Mã | Tên vật phẩm (game/PDF) | SL tối thiểu | Vị trí đề xuất `[ĐX]` | Ghi chú |
|---|---|---:|---|---|
| D01 | Gạc che kim (băng keo cá nhân) | 1 | **Vị trí 1 — Trong mâm (vô khuẩn)** | `[PDF]` trong khăn |
| D02 | Bơm tiêm, kim (cỡ 18–21 G) | 1 | Vị trí 1 — Trong mâm | `[PDF]` trong khăn |
| D03 | Hộp gòn vô khuẩn, chai dung dịch sát khuẩn (cồn 70°) hoặc alcohol pads | 1 | Vị trí 1 — Trong mâm | `[PDF]` trong khăn |
| D04 | Bộ dây truyền máu | 1 | Vị trí 1 — Trong mâm | `[PDF]` trong khăn |
| D05 | Bình kềm sát trùng da | 1 | Vị trí 1 — Trong mâm | `[PDF]` trong khăn |
| D06 | Hộp thuốc chống sốc | 1 | **Vị trí 2 — Ngoài mâm (trên xe)** | `[PDF]` ngoài khăn |
| D07 | Máy đo huyết áp, cây đo nhiệt độ | 1 | **Vị trí 3 — Ngoài xe** | `[PDF]` ngoài khăn |
| D08 | Đồng hồ có kim giây | 1 | Vị trí 2 — Ngoài mâm (trên xe) | `[PDF]` ngoài khăn |
| D09 | Dây garrot | 1 | Vị trí 2 — Ngoài mâm (trên xe) | `[PDF]` ngoài khăn |
| D10 | Gối kê tay (nếu cần) | 1 (tùy chọn `optional: true`) | Vị trí 2 — Ngoài mâm (trên xe) | `[PDF]` ngoài khăn; không chặn T08 `[ĐX]` |
| D11 | Giấy lót tay | 1 | Vị trí 2 — Ngoài mâm (trên xe) | `[PDF]` ngoài khăn |
| D12 | Bồn hạt đậu có chứa dung dịch khử khuẩn | 1 | Vị trí 3 — Ngoài xe (đề xuất) | **Lưu ý:** DesignDirection ghi “bồn hạt đậu trên xe”; cần người dùng chốt lại `[HỎI]` |
| D13 | Găng tay sạch | 1 (đôi) | Vị trí 2 — Ngoài mâm (trên xe) | `[PDF]` ngoài khăn |
| D14 | Băng keo (ít nhất 3 miếng) | **3** | Vị trí 2 — Ngoài mâm (trên xe) | `[PDF]` ngoài khăn; cần đủ 3 miếng |
| D15 | Trụ treo | 1 | Vị trí 3 — Ngoài xe | `[PDF]` ngoài khăn |
| D16 | Chai dung dịch sát khuẩn tay nhanh | 1 | Vị trí 2 — Ngoài mâm (trên xe) | `[PDF]` ngoài khăn |
| D17 | Hộp đựng vật sắc nhọn | 1 | Vị trí 3 — Ngoài xe | `[PDF]` ngoài khăn (PDF ghi “vật sắt nhọn”) |
| D18 | Túi đựng rác thải y tế, sinh hoạt | 1 | Vị trí 3 — Ngoài xe | `[PDF]` ngoài khăn; ghi chú Q8 đang chờ chốt 1 hay 2 túi |

**6 đồ nhiễu `[ĐX]`:**

| Mã | Tên vật phẩm | Vùng đề xuất `[ĐX]` |
|---|---|---|
| X01 | Túi chườm nóng | Đồ nhiễu — để bên ngoài |
| X02 | Khăn mặt của người bệnh | Đồ nhiễu |
| X03 | Chai Glucose 5% 500 ml | Đồ nhiễu |
| X04 | Ống hút đờm | Đồ nhiễu |
| X05 | Bộ dây truyền dịch thường | Đồ nhiễu |
| X06 | Băng cuộn vải | Đồ nhiễu |

Tổng: **18 dụng cụ thật + 6 đồ nhiễu = 24 thẻ**.

#### 3.6.4. Đề xuất 4 vùng `[ĐX]`

| Vùng | ID đề xuất `[ĐX]` | Nhãn hiển thị đề xuất | Dụng cụ |
|---|---|---|---|
| 1 | `trong-mam` | Trong mâm (vô khuẩn) | D01–D05 (5) |
| 2 | `ngoai-mam` | Ngoài mâm (trên xe) | D06, D08, D09, D10, D11, D13, D14, D16 (8) |
| 3 | `ngoai-xe` | Ngoài xe (cạnh giường / không nằm trên xe) | D07, D12, D15, D17, D18 (5) |
| 4 | `do-nhieu` | Đồ nhiễu (để bên ngoài) | X01–X06 (6) |

- Cách chia 13 dụng cụ sạch vào vùng 2 và 3 ở trên là **đề xuất `[ĐX]`**, không phải PDF; người dùng sẽ phân vùng lại.
- Cần thống nhất ý nghĩa “**Ngoài xe**”: cạnh giường? tầng dưới/hông xe? khu vực ngoài xe? (xem câu hỏi cuối).

#### 3.6.5. Sơ đồ xe dụng cụ 3 vị trí `[ĐX]`

```text
                         [Trụ treo D15]  ← Vị trí 3 (ngoài xe)

        ┌──────────────── XE DỤNG CỤ (2 tầng) ────────────────┐
        │  MẶT XE / TẦNG TRÊN                                 │
        │                                                     │
        │  (1) TRONG MÂM — khăn vô khuẩn: D01–D05             │
        │  (2) NGOÀI MÂM — trên mặt xe:                       │
        │      D06, D08, D09, D10, D11, D13, D14, D16         │
        │                                                     │
        ├─────────────────────────────────────────────────────┤
        │  TẦNG DƯỚI / HÔNG XE:                               │
        │  (3) NGOÀI XE / cạnh giường:                        │
        │      D07, D12, D15, D17, D18                        │
        └─────────────────────────────────────────────────────┘

        (4) ĐỒ NHIỄU — để bên ngoài: X01–X06
```

- Ghi chú: sơ đồ trên là **minh họa đề xuất `[ĐX]`**; không có hình vẽ xe trong PDF/tài liệu gốc. Nếu người dùng có sơ đồ riêng hoặc muốn vẽ đẹp hơn, sẽ chốt sau.

#### 3.6.6. Đề xuất kỹ thuật kéo-thả `[ĐX]`

- Rewrite `trayRender` trong `app/steps-m2.js` (và `demo-crayon/simulation/steps-m2.js`) thành bảng kéo-thả:
  - Khu vực nguồn chứa 24 thẻ dụng cụ (hoặc chia theo đợt P3-02/P3-03 — xem `[HỎI]`).
  - 4 vùng thả hiển thị đồng thời; mỗi vùng có tiêu đề, số lượng, gợi ý ngắn.
  - **HTML5 Drag & Drop** (`dragstart`, `dragover`, `dragenter`, `dragleave`, `drop`, `dragend`) ủy quyền (delegated) trong `app/app.js` và `demo-crayon/simulation/app.js`; hiện `app.js` chỉ có delegated click `data-action` và `input`/`change` cho `data-step-input`.
  - **Fallback bấm chọn → bấm vùng** và **bàn phím** (Tab/Enter/Space) để không phụ thuộc chuột; có `aria-grabbed`/live region thông báo.
  - D14: kéo 3 lần để tăng `qty.D14` từ 0 → 3, hoặc tách 3 thẻ “miếng băng dính” nếu muốn trực quan hơn.
  - Cập nhật `state.tray` vẫn theo shape `{ collected, qty, discarded, submitted }` để tương thích `engine.js`; kiểm tra `trayMissing()` vẫn hoạt động.
  - `engine.js` hiện dùng `item.zone` để lấy vùng chuẩn; nếu đổi 3 → 4 vùng phải cập nhật `tray.zones`, `tray.items[*].zone`, `tray.counts`, `tray.misplacePolicy`, `distractorPolicy`, `scoringPolicy` trong content/generator.
  - Giữ P3-01 (rửa tay/mang khẩu trang, R08) nếu người dùng không yêu cầu bỏ.
  - Cập nhật test `engine.test.mjs` (`fillTray`), `flow23.test.mjs`, `e2e_browser.mjs` cho cả app và demo.

**`[HỎI]` cần chốt cho Chặng 3:**

1. Tên & ngữ nghĩa 4 vùng: có đúng là **Trong mâm (vô khuẩn) / Ngoài mâm (trên xe) / Ngoài xe / Đồ nhiễu** không? “Ngoài xe” nghĩa là cạnh giường, tầng dưới/hông xe hay khu vực khác?
2. Phân vùng 13 dụng cụ sạch D06–D18 giữa **Ngoài mâm (trên xe)** và **Ngoài xe**; đặc biệt D12 “Bồn hạt đậu” đang mâu thuẫn với ghi chú “trên xe” trong DesignDirection.
3. Có giữ **P3-02 và P3-03 thành 2 bước riêng** (P3-02 kéo 5 dụng cụ vào Trong mâm; P3-03 kéo 13 + đồ nhiễu) hay **gộp thành 1 màn kéo-thả 4 vùng**? Nếu giữ 2 bước, 4 vùng hiển thị thế nào ở từng bước?
4. **Đồ nhiễu:** tự động bỏ vào vùng Đồ nhiễu khi thả ở bất kỳ đâu (như logic hiện tại), hay bắt buộc kéo vào vùng “Đồ nhiễu”?
5. **Đặt sai vùng:** chỉ cảnh báo và trả thẻ về chỗ cũ (như hiện tại), trừ điểm/cờ, hay khóa không cho thả?
6. **D14 (3 miếng):** kéo 3 lần cùng một thẻ hay có 3 thẻ riêng? **D10 (nếu cần):** vẫn tùy chọn như hiện tại?
7. Có cần hỗ trợ **cảm ứng/kéo bằng chuột** trên tablet không, hay chỉ desktop 1280×720+ và fallback bấm chọn?
8. Giữ nguyên tổng điểm P3 = 19 và quy tắc thiếu dụng cụ bị chặn bước như hiện tại chứ?

---

### 3.7. T01 — Làm rõ Chặng 4 bước 1 (nên làm / không nên làm / cờ đỏ)

**`[PDF]` BK-2 bước 1:**
> “Chào hỏi, xác định đúng người bệnh, báo và giải thích việc sắp làm.”

**Hiện trạng mã T01 (`app/steps-m3a.js` và JSON `challenge4.steps[T01]`):**

- Hình thức: **7 thẻ bật/tắt** + **1 thẻ mồi nhử**, không phải kéo-thả phân vùng.
- Nội dung 7 thẻ:
  - `greet` — “Chào hỏi, giới thiệu bản thân (A – Acknowledge)” — **`required: false`**; UI gắn tag **“Nên làm”**.
  - `q-name` — “Hỏi họ tên bằng câu hỏi mở” — **bắt buộc**.
  - `q-birth` — “Hỏi năm sinh” — **bắt buộc**.
  - `q-address` — “Hỏi địa chỉ” — **bắt buộc**.
  - `q-job` — “Hỏi nghề nghiệp” — **bắt buộc**.
  - `wristband` — “Đối chiếu vòng đeo tay: Trịnh Văn B · 12/03/1984 · Nam · BN-0003” — **bắt buộc**.
  - `explain` — “Thông báo & giải thích việc sắp làm: truyền 250 ml hồng cầu khối nhóm A khoảng 4 giờ (~20 giọt/phút), ở lại theo dõi 15 phút đầu” — **bắt buộc**.
- Thẻ mồi nhử:
  - `leading` — “Hỏi dẫn dắt: ‘Bác là ông Trịnh Văn B phải không ạ?’”.
  - Khi bấm chọn chỉ hiện cảnh báo; **không tự động ghi cờ đỏ R09**.
- Điều kiện hiện tại:
  - Đủ **6 mục bắt buộc** (`q-name`, `q-birth`, `q-address`, `q-job`, `wristband`, `explain`) → đạt; thẻ `greet` không bắt buộc; thẻ `leading` có chọn hay không, nếu đủ 6 mục vẫn đạt (theo mã hiện tại).
  - Thiếu bất kỳ mục bắt buộc nào khi bấm “Xác nhận kiểm tra lần 3” → ghi **cờ đỏ R09**, không trừ điểm nhưng cuối màn **RỚT**.
- Cờ đỏ **R09**:
  - `short`: “Kiểm tra lần 3 thiếu thông tin/không giải thích”.
  - `message`: “Kiểm tra lần 3 tại giường chưa đủ: thiếu thông tin định danh hoặc không giải thích việc sắp làm (nguy cơ sai người bệnh).”
  - `stepId: "T01"`, `critical: true`, `redId: "R09"`.
  - **Chưa bao gồm hành vi “hỏi dẫn dắt”** trong điều kiện R09.

**Ba nhóm “nên / không nên” theo tài liệu & thiết kế:**

| Nhóm | Nội dung | Hiện trạng mã | Đề xuất `[ĐX]` |
|---|---|---|---|
| **Bắt buộc (phải làm)** | 4 câu hỏi mở (họ tên, năm sinh, địa chỉ, nghề nghiệp) + đối chiếu vòng đeo tay + thông báo & giải thích việc sắp làm | Đúng, thiếu → R09 | Giữ nguyên; ghi rõ trên UI |
| **Nên làm** | Chào hỏi, giới thiệu bản thân (AIDET – A) | `required: false`, tag “Nên làm”, không ảnh hưởng R09 | Giữ tùy chọn; nếu đổi thành bắt buộc phải bàn vì sẽ đổi điều kiện R09 |
| **Không nên làm** | Hỏi dẫn dắt “Bác là ông Trịnh Văn B phải không ạ?” | Chỉ cảnh báo, không kích R09 | Cân nhắc cho kích R09 hoặc giữ cảnh báo — cần chốt |

**Mâu thuẫn tài liệu/thiết kế:**

- `demo-crayon/MINI-GAME-MAP.md` (dòng ~138) dự kiến T01 là **xếp 3 vùng “Bắt buộc / Nên làm / Không làm”**: 4 câu hỏi + vòng tay + giải thích = bắt buộc; chào hỏi = nên làm; câu dẫn dắt = không làm; “Thiếu việc bắt buộc hoặc xếp câu dẫn dắt vào ‘làm’ → R09”.
- `docs/NPSim_QuyTrinh_TruyenMau_Game_v0.3.md` (bảng 23 bước, dòng ~282) và `docs/NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md` (dòng ~206) ghi cạm bẫy của bước 1 gồm “Hỏi dẫn dắt; thiếu thông tin; không giải thích”, cột “Điểm liệt” là **Có**.

**Đề xuất `[ĐX]`:** chốt phương án với người dùng trước khi sửa; nếu chuyển sang 3 vùng, cần cập nhật cả `steps-m3a.js`, JSON `T01` (nếu đổi cấu trúc `actions`/`decoys`), `MINI-GAME-MAP.md` và test.

**`[HỎI]` cần chốt:**

1. Giữ **7 thẻ bật/tắt + thẻ dẫn dắt** như hiện tại (chỉ làm rõ nhãn) hay đổi sang **kéo-thả/xếp 3 vùng “Bắt buộc / Nên làm / Không làm”** theo MINI-GAME-MAP?
2. Chọn câu hỏi dẫn dắt hoặc xếp nó vào vùng “làm” thì **ghi R09 ngay** hay chỉ cảnh báo như hiện tại?
3. Có cần cập nhật câu chữ **R09** để bao gồm “hỏi dẫn dắt” không? (ví dụ: “Kiểm tra lần 3 thiếu thông tin/không giải thích hoặc hỏi dẫn dắt”)
4. “Chào hỏi” vẫn là **Nên làm (tùy chọn)** như hiện tại hay chuyển thành bắt buộc?
5. Có giữ cơ chế không trừ điểm nhưng bất kỳ cờ đỏ nào = RỚT không?

---

### 3.8. T06 (không phải T07) — Thanh % bầu đếm giọt thành thanh thẳng đứng

**Cảnh báo lệch số bước `[HỎI]`:**

- Người dùng ghi “**Chặng 4 bước 7** thanh phần trăm của bầu đếm giọt…”, nhưng trong nội dung hiện tại:
  - **T06** (order 6, “Bước 6 · Treo túi máu lên trụ (D15) – điều chỉnh bầu đếm giọt”) mới có **thanh trượt phần trăm `fillPct`**, ngưỡng `minPct: 50`, `maxPct: 67`, cờ vàng **Y12**.
  - **T07** (order 7, “Đuổi khí vào bồn hạt đậu … khóa lại, che đầu dây”) là bài xếp thứ tự các thao tác, cờ đỏ **R11**, **không có thanh phần trăm**.
- Đề xuất `[ĐX]`: xác nhận lại người dùng muốn chỉnh ở **T06** (khả năng cao đúng là bước này); nếu thực sự muốn khác thì cần mô tả thêm.

**Hiện trạng mã T06 (`app/steps-m3a.js` + `styles.css`):**

- `.drip-stage` là flex ngang: bên trái SVG bầu đếm giọt dọc `viewBox="0 0 140 220"`, width `118px`; bên phải là:
  - `#drip-readout` hiển thị `%` + nhãn trạng thái (`Quá ít (< ½)`, `Trong khoảng ½–⅔ ✓`, `Quá đầy (> ⅔)`).
  - `<input id="f-fillPct" class="range-input" type="range" min="0" max="100" step="1" value="..." data-step-input="fillPct">` — **nằm ngang**.
  - `.range-scale` ngang: `0%`, `½ (50%)`, `⅔ (67%)`, `100%`.
- SVG:
  - Bầu đếm giọt thân `x=44, y=76, width=52, height=116`.
  - Mức máu là `<rect x="46.5" y="..." width="47" height="...">`, chiều cao `fillH = Math.round(pct * 1.15 * 10) / 10`, giới hạn `[0, 112]`, đáy tại `y = 189`; vạch mốc `½` và `⅔` vẽ trong SVG.
  - Với `pct = 50` → `fillH = 57.5` (mép trên `y = 131.5`); `pct = 67` → `fillH ≈ 77.05` (mép trên `y ≈ 112`); 100% → `fillH = 112` (mép trên `y = 77`).
- Handler `T06.input` hiện **chỉ cập nhật `#drip-readout`**, **không cập nhật rect mức máu trong SVG**. Nút `drip-submit` kiểm tra `pct >= 50 && pct <= 67`; sai → cờ vàng **Y12** (`yellowGate`, có `drip-skip`).
- Demo `demo-crayon/simulation/steps-m3a.js` + `demo-crayon/simulation/styles.css` có markup/CSS tương ứng.

**Đề xuất `[ĐX]`:**

- Giữ nguyên phần tử native:
  - `id="f-fillPct"`, `class="range-input"`, `data-step-input="fillPct"`, `min="0"`, `max="100"`, `step="1"`.
  - `#drip-readout`, các action `drip-submit` / `drip-skip`, ngưỡng 50–67%, cờ Y12.
- Đổi bố cục `.drip-stage`:
  - Bầu đếm giọt bên trái; **thanh trượt dọc nằm cạnh phải/giữa bầu**, trục 0% ở đáy tương đương đáy bầu (gần `y=189`), 50% ~ `y=131.5`, 67% ~ `y=112`, 100% gần đỉnh vùng bầu (`y=77`).
  - Có thể xoay/transform native range input hoặc dùng track dọc + input phủ trong suốt để giữ tương thích bàn phím; vùng ½–⅔ được tô nổi bật.
  - Nhãn `0%`, `½ (50%)`, `⅔ (67%)`, `100%` đặt **dọc theo thanh** đúng mốc, không còn `.range-scale` ngang.
- Cập nhật `T06.input`: ngoài `#drip-readout`, cập nhật trực tiếp `height`/`y` của rect mức máu SVG (hoặc render lại SVG) để mức máu thay đổi realtime khi kéo; thêm `aria-valuetext`/mô tả trạng thái nếu cần.
- Ghi chú: `T06` có thêm nội dung `[ĐX] · CHỜ GÓI 3 (T5)`; không tự đổi nội dung chuyên môn khi chưa có Gói 3.
- Cập nhật `app/styles.css`, `app/steps-m3a.js`; nếu sửa demo thì cập nhật `demo-crayon/simulation/styles.css`, `demo-crayon/simulation/steps-m3a.js`.
- E2E hiện dùng `setField('fillPct', ...)` và `#drip-readout`; giữ ID/action để test cũ không vỡ, đồng thời bổ sung kiểm tra thanh dọc/đồng bộ SVG.

**`[HỎI]` cần chốt:**

1. Xác nhận chỉnh ở **T06** (không phải T07) đúng không?
2. Có giữ **ID/action/threshold** (`f-fillPct`, `data-step-input="fillPct"`, `#drip-readout`, `drip-submit`, `drip-skip`, 50–67%, Y12) không?
3. Có muốn hiển thị **vạch ½/⅔ trên thanh** và **đồng bộ mức máu trong SVG realtime** không? (đề xuất `[ĐX]`: có)
4. Có cần giữ thanh trượt **dùng được bằng bàn phím** và hiển thị tốt ở 1280×720 không? (đề xuất `[ĐX]`: có)

---

## 4. Bảng tổng hợp câu hỏi cần chốt trước khi sửa

| ID | Nhóm | Câu hỏi |
|---|---|---|
| Q1 | Phạm vi | Sửa `app/` hay `demo-crayon/` hay cả hai? Có được cập nhật `docs/` sau khi chốt không? |
| Q2 | Bất biến | Giữ nguyên 54 điểm (8/4/19/23), 39 bước, 39 cờ, ngưỡng 80%, quy tắc cờ đỏ = RỚT? |
| Q3 | Rh | Ca giữ **Rh D+** hay đổi **Rh−**? Ký hiệu `Rh+`/`Rh−` hay `Rh D+`/`Rh D−`? |
| Q4 | Rh | Gộp ABO + Rh trong 1 câu hay 2 câu con? Giữ 1 điểm P1-07 và R07? Control có bắt buộc cho Rh−? |
| Q5 | Tên ĐD | Tên tự nhập chỉ ở P1-06 hay dùng ở AIDET P1-02 / nhãn túi / thẻ SVG? Lưu phiên hay lâu dài? Độ dài/validate? Tên mặc định? |
| Q6 | Nhiệt độ | Chỉ sửa chữ thành “2 phút” hay thêm stage giữ 2 phút mô phỏng? Giữ “hoặc đến khi có tiếng bíp”? Làm cả demo? |
| Q7 | P1-03 | Chỉ bỏ “(câu dẫn dắt)” khỏi nhãn câu hỏi/đáp án hay bỏ cả chip “Câu dẫn dắt”, feedback, hint? |
| Q8 | **P1-08** | **Bổ sung yêu cầu còn thiếu sau “Chặng 1 bước 8,”:** muốn sửa/thêm điểm gì? |
| Q9 | Chặng 3 | Tên/ngữ nghĩa 4 vùng? “Ngoài xe” là cạnh giường hay tầng dưới/hông xe? |
| Q10 | Chặng 3 | Phân vùng 13 dụng cụ sạch giữa “Ngoài mâm (trên xe)” và “Ngoài xe”; đặc biệt D12 bồn hạt đậu? |
| Q11 | Chặng 3 | Giữ P3-02/P3-03 riêng hay gộp 1 màn? 4 vùng hiện cùng lúc? Giữ P3-01? |
| Q12 | Chặng 3 | Đồ nhiễu tự động hay phải kéo? Sai vùng: cảnh báo / trừ điểm / chặn? D14 kéo 3 lần hay 3 thẻ? D10 tùy chọn? |
| Q13 | T01 | Giữ toggle hay chuyển xếp 3 vùng “Bắt buộc / Nên làm / Không làm”? |
| Q14 | T01 | Câu dẫn dắt có kích hoạt R09 không (hay chỉ cảnh báo)? Có sửa câu chữ R09? “Chào hỏi” vẫn tùy chọn? |
| Q15 | T06/T07 | Xác nhận chỉnh thanh % ở **T06**? Giữ ID/action/ngưỡng 50–67% và đồng bộ SVG realtime? |
| Q16 | Test | Có yêu cầu cập nhật test/e2e ngay khi sửa không? (mặc định `[ĐX]`: có) |

---

## 5. File liên quan theo hạng mục (gợi ý cho AI triển khai)

| Hạng mục | File app / dữ liệu | File demo-crayon / test |
|---|---|---|
| Rh P1-07 | `tools/build_content_v03.mjs`, `data/...v0.4.json` (qua build), `app/content.js` (tự sinh), `assets/lab/dinh-nhom-mau-card.svg` | `demo-crayon/assets/lab/dinh-nhom-mau-card.svg`, `demo-crayon/simulation/steps-b.js`, `demo-crayon/simulation/content.js`, tests Rh |
| Tên điều dưỡng P1-06 | `tools/build_content_v03.mjs`, `app/steps-b.js`, `app/engine.js` (nếu cần state), `assets/lab/dinh-nhom-mau-card.svg`, `data/...v0.4.json` | `demo-crayon/index.html`, `demo-crayon/simulation/steps-b.js`, `demo-crayon/assets/lab/...svg`, tests/e2e (`setField('nurse', ...)`) |
| Nhiệt độ P2-03 | `tools/build_content_v04.mjs`, `app/steps-m2.js`, `app/content.js` | `demo-crayon/simulation/steps-m2.js`, `demo-crayon/simulation/content.js`, tests flow23/e2e |
| P1-03 bỏ “câu dẫn dắt” | `tools/build_content_v03.mjs`, `app/steps-a.js`, `app/content.js` | `demo-crayon/simulation/steps-a.js`, `demo-crayon/simulation/content.js`, tests flow/e2e |
| P1-08 | `app/steps-b.js`, `tools/build_content_v03.mjs`, JSON/content | `demo-crayon/simulation/steps-b.js`, tests flow/e2e |
| Chặng 3 DnD 4 vùng | `app/app.js` (delegated drag/drop), `app/steps-m2.js`, `app/styles.css`, `app/engine.js` (nếu đổi `item.zone`/tray), `tools/build_content_v04.mjs` (tray) | `demo-crayon/simulation/app.js`, `simulation/steps-m2.js`, `simulation/styles.css`, `simulation/engine.js`, `simulation/content.js`, tests engine/flow23/e2e |
| T01 | `app/steps-m3a.js`, `tools/build_content_v04.mjs`, `app/styles.css` | `demo-crayon/simulation/steps-m3a.js`, `demo-crayon/simulation/styles.css`, `demo-crayon/MINI-GAME-MAP.md` (nếu được phép), tests |
| T06 thanh dọc | `app/steps-m3a.js`, `app/styles.css`, `tools/build_content_v04.mjs` (nếu đổi text) | `demo-crayon/simulation/steps-m3a.js`, `demo-crayon/simulation/styles.css`, `demo-crayon/simulation/content.js`, e2e |

---

## 6. Ghi chú khảo sát & giới hạn

- Đã trích xuất và đọc bảng kiểm gốc `docs/references/BK TRUYỀN MÁU -2026.pdf` (2 trang). **Không có** thông tin về xe tiêm, xe dụng cụ 3 vị trí, thời lượng đo nhiệt độ 2 phút, hay hướng dẫn chọn Rh trên card; vì vậy các nội dung này là yêu cầu/đề xuất `[ĐX]`, cần người dùng chốt.
- Các file tạm phục vụ trích PDF/khảo sát đã được dọn khỏi thư mục cha; ở giai đoạn khảo sát không có file game nào bị sửa (kết quả triển khai ngày 29/12/2026 xem mục 7).
- Tài liệu này chỉ là brief bàn giao; khi bắt đầu code cần chốt các câu `[HỎI]` ở mục 4 trước, đặc biệt **P1-08 đang trống yêu cầu**.

---

## 7. Kết quả triển khai (2026-12-29)

### 7.1. Phạm vi & file đã sửa

Chỉ sửa trong `demo-crayon/` (không sửa `app/`, `data/`, `tools/`, `demo-crayon/index.html`, `demo-crayon/MINI-GAME-MAP.md`, ảnh/hồ sơ tĩnh “Ngô Thị D”):

| File | Thay đổi chính |
|---|---|
| `demo-crayon/simulation/content.js` | Dữ liệu P1-03, P1-06, P1-07 + `caseData.labTest`, P2-03, Chặng 3 (`step` P3-02/P3-03, `tray` 4 vùng), T06; thêm `changelog`/`assumptions`; giữ `version: "0.4"`, `updatedAt: "2026-12-29"` |
| `demo-crayon/simulation/steps-b.js` | P1-06: ô `nurse` text tự do (trim, bắt buộc không rỗng, tối đa 60, lỗi riêng từng ô, escape); P1-07: card 4 giếng + overlay tên ĐD + 2 câu hỏi ABO/Rh + zoom có caption tên ĐD + R07 |
| `demo-crayon/simulation/steps-m2.js` | P2-03: toàn bộ chữ “2 phút”, giữ stage giữ 2 phút (duration 2400ms), kết quả 37,0 °C; Chặng 3: `trayRender`/`trayAction` 4 vùng, kéo-thả + chọn-thẻ-rồi-bấm-vùng + bàn phím, D14 3 lần, đồ nhiễu chỉ vào `do-nhieu`, cảnh báo sai vùng không trừ điểm, chốt thiếu lần 2 |
| `demo-crayon/simulation/steps-m3a.js` | T06: thanh trượt dọc cạnh bầu đếm giọt, vạch 0% / ½ (50%) / ⅔ (67%) / 100%, tô vùng 50–67%, đồng bộ mức máu SVG realtime; T01 giữ nguyên |
| `demo-crayon/simulation/app.js` | `dispatchStepAction` dùng chung click/kéo-thả; delegated `dragstart`/`dragover`/`dragleave`/`drop`/`dragend`; `practicePlan` map dụng cụ thiếu theo `pickStep` |
| `demo-crayon/simulation/engine.js` | `trayMissing` và `missingTools` bỏ qua dụng cụ `carried: true` (D08 luôn có, không bao giờ thiếu/chặn bước) |
| `demo-crayon/simulation/styles.css` | CSS card P1-07 (overlay/caption), tray 4 vùng (grid 2 cột, kéo-thả, carried), T06 thanh dọc; media query ≤ 640px |
| `demo-crayon/assets/lab/dinh-nhom-mau-card.svg` | Vẽ lại card 4 giếng (Anti-A, Anti-B, Anti-D, Control) + panel cách đọc ABO/Rh, dòng “NGƯỜI THỰC HIỆN” để trống cho overlay |
| `demo-crayon/assets/references/xe-dung-cu-3-tang.png` | Ảnh tham chiếu xe dụng cụ 3 tầng (lưu từ khảo sát) |
| `docs/NPSim_DeBai_AI_ChinhSua_2026-12-29.md` | Cập nhật trạng thái + mục 7 kết quả |

### 7.2. Kết quả theo hạng mục *(đã bị thay thế bởi mục 7.7 — chỉ giữ để đối chiếu lịch sử)*

| Hạng mục | Trạng thái | Chi tiết đã triển khai |
|---|---|---|
| P1-07 Rh | ✅ Xong | Ca giữ **Rh D+**; card 4 giếng Anti-A (+), Anti-B (−), Anti-D (+), Control (−); hỏi 2 câu con ABO (A/B/AB/O) + Rh (D+/D−); phải đánh dấu đúng giếng A & D và chọn đúng cả 2 câu mới đạt; sai → cờ đỏ **R07** (thông điệp nêu rõ 4 giếng + Rh); giữ **1 điểm**, đáp án đúng “Nhóm A, Rh D+”; panel cách đọc Rh D+/Rh D−; `caseData.labTest`, `ev-lab.lines`, `flagCatalog.R07` đồng bộ |
| Tên ĐD P1-06 | ✅ Xong | Trường `nurse` thành text tự do: trim, bắt buộc không rỗng/toàn khoảng trắng, `maxlength="60"`, escape, báo lỗi riêng “Vui lòng nhập tên điều dưỡng thực hiện.”; tên đã nhập (đã trim) dùng cho nhãn túi máu, overlay dòng “NGƯỜI THỰC HIỆN” trên card P1-07 và caption modal zoom; trước P1-06 (cover, hồ sơ, AIDET P1-02) vẫn giữ tĩnh “Ngô Thị D” |
| P2-03 | ✅ Xong | Thay toàn bộ “3–5 phút” / “đến khi có tiếng bíp” bằng **giữ 2 phút**; giữ stage giữ (hold, `duration: 2400`, nhãn “Giữ đủ kẹp nhiệt kế 2 phút (mô phỏng)” → “Đã giữ đủ 2 phút ✓”); kết quả **37,0 °C**; giữ 1 điểm/Y07 |
| P1-03 | ✅ Xong | Chỉ bỏ “câu dẫn dắt” khỏi 2 nhãn: `q-decoy.label` = `“Ông có phải ông Trịnh Văn C không ạ?”`, `confirmOptions[1].label` = `Trịnh Văn C`; giữ nguyên chip “Câu dẫn dắt”, feedback, hint, logic `role: decoy`/`onlyIfDecoy` và R01 |
| P1-08 | ⏸ Giữ nguyên | Chưa có yêu cầu mới, không sửa |
| Chặng 3 (P3-02/P3-03) | ✅ Xong | 4 vùng: `trong-mam` (D01–D04), `ngoai-mam` (D05, D06, D09, D10, D11, D13, D14 minQty 3, D16), `ngoai-xe` (D07, D12 `[ĐX]`, D15, D17, D18), `do-nhieu` (X01–X06); D08 đeo sẵn trên tay (auto, `carried`, không cần kéo, vẫn tính 1 điểm). Giữ 2 bước: P3-02 kéo D01–D04 vào `trong-mam` + D05 vào `ngoai-mam` (CTA chỉ bật khi đủ 5); P3-03 kéo 12 dụng cụ còn lại + X01–X06, thiếu lần 1 cảnh báo xác nhận, lần 2 chốt mâm. Kéo-thả HTML5 + fallback chọn thẻ rồi bấm vùng + bàn phím; sai vùng → cảnh báo, không trừ điểm, trả thẻ về kệ; đồ nhiễu chỉ vào `do-nhieu`; D14 kéo/bấm 3 lần (badge 0/3 → 1/3 → 2/3 → ✓ Đủ); giữ `state.tray = { collected, qty, discarded, submitted }` và engine `trayMissing`/`missingTools`; điểm P3 = **19**, tổng **54** |
| T01 | ⏸ Giữ nguyên | Giữ xếp 3 vùng “Bắt buộc / Nên làm / Không làm”; decoy đặt khác `never` → cờ đỏ R09 như cũ; chưa đổi câu chữ R09 / “Chào hỏi” |
| T06 | ✅ Xong | Giữ `#f-fillPct`, `.range-input`, `data-step-input="fillPct"`, `min/max/step` 0/100/1, `#drip-readout`, action `drip-submit`/`drip-skip`, ngưỡng 50–67%, Y12. Thanh trượt dọc ngay cạnh bầu đếm giọt (track cao 112px trùng cột máu SVG), vạch `0%` / `½ (50%)` / `⅔ (67%)` / `100%`, tô vùng 50–67%, mực máu SVG + rail + readout đồng bộ realtime; trạng thái `is-low` (<50) / `is-in-range` (50–67) / `is-high` (>67) |

### 7.3. Giả định `[ĐX]` đang áp dụng *(đã bị thay thế bởi mục 7.7)*

1. **P1-07:** giữ ca Rh D+; ký hiệu `Rh D+` / `Rh D−`; 2 câu hỏi con (ABO rồi Rh), vẫn 1 điểm và R07; Control (−) là điều kiện bắt buộc để kết luận.
2. **Tên ĐD:** chỉ áp dụng cho nhãn túi máu P1-06, overlay card P1-07 và caption zoom; lưu trong `state` phiên hiện tại (sessionStorage), không ghi vào Sổ học tập/localStorage; khi bỏ trống ở P1-06 hiển thị mặc định gợi ý “Ngô Thị D”.
3. **Chặng 3:** D12 bồn hạt đậu tạm xếp **Ngoài xe** (`ngoai-xe`) `[ĐX]` chờ xác nhận; D08 đeo sẵn trên tay, tự động tính đủ, vẫn tính 1 điểm; đặt nhầm vùng chỉ cảnh báo, không trừ điểm, trả thẻ về kệ; P3-03 thiếu dụng cụ cho chốt lần 2 (như cũ).
4. **T01:** giữ nguyên 3 vùng và logic R09 hiện tại.
5. **P1-08:** giữ nguyên, chưa có yêu cầu bổ sung.

### 7.4. Kiểm thử đã chạy *(đã bị thay thế bởi mục 7.7)*

- `node --check` cả 10 file `demo-crayon/simulation/*.js`: đạt.
- Bộ kiểm tra logic tạm (nạp `engine.js` + `content.js` bằng `vm`): **14/14 đạt** — bất biến dữ liệu (P1-03, P1-06, P1-07, P2-03, tray, P3-02/P3-03, T06, điểm 19/54, không còn “3–5 phút”/“tiếng bíp” trong các chặng) + engine (`trayMissing`/`missingTools` bỏ qua D08 `carried`, vẫn báo thiếu D10/D12, đủ mâm → 54 điểm).
- Bộ kiểm tra UI thật bằng Chrome headless + CDP mở `file:///.../demo-crayon/index.html`: **24/24 đạt**, gồm:
  - trang chủ tải được, cover/hồ sơ vẫn tĩnh “Ngô Thị D”, không lỗi JS/console;
  - P1-03: 2 nhãn đúng, chip “Câu dẫn dắt” còn trước khi hỏi, đổi “✓ Đã hỏi” sau khi hỏi;
  - P1-06: ô `#f-nurse` type text maxlength 60; preview trim; >60 ký tự/toàn khoảng trắng → Y04 + lỗi riêng; sửa lại → trim “Nguyễn Thị Hoa”, Y04 resolved, hoàn tất;
  - P1-07: overlay tên ĐD đúng vị trí trên card, 4 hotspot A/B/D/C đúng toạ độ, 2 lựa chọn Rh D+/Rh D−, panel Rh D−, submit bị khóa tới khi chọn đủ, zoom modal có caption tên ĐD, đúng → hoàn tất không cờ, sai → modal cờ đỏ R07;
  - P2-03: chỉ còn “2 phút”, stage giữ 2 phút;
  - P3-02: kệ chỉ D01–D05, 4 vùng, D08 đeo sẵn, CTA khóa tới khi đủ; chọn thẻ + bấm vùng, sai vùng cảnh báo không đổi state và bỏ chọn, kéo-thả HTML5 (`dragstart`/`dragover`/`drop`) hoạt động, bấm vùng khi chưa chọn thẻ → nhắc;
  - P3-03: kệ 18 thẻ (12 dụng cụ + 6 nhiễu), không có D08; đồ nhiễu sai vùng cảnh báo/đúng vùng `do-nhieu` mới loại; D14 3 lần (bấm + kéo-thả + bấm) đủ 3/3, badge/chip đúng; thiếu lần 1 bật xác nhận, lần 2 chốt mâm (`tray.submitted = true`, hoàn tất P3-03, sang tổng kết Chặng 3);
  - T06: hình học bầu/thanh dọc đúng (viz 236×252, rail left 120/top 84/20×112), input xoay dọc tâm trùng rail, tick `0% | ½ (50%) | ⅔ (67%) | 100%`, input đúng thuộc tính; 60% → `y=128.8`, `h=67.2`, rail fill 60%, readout “Trong khoảng ½–⅔ ✓”, class `is-in-range`; 40% → “Quá ít (< ½)”, `is-low`; 80% → “Quá đầy (> ⅔)`, `is-high`; biên 50/67 hợp lệ; 60% submit hoàn tất, 40% sinh cờ vàng Y12;
  - T01: vẫn 3 vùng “Bắt buộc / Nên làm / Không làm”.
- 3 bộ test cũ `tests/engine.test.mjs` (24), `tests/flow.test.mjs` (18), `tests/flow23.test.mjs` (12) vẫn đạt — nhưng các test này kiểm tra `app/` (không bị sửa), **không bao phủ thay đổi của `demo-crayon/`**. `tools/e2e_browser.mjs` chưa được cập nhật/chạy cho demo-crayon.

### 7.5. Câu hỏi còn lại (nếu muốn làm tiếp)

1. ~~Xác nhận **D12 bồn hạt đậu** ở `ngoai-xe` `[ĐX]` hay đổi sang `ngoai-mam`.~~ → **Đã chốt 29/12/2026: bỏ hẳn D12 khỏi Chặng 3** (xem mục 7.6).
2. Xác nhận **D08** đeo sẵn trên tay + vẫn tính 1 điểm dụng cụ (auto, không kéo) như đang làm. → Chủ dự án xác nhận “đeo sẵn trên tay”.
3. Xác nhận **T01** giữ nguyên (chưa chuyển đổi hành vi R09 khi chọn câu dẫn dắt). → Chủ dự án yêu cầu “cụ thể”, **chỉ giải thích chi tiết, chưa sửa code**.
4. **P1-08** vẫn chưa có yêu cầu bổ sung — cần người dùng mô tả tiếp → chủ dự án yêu cầu “cụ thể”, **chỉ giải thích chi tiết, chưa sửa code**.
5. Có muốn **đồng bộ các thay đổi sang `app/` + generator `tools/build_content_*.mjs` + JSON + test/e2e** không? Hiện chỉ `demo-crayon/` được sửa để tránh ảnh hưởng bản chính (chưa đồng bộ).

### 7.6. Vòng 2 (2026-12-29) — Bỏ D12 khỏi Chặng 3

Theo xác nhận của chủ dự án (“bỏ hẳn D12 khỏi Chặng 3”), chỉ cập nhật `demo-crayon/`:

| File | Thay đổi |
|---|---|
| `demo-crayon/simulation/content.js` | Xóa `D12` khỏi `tray.items`, `challenge3`/`phases` (briefing, `P3-03.requiredIds`), `T07.requiresToolIds` và `flow` `T07.requiresTools`; bỏ mã `(D12)` khỏi chữ hướng dẫn T07 (vẫn giữ thao tác “đuổi khí vào bồn hạt đậu” theo BK-2 bước 7); đổi `tray.counts` `real 18→17`, `outsideCart 5→4`, `total 24→23`; điểm `P3 19→18`, tổng `54→53`; cập nhật changelog/assumptions/status |
| `demo-crayon/simulation/steps-m2.js` | Cập nhật ghi chú vùng `ngoai-xe`, titleNote/guide/remember: 11 dụng cụ sạch còn lại (D06, D07, D09–D11, D13–D18; D08 đeo sẵn), 17 dụng cụ thật + 6 đồ nhiễu |
| `demo-crayon/simulation/steps-m3a.js` | Bỏ `(D12)` khỏi `SEQUENCE_REMEMBER.T07` |
| `demo-crayon/simulation/engine.js`, `app.js`, `crayon.js`, `index.html` | Đổi chú thích/architecture copy `54 → 53` điểm, tự động tính số dụng cụ thật từ `tray.items`; `crayon.js` hướng dẫn “53 điểm” |

- **Hệ quả điểm số:** P3 = 1 (P3-01) + 17 dụng cụ = **18**; tổng = 8 + 4 + 18 + 23 = **53**; ngưỡng 80% = 42,4 → 43/53 ĐẠT, 42/53 RỚT.
- **T07 (Chặng 4):** vẫn mô tả đuổi khí vào bồn hạt đậu theo BK-2 bước 7, nhưng **không còn yêu cầu `D12`** trong mâm nên không bị chặn.
- **Kiểm thử:** `node --check` toàn bộ `demo-crayon/*.js` + `simulation/*.js` đạt; 14/14 kiểm tra logic dữ liệu/engine (D12 vắng mặt, 17 thật + 6 nhiễu, đủ mâm → `trayMissing = []`, điểm 53/53, T07 không bị chặn) đạt. 3 bộ test cũ (`tests/*.test.mjs`) kiểm tra `app/` (chưa đổi) vẫn đạt 24+18+12.
- **Chưa làm theo yêu cầu “chỉ giải thích cụ thể”:** T01 (mục 3) và P1-08 / đồng bộ `app/` (mục 4) chỉ được giải thích chi tiết ở phần trả lời, không sửa mã.

### 7.7. Vòng 3 (2026-12-29) — Đồng bộ A+B & chốt logic game

Theo yêu cầu đồng bộ toàn bộ `demo-crayon/` (nhóm A) sang bản chính `app/`, `data/`, `tools/`, `tests/` và tài liệu (nhóm B), **nguồn chuẩn duy nhất** là `tools/build_content_v04.mjs` → `data/NPSim_Content_TruyenMau_v0.4.json` → `app/content.js` + copy sang `demo-crayon/simulation/content.js` (`diffcanon.mjs`: 0 khác biệt).

| Nhóm | Hạng mục | Kết quả chốt |
|---|---|---|
| A | `demo-crayon/simulation/engine.js` | `breakdown()` trừ P3 theo tổng `item.points` của dụng cụ thiếu + thêm `missingPoints`; `loadSession()` (mode full) luôn ép `maxPoints = content.scoring.maxPointsTotal` (53) và `threshold`; `trayMissing`/`missingTools` bỏ qua `carried` (D08) |
| A | `demo-crayon/simulation/app.js` | `fixToolsStepIndex()` + `goFixTools()` chọn `P3-02` nếu thiếu dụng cụ có `pickStep === 'P3-02'`, ngược lại `P3-03`; `advanceStep()` giữ `returnTo` khi đi P3-02 → P3-03 rồi mới quay lại Chặng 4; `init` ép `mode='full'`, `maxPoints=53` kể cả phiên cũ; guard `window.Crayon.showScreen` |
| A | `demo-crayon/simulation/steps-m3a.js` | T07 hiển thị `step.trayNote` trên panel + `remember`: “Bồn hạt đậu có dung dịch khử khuẩn là thiết bị có sẵn tại khu vực thực hành, không thuộc mâm dụng cụ (Chặng 3)” |
| B | Generator + nội dung | Patch P1/P2/P3/P4/T06/T07, scoring/tray/changelog/assumptions/home/result/openItems/items; 39 cờ (20 vàng + 19 đỏ), 39 bước, 23 `tray.items` (17 thật + 6 nhiễu), `updatedAt: 2026-12-29`, changelog `[14]`, assumption `[7]`; chú thích `changelog[7]/[9]/[12]` còn 17 dụng cụ/P3 18/tổng 53 |
| B | Port `demo-crayon/simulation/*` sang `app/` | Thêm `kit.js`, `kit.css`, `assets/lab/dinh-nhom-mau-card.svg`; giữ khóa `npsim.session.v` / `npsim.journal.v1`; icon `assets/icon.svg`; khôi phục `briefingHtml()` cho bản chính; `.modal.is-zoom .zoom-img` max-height vừa khung 1280×720 trên cả hai bản |
| B | Test & docs | Cập nhật `tests/engine.test.mjs` (24), `tests/flow.test.mjs` (19), `tests/flow23.test.mjs` (13), `tools/e2e_browser.mjs`, `demo-crayon/MINI-GAME-MAP.md`, `README.md` |

**Chốt logic game:**
- Bỏ hẳn **D12**; **17 dụng cụ thật**: 4 `trong-mam` (D01–D04), 8 `ngoai-mam` (D05, D06, D09, D10, D11, D13, D14, D16), 4 `ngoai-xe` (D07, D15, D17, D18), D08 `carried` / vùng ảo `tren-tay` (ngoài `tray.zones`); 6 nhiễu X01–X06 ở `do-nhieu`.
- `P3-02` khóa D01–D05 (D01–D04 trong mâm, D05 ngoài mâm); `P3-03` cần 11 dụng cụ (D06, D07, D09–D11, D13–D18); D14 `minQty=3`; D10 optional 1 điểm, không chặn T08; **P3 = 18, tổng 53** (8 + 4 + 18 + 23); ngưỡng 80% = 42,4 → **43/53 ĐẠT, 42/53 RỚT**.
- T07 chỉ yêu cầu **D04** (không còn D12); T05 → D04; T17 → D01 + D14×3; sai vùng/đồ nhiễu chỉ nhắc nhở, trả thẻ về kệ, không trừ điểm.
- Chế độ quay lại: `goFixTools` chọn đúng P3-02/P3-03 theo `pickStep`; hoàn tất P3-02 trong chế độ quay lại đi tiếp P3-03 (giữ `returnTo`) rồi mới trở lại bước Chặng 4.
- T01 giữ nguyên hành vi; P1-08 giữ “Phiếu đối chiếu 5 đúng”; FR2–FR5/`ev-crossmatch` vẫn **CHỜ DUYỆT**, không sửa.

**Kiểm thử cuối:**
- Node: `engine.test.mjs` **24/24**, `flow.test.mjs` **19/19**, `flow23.test.mjs` **13/13**; `node --check` tất cả JS đã sửa đạt.
- E2E Chrome headless: `node tools/e2e_browser.mjs` **544 kiểm tra / 0 lỗi**; `node tools/e2e_browser.mjs --crayon` **556 kiểm tra / 0 lỗi**.
