<img src="assets/icon.svg" width="72" height="72" alt="Biểu tượng NPSim: bảng kiểm y tế và trái tim">

# Mistery:01 — NPSim (Nursing Process Simulator)

Trò chơi mô phỏng Quy trình Điều dưỡng trên web (2D, desktop-first), dùng **Bảng kiểm Truyền máu 2026** làm giao diện chơi. Repo chứa tài liệu thiết kế cơ chế, luồng chơi, wireframe và dữ liệu nội dung cho phiên bản truyền máu.

> Game chỉ phục vụ học tập với ca hư cấu; không thay thế thực hành lâm sàng có giám sát.

---

## ▶ Chơi thử M1 — Chặng 1 (8 bước) — ghim đầu trang

**Mở trực tiếp [`index.html`](index.html)** (nhấp đúp → trình duyệt; không cần cài đặt/build, chạy được qua `file://`). Hoặc chạy server tĩnh:

```powershell
python -m http.server 8080
# mở http://localhost:8080/index.html
```

- Khung mục tiêu desktop-first **1280×720** trở lên. Một lượt khoảng 10–15 phút.
- Tiến độ lưu tạm ở `sessionStorage` (`npsim.m1.session.v0.3`); sổ học tập lưu ở `localStorage` (`npsim.journal.v1`, chỉ gồm điểm & cờ, không có dữ liệu cá nhân).
- Chế độ **Luyện tập**: được gợi ý (nút `?`), được làm lại bất cứ lúc nào; chưa khóa cứng lựa chọn sai — chỉ ghi cờ.
- **Dữ liệu hư cấu 100%**: người bệnh, người nhà, bác sĩ, điều dưỡng, đơn vị máu, địa chỉ… đều là hư cấu cho học tập. Không dùng thông tin/ảnh/đơn vị máu thật.

### 8 bước của Chặng 1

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

### Công thức điểm tạm (số liệu [ĐX] sẽ cân chỉnh khi chơi thử)

- Điểm = 8 − (số cờ vàng); mỗi cờ vàng −1 **dù đã sửa hay chưa sửa**; cờ đỏ **không trừ điểm**. Không cho điểm âm.
- Cờ vàng đã sửa → `resolved`; chưa sửa (bỏ qua/sửa sai) → giữ `kept` tới cuối màn. Cờ đỏ cảnh báo ngay, không được sửa; cuối màn **≥ 1 cờ đỏ → RỚT**.
- Không có cờ đỏ: ≥ 80% → **ĐẠT**, < 80% → **RỚT**. Chỉ dùng ĐẠT / RỚT (không “CHƯA ĐẠT”).
- Ví dụ: không cờ → 8/8 = 100% ĐẠT · sửa 1 cờ vàng → 7/8 = 87,5% ĐẠT · 2 cờ vàng → 6/8 = 75% RỚT · 1 cờ đỏ + 0 vàng → 8/8 nhưng vẫn RỚT.

Chi tiết luật: [`docs/NPSim_QuyTac_CoVaChamDiem_v0.1.md`](docs/NPSim_QuyTac_CoVaChamDiem_v0.1.md). Nội dung & quyết định vòng 2: [`docs/NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md`](docs/NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md) §12. Hướng mỹ thuật: [`docs/NPSim_DesignDirection_v0.1.md`](docs/NPSim_DesignDirection_v0.1.md).

### Kiểm thử

```powershell
# Sinh lại dữ liệu (JSON v0.3 ở data/, rồi app/content.js)
node tools/build_content_v03.mjs
node tools/build_content_js.mjs

# Test (Node ≥ 18, không cần cài package)
node tests/engine.test.mjs   # 11 test engine & dữ liệu
node tests/flow.test.mjs     # 18 test luồng Chặng 1

# E2E trình duyệt thật (Node ≥ 22, tùy chọn — Brave/Chrome/Edge headless qua CDP)
$env:NPSIM_BROWSER = 'C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe'
$env:NPSIM_SHOTS   = "$env:TEMP\npsim-e2e-shots"
node tools/e2e_browser.mjs   # 177 kiểm tra, kịch bản đúng 8/8 ĐẠT và đủ 11 cờ → 4/8 RỚT
```

---

## Cấu trúc repo

```text
mistery-01/
├─ index.html                                     # Trang vào game M1 (Chặng 1 chơi được)
├─ app/                                           # Mã nguồn game M1
│  ├─ engine.js                                   # NPSimEngine: cờ vàng/đỏ, điểm, xếp loại, session/journal
│  ├─ content.js                                  # Sinh tự động từ data/…v0.3.json — KHÔNG sửa tay
│  ├─ ui.js                                       # esc/norm, toast, modal (focus trap + Esc), thẻ cờ
│  ├─ steps-a.js                                  # Bước 1–4: vệ sinh tay, AIDET, định danh, đối chiếu hồ sơ
│  ├─ steps-b.js                                  # Bước 5–8: túi máu, ghi nhãn, test nhóm máu, phiếu “5 đúng”
│  ├─ app.js                                      # Shell: topbar, briefing, state machine, tổng kết tạm tính
│  └─ styles.css                                  # Style M1 (dùng biến trong design/tokens.css)
├─ design/tokens.css                              # Token thiết kế (màu, chữ, bóng, spacing)
├─ docs/                                          # Tài liệu thiết kế & đặc tả (đọc trước)
│  ├─ NPSim_Project_Master_Outline.docx           # Khung tổng thể dự án
│  ├─ NPSim_Assessment_Checklist_Mechanic_v0.1.md
│  ├─ NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md
│  ├─ NPSim_QuyTrinh_TruyenMau_Game_v0.3.md
│  ├─ NPSim_Wireframe_4ManHinh_v0.2.md
│  ├─ NPSim_DesignDirection_v0.1.md               # Hướng mỹ thuật A “Sổ điều dưỡng sống”
│  ├─ NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md        # Nội dung chủ dự án bổ sung (Gói 1 + vòng 2)
│  ├─ NPSim_QuyTac_CoVaChamDiem_v0.1.md            # Quy tắc cờ vàng / cờ đỏ & chấm điểm
│  ├─ NPSim_BK_TruyenMau_Flow_v0.3.svg            # Sơ đồ phân nhánh 5 chặng (sinh tự động)
│  └─ references/BK TRUYỀN MÁU -2026.pdf          # Bảng kiểm gốc (nguồn chuyên môn)
├─ data/
│  ├─ NPSim_Content_TruyenMau_v0.3.json           # Nguồn sự thật dữ liệu M1 (ca chuẩn, 8 bước, flagCatalog)
│  └─ NPSim_Content_TruyenMau_v0.2.json           # Nội dung chơi dạng JSON (nháp v0.2, lưu trữ)
├─ assets/
│  ├─ icon.svg
│  └─ lab/dinh-nhom-mau-card.svg                  # Thẻ test nhóm máu hư cấu ở bước 7 + ảnh tham chiếu
├─ tests/                                         # engine.test.mjs (11) · flow.test.mjs (18)
├─ tools/                                         # Sinh nội dung/sơ đồ SVG + e2e_browser.mjs (177 kiểm tra)
└─ README.md
```

## Bảng tra nhanh

| Tệp | Vai trò | Phiên bản | Trạng thái |
|---|---|---|---|
| [`index.html`](index.html) | Game M1 — Chặng 1 chơi trọn 8 bước + tổng kết tạm tính | M1 | Chơi thử được |
| [`docs/NPSim_Project_Master_Outline.docx`](docs/NPSim_Project_Master_Outline.docx) | Khung tổng thể dự án (nghiên cứu, thiết kế, phát triển, đánh giá) | — | Định hướng ban đầu |
| [`docs/NPSim_Assessment_Checklist_Mechanic_v0.1.md`](docs/NPSim_Assessment_Checklist_Mechanic_v0.1.md) | Cơ chế "Bảng kiểm sống" ở bước Assessment (ADPIE) | v0.1 | Nháp cơ chế (placeholder) |
| [`docs/NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md`](docs/NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md) | Cơ chế học qua Bảng kiểm Truyền máu | v0.2 | Nháp, chờ chuyên gia chốt |
| [`docs/NPSim_QuyTrinh_TruyenMau_Game_v0.3.md`](docs/NPSim_QuyTrinh_TruyenMau_Game_v0.3.md) | Luồng chơi đầy đủ 5 chặng của quy trình truyền máu | v0.3 | Bản thiết kế chính |
| [`docs/NPSim_Wireframe_4ManHinh_v0.2.md`](docs/NPSim_Wireframe_4ManHinh_v0.2.md) | Wireframe 4 màn hình | v0.2 | Nháp thiết kế |
| [`docs/NPSim_DesignDirection_v0.1.md`](docs/NPSim_DesignDirection_v0.1.md) | Hướng mỹ thuật A “Sổ điều dưỡng sống” | v0.1 | Đã áp dụng cho M1 |
| [`docs/NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md`](docs/NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md) | Nội dung chủ dự án bổ sung: Gói 1 + vòng 2 (R1–R9) | v0.1 | Đã tiếp nhận |
| [`docs/NPSim_QuyTac_CoVaChamDiem_v0.1.md`](docs/NPSim_QuyTac_CoVaChamDiem_v0.1.md) | Quy tắc cờ vàng / cờ đỏ & công thức điểm | v0.1 | Đã áp dụng, số liệu [ĐX] chờ cân chỉnh |
| [`data/NPSim_Content_TruyenMau_v0.3.json`](data/NPSim_Content_TruyenMau_v0.3.json) | Nguồn sự thật dữ liệu M1 (ca chuẩn, 8 bước, 8 bằng chứng, flagCatalog) | v0.3 | Đang dùng cho game |
| [`data/NPSim_Content_TruyenMau_v0.2.json`](data/NPSim_Content_TruyenMau_v0.2.json) | Nội dung chơi dạng JSON | v0.2 | Nháp (lưu trữ, gốc của v0.3) |
| [`docs/NPSim_BK_TruyenMau_Flow_v0.3.svg`](docs/NPSim_BK_TruyenMau_Flow_v0.3.svg) | Sơ đồ phân nhánh 5 chặng (sửa trực tiếp được thẻ `<text>`) | v0.3 | Sinh tự động |
| [`docs/references/BK TRUYỀN MÁU -2026.pdf`](docs/references/BK%20TRUY%E1%BB%80N%20M%C3%81U%20-2026.pdf) | Bảng kiểm gốc 2026 (2 trang) | 2026 | Nguồn chuyên môn |

## Quy ước nhãn

- **[PDF]** trích từ bảng kiểm gốc · **[BVHV]** theo hướng dẫn BV Hùng Vương · **[KS]** khung sườn chủ dự án
- **[ĐX]** đề xuất của người thiết kế, chờ chuyên gia chốt · **[HỎI]** cần chủ dự án xác nhận · **[CHỜ]** chờ ảnh/nội dung

## Đang chờ chủ dự án duyệt ([ĐX] / CHỜ DUYỆT)

- Cân chỉnh điểm khi chơi thử M1: điểm/mục, trừ cờ vàng chưa sửa, bỏ “CHƯA ĐẠT”, “vô 8” = gộp bước 8, cờ vàng Chặng 2–4.
- Phản ứng chéo tại giường đang gộp vào dòng 2 Phiếu “5 đúng” kèm chip `CHỜ DUYỆT · [ĐX]`.
- Chặng 2–4 chưa dựng màn chơi; Chặng 5 hiện là tổng kết tạm tính Chặng 1 (M2–M3 mở đủ). Gói 2 (C8, K1–K8, Q3, Q7) chưa nhận.

## Sinh lại sơ đồ SVG

```bash
node tools/gen_truyenmau_flow_svg.mjs
# hoặc ghi ra đường dẫn khác:
node tools/gen_truyenmau_flow_svg.mjs path/to/out.svg
```

Sửa chữ trong sơ đồ: sửa `tools/content_a.mjs` / `tools/content_b.mjs` rồi chạy lại, hoặc mở `docs/NPSim_BK_TruyenMau_Flow_v0.3.svg` sửa trực tiếp trong thẻ `<text>`.
