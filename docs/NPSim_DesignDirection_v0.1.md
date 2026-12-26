# NPSim – PHƯƠNG HƯỚNG THIẾT KẾ (Design Direction) – v0.1

**Một câu:** *“Sổ điều dưỡng sống” — bảng kiểm không phải tài liệu đọc kèm, mà là bàn chơi; người chơi cầm hồ sơ, cầm túi máu và tự tay tích từng ô.*

| Hạng mục | Nội dung |
|---|---|
| Dự án | NPSim – Nursing Process Simulator (game mô phỏng 2D trên web cho sinh viên Điều dưỡng) |
| Phạm vi đợt này | Quy trình Truyền máu (Bảng kiểm 2026) – 4 chặng chơi + Chặng 5 Kết quả |
| Tài liệu căn cứ | `NPSim_Project_Master_Outline.docx` · `NPSim_QuyTrinh_TruyenMau_Game_v0.3.md` · `NPSim_Wireframe_4ManHinh_v0.2.md` · `NPSim_Content_TruyenMau_v0.2.json` · `NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md` · `NPSim_Assessment_Checklist_Mechanic_v0.1.md` |
| Sản phẩm kèm theo | `design/tokens.css` (design token) · `design/style-tile.html` (bảng thị giác xem trên trình duyệt) · `NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md` (danh mục nội dung chủ dự án cần bổ sung) |
| Quy ước nhãn | [ĐX] = đề xuất của người thiết kế, chờ chủ dự án/chuyên gia chốt · [HỎI] = cần chủ dự án xác nhận · [CHỜ] = chờ ảnh/nội dung |
| Phiên bản | v0.1 – bản đề xuất đầu tiên; cập nhật quyết định đã chốt (hướng A, phạm vi 4 chặng + Kết quả) |

> Lưu ý: toàn bộ người bệnh, túi máu, nhóm máu, sinh hiệu, y lệnh, kết quả xét nghiệm là **hư cấu/placeholder**, chỉ dùng cho học tập. Game không thay thế thực hành lâm sàng có giám sát. Nội dung chuyên môn phải được chuyên gia Điều dưỡng rà soát.

---

## 0. Hiện trạng & khoảng trống

**Đã có (rất chắc):** cơ chế chơi, luồng 5 chặng, ánh xạ 34 tương tác / 36 item, wireframe 4 màn hình, dữ liệu JSON nháp, sơ đồ luồng SVG.

**Chưa có (khoảng trống của một "design direction"):**
1. **Bản sắc thị giác** – chưa có phong cách hình ảnh, bảng màu, typography, quy ước minh họa nhân vật/phòng bệnh.
2. **Hệ thống giao diện** – wireframe mô tả *chỗ nào có gì*, nhưng chưa có *trông như thế nào* và *trạng thái nào đi với màu/chuyển động/phản hồi nào*.
3. **Ngôn ngữ phản hồi thống nhất** – đúng/sai/vô khuẩn/chặn đang mô tả rải rác; cần gom thành 1 bộ quy tắc dùng chung cả 5 chặng.
4. **Cầu nối từ tài liệu sang code** – chưa có token, quy ước asset, khung kỹ thuật tối thiểu, thứ tự dựng MVP.

Tài liệu này lấp đúng 4 khoảng trống đó, **không thay đổi cơ chế/luật chơi** đã có.

### 0.1 Quyết định đã chốt (cập nhật sau phản hồi chủ dự án)

| Mã | Quyết định | Trạng thái |
|---|---|---|
| **D1** | Hướng thị giác **A – “Sổ điều dưỡng sống”** (giấy hồ sơ ấm, teal áo scrub, đỏ chỉ dành cho máu & lỗi nghiêm trọng) | ✅ Đã chốt |
| **D2** | Phạm vi MVP: **khối Truyền máu = 4 chặng chơi + Chặng 5 Kết quả** (chưa làm vòng ADPIE đầy đủ, chưa làm Assessment/Nursing Diagnosis) | ✅ Đã chốt |
| **D3** | Chế độ **Luyện tập** là chế độ chơi của MVP; Kiểm tra để sau (kiến trúc chừa cờ `mode`) | [ĐX] đề xuất – xác nhận nhanh (N5) |
| **D4** | Đồng bộ JSON v0.2 → v0.3 (`identification`, `fiveRights`, tách `labTests.bloodGroup` / `crossMatch`) | Nhóm thiết kế – kỹ thuật thực hiện ở M0 |
| **D5** | Nội dung/ảnh/quyết định còn thiếu của chủ dự án & chuyên gia | Theo dõi tại `NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md` (6 nhóm · 49 mục) |

---

## 1. Định vị & trụ cột thiết kế

### 1.1 Định vị

- **Thể loại:** simulation game học tập ngắn (một lượt 10–20 phút), không phải LMS, không phải bài trắc nghiệm.
- **Người chơi:** sinh viên Điều dưỡng năm 2–3, dùng laptop/máy tính trường hoặc cá nhân; giảng viên là người duyệt nội dung.
- **Cảm giác mục tiêu sau một lượt chơi:** *"Mình vừa thực sự làm một ca truyền máu an toàn"* — không phải *"mình vừa làm xong quiz"* và cũng không phải *"mình vừa chơi một game trẻ con"*.
- **Khung ADPIE:** ca truyền máu là một **vòng ADPIE thu nhỏ**: Nhận định (Chặng 1) → Lập kế hoạch/chuẩn bị (Chặng 2–3) → Thực hiện (Chặng 4) → Đánh giá (Chặng 5). Nhờ vậy sau này mở rộng sang Assessment/Nursing Diagnosis chỉ cần thêm chặng, không đổi khung.

### 1.2 Bốn trụ cột thiết kế [ĐX]

| Mã | Trụ cột | Diễn giải | Điều KHÔNG làm |
|---|---|---|---|
| **T1** | **Bảng kiểm là bàn chơi** (kế thừa P2 của Assessment) | Bảng kiểm/phiếu luôn hiện bên cạnh bối cảnh 2D; mỗi dòng chỉ sáng khi người chơi *làm* một hành động tương ứng | Không có màn "học lý thuyết" tách rời; không tự động tích ô |
| **T2** | **Phản hồi 3 tầng** | Tầng 1 tức thì (vi mô) → Tầng 2 giải thích 1 câu ngay lúc sai/đúng → Tầng 3 tổng kết trong Phiếu kết quả + reflection | Không báo lỗi chung chung "Sai rồi"; không bắt đọc đoạn văn dài giữa thao tác |
| **T3** | **Màu có nghĩa** | Mỗi màu gắn một ngữ nghĩa cố định trong toàn game; màu luôn đi cùng biểu tượng + chữ | Không dùng đỏ để trang trí; không dùng màu làm tín hiệu duy nhất |
| **T4** | **Bằng chứng là thẻ giấy** | Mọi thông tin người chơi thu được (lời bệnh nhân, dòng hồ sơ, nhãn túi, kết quả XN) trở thành "tem phiếu" có màu nguồn, kéo vào phiếu 5 đúng | Không bắt người chơi nhớ chuỗi số/giá trị trong đầu rồi gõ lại |

### 1.3 Ba phương án thị giác đã cân nhắc [ĐX]

| | Phương án | Vì sao chọn / loại |
|---|---|---|
| **A** | **“Sổ điều dưỡng sống”** – giấy hồ sơ ấm, flat vector 2D, teal áo scrub, đỏ chỉ dành cho máu & lỗi nghiêm trọng | **Chọn.** Cân bằng giữa tin cậy chuyên môn và gần gũi sinh viên; đọc lâu không mỏi; đồng bộ với wireframe hiện có (nền sáng); chi phí sản xuất asset vừa phải; lên được ngay bản 1 file |
| B | “Ca trực đêm” – nền tối, màn hình monitor phát sáng, kịch tính | Loại cho MVP: khó đọc tài liệu dài, khó in/chiếu trên máy chiếu lớp, tốn công dựng ánh sáng/đổ bóng |
| C | “Thẻ học tập” – pastel, huy hiệu, gamification mạnh | Loại: nguy cơ làm nhẹ đi tính an toàn người bệnh; giảng viên khó chấp nhận làm công cụ dạy quy trình bệnh viện |

---

## 2. Hướng nghệ thuật – “Sổ điều dưỡng sống”

### 2.1 Phong cách hình ảnh

- **Flat vector 2D** hình học bo mềm, nét mực đậm (2–2,5px, màu `--ink` chứ không phải đen tuyền), đổ bóng kiểu **giấy xếp lớp** (rất nông, gần như không thấy), không gradient phức tạp, không hiệu ứng 3D.
- **Chất liệu:** nền app là giấy hồ sơ ấm (`--paper`); thẻ, phiếu, tài liệu là giấy trắng nổi nhẹ trên nền. Cảm giác "bàn làm việc của điều dưỡng" chứ không phải "bảng điều khiển máy tính".
- **Điểm nhấn duy nhất được phép "nóng":** chế phẩm máu (đỏ `--blood`). Máu luôn được vẽ sạch sẽ, tiết chế, **không gore** — túi máu như một vật y tế được tôn trọng, không phải chi tiết kinh dị.

### 2.2 Bảng màu & quy tắc ngữ nghĩa [ĐX – chờ duyệt]

Token đầy đủ: `design/tokens.css`. Bảng tóm tắt:

| Nhóm | Token chính | Mã | Dùng cho |
|---|---|---|---|
| Nền giấy | `--paper` | `#F3EFE6` | Nền toàn app |
| Nền thẻ | `--surface` / `--surface-2` | `#FFFFFF` / `#FAF8F2` | Panel, thẻ, tài liệu, hàng kẻ |
| Mực | `--ink` / `--ink-2` / `--ink-3` | `#15222D` / `#47555F` / `#6B7780` | Chữ chính / phụ / chú thích |
| Đường kẻ | `--line` / `--line-strong` | `#D9D5CB` / `#B7B3A7` | Viền mặc định / viền nhấn, rãnh kéo-thả |
| Thương hiệu | `--brand` / `--brand-strong` / `--brand-tint` | `#0C6B68` / `#084F4D` / `#E0F0EE` | Nút chính, bước hiện tại, tiến độ, liên kết |
| Máu & nguy hiểm | `--blood` / `--blood-tint` | `#B0213A` / `#FBE7EB` | Chế phẩm máu, điểm liệt, vi phạm vô khuẩn, trạng thái RỚT, nút "Dừng lại – báo bác sĩ" |
| Đúng | `--ok` / `--ok-tint` | `#1D7A3F` / `#E1F2E6` | Ô đã tích, phản hồi đúng, con dấu ĐẠT |
| Cảnh báo | `--warn` / `--warn-tint` | `#A35A06` / `#FBEFD8` | Sai mềm, CHƯA ĐẠT, lưu ý |
| Tài liệu | `--info` / `--info-tint` | `#2A5B9C` / `#E6EEF8` | Tra cứu, thiếu dụng cụ (bị chặn), hồ sơ |
| Nguồn bằng chứng | `--ev-chart / sheet / order / bag / lab / patient` | lần lượt `#2A5B9C · #0C6B68 · #8A5A12 · #B0213A · #6D3FA6 · #47555F` | Tab màu trên thẻ bằng chứng, tab tài liệu |

**Ba luật màu bất di bất dịch:**
1. **Đỏ chỉ xuất hiện ở 4 chỗ:** chế phẩm máu, lỗi điểm liệt/vi phạm vô khuẩn, con dấu RỚT, nút "Dừng lại – báo bác sĩ". Không dùng đỏ cho nút thường, banner trang trí hay icon cảm xúc.
2. **Màu không bao giờ là tín hiệu duy nhất:** mọi trạng thái luôn kèm biểu tượng (✓ ✗ ⚠ ⛔ 🔒) và chữ.
3. **Tương phản:** chữ thường trên nền đạt ≥ 4,5:1 (mực trên giấy, trắng trên teal/đỏ); chữ lớn/nhãn đậm ≥ 3:1. Không đặt chữ trắng trên `--warn` cho câu dài — dùng nền `--warn-tint` + chữ `--warn-strong`.

### 2.3 Typography [ĐX]

| Vai trò | Font | Cỡ / đậm | Ghi chú |
|---|---|---|---|
| Tiêu đề & giao diện | **Be Vietnam Pro** (SIL OFL, thiết kế cho tiếng Việt) | Display 44/800 · H1 32/700 · H2 24/600 · H3 20/600 | Không dùng italic cho tiếng Việt; không giãn chữ âm quá -0,02em |
| Nội dung | Be Vietnam Pro | Body 16/400 (giãn dòng 1,5) · Lead 18/400 · Caption 14/600 | Tối thiểu 16px cho nội dung, 20px cho tiêu đề bước (đúng wireframe §6) |
| Số liệu & mã | **IBM Plex Mono** | 12–22px, 400–600 | Huyết áp, mạch, nhiệt độ, mã túi, mã BN, giờ, giọt/phút, mã bước `T01…T23` |
| Dự phòng | `system-ui`, `Segoe UI`, Arial | — | Khi mất mạng/không tải được Google Fonts |

Nguyên tắc: một màn hình chỉ có **1 tiêu đề chính**; số liệu luôn thẳng cột bằng mono; nhãn trạng thái viết hoa nhẹ + letter-spacing (eyebrow), không viết hoa cả câu.

### 2.4 Biểu tượng, minh họa & bối cảnh [ĐX]

- **Icon:** lưới 24px, nét 2px bo tròn, cùng bộ với nét mực; trạng thái chọn dùng bản tô. Bộ tối thiểu: 5 hành động (Hỏi / Quan sát / Đo / Khám / Đọc hồ sơ), 4 trạng thái (✓ ✗ ⚠ ⛔), 🔒 khóa, 🔍 zoom, ⏱ đồng hồ, 🖐 kéo-thả, ↺ làm lại, ? gợi ý.
- **Nhân vật:** 2D stylized, tỉ lệ người lớn bình thường (không chibi), biểu cảm tiết chế; điều dưỡng mặc áo teal đồng bộ `--brand`; bệnh nhân mặc áo bệnh viện, tư thế nằm/ngồi rõ ràng. Người bệnh là chủ thể được tôn trọng — không vẽ biếm họa.
- **Bối cảnh:** **một phòng bệnh nhìn ngang / cutaway như sân khấu** dùng lại cho cả 4 chặng, gồm đúng các đối tượng trong `scene.targets`: giường số 3 cạnh cửa sổ, xe dụng cụ 2 tầng bên phải, trụ treo bên trái giường, bồn rửa tay góc phòng, bồn hạt đậu trên xe, hộp vật sắc nhọn & túi rác. Chuyển chặng = đổi vùng camera/ánh sáng nhẹ trên cùng phòng, không dựng phòng mới.
- **Vật phẩm y tế:** vẽ đúng nhận dạng tối thiểu (kim có mặt vát, bơm tiêm có vạch chia, bầu đếm giọt trong, garrot dẹt…) để sinh viên nhận ra dụng cụ; màu vỏ theo quy ước thực tế, không "tô màu cho đẹp".
- **Ảnh xét nghiệm thật** (khi chủ dự án gửi) đặt trong khung giấy trắng có viền mảnh, góc bo 10px, luôn có nhãn "Ảnh kết quả" + nút zoom; không vẽ đè lên ảnh, chỉ phủ điểm đánh dấu (+) / (−) bán trong suốt.

### 2.5 Chuyển động & âm thanh [ĐX]

| Tình huống | Chuyển động | Thời lượng |
|---|---|---|
| Hover / focus | Đổi viền/nâng 1px | 140ms ease-out |
| Tích ô đúng | Ô sáng lên + dấu ✓ vẽ ra + pop nhẹ | 320ms spring |
| Sai mềm | Thẻ rung ngang ±3px + banner hổ phách | 200ms |
| Vi phạm vô khuẩn | Dừng thao tác → phủ banner đỏ + pulse chậm 1 nhịp | 280ms + 1 nhịp |
| Đồng hồ mô phỏng | Chạy tuyến tính, có nút tua nhanh, không bắt chờ thật | 700ms/vòng |
| Chuyển chặng | Trượt ngang 24px + mờ dần | 280ms |

- Ưu tiên `prefers-reduced-motion`: tắt toàn bộ animation, chỉ đổi trạng thái tức thì.
- **Âm thanh:** MVP để **tắt mặc định**, chỉ có tiếng "tick" nhẹ khi tích ô đúng và "chime" dịu khi ĐẠT; không nhạc nền. Có công tắc tắt/mở trong menu Tạm dừng.

---

## 3. Hướng trải nghiệm & tương tác

### 3.1 Nhịp 5 chặng – đường cong cảm xúc [ĐX]

| Chặng | Mục tiêu học tập | Hành động chủ đạo | Cảm giác mong muốn | Thành phần UI chính |
|---|---|---|---|---|
| **1 · Nhận định & 5 đúng** | Xác định đúng người bệnh, đúng túi máu; 5 đúng | Chọn câu hỏi → đối chiếu tài liệu → đọc ảnh XN → kéo bằng chứng vào phiếu | Tỉnh táo, cẩn thận; "mình là người kiểm tra cuối cùng" | Thẻ tài liệu, ảnh XN zoom, Phiếu 5 đúng, thẻ bằng chứng |
| **2 · Sinh hiệu** | Lấy baseline đúng kỹ thuật | Thao tác đo trên hình người bệnh | Bình tĩnh, nhịp chậm, làm đúng từng bước | Stepper thao tác, bảng sinh hiệu sticky |
| **3 · Soạn mâm** | Chuẩn bị đủ dụng cụ đúng vùng | Kéo-thả (hoặc click-click) dụng cụ vào trong/ngoài khăn | Ngăn nắp, cẩn thận như thao tác thật | 2 vùng thả, kệ dụng cụ, đếm 5+13 |
| **4 · Kỹ thuật 23 bước** | Thực hiện đúng trình tự, đúng vô khuẩn | Chọn hành động kế tiếp trong 4–6 lựa chọn + mini-game bước ★ | Cao trào: hồi hộp nhưng có kiểm soát; "suýt nữa thì…" | Action tray, vùng mô phỏng 2D, danh sách 23 bước, đồng hồ mô phỏng |
| **5 · Kết quả** | Tự đánh giá, nhìn lại | Đọc phiếu kết quả → reflection → làm lại checkpoint | Lắng đọng, được ghi nhận, không bị phán xét | Con dấu kết quả, thanh điểm theo chặng, danh sách lỗi, ô reflection |

Nhịp cảm xúc: **căng (1) → dịu (2) → tập trung ngăn nắp (3) → cao trào (4) → chùng xuống & nhìn lại (5)**. Màu nhấn của chặng 4 là đỏ máu xuất hiện nhiều nhất, nhưng luôn có teal dẫn đường để không thành "màn hình báo lỗi".

### 3.2 Khung Shell dùng chung

Giữ nguyên 3 lớp của wireframe v0.2 (TopBar 56px · vùng nội dung · Disclaimer 32px), bổ sung quy ước thị giác:

- **TopBar:** nền trắng, viền dưới `--line`; trái là logo NP + "NPSim · Truyền máu" + tên chặng hiện tại; giữa là stepper 5 chặng (số + biểu tượng riêng, chặng hiện tại tô teal); phải gồm chip chế độ, điểm tạm (mono), bộ đếm ⚠ cảnh báo, Trợ giúp, Tạm dừng.
- **Stepper 5 chặng:** ✓ xong (xanh lá) → số teal có vòng sáng (hiện tại) → xám (chưa tới). Kích thước vừa đủ để không cạnh tranh với nội dung.
- **Rail phải (sticky):** mỗi màn có một "cuốn sổ" riêng (Phiếu 5 đúng / Bảng sinh hiệu / Danh sách dụng cụ / Danh sách 23 bước) — **luôn hiển thị tiến độ**, không bao giờ cuộn mất.
- **Dải phản hồi:** một vị trí cố định (dưới vùng thao tác hoặc nổi phía trên đáy màn hình), thay nội dung theo 4 trạng thái ở §3.5.
- **Disclaimer:** luôn hiện, chữ nhỏ 12,5px, một dòng trên desktop.

### 3.3 Ba mẫu tương tác cốt lõi (đủ để dựng mọi màn)

| Mẫu | Dùng ở | Cấu trúc tương tác | Ghi chú thiết kế |
|---|---|---|---|
| **M1 · Chọn – đối chiếu – xác nhận** | Chặng 1 (tài liệu, ảnh XN, phiếu 5 đúng) | Mở tài liệu dạng tab → bấm/ kéo thông tin thành thẻ bằng chứng → thả vào dòng phiếu → nút xác nhận chỉ sáng khi đủ bằng chứng | Mỗi tài liệu là một "tờ giấy" có tab màu nguồn; đối chiếu hiện thành bảng 2–3 cột với dấu ✓/✗ |
| **M2 · Thao tác trên đối tượng** | Chặng 2, 3 và các bước ★ của Chặng 4 | Chọn dụng cụ/đối tượng → click đích (hoặc kéo-thả, luôn có phương án click-click) → thực hiện động tác → nhận kết quả | Đối tượng hợp lệ sáng viền teal khi hover; vùng thả đổi viền đứt; mọi thao tác có "bản tay" mô phỏng thao tác |
| **M3 · Bước kế tiếp hợp lệ** | Chặng 4 (23 bước) | Mỗi lượt 4–6 thẻ hành động (đúng + mồi nhử sai thứ tự + nhiễu) → chọn đúng mở mini-game → hoàn tất, tích bước | Thẻ hành động có phím tắt 1–6; thẻ sai vẫn bấm được và nhận phản hồi ngắn, không khoá |

### 3.4 Hệ bằng chứng (Evidence tokens) [ĐX]

- Mỗi dữ kiện người chơi thu được tạo **một thẻ tem phiếu**: dải màu nguồn bên trái + tên nguồn (chữ nhỏ in hoa) + giá trị (đậm/mono) + cách thu.
- Bảng màu nguồn cố định: Hồ sơ bệnh án (xanh dương) · Phiếu truyền máu (teal) · Y lệnh (nâu vàng) · Nhãn túi máu (đỏ máu) · Kết quả xét nghiệm (tím) · Lời bệnh nhân (xám mực).
- Thẻ xuất hiện ở 2 nơi: **ngay phản hồi tức thì** (bay nhẹ vào "Sổ bằng chứng") và **Sổ bằng chứng** (cột/ngăn kéo cố định). Khi kéo vào phiếu 5 đúng, thẻ hiện thành chip nhỏ dưới dòng.
- Dòng 5 đúng chỉ sáng khi có **≥ 2 thẻ từ ≥ 2 nguồn khác nhau** + người chơi xác nhận —— đúng luật phiếu trong Quy trình v0.3 §2.6.

### 3.5 Bốn trạng thái phản hồi chuẩn hóa [ĐX]

| Trạng thái | Khi nào | Màu / biểu tượng | Chuyển động | Hành động tiếp theo |
|---|---|---|---|---|
| `correct` | Làm đúng một bước/mục | Nền `--ok-tint`, viền xanh, biểu tượng ✓ | Tích ô + pop | Tự chuyển bước hoặc bấm tiếp tục |
| `wrong-soft` | Sai thứ tự / chọn mồi nhử / thao tác chưa chuẩn | Nền `--warn-tint`, biểu tượng ! | Rung nhẹ thẻ | Ở lại lựa chọn, gợi ý 1 câu, không trừ điểm |
| `blocked` | Thiếu dụng cụ (`requiresTools` chưa có) hoặc chưa mở khoá | Nền `--info-tint`, biểu tượng i | Không rung | Nút "Quay lại Chặng 3" (mở đúng vùng dụng cụ còn thiếu) |
| `aseptic` | Vi phạm vô khuẩn / lỗi điểm liệt trong Luyện tập | Nền `--blood-tint`, biểu tượng ✗, tiêu đề đỏ đậm | Dừng thao tác + pulse chậm | Ghi nhận RỚT/RỚT cục bộ → nút "Làm lại từ checkpoint" (Luyện tập) |

Quy ước chữ: tiêu đề ≤ 6 từ + 1 câu giải thích "vì sao" + (nếu có) 1 hành động. Không bao giờ đổ lỗi cho người chơi ("Sai rồi!"), luôn nói về thao tác/quy trình ("Bước này cần sát khuẩn tay trước khi mang găng").

### 3.6 Kết quả & reflection (Chặng 5)

- **Con dấu trạng thái** lớn, nghiêng nhẹ −2°, như đóng lên phiếu giấy: `✓ ĐẠT` (xanh lá) · `! CHƯA ĐẠT` (hổ phách) · `✗ RỚT` (đỏ) + 1 dòng lý do ngắn.
- **Điểm theo chặng:** 4 thanh ngang (Nhận định – Sinh hiệu – Soạn mâm – Kỹ thuật) + tổng điểm/ngưỡng dạng mono; không xếp hạng, không so sánh giữa sinh viên.
- **Danh sách lỗi** phân nhóm bằng biểu tượng: ⛔ điểm liệt · ⚠ vi phạm vô khuẩn · ✗ sai thường · 🔒 bước bị chặn; mỗi lỗi có liên kết tới bước tương ứng để ôn lại.
- **Reflection:** 2–3 câu hỏi mở, ô nhập giấy kẻ dòng; lưu vào "Sổ học tập" (localStorage ở MVP). Nút: `Làm lại từ checkpoint` (chỉ Luyện tập) · `Làm lại từ đầu` · `Xem bảng kiểm đầy đủ`.

### 3.7 Nội dung chờ duyệt & placeholder

- Mọi chỗ chưa có nội dung thật hiển thị bằng **chip viền đứt nét `[CHỜ DUYỆT]`** (font mono, xám) đặt cạnh hoặc trong vùng nội dung; vùng ảnh thay bằng khung placeholder có ghi rõ "Ảnh minh họa – không phải kết quả thật".
- Placeholder trông **có chủ đích** (giống nhãn dán trên phiếu nháp), không trông như lỗi giao diện.
- Mọi placeholder gắn cờ `blockedUntilAnswered` trong dữ liệu → UI vẫn dựng được prototype, nhưng nút xác nhận liên quan bị mờ cho tới khi có quyết định.

### 3.8 Trợ năng & responsive (giữ yêu cầu wireframe §6)

- Tương phản ≥ 4,5:1 cho chữ; focus ring teal 3px offset 2px, thấy rõ trên mọi nền; chữ trắng trên teal/đỏ chỉ dùng cho nút/nhãn ngắn.
- Không dựa vào màu: 4 trạng thái đều có biểu tượng + chữ như §3.5.
- Vùng bấm ≥ 44×44px; phím Tab đi hết mọi nút; phím 1–6 chọn hành động; Esc mở Tạm dừng; kéo-thả luôn có phương án click-click.
- Desktop-first 1280×720; chấp nhận 1024×640 (rail phải cho phép gập/cuộn); không làm bản mobile-only cho MVP.
- Hỗ trợ `prefers-reduced-motion`, `prefers-contrast` (viền đậm hơn), `forced-colors` (giữ viền hệ thống).

---

## 4. Hệ thống thiết kế: token & thành phần

### 4.1 Token (`design/tokens.css`)

- **Màu:** 7 nhóm như §2.2 + token ngữ nghĩa cho nguồn bằng chứng, focus, overlay.
- **Chữ:** họ font, thang cỡ 14–44px, độ đậm 400–800, giãn dòng.
- **Khoảng cách:** thang 4px (`--space-1…16`).
- **Bo góc:** 6 / 10 / 14 / 20 / pill.
- **Đổ bóng:** 4 mức giấy (`paper`, `card`, `lifted`, `stamp`), tông bóng lấy từ `--ink` chứ không đen.
- **Chuyển động:** 5 mức thời lượng + 3 đường cong; tự về 0ms khi `prefers-reduced-motion`.
- **Lớp (z-index):** base → sticky → topbar → toast → banner → modal → tooltip.

> Luật: component chỉ dùng `var(--token)`, không viết mã màu rời. Đổi bảng màu = sửa 1 file.

### 4.2 Danh mục component cần dựng (khớp wireframe §7)

| Nhóm | Component | Dùng ở | Trạng thái cần có |
|---|---|---|---|
| Shell | `TopBar`, `StageStepper`, `ModeChip`, `ScorePill`, `AlertCounter`, `DisclaimerBar`, `HelpButton`, `PauseMenu` | Mọi màn | mặc định, đã xong, hiện tại, vô hiệu |
| Nhập liệu & hành động | `Button` (primary / secondary / ghost / danger), `ActionCard` (kèm phím tắt), `NumberField`, `Hotspot` | Mọi màn | idle, hover, focus, active, disabled |
| Bảng kiểm & bằng chứng | `ChecklistRow`, `EvidenceToken`, `EvidenceTray`, `FiveRightsSheet`, `PrereqLock` | Chặng 1, 3, 4 | chưa làm, hiện tại, đã tích, khoá, chờ duyệt |
| Tài liệu & xét nghiệm | `DocTab`, `DocumentSheet`, `LabImageZoom`, `DropWell` (giọt ngưng kết) | Chặng 1 | đóng, mở, đã đánh dấu, zoom |
| Mô phỏng | `SceneSvg`, `ToolCard`, `DropZone`, `VitalsPanel`, `VitalField`, `SimClock`, `RateDial` | Chặng 2, 3, 4 | như trên + kéo đang giữ |
| Phản hồi | `FeedbackBanner` (4 loại), `Toast`, `AsepticOverlay`, `PendingChip`, `HintCard` | Mọi màn | hiện/ẩn, có hành động |
| Kết quả | `ResultStamp`, `PhaseScoreBar`, `ErrorList`, `ReflectionForm`, `ResultSheet` | Chặng 5 | ĐẠT / CHƯA ĐẠT / RỚT |

### 4.3 Quy ước asset

- Đường dẫn asset lấy đúng từ JSON (`assets/tools/<slug>.png|svg`, `assets/lab/*.png`); bối cảnh đề xuất `assets/scene/phong-benh.svg` (inline SVG, hotspot id trùng `scene.targets[].id`).
- **Ưu tiên SVG** cho bối cảnh, dụng cụ, icon để sắc nét và nhẹ; ảnh chụp thật chỉ dùng cho kết quả xét nghiệm.
- **Placeholder-first:** khi chưa có ảnh thật, dùng SVG sinh tự động (khung giấy + tên dụng cụ + mã `D01…D18`) cùng kích thước/tỉ lệ với ảnh thật dự kiến — thay ảnh sau chỉ cần đổi file, không sửa layout.
- Bộ ảnh dụng cụ: nền trong suốt, cùng góc nhìn chính diện, cùng ánh sáng mềm từ trên trái, chiếm ~80% khung.

---

## 5. Hướng kỹ thuật để hiện thực hóa hướng thiết kế

### 5.1 Stack đề xuất cho MVP [ĐX]

| Lớp | Lựa chọn | Lý do |
|---|---|---|
| Nền tảng | **Web tĩnh** – HTML + CSS thuần (dùng `tokens.css`) + JavaScript ES modules | Không cần backend, chạy được trên máy trường, deploy GitHub Pages/Netlify; giảng viên mở là chơi |
| Công cụ dev | **Vite** (dev server + build) | Có hot reload, build ra file tĩnh; không bắt buộc framework |
| UI | **Không framework** (hoặc Preact/Lit nếu thấy cần) – DOM thuần + component hàm nhỏ | Quy mô 5 màn hình, 1 người làm; tránh phức tạp hoá; AI hỗ trợ sinh code dễ kiểm soát |
| Đồ họa | **SVG inline** cho bối cảnh, dụng cụ, sơ đồ; CSS cho hiệu ứng | Sắc nét mọi độ phân giải, dễ gắn hotspot & animation, file nhẹ |
| Dữ liệu | JSON tĩnh trong `content/` | Đúng nguyên tắc P5: thay bảng kiểm = sửa JSON, không sửa code |
| Trạng thái | Store nhỏ trong bộ nhớ + `localStorage` cho reflection & tiến độ luyện tập | MVP chưa cần tài khoản/DB/backend |
| Kiểm thử | Playwright (smoke test luồng 1 lượt) + checklist kiểm tay | Đủ cho đồ án; có thể bổ sung sau |

> Phương án thay thế: một file HTML duy nhất cho prototype chơi thử nhanh (không cần Vite). Khuyến nghị: dựng prototype bằng Vite từ đầu để không phải tách lại về sau.

### 5.2 Cấu trúc thư mục đề xuất

```
/
  index.html
  design/
    tokens.css                ← đã có
    style-tile.html           ← đã có
  content/
    truyen-mau.v0.3.json      ← đồng bộ từ JSON v0.2 + mục 7 của Quy trình v0.3
  assets/
    scene/phong-benh.svg
    tools/<slug>.svg
    lab/<anh-ket-qua>.png
  src/
    main.js
    shell/        TopBar, StageStepper, DisclaimerBar, PauseMenu
    components/   Button, ChecklistRow, EvidenceToken, FeedbackBanner, PendingChip, ResultStamp…
    stages/       p1-nhan-dinh.js, p2-sinh-hieu.js, p3-soan-mam.js, p4-ky-thuat.js, p5-ket-qua.js
    engine/       flow.js, scoring.js, evidence.js, state.js, storage.js
    styles/       base.css, layout.css, components.css
  tests/
    smoke.spec.js
```

### 5.3 Nguyên tắc dữ liệu → giao diện

1. **Không hard-code nội dung chuyên môn trong code:** tên bước, mô tả, câu hỏi, phản hồi, danh mục dụng cụ, thang điểm đều đọc từ JSON.
2. **Một nguồn chân lý cho trạng thái:** mọi trạng thái UI suy ra từ store (`progress[phase]`, `checklist[item]`, `evidence[]`, `vitals.baseline`, `score`, `flags`), không lưu cờ rời trong DOM.
3. **Placeholder có cấu trúc:** item nào chờ chốt có `blockedUntilAnswered: true` → render `PendingChip` + vô hiệu nút xác nhận; prototype vẫn chạy với dữ liệu mẫu.
4. **Đồng bộ dữ liệu trước khi code:** JSON hiện tại là v0.2 (chưa có `identification`, `fiveRights`, `labTests.bloodGroup` / `crossMatch` tách riêng như Quy trình v0.3 §7). **Việc đầu tiên khi vào code là nâng JSON lên v0.3** — nếu không, màn 1 sẽ phải code theo dữ liệu cũ rồi làm lại.
5. **ID tương tác giữ nguyên** theo wireframe (`int-p1-identify`, `int-p2-bp`, `int-step-01`…) để đối chiếu 1-1 với tài liệu và test.

### 5.4 Lưu trữ & trạng thái (MVP)

- `sessionStorage`: tiến độ một lượt đang chơi (checkpoint theo chặng/bước) — đóng tab vẫn còn nếu mở lại cùng phiên.
- `localStorage`: Sổ học tập (reflection + kết quả các lượt), tùy chọn bật/tắt âm thanh, cỡ chữ.
- Không thu thập dữ liệu cá nhân; nếu sau này phục vụ nghiên cứu usability/pre-post-test mới bổ sung backend + đồng thuận.

---

## 6. Lộ trình thiết kế → sản phẩm (đề xuất)

| Mốc | Thời lượng ước tính | Đầu ra | Điều kiện hoàn thành |
|---|---|---|---|
| **M0 · Chốt hướng** | 2–4 ngày | Duyệt tài liệu này + `style-tile.html`; chốt các [HỎI] ô màu/chữ; đồng bộ JSON v0.3 | Chủ dự án/chuyên gia xác nhận hướng A và bảng màu; JSON v0.3 có `identification`, `fiveRights`, `labTests` tách riêng |
| **M1 · Khung + Chặng 1 chơi được** | 1–1,5 tuần | Shell (TopBar, stepper, disclaimer, pause) + Màn 1 trọn vẹn: AIDET, 4 định danh, đối chiếu 3 tài liệu, ảnh XN zoom + click giọt (Nhánh A), Nhánh B dạng `PendingChip`, phiếu 5 đúng kéo thả bằng chứng, cổng an toàn | Một lượt Chặng 1 chơi từ đầu đến cuối bằng chuột & bàn phím; dữ liệu lấy từ JSON; placeholder hiện chip `[CHỜ DUYỆT]` |
| **M2 · Sinh hiệu + Soạn mâm** | 1–1,5 tuần | Màn 2 (stepper đo HA placeholder, đếm mạch, nhiệt độ, tiểu tiện, lưu baseline) + Màn 3 (2 vùng thả + kệ dụng cụ placeholder, kiểm tra mâm, hệ quả thiếu dụng cụ) | Baseline lưu & hiển thị lại được; thiếu dụng cụ chặn đúng bước ở Màn 4 |
| **M3 · 23 bước + Kết quả** | 2–3 tuần | Màn 4 với đủ 23 bước theo 3 mẫu tương tác; ưu tiên các bước ★; đồng hồ mô phỏng bước 19 (một nhánh chờ chốt); Màn 5 phiếu kết quả + con dấu + reflection + làm lại checkpoint | Đi hết 1 lượt 5 chặng; điểm/điểm liệt/vô khuẩn tính đúng luật §6 Quy trình v0.3 |
| **M4 · Playtest & tinh chỉnh** | 1–2 tuần | 3–5 sinh viên chơi thử; ghi thời gian/chỗ kẹt/câu hỏi vướng; sửa tương tác, chữ, tương phản; bổ sung ảnh thật khi có | Danh sách lỗi usability ưu tiên cao đã xử lý; biên bản playtest + ảnh chụp từng màn |

> Mốc M0–M3 nằm gọn trong Giai đoạn 3–4 (tuần 7–16) của Master Outline; M4 nằm trong Giai đoạn 5 (tuần 17–20). Phạm vi đã chốt (D2): MVP là **khối Truyền máu – 4 chặng + Kết quả**, được trình bày như *một vòng ADPIE thu nhỏ ở bước Thực hiện*; khi viết D05/D07 dùng đúng cách gọi này để thống nhất với Master Outline.

---

## 7. Quyết định & điểm cần chốt (cập nhật)

| # | Nội dung | Trạng thái hiện tại | Ảnh hưởng |
|---|---|---|---|
| 1 | Tông thị giác: A (Sổ điều dưỡng sống) / B / C | ✅ **Đã chốt A** (D1) | — |
| 2 | Font: Be Vietnam Pro + IBM Plex Mono | ✅ Chốt theo hướng A (có dự phòng hệ thống) | — |
| 3 | Bảng màu & quy tắc "đỏ chỉ dành cho máu/lỗi" | ✅ Chốt theo hướng A (`design/tokens.css`) | — |
| 4 | Phạm vi MVP: khối Truyền máu hay đủ vòng ADPIE? | ✅ **Đã chốt: 4 chặng + Kết quả** (D2), xem là vòng ADPIE thu nhỏ | — |
| 5 | Đồng bộ JSON lên v0.3 (`identification`, `fiveRights`, tách `bloodGroup`/`crossMatch`) | ✅ Đã làm — `NPSim_Content_TruyenMau_v0.3.json` (ca Trịnh Văn B, 8 bước Chặng 1, cờ vàng/đỏ, card hư cấu) | — |
| 6 | Ảnh kết quả định nhóm máu thật + cột 1/cột 4; ảnh phản ứng chéo; tên 5 đúng; dữ liệu ca bệnh | ✅ **25/12/2026:** đã đủ Gói 1 + vòng 2 (R1–R9) — ca Trịnh Văn B, card hư cấu "Trịnh Văn B – 1984", câu test 4 đáp án, phản ứng chéo gộp bước 8 | — |
| 7 | Cơ chế chấm điểm, danh mục điểm liệt, ngưỡng đạt, điểm/mục | 🟡 **Đổi sang cờ vàng / cờ đỏ** (R6) — `NPSim_QuyTac_CoVaChamDiem_v0.1.md`; con số 1 điểm/mục, −1/cờ vàng, 80% đang tạm tính chờ cân chỉnh khi chơi M1; Q2 chốt cuối ở Gói 3 | Còn cân chỉnh |
| 8 | Mức xử lý khi đặt dụng cụ sai vùng (RỚT hay trừ điểm); dụng cụ "nếu cần" | ⏳ Chờ chốt (mã Q3, K7); tạm chỉ cảnh báo | Chặn M2 |
| 9 | Bước 19 (Oehlecker / theo dõi 15 phút / cả hai); giá trị giọt/phút bước 20 | ⏳ Chờ chốt (mã Q6, Q9, C6) | Chặn M3 |
| 10 | Tên 5 đúng áp cho truyền máu | 🟡 Dòng 1 **"Đúng người bệnh"** theo rubric Q1; 4 dòng còn lại giữ [ĐX] `Quy trình v0.3 §2.6` (R7) + chip [CHỜ DUYỆT] tới khi chuyên gia duyệt | Còn duyệt chuyên gia |
| 11 | Chế độ Kiểm tra có làm trong MVP không? | [ĐX] **Không** – chỉ Luyện tập, chừa cờ `mode` (D3, xác nhận ở N5) | Thấp |
| 12 | "Gộp chung phản ứng chéo vô 8" (R8d) | [ĐX] Hiểu là gộp vào **bước 8 – Phiếu "5 đúng"** (thẻ bằng chứng hòa hợp giả định); nếu ý là gộp vào bước đọc kết quả test (bước 7) thì chỉ chuyển thẻ | Thấp – xác nhận nhanh |

> Toàn bộ 49 mục cần chủ dự án/chuyên gia cung cấp được gom trong **`NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md`** (6 nhóm Q · C · K · T · A · N, chia 3 gói theo mốc M1–M3, có mẫu điền nhanh ở §10).
>
> **Cập nhật 25/12/2026:** chủ dự án đã trả lời **Gói 1** rồi **vòng 2 (R1–R9)**. Chi tiết tiếp nhận ở `NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md` **§11–§12**; quy tắc chấm điểm mới ở `NPSim_QuyTac_CoVaChamDiem_v0.1.md` (cờ vàng = −1 điểm có 1 cơ hội sửa; cờ đỏ = không trừ điểm, cuối màn RỚT; < 80% → RỚT). Ảnh gốc giữ tại `assets/lab/reference/`; card hư cấu vẽ lại ở `assets/lab/dinh-nhom-mau-card.svg`.

---

## 8. Việc tiếp theo

1. **Chủ dự án:** chơi thử M1 (Chặng 1) và xác nhận 4 điểm cân chỉnh điểm ở `NPSim_QuyTac_CoVaChamDiem_v0.1.md` §7; sau đó gửi **Gói 2** (C8, K1–K8, Q3, Q7) để mở M2.
2. **Nhóm thiết kế – kỹ thuật:** đã đồng bộ JSON v0.3, vẽ card hư cấu, dựng shell + Chặng 1 (M1) với cờ vàng/đỏ; tiếp theo là cân chỉnh điểm theo góp ý chơi thử rồi vào M2.
3. **Chuyên gia Điều dưỡng:** duyệt 4 dòng "5 đúng" còn lại (R7/Q1) + danh mục điểm liệt cuối cùng (Q2 – Gói 3).
4. Tiếp tục Gói 2 → M2 và Gói 3 → M3 theo lịch ở §6.

*— Hết v0.1 —*
