# Bản đồ nội dung & mini-game — Demo Crayon (NPSim Truyền máu v0.4)

> **Cập nhật chốt 29/12/2026 (A+B):** nguồn chuẩn là `tools/build_content_v04.mjs` → `data/NPSim_Content_TruyenMau_v0.4.json` → `app/content.js` + `demo-crayon/simulation/content.js`. Bỏ D12; 17 dụng cụ thật (4 trong-mâm, 8 ngoài-mâm, 4 ngoài-xe, D08 đeo sẵn `tren-tay`); 6 nhiễu ở `do-nhieu`; P3 = 18 điểm, tổng **53**; ngưỡng 80% → 43/53 ĐẠT, 42/53 RỚT; T07 chỉ yêu cầu D04 + ghi chú bồn hạt đậu là thiết bị có sẵn; `goFixTools` chọn P3-02/P3-03 theo `pickStep`; `breakdown` trừ theo `item.points`; phiên cũ tự đồng bộ `maxPoints=53`.
>
> **Task 1 · Chốt bản đồ trước khi sửa code** (giữ lại để đối chiếu lịch sử; các số liệu đã cập nhật theo mốc chốt trên).
> Nguồn dữ liệu gốc: `simulation/content.js` (v0.4, 39 mục + Kết quả) và
> `docs/NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md`.
> Tài liệu này **không thay đổi nội dung chuyên môn**; mọi số liệu, thứ tự, ngưỡng,
> danh mục và cờ giữ nguyên trong `content.js` và vẫn mang nhãn **[ĐX]** tới khi chuyên gia duyệt.

Quy ước nguồn: **[PDF]** = bảng kiểm gốc · **[KS]** = khung sườn chủ dự án ·
**[ĐX]** = đề xuất chính sách/thiết kế chờ chuyên gia duyệt · **[HỎI]** = cần chủ dự án xác nhận.

---

## 1. Nguyên tắc thiết kế (áp dụng cho Task 2–5)

1. **Phân biệt hai loại mục tiêu**
   - **Thao tác tay** (nhớ trình tự, cử chỉ, kỹ thuật, vị trí, khoảng cách, tốc độ): phải có hành động
     đặt / căn / nối / xếp / quan sát / đo / sắp thứ tự — không biến thành trắc nghiệm bấm đáp án.
   - **Nhận định / đối chiếu** (đọc tài liệu, soi nhãn, so ngưỡng, kết luận): phải tự quan sát,
     ghép/chọn bằng chứng rồi mới kết luận; không có nút “Đối chiếu” bấm là xong.
   - **Giao tiếp / hành vi chăm sóc**: chọn lời nói/hành động phù hợp và thực hiện trên tình huống.
   - **Ghi chép**: biểu mẫu ngắn gọn, có bản xem trước, kiểm tra tại chỗ; không gõ lại kiến thức.
2. **Nhịp chuẩn mỗi mini-game**: *Tình huống → Tự thao tác → Phản hồi cụ thể → Thử lại / Tiếp tục → Nhắc điểm cần nhớ.*
   Phản hồi phải nêu rõ **cái gì sai/vì sao** (lấy từ `feedbackWrong`, `redRules`, `yellowRule` trong content),
   không chỉ “Sai rồi”.
3. **Tái sử dụng tối đa**: giữ `engine.js` (điểm/cờ/tray/vitals/session/journal), `content.js`, `ui.js`,
   `app.js` shell, CSS hiện có. Chỉ thêm **bộ kit mini-game dùng chung** + wrapper nhịp và các bước được
   đánh dấu “tái thiết” bên dưới.
4. **Bàn phím & màn hình nhỏ**: mọi thao tác chạm/kéo đều là `<button>` hoặc có tabindex + Enter/Space;
   kéo-thả luôn có cách thay thế **chọn rồi chạm đích**; vùng chạm ≥ 44 px trên mobile; không cần kéo chính xác.
5. **Màu & chất liệu**: giấy ấm, nét mềm; **teal** dẫn đường/đúng; **đỏ** chỉ cho máu và lỗi an toàn;
   vàng cho cờ vàng. Giữ nhãn `[ĐX]`, `CHỜ DUYỆT` ở nơi content đang có.
6. **Giữ nguyên bất biến điểm & cờ (không được đổi khi tái thiết)**
   - Tổng **53 điểm** (P1 8 · P2 4 · P3 **18** · P4 23), ngưỡng ĐẠT 80% (42,4 → **43/53 ĐẠT**, 42/53 RỚT) **[ĐX]**; `P2-04` tùy chọn 0 điểm. (Chốt 29/12: bỏ D12.)
   - Cờ vàng `Y01–Y20`: −1 điểm; mở cờ ở lần sai đầu, **sửa 1 lần** (sửa được → bỏ cờ, vẫn −1 điểm;
     không sửa/sai lại → giữ cờ tới cuối màn).
   - Cờ đỏ `R01–R19`: **không trừ điểm, không sửa**, cảnh báo lỗi cụ thể trước khi tiếp tục; cuối màn ≥ 1 cờ đỏ → **RỚT**.
   - Dụng cụ thiếu trong mâm: −1 điểm/đồ khi chốt mâm **[ĐX]**, có thể chặn bước Chặng 4 tương ứng;
     đặt nhầm vùng chỉ nhắc nhở, trả thẻ về kệ, không trừ điểm; đồ nhiễu X01–X06 chỉ vào “Đồ nhiễu (không lấy)”, không trừ điểm **[ĐX]**.
   - Sổ học tập: giữ khóa `npsim.crayon.journal.v1`, tối đa 10 lượt, chỉ lưu điểm/cờ/trạng thái;
     **không** lưu câu trả lời suy ngẫm, không lưu thông tin cá nhân. Lượt luyện ngắn không ghi Sổ.

---

## 2. Bộ kit mini-game dùng chung (Task 2)

| Kit | Mục đích | Thao tác chuẩn | Thay thế bàn phím | Thay thế kéo-thả / mobile |
|---|---|---|---|---|
| `pickTarget` | Chọn một vật/thẻ rồi chạm đích | chạm vật → chạm đích | Tab → Enter chọn → Tab tới đích → Enter | Bỏ hẳn kéo: chỉ chọn rồi chạm |
| `order` | Sắp thứ tự thẻ (trình tự thao tác) | kéo thẻ / nút lên–xuống | ↑/↓ đổi chỗ; Alt+↑/↓; hoặc chọn thẻ rồi chạm vị trí | Luôn có nút ↑/↓ to rõ, không bắt kéo |
| `sort` | Phân loại thẻ vào 2–3 vùng | chọn thẻ → chạm vùng | Tab → Enter chọn thẻ → Tab vùng → Enter | Nút “Bỏ khỏi vùng” để sửa |
| `match` | Nối/ghép cặp hai cột | chọn ô cột A → chạm ô cột B | Tab giữa 2 cột, Enter chọn/bỏ | Không cần kéo dây; hiện đường nối chỉ để trang trí |
| `spot` | Chỉ vị trí trên hình (mạch, hõm nách, giếng test…) | chạm hotspot có nhãn | Các hotspot là button, tab tới từng vị trí | Hotspot ≥ 44 px, có chữ không chỉ chấm |
| `measure` | Căn/đo bằng nấc hoặc thanh trượt (cm, %, giọt/phút, góc) | kéo thanh / bấm nấc | ←/→, PageUp/PageDown, Home/End | Hiện số đo lớn, nút ± rời |
| `hold` | Bơm/giữ/chờ/vặn từ từ theo thời gian mô phỏng | giữ nút hoặc kéo đều | Giữ Space / Enter | Nút giữ to, có vòng tiến độ; thả ra không mất thao tác |
| `observe` | Chạm đánh dấu ô/vùng quan sát rồi kết luận | chạm ô (bật/tắt) → chọn kết luận | Space bật/tắt ô; Tab tới kết luận | Nút “Ảnh lớn/Soi” hoạt động bằng bàn phím |
| `rhythm` (wrapper) | Khung tình huống → thao tác → phản hồi → thử lại/tiếp → nhắc nhớ | dùng chung header tình huống, dải phản hồi, thẻ nhắc “Cần nhớ” | thông báo qua `aria-live` | cùng bố cục, cuộn dọc |

**Quy ước trạng thái trong từng bước** (để không phá engine): giữ nguyên `ctx.api.stepState`,
`complete`, `issueYellow`, `resolveYellow`, `keepYellow`, `issueRed`, `showRed`, `showRedSequence`,
`refresh`, `flag`. Cờ vàng vẫn mở ở lần sai đầu và cho làm lại **đúng thao tác sai** 1 lần.

**Hình ảnh/inline SVG**: dùng lại `bagSvg`, `arm-map` (T03), card test nhóm máu; các hình mới vẽ
bằng SVG nội tuyến cùng bảng màu, gắn `aria-label`, không dùng ảnh thật.

---

## 3. Tổng quan 39 mục + Kết quả

| Chặng | Số mục | Điểm tối đa | Giữ nguyên (chỉ bọc nhịp/bàn phím) | Tái thiết tương tác | Ghi chú |
|---|---|---|---|---|---|
| **P1** Nhận định & 5 đúng | 8 | 8 | P1-02, P1-03, P1-06, P1-08 | **P1-01, P1-04, P1-05, P1-07** | P1-04/05/07 đang là nút “Đối chiếu”/MCQ |
| **P2** Sinh hiệu | 5 | 4 | P2-04 (tùy chọn) | **P2-01, P2-02, P2-03, P2-05** | Toàn bộ số liệu & ngưỡng **[ĐX]** |
| **P3** Soạn mâm dụng cụ | 3 | 18 (17 dụng cụ thật + 1 vệ sinh) | P3-01, P3-02, P3-03 | *(giữ cơ chế chọn-rồi-chạm; bổ sung bàn phím)* | Đã có select-then-tap |
| **P4** Kỹ thuật truyền máu | 23 | 23 | T03, T04, T06, T09, T10, T13, T19, T20 | **T01, T02, T05, T07, T08, T11, T12, T14, T15, T16, T17, T18, T21, T22** (+ chuẩn hóa T23) | T07/14/15/17 đang bấm tuyến tính |
| **P5** Kết quả | 1 | — | Bảng điểm, cờ, dụng cụ thiếu, suy ngẫm, Sổ học tập | **Thao tác làm tốt · Mục cần luyện lại + nút luyện ngắn** | Lượt luyện không ghi Sổ |

**Tổng số mục tái thiết tương tác: 4 (P1) + 4 (P2) + 14 (T) = 22 mục**; 17 mục còn lại giữ mini-game
hiện có, chỉ thống nhất vỏ nhịp/phản hồi/bàn phím. **Kết quả** thêm 2 khối + vòng luyện ngắn.

---

## 4. Chặng 1 — Nhận định & “5 đúng” (8 mục · 8 điểm)

| Mã | Mục tiêu học & thao tác cần nhớ | Loại | Hiện tại → Mini-game đích | Lỗi · cờ · phản hồi | Luyện lại ngắn | Nguồn / [ĐX] |
|---|---|---|---|---|---|---|
| **P1-01** Vệ sinh tay trước khi giao tiếp | Nhớ **thứ tự**: vệ sinh tay (bồn rửa hoặc sát khuẩn tay nhanh) **trước** khi chào hỏi/giao tiếp. | Tay | 2 thẻ lựa chọn → **`pickTarget` cảnh phòng**: chọn vật dụng vệ sinh tay trên cảnh rồi chạm vào tay mình; chạm ông B/giao tiếp trước khi rửa tay = bẫy. | **Y01** −1; “Bạn bắt đầu giao tiếp khi chưa vệ sinh tay…”; sửa 1 lần: nút “Đi rửa tay ngay” hoặc “Tiếp tục không rửa tay”. | Cảnh ngắn: chọn-vệ sinh tay → mới được chạm ông B; làm lại không tính cờ. | QuyTrinh v0.3; cơ chế & Y01 **[ĐX]** |
| **P1-02** AIDET | Nói đủ 5 thành tố A–I–D–E–T (thứ tự tự do); bắt buộc có **D** (thời gian) & **E** (giải thích + dấu hiệu cần báo). | Giao tiếp | **Giữ**: bấm từng thẻ lời nói, tiến độ 5 thành tố → bọc `rhythm`, bổ sung `aria-live` phản hồi. | Thiếu D/E → **Y02** −1, nói bổ sung 1 lần; thiếu A/I/T → chỉ nhắc, chưa qua bước. | Thẻ AIDET rút gọn, nhấn D/E trước; hiển thị đủ 5 phần. | **[ĐX]** Y02 |
| **P1-03** Định danh trực tiếp người bệnh | Hỏi **trực tiếp** 4 thông tin bắt buộc (họ tên, năm sinh, địa chỉ, nghề nghiệp) bằng câu hỏi mở; tránh câu dẫn dắt và tuổi âm; đối chiếu vòng đeo tay (họ tên, ngày sinh, giới tính, ID); kết luận khớp. | Giao tiếp + Nhận định | **Giữ**: chọn cách bắt đầu → hỏi câu → đối chiếu vòng tay → xác nhận. Bọc `rhythm`, thứ tự focus rõ. | Hỏi vòng tay/người nhà → **R02**; chọn “Trịnh Văn C” → **R01**; chấp nhận tuổi âm 44 → **Y03** −1, sửa 1 lần. | Luyện 3 lớp: hỏi mở → vòng tay → kết luận; kèm bẫy tuổi âm/câu dẫn dắt. | Rubric Q1; **[ĐX]** Y03 |
| **P1-04** Đối chiếu hồ sơ – phiếu truyền máu – y lệnh | Ghép **6 trường** hồ sơ ↔ phiếu truyền máu (họ tên, mã BN, buồng/giường, nhóm máu, số lượng, y lệnh); kiểm tra **4 nội dung y lệnh** (chế phẩm & nhóm máu, thể tích, đường truyền, tốc độ & theo dõi). | Nhận định / đối chiếu | 6 nút “Đối chiếu” + 4 cặp Đúng/Sai → **`match`** ghép cặp 6 trường (cột trái có nhãn trường + giá trị hồ sơ, cột phải là các dòng phiếu đã xáo trộn) + **`sort`** 4 nội dung y lệnh vào 2 vùng “Đúng / Sai”. Chốt mới kiểm. | Thiếu trường chưa ghép → **R03** đỏ (liệt kê trường thiếu); y lệnh thiếu/sai kết luận → **R04** đỏ (liệt kê nội dung). Không sửa. | Luyện ghép 6 trường + phân loại 4 nội dung y lệnh, phản hồi tại từng cặp. | BK-1 bước 1 **[PDF]**; cơ chế ghép & R03/R04 **[ĐX]** |
| **P1-05** Kiểm tra túi máu và nhãn hòa hợp | Đối chiếu 3 trường nhãn (mã đơn vị HC-0001, nhóm máu A·Rh D+, hạn dùng 31/12/2026) với hồ sơ; soi túi theo 3 tiêu chí chất lượng (không thủng/rò rỉ, không vón cục, không đổi màu bất thường). | Nhận định / quan sát | 3 nút “Đối chiếu” + 3 nút “Kiểm tra” → **`match`** 3 cặp nhãn (chọn dòng nhãn trên túi → chạm ô tương ứng ở bảng hồ sơ) + **`observe`** chạm 3 vùng trên hình túi (cổng/đường hàn, thân/dịch, màu dịch) để soi từng tiêu chí. | Thiếu nhãn chưa đối chiếu → **R05** đỏ; thiếu tiêu chí chất lượng chưa soi → **R06** đỏ. Nêu rõ mục thiếu. | Luyện soi đủ 3 vùng chất lượng + ghép 3 nhãn; kính lúp/zoom bằng bàn phím. | BK-1 bước 1 **[PDF]**; hotspot & R05/R06 **[ĐX]** |
| **P1-06** Ghi thông tin lên túi máu | Ghi đủ 4 thông tin: họ tên + năm sinh (Trịnh Văn B – 1984), giờ truyền 09:00, số giọt 20 giọt/phút, điều dưỡng thực hiện Ngô Thị D. | Ghi chép | **Giữ**: form 4 trường + nhãn xem trước trực tiếp. Bọc `rhythm`, thêm mô tả lỗi cụ thể. | Thiếu/sai → **Y04** −1; sửa 1 lần “Sửa lại thông tin trên túi” (trường sai được viền/hint). | Mở lại form với nhãn trống; kiểm từng trường. | **[ĐX]** Y04 |
| **P1-07** Đọc kết quả test nhóm máu | Quan sát card test: **Anti-A (+ ngưng kết)**, Anti-B (−), Control (−) → kết luận **nhóm A**. | Nhận định / quan sát | Ảnh + MCQ 4 đáp án → **`observe`**: chạm đánh dấu các giếng có ngưng kết trên card (chỉ Anti-A), zoom xem chi tiết, rồi chốt kết luận ABO. | Đánh dấu sai giếng hoặc kết luận sai → **R07** đỏ, message nêu lựa chọn + giải thích “Anti-A (+), Anti-B (−), Control (−) → nhóm A”. Không sửa. | Luyện soi card: chạm giếng ngưng kết → chọn nhóm; phản hồi ngay từng phần. | BK-1 bước 2 + **[KS 1]**; R07 **[ĐX]**; ảnh `assets/lab/dinh-nhom-mau-card.svg` |
| **P1-08** Phiếu “5 đúng” | Mỗi dòng gắn **≥ 2 bằng chứng từ ≥ 2 nguồn khác nhau** rồi tự xác nhận: Đúng người bệnh, Đúng chế phẩm máu, Đúng thể tích/đơn vị, Đúng đường truyền, Đúng thời gian & theo dõi. | Nhận định / đối chiếu tổng hợp | **Giữ**: chọn dòng → gắn thẻ bằng chứng → xác nhận dòng; cổng an toàn cuối chặng. Bọc `rhythm`, bàn phím đầy đủ. | Dòng chưa đủ 2 nguồn → tối, nút xác nhận khóa + nhắc “Cần ≥ 2 nguồn khác nhau”; chưa xác nhận đủ 5 dòng → chưa chốt phiếu. | Luyện gắn bằng chứng cho dòng còn thiếu (kèm thẻ nhiễu). | Dòng 1 rubric Q1; dòng 2–5 **[ĐX] CHỜ DUYỆT** |

**Ghi chú trọng tâm Chặng 1**
- `P1-04`/`P1-05` phải bỏ nút “Đối chiếu/Kiểm tra” một chạm vô nghĩa: người chơi phải **chọn đúng cặp** hoặc **chỉ đúng vùng trên hình** mới được tính đã đối chiếu/kiểm tra.
- `P1-07` card test SVG hiện là ảnh tĩnh: Task 3 cần thêm 3 nút hotspot định vị theo toạ độ 3 giếng (hoặc lớp overlay lên ảnh) + modal zoom; giữ nguyên câu hỏi/kết luận/4 lựa chọn làm bước chốt cuối.
- `P1-03` giữ nguyên bẫy tuổi âm 44 (`Y03`) — không bỏ khi bọc lại UI.

---

## 5. Chặng 2 — Sinh hiệu (5 mục · 4 điểm; P2-04 0 điểm)

| Mã | Mục tiêu học & thao tác cần nhớ | Loại | Hiện tại → Mini-game đích | Lỗi · cờ · phản hồi | Luyện lại ngắn | Nguồn / [ĐX] |
|---|---|---|---|---|---|---|
| **P2-01** Đo huyết áp | Nhớ 5 bước: tư thế (ngồi nghỉ 5 phút, lưng tựa ghế, tay ngang tim, lòng bàn tay ngửa) → quấn băng (cánh tay trên, mép dưới cách nếp khuỷu 2–3 cm, ống dẫn ngang động mạch cánh tay) → ống nghe (trên động mạch cánh tay ngay dưới mép băng) → bơm/xả (cao hơn mất mạch 20–30 mmHg, xả chậm 2–3 mmHg/giây) → đọc số **110/70 mmHg**. | Tay + Nhận định | 5 giai đoạn MCQ → **`spot`/`measure`/`hold`/`observe`**: (1) chọn hình tư thế đúng; (2) kéo băng vào cánh tay trên, căn nấc 2–3 cm; (3) chạm đúng vị trí ống nghe trên hình; (4) giữ bơm tới vùng 20–30 mmHg trên mất mạch rồi xả chậm; (5) đọc 2 mốc Korotkoff 110/70 trên áp kế. | Sai bất kỳ bước nào → **Y05** −1, phản hồi đúng lỗi bước đó; được sửa lại bước sai 1 lần; sai lại → giữ cờ và đi tiếp. | Luyện riêng bước sai hoặc cả chuỗi 5 thao tác trên hình; hiện lại trị số 110/70 sau khi đúng. | Ngưỡng & trị số **[ĐX] CHỜ GÓI 2**; Y05 **[ĐX]** |
| **P2-02** Đếm mạch | Chọn đúng **động mạch quay (cổ tay)**; đếm **43 nhịp trong 30 giây**; tính mạch/phút = 43 × 2 = **86 lần/phút**. | Tay + Đo | 3 nút vị trí + ô nhập → **`spot`** chạm đúng vị trí mạch trên hình cổ tay/cánh tay (quay/cảnh/khoeo) + **`pulse-count`**: đồng hồ 30 giây mô phỏng, nhịp sáng theo nhịp, người chơi bấm “Đếm”/Space theo từng nhịp (hoặc dùng nút đếm hỗ trợ), rồi tính/nhập mạch 1 phút. | Sai vị trí hoặc kết quả → **Y06** −1, nêu lý do vị trí sai (từ `note` của từng site) hoặc gợi ý ×2; sửa 1 lần. Đếm lệch nhịp chỉ nhắc đếm lại, chưa mở cờ. | Luyện chọn vị trí trên hình + đếm 30 giây mô phỏng + tính ×2. | Số liệu 43/30s → 86 **[ĐX] CHỜ GÓI 2**; Y06 **[ĐX]** |
| **P2-03** Đo nhiệt độ | Đặt nhiệt kế ở **hõm nách**, kẹp sát cánh tay, giữ **3–5 phút** (hoặc đến tiếng bíp) → đọc **37,0 °C**. | Tay + Đọc số | 2 giai đoạn MCQ → **`pickTarget`** chọn nhiệt kế rồi chạm đúng hõm nách trên hình (trán đổ mồ hôi/rút ngay = sai) + **`hold`** giữ đủ thời gian mô phỏng đến tiếng bíp + **`observe`** đọc số 37,0 °C. | Sai vị trí/thời gian/đọc số → **Y07** −1, giải thích lỗi cụ thể; sửa 1 lần. | Luyện đặt đúng vị trí → giữ đến bíp → đọc số. | 37,0 °C; 3–5 phút; Y07 **[ĐX] CHỜ GÓI 2** |
| **P2-04** Hỏi & hỗ trợ tiểu tiện (nếu được) | Hỏi nhu cầu tiểu tiện trước khi truyền máu (mục tùy chọn “nếu được”); hỗ trợ ông B đi tiểu thay vì bảo nằm yên. | Giao tiếp | 2 thẻ lựa chọn → **`pickTarget` nhẹ**: chọn lời hỗ trợ rồi chạm hành động hỗ trợ (đưa tay/dìu) trên cảnh; vẫn có nút bỏ qua rõ ràng. | Chọn “bảo nằm yên” → lời đáp của ông B + nhắc nhẹ, **không trừ điểm**, cho chọn lại hoặc bỏ qua. | Không bắt buộc luyện (0 điểm); vẫn có thể thử lại từ Kết quả. | Tùy chọn 0 điểm, không trừ điểm **[ĐX]** |
| **P2-05** Ghi sinh hiệu & so ngưỡng → lưu baseline | Ghi đúng 3 giá trị đã đo: **HA 110/70 mmHg · mạch 86 lần/phút · nhiệt độ 37,0 °C**; so ngưỡng bình thường **[ĐX]** (HA 90/60–140/90; mạch 60–100; nhiệt 36,5–37,5) → lưu baseline cho T02/T19. | Ghi chép + Đối chiếu | 3 ô nhập tay → **`match`/`pickTarget`**: 3 thẻ giá trị đo (110/70, 86, 37,0) đặt vào 3 dòng bảng sinh hiệu, mỗi dòng hiện thanh ngưỡng trực quan; chọn kết luận “Trong ngưỡng” rồi “So ngưỡng & lưu baseline”. | Thiếu/sai giá trị hoặc kết luận → **Y08** −1, viền dòng sai; sửa 1 lần. | Luyện ghép 3 giá trị vào bảng ngưỡng + xác nhận trong ngưỡng; nhắc baseline dùng lại ở T02/T19. | Ngưỡng, baseline, Y08 **[ĐX] CHỜ GÓI 2 (Q7)** |

**Ghi chú trọng tâm Chặng 2**
- Mọi con số kỹ thuật (2–3 cm, 20–30 mmHg, 2–3 mmHg/giây, 3–5 phút, 43 nhịp/30 giây, 110/70, 86, 37,0, ngưỡng bình thường) **đều là [ĐX]** — vẽ lên UI kèm nhãn chờ Gói 2; không tự thêm ngưỡng mới.
- `P2-01` giữ đúng ngữ nghĩa cờ vàng hiện tại: lần sai đầu mở **Y05** và ở lại bước sai để sửa; đúng khi cờ đang mở → `resolveYellow` (−1 điểm); sai lần nữa khi cờ đang mở → `keepYellow` và đi tiếp.
- `P2-02`: nếu việc bấm 43 nhịp gây mỏi trên mobile, cho phép bấm theo nhịp (không phải trắc nghiệm) và nút đếm giữ nhịp; không thay bằng chọn đáp án.

---

## 6. Chặng 3 — Soạn mâm dụng cụ (3 mục · 18 điểm)

| Mã | Mục tiêu học & thao tác cần nhớ | Loại | Hiện tại → Mini-game đích | Lỗi · cờ · phản hồi | Luyện lại ngắn | Nguồn / [ĐX] |
|---|---|---|---|---|---|---|
| **P3-01** Mang khẩu trang, rửa tay | Mang khẩu trang che mũi–miệng + rửa/sát khuẩn tay **trước khi** chạm khăn & dụng cụ vô khuẩn. | Tay | **Giữ**: 2 thẻ hành động (đã có trạng thái đã làm) + CTA “Vào soạn mâm”. Bọc `rhythm`, bổ sung thứ tự focus & phản hồi rõ. | Bấm “Vào soạn mâm” khi thiếu 1 trong 2 → **R08** đỏ, extra liệt kê việc còn thiếu. | Luyện 2 thao tác ngắn (khẩu trang + sát khuẩn tay). | Yêu cầu vô khuẩn **[KS 5]**; R08 **[ĐX]** |
| **P3-02** Trải khăn sạch, xếp dụng cụ vô khuẩn + D05 | Xếp **D01–D04** vào “Trong mâm (vô khuẩn)”: D01 gạc che kim, D02 bơm tiêm + kim (18–21 G), D03 hộp gòn + cồn 70°/alcohol pads, D04 bộ dây truyền máu; xếp **D05** bình kềm sát trùng da vào “Ngoài mâm (trên xe)”. D08 đồng hồ kim giây **đeo sẵn trên tay** (carried/auto, vẫn tính 1 điểm). | Tay (phân loại/đặt) | **Giữ**: kệ dụng cụ → chọn thẻ → chạm vùng trong 4 vùng (kéo-thả hoặc bàn phím). | Chưa đủ D01–D05 → nút tiếp bị khóa + nhắc danh sách thiếu; sai vùng chỉ nhắc nhở, trả thẻ về kệ **[ĐX]**. | Nếu thiếu dụng cụ thuộc `pickStep=P3-02` → quay lại đúng P3-02, xong tự sang P3-03 rồi trở lại bước Chặng 4. | BK-1 bước 4 **[PDF]**; điểm dụng cụ & nhắc nhở **[ĐX]** |
| **P3-03** Soạn 11 dụng cụ sạch còn lại + loại 6 đồ nhiễu | Xếp **D06, D09–D11, D13, D14 ×3, D16** vào “Ngoài mâm (trên xe)” và **D07, D15, D17, D18** vào “Ngoài xe”; **D10 gối kê tay là mục “nếu cần” nhưng vẫn tính 1 điểm**, thiếu không chặn T08; **D12 bồn hạt đậu đã bỏ khỏi danh mục** (thiết bị có sẵn tại khu vực thực hành, xem T07). Loại **X01–X06** vào “Đồ nhiễu (không lấy)”. | Tay (phân loại/đặt + đếm số lượng) | **Giữ**: kệ → chọn → chạm vùng; D14 cần đủ 3 miếng; 4 vùng `trong-mam`, `ngoai-mam`, `ngoai-xe`, `do-nhieu`. | Thiếu dụng cụ khi chốt mâm → trừ theo `item.points` (1 điểm/đồ) **[ĐX]**, chặn bước Chặng 4 tương ứng; bấm xác nhận lần 2 vẫn chốt; quay lại đúng P3-02/P3-03 lấy bù rồi trở lại bước bị chặn; sai vùng/đồ nhiễu trả về kệ, không trừ điểm. | Mở lại đúng bước còn thiếu (ưu tiên `pickStep`, D14 đủ 3 miếng). | BK-1 bước 5 **[PDF]**; D10 điểm, D18 1 túi, đồ nhiễu **[ĐX] CHỜ GÓI 3** |
**Ghi chú trọng tâm Chặng 3**
- Đây là 3 mục hiện đã dùng đúng tinh thần “chọn rồi chạm đích”; Task 2 chỉ cần bọc wrapper nhịp, chuẩn hoá focus bàn phím và nhãn trạng thái (không viết lại engine tray).
- Vòng “chuẩn bị → hệ quả” ở Chặng 4 (thiếu đồ → `blocked` → `goFixTools` chọn P3-02/P3-03 theo `pickStep` → quay lại bước bị chặn) giữ nguyên.

---

## 7. Chặng 4 — Kỹ thuật truyền máu (23 mục · 23 điểm)

| Mã | Mục tiêu học & thao tác cần nhớ | Loại | Hiện tại → Mini-game đích | Lỗi · cờ · phản hồi | Luyện lại ngắn | Nguồn / [ĐX] |
|---|---|---|---|---|---|---|
| **T01** Chào hỏi, xác định đúng NB, báo & giải thích việc sắp làm | Kiểm tra lần 3 tại giường: hỏi **4 câu hỏi mở** (họ tên, năm sinh, địa chỉ, nghề nghiệp) + **đối chiếu vòng đeo tay** + **thông báo & giải thích việc sắp làm**; tránh câu dẫn dắt. | Giao tiếp + Nhận định | 7 thẻ bật/tắt → **`sort` 3 vùng** “Bắt buộc / Nên làm / Không làm”: 4 câu hỏi mở + vòng tay + giải thích (bắt buộc), chào hỏi (nên làm), câu dẫn dắt (không làm). | Thiếu việc bắt buộc hoặc xếp câu dẫn dắt vào “làm” → **R09** đỏ, extra liệt kê thiếu. Không sửa. | Luyện phân loại 8 thẻ + lý do từng thẻ (vì sao câu dẫn dắt nguy hiểm). | BK-2 bước 1 **[PDF]**; 3 vùng & R09 **[ĐX] CHỜ GÓI 3 (T1/T2)** |
| **T02** Đo HA, đếm mạch, đo nhiệt độ, cho NB tiểu tiện (nếu được) | Xác nhận lại **baseline Chặng 2** (HA 110/70, mạch 86, nhiệt 37,0) thay vì đo lại 3 lần **[ĐX] Q7**; hỏi hỗ trợ tiểu tiện “nếu được”. | Nhận định + Giao tiếp | 2 thẻ bật/tắt + nút decoy → **`match`** 3 cặp chỉ số ↔ giá trị baseline, rồi xác nhận “khớp baseline Chặng 2”; nút “Đo lại 3 lần” là bẫy (hiện nhắc Q7, không phạt); hỗ trợ tiểu tiện vẫn tùy chọn. | Không xác nhận baseline mà bấm ghi nhận → **Y09** −1; sửa 1 lần. | Luyện ghép baseline–chỉ số; hiển thị lại baseline dùng cho T19. | BK-2 bước 2 **[PDF]**; Q7 & Y09 **[ĐX] CHỜ GÓI 2** |
| **T03** Để lộ vùng tiêm, xác định vị trí tiêm | Chọn tĩnh mạch **cẳng tay (đầu xương quay): to, rõ, ít di động**; tránh mạch nhỏ/gần khớp/ngoằn ngoèo (mu tay, cổ tay, khuỷu). | Tay + Quan sát | **Giữ**: `spot` trên hình cánh tay, chạm từng vị trí xem mô tả rồi “Chọn vị trí này”. Bọc `rhythm` + bàn phím. | Chọn vị trí sai → **Y10** −1, nêu đặc điểm vị trí đã chọn; sửa 1 lần. | Luyện chạm 4 vị trí, đọc mô tả, chọn đúng. | BK-2 bước 3 **[PDF]**; Y10 **[ĐX]** |
| **T04** Lắc đều túi máu nhẹ nhàng | Lắc **nhẹ nhàng 3 lần** để hòa đều hồng cầu khối; không lắc mạnh, không bỏ qua. | Tay (cử chỉ) | **Giữ** logic 3 lần lắc nhẹ; nâng cấp thành **`hold`/rung nhẹ** trên túi máu (kéo nhẹ qua lại hoặc giữ Space 3 nhịp), có lựa chọn lắc mạnh/không lắc làm bẫy. | Lắc mạnh hoặc không lắc → **Y11** −1, chỉ rõ lỗi; sửa 1 lần. | Luyện lắc nhẹ 3 nhịp, hiển thị biên độ. | BK-2 bước 4 **[PDF]**; Y11 **[ĐX]** |
| **T05** Cắm dây truyền máu vào túi máu | Cắm bộ dây truyền (D04) vào cổng túi, **giữ vô khuẩn đầu nối**: không chạm tay vào đầu nối, không thổi vào đầu dây. | Tay vô khuẩn | MCQ 3 đáp án → **`spot` + `pickTarget`**: chọn chỗ cầm dây (thân dây = đúng; đầu nối = sai) rồi chạm cổng túi để cắm; bấm “thổi đầu dây” là hành động sai. | Chạm đầu nối / thổi → **R10** đỏ, extra đúng hành vi sai. Không sửa. | Luyện cảnh cầm dây đúng + cắm cổng, nhắc vùng vô khuẩn. | BK-2 bước 5 **[PDF]**; R10 & cơ chế **[ĐX] CHỜ GÓI 3** |
| **T06** Treo túi máu lên trụ, cho máu vào ½ hoặc ⅔ bầu đếm giọt | Treo túi lên trụ (D15); điều chỉnh mức máu trong bầu đếm giọt trong khoảng **50–67% (½–⅔)**. | Tay + Đo | **Giữ**: `measure` kéo thanh mức máu bầu đếm giọt + nút treo/kiểm tra. Bọc `rhythm`, thêm nút ± cho bàn phím/mobile. | Quá ít (< ½) hoặc quá đầy (> ⅔) → **Y12** −1, nêu khoảng đúng; sửa 1 lần. | Luyện kéo mức bầu đếm giọt vào 50–67%. | BK-2 bước 6 **[PDF]**; Y12 & 50–67% **[ĐX]** |
| **T07** Đuổi khí vào bồn hạt đậu, khóa lại, che đầu dây an toàn | Thứ tự: **mở khóa → đuổi khí/dịch vào bồn hạt đậu có dung dịch khử khuẩn đến hết bọt khí → khóa lại → che/chụp đầu dây truyền an toàn** (bồn hạt đậu là thiết bị có sẵn, **không thuộc mâm dụng cụ Chặng 3**; T07 chỉ yêu cầu `D04`) (không để hở/chạm bề mặt ngoài). | Tay trình tự + vô khuẩn | **`order`** sắp 4 thẻ bằng ↑/↓ hoặc chọn-rồi-chèn, bấm **“Kiểm tra thứ tự”** mới đánh giá; panel ghi chú bồn hạt đậu là thiết bị có sẵn. | Sai thứ tự hoặc để đầu dây hở → **R11** đỏ, nêu bước sai. Không sửa. | Luyện sắp 4 thẻ, xem lý do từng vị trí. | BK-2 bước 7 **[PDF]**; R11 **[ĐX] CHỜ GÓI 3** |
| **T08** Lót giấy và đặt gối kê tay dưới vùng tiêm (nếu cần) | Lót **giấy lót tay (D11)** dưới vùng tiêm; đặt **gối kê tay (D10)** nếu cần. | Tay | 2 thẻ bật/tắt → **`pickTarget`**: chọn giấy/gối rồi chạm đúng vị trí dưới cánh tay trên hình; gối là tùy chọn, giấy bắt buộc. | Bỏ qua lót giấy → **Y13** −1; sửa 1 lần. | Luyện đặt giấy (và gối nếu cần) dưới cánh tay. | BK-2 bước 8 **[PDF]**; Y13 & D10 **[ĐX]** |
| **T09** Sát khuẩn tay. Mang găng sạch | Thứ tự: **sát khuẩn tay nhanh (D16) → mang găng tay sạch (D13)**. | Tay trình tự vô khuẩn | **Giữ**: 2 thẻ đúng thứ tự. Bọc `rhythm`, làm rõ thứ tự bằng vị trí & bàn phím. | Mang găng trước rồi sát khuẩn tay → **R12** đỏ. Không sửa. | Luyện 2 bước thứ tự + cảnh báo vô khuẩn. | BK-2 bước 9 **[PDF]**; R12 **[ĐX]** |
| **T10** Buộc garrot cách nơi tiêm 10–15 cm | Buộc garrot (D09) cách nơi tiêm **10–15 cm** để làm nổi tĩnh mạch. | Tay + Đo | **Giữ**: `measure` thanh khoảng cách cm + nút “Buộc garrot”. Thêm ± cho bàn phím. | Quá gần (< 10 cm) hoặc quá xa (> 15 cm) → **Y14** −1, nêu khoảng đúng; sửa 1 lần. | Luyện đặt garrot trong 10–15 cm trên hình có thước. | BK-2 bước 10 **[PDF]**; 10–15 cm & Y14 **[ĐX]** |
| **T11** Sát khuẩn vùng tiêm rộng 5 cm | Sát khuẩn vùng **rộng ≥ 5 cm** quanh điểm tiêm, **xoáy ốc/vuốt từ trong ra ngoài**, để khô tự nhiên; không làm vùng nhỏ, không xoay ngược/chạm lại/thổi. | Tay vô khuẩn | MCQ 4 đáp án → **`measure` + vệt sát khuẩn**: chọn bán kính vùng sát khuẩn (≥ 5 cm) rồi vuốt xoắn ốc từ tâm ra ngoài (kéo/vuốt hoặc giữ Space chạy vòng); các nút “thổi cho khô”… là bẫy. | Vùng < 5 cm / xoay ngược / chạm lại / thổi → **R13** đỏ, nêu đúng lỗi. Không sửa. | Luyện chọn vùng ≥ 5 cm + vuốt đúng chiều trong→ngoài. | BK-2 bước 11 **[PDF]**; R13, 5 cm & kỹ thuật **[ĐX] CHỜ GÓI 3** |
| **T12** Dùng bơm tiêm gắn kim truyền máu vào | Gắn kim truyền máu (18–21 G) vào **đốc bơm tiêm (D02)**, chỉ cầm phần **đốc/nắp chụp kim** — không chạm thân kim, không đặt thân kim lên bề mặt không vô khuẩn. | Tay vô khuẩn | MCQ 3 đáp án → **`spot` + `pickTarget`**: chọn cách cầm (nắp chụp/đốc = đúng; thân kim/đặt khay = sai) rồi chạm kim vào đốc bơm tiêm để gắn. | Chạm thân kim / đặt khay sạch → **R14** đỏ, nêu hành vi sai. Không sửa. | Luyện chọn điểm cầm đúng + gắn kim vào đốc. | BK-2 bước 12 **[PDF]**; R14 **[ĐX] CHỜ GÓI 3** |
| **T13** Căng da, mặt vát kim lên, đâm kim 30–40°, hạ góc, luồn 2/3 chiều dài kim | Đủ 4 yếu tố: **căng da**, **mặt vát hướng lên**, **góc 30–40°**, **luồn kim 2/3 chiều dài kim**. | Tay kỹ thuật | **Giữ**: `measure` góc + bật căng da + chọn mặt vát + độ sâu 2/3. Bọc `rhythm`, thêm phím điều chỉnh góc. | Sai bất kỳ yếu tố nào → **R15** đỏ, nêu yếu tố sai. Không sửa. | Luyện chỉnh góc 30–40° + chọn độ sâu 2/3, có thước góc lớn. | BK-2 bước 13 **[PDF]**; R15, 30–40°, 2/3 **[ĐX]** |
| **T14** Lùi nòng, kiểm tra có máu, tháo garrot | Thứ tự: **lùi nòng bơm tiêm → quan sát máu trở về trong bơm tiêm → tháo garrot**. | Tay trình tự | Bấm nút tuyến tính → **`order`** sắp 3 thẻ. | Tháo garrot trước khi kiểm tra máu về → **Y15** −1; sửa 1 lần. | Luyện sắp 3 thẻ thứ tự + cảnh máu về. | BK-2 bước 14 **[PDF]**; Y15 **[ĐX]** |
| **T15** Tháo bơm tiêm, lắp dây truyền máu vào kim an toàn | Thứ tự: **tháo bơm tiêm (giữ kim cố định) → lắp dây truyền máu vào đuôi kim, giữ vô khuẩn đầu nối → thải bỏ bơm tiêm, kim đúng nơi an toàn**. | Tay trình tự + vô khuẩn | Bấm nút tuyến tính → **`order`** sắp 3 thẻ. | Chạm đầu nối/thân kim hoặc sai thứ tự → **R16** đỏ. Không sửa. | Luyện sắp 3 thẻ + nhắc vô khuẩn đầu nối. | BK-2 bước 15 **[PDF]**; R16 **[ĐX] CHỜ GÓI 3** |
| **T16** Mở khóa cho máu chảy vào với tốc độ chậm | **Mở khóa từ từ**, cho máu chảy chậm và quan sát giọt; không mở hết cỡ ngay. | Tay + Quan sát | 2 thẻ lựa chọn → **`hold`/`measure` núm khóa**: vặn núm khóa từ từ (kéo nhẹ hoặc phím ←/→ từng nấc) và quan sát giọt chảy chậm; kéo giật tới hết cỡ = lỗi. | Mở hết cỡ ngay → **Y16** −1, nêu lỗi; sửa 1 lần. | Luyện vặn khóa từ từ + quan sát giọt. | BK-2 bước 16 **[PDF]**; Y16 **[ĐX]** |
| **T17** Cố định đốc kim, che thân kim bằng gạc vô khuẩn, cố định dây truyền an toàn | Thứ tự: **cố định đốc kim → che thân kim bằng gạc vô khuẩn (D01) → cố định dây truyền bằng băng keo (D14 – đủ 3 miếng)**. | Tay trình tự + vô khuẩn | Bấm nút tuyến tính + decoy → **`order`** 3 thẻ + **`sort`** chọn gạc vô khuẩn (D01) thay vì gạc thường. | Che hở kim / gạc không vô khuẩn / sai thứ tự → **R18** đỏ. Không sửa. | Luyện sắp 3 bước + phân loại gạc vô khuẩn. | BK-2 bước 17 **[PDF]**; R18 **[ĐX]** |
| **T18** Tháo găng tay | Tháo đúng kỹ thuật: **mặt ngoài găng này chạm mặt ngoài găng kia, lộn trong ra ngoài, bỏ vào túi rác y tế**; không quên tháo găng, không kéo bằng tay trần rồi bỏ rác sinh hoạt. | Tay vô khuẩn | MCQ 3 đáp án → **`pickTarget`**: chọn cách tháo đúng rồi chạm túi rác y tế để bỏ găng; “quên tháo”/“kéo bằng tay trần” là lựa chọn sai. | Quên tháo / tháo sai kỹ thuật → **Y17** −1, nêu lỗi; sửa 1 lần. | Luyện chọn cách tháo + bỏ đúng túi rác y tế. | BK-2 bước 18 **[PDF]**; Y17 **[ĐX]** |
| **T19** Phản ứng sinh vật (Oehlecker) hoặc theo dõi 15 phút đầu | Chọn 1 trong 2 nhánh hợp lệ **[ĐX]**: **theo dõi 15 phút đầu** (tri giác, dấu sinh hiệu, dấu hiệu bất thường, so baseline Chặng 2) **hoặc Oehlecker** (20 ml; 8–10 giọt/phút trong 5 phút); tuyệt đối không bỏ qua theo dõi. | Tay + Quan sát/So sánh | **Giữ**: chọn nhánh, đồng hồ mô phỏng + 3 việc so baseline / nhánh Oehlecker. Bọc `rhythm`, bàn phím cho đồng hồ, hiển thị baseline lớn. | Bỏ qua theo dõi → **R17** đỏ (lỗi điểm liệt an toàn). Không sửa. | Luyện nhánh theo dõi với đồng hồ mô phỏng + so baseline. | BK-2 bước 19 **[PDF]**; R17, hai nhánh, 20 ml, 8–10 giọt/phút, 15 phút **[ĐX] CHỜ GÓI 3** |
| **T20** Điều chỉnh giọt theo y lệnh | Đọc y lệnh **20 giọt/phút**; kéo thanh tốc độ về đúng 20 giọt/phút rồi áp dụng. | Tay + Đọc y lệnh | **Giữ**: `measure` thanh trượt 0–60 bước 5, mặc định 40 → đặt 20. Thêm ± cho bàn phím/mobile. | Sai tốc độ → **Y18** −1, nêu giá trị đã chọn vs y lệnh; sửa 1 lần. | Luyện kéo thanh tốc độ khớp y lệnh 20 giọt/phút. | BK-2 bước 20 **[PDF]**; 20 giọt/phút & Y18 **[ĐX]** |
| **T21** Dặn dò người bệnh những điều cần thiết (nếu được) | Dặn đủ **3 điều**: báo ngay khi ớn lạnh/sốt/khó thở/đau ngực/ngứa/nổi mẩn; không tự chỉnh tốc độ/khóa dây; giữ tay nơi truyền, tránh gập/đè dây, gọi nhân viên khi cần đi vệ sinh. Tránh ý “không cần báo nếu chỉ hơi mệt nhẹ”. | Giao tiếp / Nhận định | Chọn nhiều 4 ý → **`sort` 2 vùng** “Dặn ông B” / “Không dặn (gây hiểu lầm)”. | Thiếu/sai ý hoặc bỏ qua → **Y19** −1 (dù mục tùy chọn vẫn tính 1 điểm **[ĐX]**); sửa 1 lần. | Luyện phân loại 4 thẻ dặn dò + lý do từng thẻ. | BK-2 bước 21 **[PDF]**; nội dung dặn dò & Y19 **[ĐX] CHỜ GÓI 3 (T7)** |
| **T22** Báo việc đã xong, giúp NB tiện nghi | Báo ông B biết truyền máu đã xong + hỗ trợ tiện nghi: **kê gối, đắp chăn, để chuông gọi trong tầm tay**. | Giao tiếp + Tay chăm sóc | 2 thẻ bật/tắt → **`pickTarget` cảnh giường**: chạm nút “Báo việc đã xong” rồi đặt/kê gối, đắp chăn, đặt chuông gọi vào tầm tay trên hình. | Thiếu việc đã xong hoặc thiếu hỗ trợ tiện nghi → **Y20** −1; sửa 1 lần. | Luyện cảnh giường: báo + 3 hành động tiện nghi. | BK-2 bước 22 **[PDF]**; Y20 & T7 **[ĐX] CHỜ GÓI 3** |
| **T23** Thu dọn dụng cụ, rửa tay, ghi hồ sơ | Phân loại rác đúng nơi (**kim → hộp vật sắc nhọn D17**; bơm tiêm/gạc/vỏ chai → túi rác y tế/sinh hoạt D18 **[ĐX]**), rửa/sát khuẩn tay (D16), ghi phiếu theo dõi đủ **HA 110/70 · mạch 86 · nhiệt 37,0 °C**. | Tay + Ghi chép + Phân loại | **Giữ logic**; chuẩn hóa phần rác sang **`sort`** 4 thẻ rác vào 2 thùng (D17/D18), giữ nút rửa tay và 3 ô phiếu theo dõi; bọc `rhythm`. | Thiếu/sai bất kỳ phần nào → **R19** đỏ, extra liệt kê chính xác mục sai/thiếu. Không sửa. | Luyện phân loại 4 rác + rửa tay + ghi 3 số. | BK-2 bước 23 **[PDF]**; R19, phân loại rác, số liệu sau truyền **[ĐX] CHỜ GÓI 3 (T7)** |

**Ghi chú trọng tâm Chặng 4**
- Ưu tiên tuyệt đối cho **bàn phím**: `order` phải có nút ↑/↓; `measure` phải có ←/→ và Home/End; `hold` phải giữ được bằng Space/Enter; `spot`/`observe`/`sort` đều là button thật.
- Không đổi ngữ nghĩa “cờ đỏ = cảnh báo cụ thể, không sửa, cuối màn RỚT”; không thêm câu hỏi/đáp án ngoài `content.js`. Các nhãn mô tả động tác mới cho T05/T11/T12/T16/T18 phải bám sát câu chữ sẵn có (`options[].label`, `extra`, `feedbackWrong`, `sequence[].label`).
- `T07/T14/T15/T17` chuyển từ “bấm đúng bước kế tiếp” sang **sắp xếp cả chuỗi rồi mới chốt** để trở thành thao tác có ý nghĩa; khi sai, hiện các bước đúng để người học so cạnh.

---

## 8. Chặng 5 — Kết quả & vòng luyện ngắn

### 8.1 Hiện trạng cần giữ
- Khối hero: tem **ĐẠT / RỚT**, tổng điểm `/53`, tỉ lệ `%`, thanh tiến độ, các ô thống kê cờ vàng / cờ đỏ / dụng cụ thiếu / tỉ lệ đạt.
- Bảng “Điểm theo từng chặng” (P1–P4, điểm, tỉ lệ, cờ vàng, cờ đỏ, thiếu ĐC, xếp loại chặng).
- Danh sách cờ (`flag-list`), dụng cụ còn thiếu trong mâm, gợi ý ôn tập theo chặng, 3 câu hỏi suy ngẫm (chỉ hiển thị, **không lưu câu trả lời**), `pendingNote` **[ĐX]**, nút “Làm lại từ đầu (4 chặng)”, “Về màn mở đầu”, nút “Sổ học tập · N lượt”.
- Lưu Sổ học tập 1 lần khi vào Kết quả (`state.recorded`), giữ nguyên khóa & trường dữ liệu; không lưu thông tin cá nhân.

### 8.2 Bổ sung mới

| Khối | Nội dung | Cách tính / Hành vi |
|---|---|---|
| **A. Thao tác làm tốt** | Danh sách gọn theo từng chặng: các mục hoàn tất **không có cờ** và đạt điểm; P3 ghi rõ dụng cụ đã soạn đủ (ví dụ “Đủ 17/17 dụng cụ”); ghi nhận tích cực ngắn (“Bạn đã giữ đúng các bước này”). | Tính từ `state.completed`, `state.flags`, `ev.missingCount`, `ev.byChallenge`; mục có cờ/thiếu không vào danh sách này. |
| **B. Mục cần luyện lại** | Danh sách mục cụ thể (mã + tên): mục có **cờ vàng** (nêu mã + đã sửa/chưa sửa), mục có **cờ đỏ** (nêu mã), **dụng cụ thiếu** (nêu mã đồ + vùng: trong-mâm/ngoài-mam/P3-02 → P3-02, ngoài-xe/đồ nhiễu → P3-03), bước từng bị **chặn** bởi thiếu dụng cụ. Mỗi mục có nút **“Luyện lại”**. | Union các nguồn trên, sắp theo thứ tự chặng/bước; nếu không có gì → thông điệp “Không có mục nào cần luyện lại”. `P2-04` (0 điểm) không bao giờ vào danh sách bắt buộc; có thể có nút thử lại riêng nếu muốn. |
| **C. Vòng luyện ngắn** | Bấm **“Luyện lại”** ở 1 mục → mở thẳng mini-game của mục đó (không qua tóm tắt chặng, không phải chơi lại cả ca). Có thêm nút **“Luyện nhanh N mục cần luyện”** chạy lần lượt các mục trong B. | Chạy `S[stepId]` trong **sandbox state** (bản sao tối thiểu: `completed`, `steps`, `flags` cục bộ, `vitals` chép từ state chính nếu cần, `tray` mới cho P3) + `practice api` giả lập các hàm `complete/issueYellow/resolveYellow/keepYellow/issueRed/showRed/showRedSequence/refresh/stepState`. **Không** ghi vào `state` chính, **không** đổi điểm/cờ, **không** ghi Sổ học tập, **không** lưu localStorage. Banner “Đang luyện ngắn · không tính điểm”, nút “Thoát về Kết quả”. Khi xong 1 mục: phản hồi cụ thể + “Luyện lại mục này” / “Mục tiếp theo” / “Về Kết quả”. |
| **D. Đánh dấu đã luyện** | Trong phiên xem Kết quả (bộ nhớ tab), mục nào đã luyện xong hiện dấu “✓ Đã luyện lại” cạnh nút; mất khi tải lại trang (không lưu bền). | `practiceDone[stepId]` trong RAM của app; không đưa vào sessionStorage/journal. |

### 8.3 Liên kết luyện lại → mini-game đích

| Nguồn ở Kết quả | Mở mục | Mini-game sẽ chạy |
|---|---|---|
| Cờ vàng/đỏ ở bước P1-xx, P2-xx, Txx | Đúng stepId | `S[stepId]` mới (kit tương ứng ở trên) |
| Dụng cụ thiếu thuộc `pickStep=P3-02` (D01–D05) | `P3-02` | Kéo-thả/chọn-rồi-chạm P3-02 (xong tự sang P3-03 nếu đang quay lại) |
| Dụng cụ thiếu thuộc `pickStep=P3-03` | `P3-03` | Kéo-thả/chọn-rồi-chạm 4 vùng |
| Bước Chặng 4 bị chặn do thiếu đồ | Bước đó (hoặc P3-02/P3-03 trước nếu vẫn thiếu) | Hiển thị lý do chặn + dẫn sang đúng bước soạn mâm; sau khi có đồ cho làm lại bước đó ở sandbox |

**Bất biến khi luyện**: không có cờ mới nào được ghi vào lượt chính; Sổ học tập vẫn chỉ có bản ghi của lượt chính; không thu thập câu trả lời.

---

## 9. Rủi ro & nhãn [ĐX] cần giữ rõ

1. Toàn bộ **số liệu sinh hiệu, ngưỡng bình thường, y lệnh, tốc độ giọt, thời gian theo dõi, danh mục dụng cụ/đồ nhiễu, thứ tự thao tác, mức cờ** là đề xuất **[ĐX]** trong `content.js` — không phải hướng dẫn lâm sàng đã xác nhận. UI vẫn phải hiện chip [ĐX]/CHỜ DUYỆT ở các khu vực đang có.
2. **Cờ đỏ/điểm/ngưỡng 80%** đang tạm tính **[ĐX]**; Task 2–5 không được tự đổi công thức điểm, mức trừ, hay chuyển cờ đỏ thành cờ vàng.
3. Các hành vi mô tả mới ở T05/T11/T12/T16/T18/T22 (điểm cầm, vùng chạm, động tác kéo/vuốt) là **hình thức mô phỏng học tập** dựa trên câu chữ sẵn có, vẫn cần chuyên gia duyệt cùng nội dung gốc.
4. Thêm bước vào quy trình (ví dụ minh họa bơm/xả HA, nét vuốt sát khuẩn) không được làm thay đổi kết luận đúng/sai của content; nếu cần số liệu mới phải gắn **[HỎI]/[ĐX]** thay vì tự đặt.
5. `P1-08` dòng 2–5 vẫn là đề xuất **[ĐX]** (chip CHỜ DUYỆT); không xóa chip này khi tái thiết.

---

## 10. Định nghĩa hoàn thành cho các Task tiếp theo

- **Task 2 (khung)**: có file kit JS + CSS dùng chung được nạp trước các file steps; wrapper `rhythm`; mọi control của kit dùng `<button>`/input thật, focus visible, thao tác được chỉ bằng bàn phím; không đổi engine/content.
- **Task 3 (Chặng 1–3)**: 4 mục P1 + 4 mục P2 tái thiết theo bảng trên; P3 giữ cơ chế + bàn phím; cờ vàng/đỏ giữ nguyên mã & hành vi; các phần “Giữ” không bị hỏng.
- **Task 4 (Chặng 4)**: 14 mục tái thiết + T23 chuẩn hóa phân loại rác; các mục “Giữ” vẫn chạy; luồng thiếu dụng cụ → quay lại P3-02/P3-03 vẫn hoạt động; cờ đỏ vẫn cảnh báo cụ thể, không sửa, RỚT cuối màn.
- **Task 5 (Kết quả + E2E)**: Kết quả có “Thao tác làm tốt”, “Mục cần luyện lại”, nút luyện lại từng mục + luyện nhanh; sandbox không đụng lượt chính/Sổ; E2E `node tools/e2e_browser.mjs --crayon` cập nhật selector/action mới, kiểm 3 kịch bản (đạt 54/54; RỚT do cờ đỏ; thiếu dụng cụ), bàn phím, reload, 1280×720 và 390×844.

---

*Hết bản đồ Task 1 — mọi thay đổi code bắt đầu từ Task 2.*
