<img src="assets/icon.svg" width="72" height="72" alt="Biểu tượng NPSim: bảng kiểm y tế và trái tim">

# Mistery:01 — NPSim (Nursing Process Simulator)

Trò chơi mô phỏng Quy trình Điều dưỡng trên web (2D, desktop-first), dùng **Bảng kiểm Truyền máu 2026** làm giao diện chơi. Repo chứa tài liệu thiết kế cơ chế, luồng chơi, wireframe và dữ liệu nội dung cho phiên bản truyền máu.

> Game chỉ phục vụ học tập với ca hư cấu; không thay thế thực hành lâm sàng có giám sát.

## Demo Crayon · Sổ thực hành

Mở [demo-crayon/index.html](demo-crayon/index.html) trực tiếp trên trình duyệt. Bấm **Bắt đầu mô phỏng** để đọc hồ sơ, sau đó chọn **Vào chặng 1**. Bốn mốc trên bìa cho phép xem trước các bước. **Sổ học tập** hiển thị tối đa 10 lượt gần nhất của riêng bản Crayon trên trình duyệt này.

Xem [hướng dẫn chỉnh giao diện](demo-crayon/MORPH-RULES.md). Để chạy bộ kiểm thử trình duyệt cho demo, dùng lệnh `node tools/e2e_browser.mjs --crayon` với cấu hình Chromium ở phần Kiểm thử bên dưới.

---

## ▶ Chơi thử M2/M3 — đủ 4 chặng + Chặng 5 Kết quả — ghim đầu trang

**Mở trực tiếp [`index.html`](index.html)** (nhấp đúp → trình duyệt; không cần cài đặt/build, chạy được qua `file://`). Hoặc chạy server tĩnh:

```powershell
python -m http.server 8080
# mở http://localhost:8080/index.html
```

- Khung mục tiêu desktop-first **1280×720** trở lên. Một lượt trọn 4 chặng khoảng 15–25 phút.
- Tiến độ lưu tạm ở `sessionStorage` (`npsim.session.v0.4`); sổ học tập lưu ở `localStorage` (`npsim.journal.v1`, chỉ gồm điểm & cờ, không có dữ liệu cá nhân).
- Chế độ **Luyện tập**: được gợi ý (nút `?`), được làm lại bất cứ lúc nào; chưa khóa cứng lựa chọn sai — chỉ ghi cờ.
- **Dữ liệu hư cấu 100%**: người bệnh, người nhà, bác sĩ, điều dưỡng, đơn vị máu, địa chỉ… đều là hư cấu cho học tập. Không dùng thông tin/ảnh/đơn vị máu thật.

### Chặng 1 — Xác định đúng người bệnh (8 bước · tối đa 8 điểm)

| # | Bước | Luật / cờ |
|---|---|---|
| 1 | Vệ sinh tay trước giao tiếp | Chọn giao tiếp luôn → **Y01**, 1 cơ hội “Đi rửa tay ngay” |
| 2 | AIDET – 5 thành tố, thứ tự tự do | Thiếu D/E khi hoàn tất → **Y02**, nói bổ sung D/E để sửa; thiếu A/I/T chỉ nhắc, chưa qua bước |
| 3 | Định danh trực tiếp người bệnh | Chỉ xem vòng tay → **R02**; chọn Trịnh Văn C (mồi nhử) → **R01**; chấp nhận tuổi âm 44 → **Y03**, hỏi lại năm sinh để sửa |
| 4 | Đối chiếu phiếu truyền máu + y lệnh | Bỏ trống phiếu → **R03**; bỏ trống/kết luận sai y lệnh → **R04** |
| 5 | Kiểm tra túi máu (nhãn + chất lượng) | Bỏ qua nhãn → **R05**; bỏ qua chất lượng → **R06** |
| 6 | Ghi 4 thông tin lên túi máu (xem trước nhãn) | Thiếu/sai trường → **Y04**, 1 lần sửa; sửa vẫn sai → giữ cờ |
| 7 | Test nhóm máu tại giường (trắc nghiệm 4 đáp án A/B/AB/O) | Chọn sai → **R07** (nêu đáp án đã chọn + đáp án đúng); đúng = Nhóm A |
| 8 | Phiếu “5 đúng” | Mỗi dòng ≥ 2 bằng chứng từ ≥ 2 nguồn khác nhau rồi xác nhận; gộp phản ứng chéo tại giường vào dòng 2 [ĐX]; cổng an toàn ca chuẩn |

### Chặng 2 — Lấy sinh hiệu (5 bước · tối đa 4 điểm; P2-04 tùy chọn 0 điểm)

| # | Bước | Luật / cờ |
|---|---|---|
| 1 | Đo huyết áp (5 giai đoạn: tư thế → quấn băng → ống nghe → bơm/xả → đọc số) | Kỹ thuật sai → **Y05**, chọn lại đúng để sửa; đọc 110/70 mmHg [ĐX] |
| 2 | Đếm mạch (động mạch quay, đếm 30 giây × 2) | Sai vị trí/kết quả → **Y06**; đúng = 86 lần/phút [ĐX] |
| 3 | Đo nhiệt độ (đặt hõm nách → đọc kết quả) | Kỹ thuật sai → **Y07**; đúng = 37,0 °C [ĐX] |
| 4 | Hỏi và hỗ trợ tiểu tiện trước khi truyền (mục “nếu được”) | **0 điểm, không trừ điểm** [ĐX]; hỗ trợ tốt được ghi nhận ở T02 |
| 5 | Ghi sinh hiệu & so ngưỡng → lưu baseline | Ghi sai so với giá trị đã đo → **Y08**, sửa lại đúng để lưu baseline (110/70 · 86 · 37,0) |

### Chặng 3 — Soạn mâm dụng cụ (3 bước · tối đa 18 điểm)

| # | Bước | Luật / cờ |
|---|---|---|
| 1 | Đeo khẩu trang + rửa/sát khuẩn tay trước khi soạn mâm | Thiếu → **R08** (cờ đỏ vô khuẩn, không trừ điểm) |
| 2 | Xếp D01–D04 vào “Trong mâm (vô khuẩn)” + D05 vào “Ngoài mâm (trên xe)” | Bấm tiếp khi chưa đủ 5 món → nút bị khóa; sai vùng chỉ nhắc nhở, trả thẻ về kệ; D08 đeo sẵn trên tay (tính 1 điểm) |
| 3 | Xếp 11 dụng cụ sạch còn lại (D06, D07, D09–D11, D13–D18) vào “Ngoài mâm” / “Ngoài xe” + loại 6 đồ nhiễu vào “Đồ nhiễu” | Băng keo D14 cần đủ **3 miếng**; D10 gối kê tay là mục “nếu cần” nhưng vẫn tính 1 điểm, thiếu không chặn T08; **D12 đã bỏ khỏi danh mục** (bồn hạt đậu là thiết bị có sẵn ở T07). 6 đồ nhiễu (X01–X06) chỉ vào vùng “Đồ nhiễu (không lấy)”, sai vùng trả về kệ, không trừ điểm. Thiếu dụng cụ khi chốt mâm → **0 điểm dụng cụ đó (−1đ/món theo `item.points`)** và có thể **chặn bước Chặng 4** (`requiresToolIds`): `goFixTools` quay lại đúng P3-02/P3-03 theo `pickStep`, lấy bù rồi trở lại bước bị chặn (điểm thiếu được cộng lại) |

Mâm gồm **17 dụng cụ thật** (4 trong-mâm + 8 ngoài-mâm + 4 ngoài-xe + D08 đeo sẵn trên tay; đã bỏ D12) = 17 điểm + 1 điểm vệ sinh ở bước 1 = **18 điểm** [ĐX].

### Chặng 4 — Kỹ thuật truyền máu (23 bước T01–T23 · tối đa 23 điểm)

| Nhóm | Bước | Luật / cờ |
|---|---|---|
| Chuẩn bị tại giường | T01 Kiểm tra lần 3 (định danh bằng câu hỏi mở + giải thích) · T02 Xác nhận lại baseline Chặng 2 · T03 Chọn tĩnh mạch cẳng tay · T04 Lắc túi máu nhẹ nhàng 3 lần · T05–T06 Kiểm tra vô khuẩn đầu nối & bầu đếm giọt ½–⅔ · T07 Đuổi khí vào bồn hạt đậu (thiết bị có sẵn, không thuộc mâm) → khóa → che đầu dây · T08 Lót giấy tay (+ gối kê tay nếu có trong mâm) · T09 Sát khuẩn tay rồi mới mang găng · T10 Garrot cách vị trí tiêm 10–15 cm · T11–T12 Vô khuẩn khi gắn kim/bơm tiêm | **Đỏ (điểm liệt):** T01 thiếu định danh **R09** · T05 chạm đầu nối **R10** · T07 sai thứ tự/be hở đầu dây **R11** · T09 mang găng trước khi sát khuẩn tay **R12** · T11 **R13** · T12 **R14**. **Vàng:** T02 chưa xác nhận baseline **Y09** · T03 chọn sai tĩnh mạch **Y10** · T04 lắc mạnh/không lắc **Y11** · T06 bầu giọt ngoài ½–⅔ **Y12** · T08 bỏ lót giấy tay **Y13** · T10 garrot ngoài 10–15 cm **Y14** |
| Đâm kim & cố định | T13 Căng da, mặt vát hướng lên, góc 30–40°, luồn kim 2/3 · T14 Rút máu thấy máu → đưa kim vào → tháo garrot · T15 Tháo bơm tiêm → gắn dây truyền → bỏ bơm tiêm vào bồn · T16 Mở khóa từ từ · T17 Cố định hub → gạc vô khuẩn → băng keo · T18 Tháo găng đúng kỹ thuật | **Đỏ:** T13 sai kỹ thuật đâm kim **R15** · T15 sai thứ tự gắn dây **R16** · T17 chọn vật không vô khuẩn **R18**. **Vàng:** T14 sai thứ tự **Y15** · T16 mở khóa hết cỡ **Y16** · T18 quên/sai tháo găng **Y17** |
| Theo dõi & kết thúc | T19 Theo dõi 15 phút đầu (hoặc nhánh Oehlecker) · T20 Chỉnh tốc độ 20 giọt/phút theo y lệnh · T21 Dặn dò người bệnh (3 ý đúng) · T22 Báo việc đã xong & hỗ trợ tiện nghi · T23 Thu dọn: phân loại rác, rửa tay, ghi phiếu theo dõi | **Đỏ:** T19 bỏ qua theo dõi **R17** · T23 thu dọn/ghi phiếu sai **R19**. **Vàng:** T20 sai tốc độ **Y18** · T21 dặn dò thiếu **Y19** · T22 thiếu 1 trong 2 việc **Y20** |

Các bước bị chặn bởi dụng cụ thiếu ở Chặng 3 hiển thị panel “Thiếu dụng cụ” và nút quay lại đúng bước soạn mâm (ví dụ T05 cần D04 → P3-02; T17 cần D01+D14×3 → P3-03; T07 chỉ cần D04, bồn hạt đậu là thiết bị có sẵn).

### Chặng 5 — Kết quả (chính thức, chỉ tính 1 lần/lượt)

- Tem **ĐẠT / RỚT** + lý do cụ thể (liệt kê mã cờ đỏ, hoặc tỉ lệ dưới ngưỡng), điểm tổng `X/53`, tỉ lệ %, 4 ô thống kê (cờ vàng, cờ đỏ, dụng cụ thiếu, tỉ lệ đạt).
- Bảng điểm theo từng chặng (P1 8 + P2 4 + P3 18 + P4 23 = **53 điểm** [ĐX]) — xếp loại từng chặng chỉ để tham khảo, xếp loại chính thức tính trên tổng lượt.
- Danh sách toàn bộ cờ đã ghi, cảnh báo dụng cụ còn thiếu trong mâm, gợi ý ôn tập cho các chặng bị ảnh hưởng, 3 câu hỏi suy ngẫm. Lượt được ghi vào Sổ học tập (`npsim.journal.v1`) đúng 1 lần khi vào Chặng 5.

### Công thức điểm (số liệu [ĐX] sẽ cân chỉnh khi chơi thử)

- Điểm = 53 − (số cờ vàng) − (tổng `item.points` của dụng cụ thiếu khi chốt mâm); mỗi cờ vàng −1 **dù đã sửa hay chưa sửa**; cờ đỏ **không trừ điểm**. Không cho điểm âm.
- Cờ vàng đã sửa → `resolved`; chưa sửa (bỏ qua/sửa sai) → giữ `kept` tới cuối màn. Cờ đỏ cảnh báo ngay, không được sửa; cuối màn **≥ 1 cờ đỏ → RỚT**.
- Không có cờ đỏ: ≥ 80% → **ĐẠT**, < 80% → **RỚT**. Chỉ dùng ĐẠT / RỚT (không “CHƯA ĐẠT”). Ví dụ: 10 cờ vàng → 43/53 = 81,1% ĐẠT · 11 cờ vàng → 42/53 = 79,2% RỚT · 1 cờ đỏ + 0 vàng → vẫn RỚT dù tỉ lệ cao.
- Tổng số cờ: **20 vàng (Y01–Y20) + 19 đỏ (R01–R19)** trên 39 bước.

Chi tiết luật: [`docs/NPSim_QuyTac_CoVaChamDiem_v0.1.md`](docs/NPSim_QuyTac_CoVaChamDiem_v0.1.md). Nội dung & quyết định vòng 2: [`docs/NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md`](docs/NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md) §12. Hướng mỹ thuật: [`docs/NPSim_DesignDirection_v0.1.md`](docs/NPSim_DesignDirection_v0.1.md).

### Kiểm thử

```powershell
# Sinh lại dữ liệu (JSON v0.4 ở data/, rồi app/content.js)
node tools/build_content_v04.mjs
node tools/build_content_js.mjs

# Test (Node >= 18, không cần cài package)
node tests/engine.test.mjs   # 24 test engine, điểm full 53, mâm dụng cụ & dữ liệu v0.4
node tests/flow.test.mjs     # 19 test luồng Chặng 1
node tests/flow23.test.mjs   # 13 test luồng Chặng 2–4 + Kết quả (đi trọn 53/53, nhánh cờ, chặn/mở chặn dụng cụ)

# E2E trình duyệt thật (Node >= 22, tùy chọn — Brave/Chrome/Edge headless qua CDP, khung 1280x720)
$env:NPSIM_BROWSER = 'C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe'
$env:NPSIM_SHOTS   = "$env:TEMP\npsim-e2e-shots"
node tools/e2e_browser.mjs   # 544 kiểm tra: A đúng hết 53/53 ĐẠT · B hỗn hợp 47/53 nhưng RỚT (5 đỏ) · C P4 đủ 23 cờ -> 41/53 RỚT
node tools/e2e_browser.mjs --crayon   # 556 kiểm tra trên demo-crayon
```

---

## Cấu trúc repo

```text
mistery-01/
├─ index.html                                     # Trang vào game (4 chặng + Kết quả chơi được)
├─ app/                                           # Mã nguồn game
│  ├─ engine.js                                   # NPSimEngine: cờ vàng/đỏ, điểm full 53, mâm dụng cụ, session/journal
│  ├─ content.js                                  # Sinh tự động từ data/…v0.4.json — KHÔNG sửa tay
│  ├─ ui.js                                       # esc/norm, toast, modal (focus trap + Esc), thẻ cờ
│  ├─ kit.js, kit.css                             # Bộ mini-game dùng chung (pick/order/sort/match/spot/observe/measure/hold/rhythm)
│  ├─ steps-a.js                                  # Chặng 1 bước 1–4: vệ sinh tay, AIDET, định danh, đối chiếu hồ sơ
│  ├─ steps-b.js                                  # Chặng 1 bước 5–8: túi máu, ghi nhãn, test nhóm máu, phiếu “5 đúng”
│  ├─ steps-m2.js                                 # Chặng 2 (sinh hiệu) + Chặng 3 (soạn mâm dụng cụ)
│  ├─ steps-m3a.js                                # Chặng 4 T01–T12 (chuẩn bị, vô khuẩn, garrot)
│  ├─ steps-m3b.js                                # Chặng 4 T13–T23 (đâm kim, theo dõi, thu dọn)
│  ├─ app.js                                      # Shell đa chặng: topbar, briefing/intro/step/blocked/summary/result, Sổ học tập
│  └─ styles.css                                  # Style game (dùng biến trong design/tokens.css)
├─ design/tokens.css                              # Token thiết kế (màu, chữ, bóng, spacing)
├─ docs/                                          # Tài liệu thiết kế & đặc tả (đọc trước)
│  ├─ NPSim_Project_Master_Outline.docx           # Khung tổng thể dự án
│  ├─ NPSim_Assessment_Checklist_Mechanic_v0.1.md
│  ├─ NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md
│  ├─ NPSim_QuyTrinh_TruyenMau_Game_v0.3.md
│  ├─ NPSim_Wireframe_4ManHinh_v0.2.md
│  ├─ NPSim_DesignDirection_v0.1.md               # Hướng mỹ thuật A “Sổ điều dưỡng sống”
│  ├─ NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md        # Nội dung chủ dự án bổ sung (Gói 1 + vòng 2)
│  ├─ NPSim_QuyTac_CoVaChamDiem_v0.1.md           # Quy tắc cờ vàng / cờ đỏ & chấm điểm
│  ├─ NPSim_BK_TruyenMau_Flow_v0.3.svg            # Sơ đồ phân nhánh 5 chặng (sinh tự động)
│  └─ references/BK TRUYỀN MÁU -2026.pdf          # Bảng kiểm gốc (nguồn chuyên môn)
├─ data/
│  ├─ NPSim_Content_TruyenMau_v0.4.json           # Nguồn sự thật dữ liệu (4 chặng + Kết quả, 39 bước, 39 cờ, 17 dụng cụ thật + 6 nhiễu, đã bỏ D12)
│  ├─ NPSim_Content_TruyenMau_v0.3.json           # Dữ liệu M1 (Chặng 1, lưu trữ)
│  └─ NPSim_Content_TruyenMau_v0.2.json           # Nội dung chơi dạng JSON (nháp v0.2, lưu trữ)
├─ assets/
│  ├─ icon.svg
│  └─ lab/dinh-nhom-mau-card.svg                  # Thẻ test nhóm máu hư cấu ở P1-07 + ảnh tham chiếu
├─ tests/                                         # engine (24) · flow Chặng 1 (19) · flow23 Chặng 2–4 + Kết quả (13)
├─ tools/                                         # build_content_v04 / build_content_js, sinh sơ đồ, e2e_browser.mjs (544/556 kiểm tra)
└─ README.md
```

## Bảng tra nhanh

| Tệp | Vai trò | Phiên bản | Trạng thái |
|---|---|---|---|
| [`index.html`](index.html) | Game đầy đủ — Chặng 1–4 + Chặng 5 Kết quả | v0.4 · M2/M3 | Chơi thử được |
| [`docs/NPSim_Project_Master_Outline.docx`](docs/NPSim_Project_Master_Outline.docx) | Khung tổng thể dự án (nghiên cứu, thiết kế, phát triển, đánh giá) | — | Định hướng ban đầu |
| [`docs/NPSim_Assessment_Checklist_Mechanic_v0.1.md`](docs/NPSim_Assessment_Checklist_Mechanic_v0.1.md) | Cơ chế "Bảng kiểm sống" ở bước Assessment (ADPIE) | v0.1 | Nháp cơ chế (placeholder) |
| [`docs/NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md`](docs/NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md) | Cơ chế học qua Bảng kiểm Truyền máu | v0.2 | Nháp, chờ chuyên gia chốt |
| [`docs/NPSim_QuyTrinh_TruyenMau_Game_v0.3.md`](docs/NPSim_QuyTrinh_TruyenMau_Game_v0.3.md) | Luồng chơi đầy đủ 5 chặng của quy trình truyền máu | v0.3 | Bản thiết kế chính |
| [`docs/NPSim_Wireframe_4ManHinh_v0.2.md`](docs/NPSim_Wireframe_4ManHinh_v0.2.md) | Wireframe 4 màn hình | v0.2 | Nháp thiết kế |
| [`docs/NPSim_DesignDirection_v0.1.md`](docs/NPSim_DesignDirection_v0.1.md) | Hướng mỹ thuật A “Sổ điều dưỡng sống” | v0.1 | Đã áp dụng cho toàn game |
| [`docs/NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md`](docs/NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md) | Nội dung chủ dự án bổ sung: Gói 1 + vòng 2 (R1–R9) | v0.1 | Đã tiếp nhận |
| [`docs/NPSim_QuyTac_CoVaChamDiem_v0.1.md`](docs/NPSim_QuyTac_CoVaChamDiem_v0.1.md) | Quy tắc cờ vàng / cờ đỏ & công thức điểm | v0.1 | Đã áp dụng, số liệu [ĐX] chờ cân chỉnh |
| [`data/NPSim_Content_TruyenMau_v0.4.json`](data/NPSim_Content_TruyenMau_v0.4.json) | Nguồn sự thật dữ liệu (ca chuẩn, 4 chặng, mâm dụng cụ, flagCatalog, Chặng 5) | v0.4 | Đang dùng cho game |
| [`data/NPSim_Content_TruyenMau_v0.3.json`](data/NPSim_Content_TruyenMau_v0.3.json) | Dữ liệu M1 (Chặng 1) | v0.3 | Lưu trữ (gốc của v0.4) |
| [`data/NPSim_Content_TruyenMau_v0.2.json`](data/NPSim_Content_TruyenMau_v0.2.json) | Nội dung chơi dạng JSON | v0.2 | Nháp (lưu trữ, gốc của v0.3) |
| [`docs/NPSim_BK_TruyenMau_Flow_v0.3.svg`](docs/NPSim_BK_TruyenMau_Flow_v0.3.svg) | Sơ đồ phân nhánh 5 chặng (sửa trực tiếp được thẻ `<text>`) | v0.3 | Sinh tự động |
| [`docs/references/BK TRUYỀN MÁU -2026.pdf`](docs/references/BK%20TRUY%E1%BB%80N%20M%C3%81U%20-2026.pdf) | Bảng kiểm gốc 2026 (2 trang) | 2026 | Nguồn chuyên môn |

## Quy ước nhãn

- **[PDF]** trích từ bảng kiểm gốc · **[BVHV]** theo hướng dẫn BV Hùng Vương · **[KS]** khung sườn chủ dự án
- **[ĐX]** đề xuất của người thiết kế, chờ chuyên gia chốt · **[HỎI]** cần chủ dự án xác nhận · **[CHỜ]** chờ ảnh/nội dung

## Đang chờ chủ dự án duyệt ([ĐX] / CHỜ DUYỆT)

- Toàn bộ Chặng 2–4 đang chạy bằng giá trị **[ĐX] tạm tính** (sinh hiệu 110/70 · 86 · 37,0 °C; ngưỡng bầu giọt ½–⅔; garrot 10–15 cm; góc kim 30–40°; tốc độ 20 giọt/phút; Oehlecker 20 ml – 8–10 giọt/phút; danh mục mâm 17 dụng cụ thật (đã bỏ D12; D08 đeo sẵn), đồ nhiễu X01–X06; tổng 53 điểm, ngưỡng 80%) — chờ **Gói 2** (C8 sinh hiệu & ngưỡng, K1–K8, Q3, Q7) và **Gói 3** (T1–T7, Q6, Q8–Q10, Q2) xác nhận để thay số [ĐX].
- Cân chỉnh điểm khi chơi thử: điểm/mục, trừ cờ vàng, bỏ “CHƯA ĐẠT”, cờ vàng Chặng 2–4.
- Phản ứng chéo tại giường đang gộp vào dòng 2 Phiếu “5 đúng” kèm chip `CHỜ DUYỆT · [ĐX]`.

## Sinh lại sơ đồ SVG

```bash
node tools/gen_truyenmau_flow_svg.mjs
# hoặc ghi ra đường dẫn khác:
node tools/gen_truyenmau_flow_svg.mjs path/to/out.svg
```

Sửa chữ trong sơ đồ: sửa `tools/content_a.mjs` / `tools/content_b.mjs` rồi chạy lại, hoặc mở `docs/NPSim_BK_TruyenMau_Flow_v0.3.svg` sửa trực tiếp trong thẻ `<text>`.
