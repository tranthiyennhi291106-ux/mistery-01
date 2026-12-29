# NPSim – DANH MỤC NỘI DUNG CHỦ DỰ ÁN CẦN BỔ SUNG (khối Truyền máu) – v0.1

**Một câu:** đây là danh sách *duy nhất* những gì bạn (chủ dự án) và chuyên gia Điều dưỡng cần cung cấp hoặc quyết định để hoàn thiện khối Truyền máu; mọi việc còn lại do nhóm thiết kế – kỹ thuật đảm nhận (xem §8).

| Hạng mục | Nội dung |
|---|---|
| Phạm vi đã chốt | **4 chặng chơi + Chặng 5 Kết quả** (khối Truyền máu), hướng thị giác **A – Sổ điều dưỡng sống** |
| Tài liệu căn cứ | `NPSim_DesignDirection_v0.1.md` · `NPSim_QuyTrinh_TruyenMau_Game_v0.3.md` · `NPSim_Wireframe_4ManHinh_v0.2.md` · `NPSim_Content_TruyenMau_v0.2.json` · `NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md` |
| Cách dùng | Trả lời theo **mã mục** (Q1, C3, K1…). Chỗ nào chưa có, ghi *"dùng đề xuất"* hoặc để trống → nhóm thiết kế điền phương án [ĐX] và dán chip **[CHỜ DUYỆT]** trên UI |
| Tổng số | **6 nhóm · 49 mục** (trong đó 4 nhóm chặn code, 6 mục chỉ cần xác nhận nhanh) |
| Ký hiệu | ★ = cần chuyên gia Điều dưỡng duyệt · **[CHẶN M1/M2/M3]** = chặn mốc nào · **[KHÔNG CHẶN]** = có thể bổ sung sau |
| Phiên bản | v0.1 – lập sau khi chốt hướng A & phạm vi 4 chặng + Kết quả · **Cập nhật 25/12/2026:** đã nhận Gói 1 (**§11**) · **chốt vòng 2 (§12)**: cơ chế cờ vàng / cờ đỏ |

> Tất cả tên người bệnh, túi máu, sinh hiệu, kết quả xét nghiệm phải là **hư cấu** (không dùng người bệnh thật, không dùng ảnh có thông tin định danh thật). Giá trị hiện có trong JSON v0.2 (Lê Thị M., 52 tuổi, BN-0003, HC-0001, O/Rh D+, 250 ml, HA 110/70, mạch 86, 37,0 °C, SpO2 98%) chỉ là placeholder — bạn có thể chỉ cần ghi **"giữ nguyên"** hoặc thay bộ khác.

---

## 0. Trạng thái đã chốt

| Mã | Quyết định | Trạng thái |
|---|---|---|
| D1 | Hướng thị giác **A – Sổ điều dưỡng sống** (giấy hồ sơ ấm, teal, đỏ chỉ dành cho máu/lỗi nghiêm trọng) | ✅ Đã chốt |
| D2 | Phạm vi MVP: **khối Truyền máu = 4 chặng + Chặng 5 Kết quả** | ✅ Đã chốt |
| D3 | Chế độ **Luyện tập** trước; **Kiểm tra** để sau | [ĐX] đề xuất – xác nhận nhanh ở N5 |
| D4 | Đồng bộ JSON v0.2 → v0.3 (`identification`, `fiveRights`, tách `labTests.bloodGroup` / `crossMatch`) | ✅ Nhóm thiết kế – kỹ thuật làm (không phải việc của bạn) |
| D5 | Nội dung/ảnh/quyết định còn thiếu | ➜ **Tài liệu này** – bạn & chuyên gia cung cấp |

---

## 1. Bảng tổng hợp nhanh

| Nhóm | Mã | Số mục | Chặn mốc nào | Bạn cần làm gì |
|---|---|---|---|---|
| **Q** – Quyết định chuyên môn | Q1–Q10 | 10 | M1 → M3 | Chọn/duyệt đề xuất (★ chuyên gia) |
| **C** – Dữ liệu ca bệnh hư cấu | C1–C11 | 11 | M1 → M2 | Điền thông tin ca (chữ) |
| **K** – Nội dung Chặng 2–3 | K1–K8 | 8 | M2 | Điền bảng kiểm đo HA, ngưỡng, danh mục |
| **T** – Nội dung Chặng 4–5 | T1–T7 | 7 | M3 | Chốt bước 19–23, lời dặn, sự kiện |
| **A** – Ảnh & tư liệu trực quan | A1–A7 | 7 | M1 → M3 | Gửi ảnh hoặc duyệt SVG mình vẽ |
| **N** – Xác nhận nhanh | N1–N6 | 6 | Không chặn | Trả lời có/không |

**Gói tối thiểu để mở khoá M1 (Chặng 1 chơi được):** `Q1`, `Q4`, `C1–C7`, `C9–C10`, `A1–A3`. Nếu chỉ có một buổi làm việc, hãy xử lý **nhóm C + Q1** trước — đó là phần chặn nhiều nhất.

---

## 2. Nhóm Q – Quyết định chuyên môn (chốt luật chơi & chấm điểm)

| Mã | Cần chốt | Đề xuất [ĐX] nếu bạn chưa có câu trả lời | Dùng ở | Chặn |
|---|---|---|---|---|
| **Q1** ★ | **Tên 5 dòng “5 đúng” áp cho truyền máu** + ý nghĩa từng dòng + bằng chứng bắt buộc (≥ 2 nguồn nào) + dòng nào tính điểm liệt | Dùng bảng `Quy trình v0.3 §2.6` (Đúng người bệnh / Đúng chế phẩm máu / Đúng thể tích–đơn vị / Đúng đường truyền / Đúng thời gian & theo dõi) | Phiếu 5 đúng (Màn 1) | **CHẶN M1** |
| **Q2** ★ | **Danh sách điểm liệt cuối cùng** + điểm mỗi mục + ngưỡng đạt | 1 điểm/mục, ngưỡng ĐẠT **80%**, danh sách điểm liệt theo `Quy trình v0.3 §6.2` | Phiếu kết quả, chip ⚠ | CHẶN M1 (nhãn UI) – chốt trước M3 |
| **Q3** ★ | **Hành vi vi phạm vô khuẩn & mức xử lý**: RỚT ngay hay trừ điểm? Riêng **đặt dụng cụ sai vùng** (trong khăn ↔ ngoài khăn) và dụng cụ **“nếu cần”** (gối kê, giấy lót) có bắt buộc / có tính điểm không? | Bảng `Quy trình v0.3 §6.3`; sai vùng tạm **chỉ cảnh báo, chưa phạt**; gối kê/giấy lót tùy chọn, bỏ qua không trừ điểm nhưng bước 8 vẫn phải làm | Chặng 3, Chặng 4 | CHẶN M2 |
| **Q4** | Hai bảng kiểm (soạn mâm + kỹ thuật) chấm **chung một lượt** hay tách? | **Chung một lượt** 4 chặng + Kết quả (đúng phạm vi đã chốt D2) | Luồng toàn game | CHẶN M1 (xác nhận nhanh) |
| **Q5** | Chế độ **Kiểm tra** có làm trong MVP không? | **Không** – chỉ Luyện tập; kiến trúc vẫn chừa cờ `mode` để bật sau | Toàn game | KHÔNG CHẶN (xác nhận ở N5) |
| **Q6** ★ | **Bước 19**: dùng Oehlecker, theo dõi 15 phút, hay cả hai? **2 dòng lặp trong PDF gốc** có phải chủ ý không? Thông số Oehlecker (khoảng 20 ml; 8–10 giọt/phút trong 5 phút) áp dụng đúng chứ? | Mô phỏng **cả hai lựa chọn** cho người chơi chọn, hoặc chốt 1 nhánh; 2 dòng lặp là lỗi trình bày, không phải chủ ý | Bước 19 (Chặng 4) | CHẶN M3 |
| **Q7** | Đo sinh hiệu **1 lần hay 2 lần** (Chặng 2 và bước 2)? | **1 lần** ở Chặng 2 → lưu baseline; bước 2 chỉ **xác nhận lại** (chỉ đo lại nếu bất thường) | Chặng 2, bước 2 | KHÔNG CHẶN (xác nhận nhanh) |
| **Q8** | **Túi rác** y tế & sinh hoạt: 1 túi hay 2 túi? Quy ước phân loại rác ở bước 23 | **1 túi gộp** như bảng kiểm ghi 1 dòng; vật sắc nhọn → hộp riêng | Bước 23 | CHẶN M3 |
| **Q9** | **Bước 20**: tốc độ giọt/phút chính thức theo y lệnh; bước 20 có phải điểm liệt không? | Lấy đúng giá trị từ y lệnh (C6); bước 20 **không** phải điểm liệt (JSON đang `critical=false`) | Bước 20 | CHẶN M3 |
| **Q10** | Lời **dặn dò người bệnh** (bước 21) và câu **báo hoàn tất** (bước 22): dùng nguyên văn hay để mình soạn? | Mình soạn [ĐX], chuyên gia duyệt lại | Bước 21–22 | CHẶN M3 (chỉ cần duyệt) |

---

## 3. Nhóm C – Dữ liệu ca bệnh hư cấu (dùng M1, M2)

Điền theo mẫu ở §10 hoặc trả lời thẳng theo mã. **Lưu ý:** chọn tên hư cấu rõ ràng, không trùng người thật; mọi giá trị phải khớp nhau giữa hồ sơ – vòng nhận diện – phiếu truyền – y lệnh – nhãn túi.

| Mã | Nội dung cần điền | Ghi chú / ví dụ | Dùng ở | Chặn |
|---|---|---|---|---|
| **C1** | **Danh tính:** họ tên, năm sinh/tuổi, giới, địa chỉ, nghề nghiệp, phòng/buồng/giường, mã BN, nội dung **vòng nhận diện** (họ tên + năm sinh + mã BN); có người nhà đi cùng không | Placeholder hiện tại: Lê Thị M. · 1974 (52 tuổi) · nữ · phòng 205 giường 3 · BN-0003 | Chặng 1, 2 | **CHẶN M1** |
| **C2** | **Bệnh cảnh:** lý do vào viện / chẩn đoán, tiền sử, dị ứng, cân nặng (nếu cần tính liều) | Placeholder: thiếu máu mức độ nặng sau xuất huyết tiêu hóa | Hồ sơ bệnh án | CHẶN M1 (có thể "giữ nguyên") |
| **C3** | **4 câu trả lời của người bệnh** khi hỏi mở (họ tên, năm sinh, địa chỉ, nghề nghiệp) — khớp hồ sơ; **câu hỏi dẫn dắt mồi nhử** (1–2 câu) | Bệnh nhân trả lời theo cách nói tự nhiên, ví dụ "Tôi sinh năm 1974" | Chặng 1 · AIDET | **CHẶN M1** |
| **C4** ★ | **Lời thoại AIDET**: 5 câu đúng (A–I–D–E–T) + câu mồi nhử mỗi lượt; đặc biệt **D – thời gian truyền dự kiến** và **E – nội dung giải thích + dấu hiệu cần báo** | Đã có khung mẫu trong `Quy trình v0.3 §2.1` – chỉ cần duyệt/sửa | Chặng 1 · AIDET | **CHẶN M1** |
| **C5** | **Túi máu:** mã túi/số lô, chế phẩm, nhóm máu ABO + Rh, thể tích (ml) / số đơn vị, hạn dùng, nhiệt độ bảo quản (nếu hiện trên nhãn) | Placeholder: HC-0001 · hồng cầu khối · O · Rh D+ · 250 ml · 31/12/2026 | Nhãn túi máu | **CHẶN M1** |
| **C6** | **Y lệnh truyền máu:** chế phẩm, thể tích/số đơn vị, đường truyền tĩnh mạch, thời điểm bắt đầu, **tốc độ ban đầu**, **tốc độ duy trì (giọt/phút)**, thời gian theo dõi, tên bác sĩ ký (hư cấu) | Đây là nguồn cho Q6, Q9, bước 19–20 | Y lệnh | **CHẶN M1** |
| **C7** | **Phiếu truyền máu:** xác nhận các trường hiển thị (họ tên + mã BN, nhóm máu, mã túi/số lô, chế phẩm, thể tích, thời gian/tốc độ) khớp với C5–C6 | Dùng bảng `Quy trình v0.3 §2.3` | Chặng 1 · đối chiếu | CHẶN M1 |
| **C8** | **Sinh hiệu baseline** (bình thường): huyết áp, mạch, nhiệt độ, nhịp thở, SpO2 + **ngưỡng bình thường/bất thường** cho ca này | Placeholder: 110/70 mmHg · 86 l/ph · 37,0 °C · 18 l/p · 98% | Chặng 2, bước 2, bước 19 | CHẶN M2 (giá trị bất thường: M3) |
| **C9** | **Kết quả định nhóm máu của ca:** nhóm máu ABO + Rh; hàng nào trong ảnh 4 hàng; **cột 1 và cột 4 là giọt gì** (Anti-D? Anti-AB? đối chứng?); xác nhận cách đọc “ngưng kết (+)/không (−)” | Ảnh 4 hàng × 4 giọt; cột 2 xanh = Anti-A, cột 3 vàng = Anti-B | Chặng 1 · Nhánh A | **CHẶN M1** |
| **C10** | **Phản ứng chéo tại giường (Nhánh B):** kết quả của ca (hòa hợp / không hòa hợp); tiêu chí hòa hợp; thuật ngữ dùng; có bao nhiêu mức độ phản ứng; bộ kit nào; nội dung đúng khi gặp không hòa hợp | Nếu ca mẫu là "đúng hết" → kết quả **hòa hợp** | Chặng 1 · Nhánh B | CHẶN M1 (chưa có → placeholder + chip) |
| **C11** | Ca mẫu là **“đúng hết”** hay có kịch bản lệch (lệch nhóm máu / không hòa hợp) để kích hoạt cổng an toàn? | **Ca chuẩn = đúng hết** (khớp 3 nơi, hòa hợp); kịch bản lỗi tách riêng làm sau | Cổng an toàn Chặng 1 | KHÔNG CHẶN |

---

## 4. Nhóm K – Nội dung Chặng 2 (Sinh hiệu) & Chặng 3 (Soạn mâm) — M2

| Mã | Nội dung cần bổ sung | Đề xuất [ĐX] / ghi chú | Chặn |
|---|---|---|---|
| **K1** ★ | **Bảng kiểm kỹ thuật đo huyết áp** – các bước con để chấm mini-game (ví dụ: chọn tư thế → quấn băng đúng vị trí → đặt ống nghe → bơm đến mức → xả chậm → đọc số → ghi) | Nếu chưa có bảng kiểm riêng, mình soạn 5–6 bước [ĐX] để chuyên gia sửa — cần bạn gửi bảng kiểm thật nếu trường có | **CHẶN M2** |
| **K2** | **Ngưỡng sinh hiệu** bình thường/bất thường (theo lứa tuổi ca này) + giá trị mẫu người chơi nhập để hệ thống so ngưỡng | Dùng C8; nhịp thở/SpO2 có hiển thị không cần xác nhận | CHẶN M2 |
| **K3** | **Dụng cụ đo & vị trí đo:** huyết áp kế thủy ngân hay điện tử? nhiệt kế thủy ngân/điện tử, đo ở nách/miệng/tai? đo tay nào? | Đề xuất: HA kế thủy ngân (hoặc điện tử), nhiệt kế điện tử đo nách, tay phải | CHẶN M2 |
| **K4** | **Đếm mạch:** vị trí đếm (mạch quay?), đếm 60 giây hay 30 giây × 2, giá trị mạch mẫu | Đề xuất: mạch quay, đếm 60 giây, giá trị theo C8 (86 lần/phút) | CHẶN M2 |
| **K5** | **Hỗ trợ tiểu tiện** (P2-04 / bước 2): bắt buộc hay tùy chọn trong ca này? Nội dung câu hỏi & hành động hỗ trợ mẫu? “nếu được” nghĩa là gì? | Đề xuất: tùy chọn, không trừ điểm nếu bỏ qua; hỏi → dẫn đi → rửa tay | CHẶN M2 (có thể duyệt đề xuất) |
| **K6** | **Đồ nhiễu (KHÔNG LẤY):** danh sách món đồ không thuộc mâm + mô tả | Đề xuất 6–8 món: hộp khẩu trang, kéo cắt băng, bút ghi hồ sơ, cốc nước, khăn giấy, lọ NaCl 0,9%… (bạn duyệt/chỉnh) | CHẶN M2 |
| **K7** | Dụng cụ **“nếu cần”** (gối kê tay D10, giấy lót tay D11): có bắt buộc soạn vào mâm không? Bỏ qua có mất điểm không? | Đề xuất: vẫn soạn vào mâm, bước 8 làm tùy điều kiện; không tính điểm liệt | CHẶN M2 |
| **K8** | **Bộ ảnh 18 dụng cụ** (hoặc xác nhận để mình vẽ SVG) + ảnh đồ nhiễu | Nếu gửi ảnh: đặt theo tên file ở §6.1; nếu không, mình vẽ SVG placeholder cùng bộ | CHẶN M2 |

---

## 5. Nhóm T – Nội dung Chặng 4 (23 bước) & Chặng 5 (Kết quả) — M3

| Mã | Nội dung cần chốt / bổ sung | Đề xuất [ĐX] / ghi chú | Chặn |
|---|---|---|---|
| **T1** | Xác nhận **thứ tự & nội dung 23 bước** (đã có nguyên văn trong `Quy trình v0.3 §5.2` + phụ lục B) — chỉ báo nếu có chỗ sai/thiếu so với bảng kiểm gốc | Giữ nguyên văn bảng kiểm | CHẶN M3 (xác nhận nhanh) |
| **T2** | **Bước 19–20:** chi tiết đồng hồ mô phỏng (nhánh nào, thời lượng, nội dung hiển thị khi theo dõi) + giá trị y lệnh giọt/phút | Xem Q6, Q9, C6, C8 | CHẶN M3 |
| **T3** ★ | **Dặn dò người bệnh (bước 21):** danh sách dấu hiệu cần báo (sốt, rét run, khó thở, đau lưng, ngứa, mẩn đỏ, đau nơi tiêm…) + câu dặn mẫu | Mình soạn [ĐX] từ các dấu hiệu phản ứng truyền máu thường gặp, chuyên gia duyệt | CHẶN M3 |
| **T4** | **Bước 22:** câu báo việc đã xong + hành động giúp người bệnh tiện nghi (nâng đầu giường, gọi chuông, hỏi thăm…) | Mình soạn [ĐX] | CHẶN M3 (chỉ cần duyệt) |
| **T5** | **Bước 23:** mẫu **phiếu theo dõi / ghi hồ sơ** (các trường cần ghi: giờ bắt đầu, tốc độ, sinh hiệu, diễn biến, ký tên?) + **quy ước phân loại rác** (vật sắc nhọn → hộp; rác y tế/sinh hoạt → túi nào) | Đề xuất: giờ bắt đầu, tốc độ giọt, sinh hiệu trước–trong–sau, diễn biến, chữ ký điều dưỡng; rác theo Q8 | CHẶN M3 |
| **T6** ★ | **Tình huống bất thường:** dấu hiệu nào, xuất hiện lúc nào (Chặng 2? bước 19?), hành động đúng (dừng truyền? giữ đường truyền? báo bác sĩ? đo lại sinh hiệu? dùng hộp thuốc chống sốc — thuốc/thao tác nào?) | Đề xuất: **MVP ca chuẩn chưa cần bất thường**; bạn bổ sung sau, mình đã chừa chỗ cắm `events[]` trong dữ liệu | KHÔNG CHẶN (bổ sung sau) |
| **T7** | Xác nhận mô tả động tác các bước ★ (4 lắc túi, 6 bóp bầu, 7 đuổi khí, 9 sát khuẩn tay → găng, 11 vùng ≥ 5 cm, 13 góc 30–40° / 2/3 kim, 14 lùi nòng – máu về – tháo garrot, 16 mở khóa chậm, 17 cố định kim + gạc + băng keo ≥ 3 miếng, 18 tháo găng) | Đã có cột “Tương tác [ĐX]” trong `Quy trình v0.3 §5.2` — chỉ cần chuyên gia xác nhận đúng kỹ thuật | CHẶN M3 (xác nhận nhanh) |

---

## 6. Nhóm A – Ảnh & tư liệu trực quan

| Mã | Tài liệu | Yêu cầu / định dạng | Nơi đặt file | Chặn |
|---|---|---|---|---|
| **A1** | **Ảnh kết quả định nhóm máu thật** (bảng 4 hàng A/B/AB/O × 4 giọt, hoặc hàng tương ứng của ca) | Ảnh gốc rõ nét (PNG/JPG), không mờ, cho phép dùng trong game học tập | `assets/lab/dinh-nhom-mau.png` | **CHẶN M1** |
| **A2** | **Bảng tham chiếu** kết quả định nhóm máu (4 hàng) | Ảnh riêng, hoặc cho phép mình vẽ lại từ mô tả ở C9 | `assets/lab/dinh-nhom-mau-tham-chieu.png` | **CHẶN M1** (hoặc duyệt vẽ lại) |
| **A3** | **Ảnh kết quả phản ứng chéo tại giường** | Ảnh thật của bộ kit đang dùng + mô tả cách đọc | `assets/lab/phan-ung-cheo.png` | CHẶN M1 (chưa có → placeholder + chip) |
| **A4** | **Bộ ảnh 18 dụng cụ + đồ nhiễu** | Ảnh nền trong suốt, cùng góc nhìn, hoặc xác nhận để mình vẽ SVG | `assets/tools/<tên-file>` (§6.1) | CHẶN M2 (hoặc duyệt SVG) |
| **A5** | Ảnh/logo trường, nhân vật, bối cảnh phòng bệnh (nếu muốn dùng ảnh thật) | Không bắt buộc — mặc định mình vẽ SVG | `assets/scene/` | KHÔNG CHẶN |
| **A6** | **Icon/logo ứng dụng** | `assets/icon.svg` hiện là icon mặc định “M0” của công cụ — duyệt mark “NP” mình vẽ, hoặc gửi logo | `assets/icon.svg` | KHÔNG CHẶN |
| **A7** | Tư liệu tham khảo cho **bước 13 (góc kim)** và **bước 11 (vùng sát khuẩn 5 cm)** | Ảnh/hình minh họa nếu có; không có → duyệt SVG mình vẽ | `assets/scene/` | CHẶN M3 (chỉ cần duyệt) |

### 6.1 Danh mục 18 dụng cụ – tên file & vùng soạn (lấy từ JSON v0.2)

| Mã | Dụng cụ | Vùng | SL tối thiểu | Dùng ở bước | Tên file (`assets/tools/`) |
|---|---|---|---|---|---|
| D01 | Gạc che kim (băng keo cá nhân) | Trong khăn – vô khuẩn | 1 | 17 | `gac-che-kim.png` |
| D02 | Bơm tiêm, kim (cỡ 18–21 G) | Trong khăn – vô khuẩn | 1 | 12–15 | `bom-tiem-kim.png` |
| D03 | Hộp gòn vô khuẩn, chai dung dịch sát khuẩn (cồn 70°) / alcohol pads | Trong khăn – vô khuẩn | 1 | 11 | `hop-gon-con70.png` |
| D04 | Bộ dây truyền máu | Trong khăn – vô khuẩn | 1 | 5–7, 15, 16, 20 | `bo-day-truyen-mau.png` |
| D05 | Bình kềm sát trùng da | Trong khăn – vô khuẩn | 1 | 11 | `binh-kem-sat-trung.png` |
| D06 | Hộp thuốc chống sốc | Ngoài khăn – sạch | 1 | tình huống bất thường | `hop-thuoc-chong-soc.png` |
| D07 | Máy đo huyết áp, cây đo nhiệt độ | Ngoài khăn – sạch | 1 bộ | 2, 19 | `may-do-ha-nhiet-do.png` |
| D08 | Đồng hồ có kim giây | Ngoài khăn – sạch | 1 | 2, 19 | `dong-ho-kim-giay.png` |
| D09 | Dây garrot | Ngoài khăn – sạch | 1 | 10, 14 | `day-garrot.png` |
| D10 | Gối kê tay (nếu cần) | Ngoài khăn – sạch | 1 | 8 | `goi-ke-tay.png` |
| D11 | Giấy lót tay | Ngoài khăn – sạch | 1 | 8 | `giay-lot-tay.png` |
| D12 | Bồn hạt đậu có chứa dung dịch khử khuẩn | Ngoài khăn – sạch | 1 | 7 | `bon-hat-dau.png` |
| D13 | Găng tay sạch | Ngoài khăn – sạch | 1 đôi | 9, 18 | `gang-tay-sach.png` |
| D14 | Băng keo (ít nhất 3 miếng) | Ngoài khăn – sạch | 3 | 17 | `bang-keo.png` |
| D15 | Trụ treo | Ngoài khăn – sạch | 1 | 6 | `tru-treo.png` |
| D16 | Chai dung dịch sát khuẩn tay nhanh | Ngoài khăn – sạch | 1 | 9, 23 | `chai-sat-khuan-tay.png` |
| D17 | Hộp đựng vật sắc nhọn | Ngoài khăn – sạch | 1 | 23 | `hop-vat-sac-nhon.png` |
| D18 | Túi đựng rác thải y tế, sinh hoạt | Ngoài khăn – sạch | 1 | 23 | `tui-rac-y-te-sinh-hoat.png` |

---

## 7. Nhóm N – Xác nhận nhanh (không chặn code)

| Mã | Câu hỏi | Đề xuất [ĐX] |
|---|---|---|
| **N1** | Ngôn ngữ hiển thị: tiếng Việt, giữ nguyên thuật ngữ bảng kiểm? | Đúng vậy |
| **N2** | Tên điều dưỡng trong AIDET (hiện là “Nguyễn Văn B”) — dùng tên hư cấu này hay đổi? | Giữ “Nguyễn Văn B” (hư cấu) |
| **N3** | Disclaimer + nhãn “hư cấu” hiển thị ở footer mọi màn và cạnh dữ liệu ca bệnh — ổn chứ? | Giữ như wireframe |
| **N4** | Âm thanh: tắt mặc định, chỉ có tiếng “tick” khi đúng và “chime” khi ĐẠT, có công tắc tắt/mở? | Đúng vậy |
| **N5** | Xác nhận **ngoài MVP**: chế độ Kiểm tra, nhiều ca bệnh, bản mobile; đồng thời cho biết **ai là người duyệt chuyên môn cuối** (họ tên/chức danh) | Chỉ Luyện tập · 1 ca · desktop |
| **N6** | Đồng ý cho nhóm thiết kế dùng phương án [ĐX] (kèm chip **[CHỜ DUYỆT]**) khi bạn chưa trả lời, để không chặn tiến độ? | Đồng ý |

---

## 8. Những phần KHÔNG cần bạn làm (nhóm thiết kế – kỹ thuật đảm nhận)

- Đồng bộ JSON v0.2 → v0.3: thêm `identification`, `fiveRights`, tách `labTests.bloodGroup` / `crossMatch`, gắn `blockedUntilAnswered`.
- Sinh placeholder: ảnh xét nghiệm giả, 18 dụng cụ + đồ nhiễu dạng SVG, bối cảnh phòng bệnh, bộ icon hành động/trạng thái.
- Soạn nháp [ĐX] các câu thoại AIDET, lời dặn dò, câu báo hoàn tất, mẫu ghi hồ sơ, bảng kiểm đo HA (để chuyên gia chỉnh).
- Design token, style tile, component, wireframe chi tiết, code prototype, kiểm thử, tài liệu kỹ thuật.
- Engine chấm điểm/điểm liệt/vô khuẩn, lưu trữ Sổ học tập, đồng hồ mô phỏng.

---

## 9. Thứ tự gửi theo mốc (tick khi xong)

### Gói 1 – Mở khoá M1 (Chặng 1 chơi được)
- [x] **Q1** – ✅ khối **“Đúng người bệnh”** (rubric Q1) + 6 điểm liệt → cờ đỏ + 4 lỗi trừ điểm → cờ vàng; 4 dòng còn lại của "5 đúng" giữ [ĐX] + chip [CHỜ DUYỆT] (R7) — §11.2, §12
- [x] **Q4** – ✅ chốt: **chấm chung 1 lượt**
- [x] **C1–C4** – ✅ đủ: địa chỉ hư cấu, BN-0003, giường 3, vòng tay, ĐD Ngô Thị D, mồi nhử Trịnh Văn C, tuổi âm 44, AIDET 5 thành tố — §11, §12.1
- [x] **C5–C7** – ✅ chấp nhận giá trị [ĐX] — §11.4
- [x] **C9–C10** – ✅ card hư cấu, **trắc nghiệm 4 đáp án** (đúng = Nhóm A; sai → cờ đỏ), phản ứng chéo gộp vào bước 8 — §12.1, §12.2
- [x] **A1–A3** – ✅ A1/A2 thay bằng card hư cấu (`assets/lab/dinh-nhom-mau-card.svg`); A3 tạm hoãn (phản ứng chéo gộp bước 8, [ĐX])
- [ ] *(tuỳ chọn làm sớm)* **C8** – sinh hiệu baseline (cần cho M2) — vẫn giữ placeholder 110/70 · 86 · 37,0 °C · 18 · 98%
- [~] **R6 – cân chỉnh điểm** – cơ chế cờ đã chốt; các con số (điểm/mục, −1/cờ vàng, 80%, Chặng 1 = 8 điểm tạm tính) sẽ bàn khi chơi thử M1 — `NPSim_QuyTac_CoVaChamDiem_v0.1.md` §7

### Gói 2 – Mở khoá M2 (Chặng 2 + 3)
- [ ] **Q3** – vi phạm vô khuẩn & mức xử lý, sai vùng, dụng cụ “nếu cần”
- [ ] **Q7** – đo sinh hiệu 1 lần hay 2 lần
- [ ] **C8** – sinh hiệu baseline + ngưỡng
- [ ] **K1** – bảng kiểm kỹ thuật đo huyết áp
- [ ] **K2–K5** – ngưỡng, dụng cụ/vị trí đo, đếm mạch, hỗ trợ tiểu tiện
- [ ] **K6–K8** – đồ nhiễu, gối kê/giấy lót, ảnh/SVG dụng cụ

### Gói 3 – Mở khoá M3 (Chặng 4 + Kết quả)
- [ ] **Q2** – điểm liệt cuối cùng + điểm/mục + ngưỡng đạt
- [ ] **Q6, Q8–Q10** – bước 19, túi rác, bước 20, dặn dò
- [ ] **T1–T5, T7** – xác nhận 23 bước, bước 19–23, mô tả động tác
- [ ] **A7** – tư liệu bước 13 / vùng 5 cm (hoặc duyệt SVG)

### Không chặn (bổ sung lúc nào cũng được)
- [ ] **Q5, C11, T6** – chế độ Kiểm tra, kịch bản lỗi, sự kiện bất thường
- [ ] **A5, A6, N1–N6** – tư liệu tuỳ chọn, logo, xác nhận nhanh

---

## 10. Mẫu trả lời nhanh – Gói 1 (copy & điền)

```
=== GÓI 1 – MỞ KHOÁ M1 ===
[Q1] 5 đúng truyền máu:
  1) … | ý nghĩa: … | bằng chứng (≥2 nguồn): … | điểm liệt? …
  2) …
  3) …
  4) …
  5) …
[Q4] Chấm chung 1 lượt: CÓ / KHÔNG / dùng đề xuất

[C1] Người bệnh: họ tên … | năm sinh … | tuổi … | giới … | địa chỉ … | nghề nghiệp …
     phòng/giường … | mã BN … | vòng nhận diện: … | người nhà đi cùng: CÓ/KHÔNG
[C2] Lý do vào viện/chẩn đoán: … | tiền sử: … | dị ứng: … | cân nặng: …
[C3] Trả lời của người bệnh (hỏi mở):
     - Họ tên: …
     - Năm sinh: …
     - Địa chỉ: …
     - Nghề nghiệp: …
     Câu hỏi dẫn dắt mồi nhử: …
[C4] AIDET (đúng / mồi nhử):
     A – … / …
     I – … / …
     D – thời gian truyền dự kiến: … phút / …
     E – giải thích + dấu hiệu cần báo: … / …
     T – … / …
[C5] Túi máu: mã … | số lô … | chế phẩm … | ABO … | Rh … | thể tích … ml | hạn dùng … | bảo quản …
[C6] Y lệnh: chế phẩm … | thể tích/đơn vị … | đường: TM … | bắt đầu lúc … | tốc độ ban đầu … giọt/phút |
     tốc độ duy trì … giọt/phút | theo dõi … phút | bác sĩ ký (hư cấu): …
[C7] Phiếu truyền máu: giữ các trường như đề xuất / sửa: …
[C9] Định nhóm máu: ABO … | Rh … | hàng trong ảnh: … | cột 1 là … | cột 4 là … | cách đọc đúng?
[C10] Phản ứng chéo tại giường: kết quả ca (hòa hợp/không): … | tiêu chí hòa hợp: … | thuật ngữ: … |
      số mức độ phản ứng: … | bộ kit: … | xử trí khi không hòa hợp: …
[A1–A3] Ảnh: đã gửi file … / chưa có → dùng placeholder
```

**Ghi chú:** câu nào bạn chưa kịp điền, ghi *"đề xuất"* → nhóm thiết kế điền phương án [ĐX] và dán chip **[CHỜ DUYỆT]**; riêng các mục ★ (Q1, Q2, Q3, Q6, T3, T6, K1) cần chuyên gia Điều dưỡng duyệt trước khi chốt nội dung.

---

## 11. Tiếp nhận phản hồi – Đợt 1 (Gói 1, ngày 25/12/2026)

> Chủ dự án đã trả lời **Q4, Q1 (một phần), C1–C4, C5–C7, C9–C10** kèm **2 ảnh** kết quả test nhóm máu. Phần dưới ghi lại đầy đủ nội dung đã nhận, các giá trị còn thiếu do nhóm thiết kế điền [ĐX], và **9 câu hỏi vòng 2 (R1–R9)** cần chốt trước khi khoá nội dung Chặng 1.

### 11.1 Trạng thái từng mục Gói 1

| Mã | Nội dung đã nhận | Trạng thái | Còn thiếu / ghi chú |
|---|---|---|---|
| **Q4** | "Hiện tại thì chấm chung 1 lượt" | ✅ Chốt | — |
| **Q1** | Khối **"Xác định đúng người bệnh"** đầy đủ (định danh trực tiếp; đối chiếu hồ sơ – phiếu truyền máu – y lệnh; ghi thông tin lên túi máu; kiểm tra túi máu & nhãn hòa hợp) + **6 điểm liệt** + **4 lỗi trừ điểm** | 🟡 Một phần | Mới có dòng 1/5 của "5 đúng" (§11.2). 4 dòng còn lại: giữ [ĐX] cũ + chip [CHỜ DUYỆT] (R7). Mức trừ điểm (R6) |
| **C1** | Trịnh Văn B · nam · sinh 1984 · làm ruộng · phòng D.401 · người nhà Trịnh Thị C (con) · vòng nhận diện (họ tên + năm sinh + mã BN) | 🟡 Gần đủ | Thiếu: **địa chỉ, mã BN, số giường**, ngày/tháng sinh trên vòng tay (R1) |
| **C2** | Nôn ra máu → xuất huyết tiêu hóa; 1 ngày đau bụng + nôn ra máu → nhập viện; tiền sử tăng huyết áp; gia đình chưa phát hiện bất thường; dị ứng chưa ghi nhận; 50 kg; 1m70 | ✅ Đủ | — |
| **C3** | 5 câu hỏi – trả lời kèm nhánh tuổi âm/dương; ghi chú "trả lời sai tên nhưng SV vẫn chấm đúng người → liệt" | 🟡 Còn mơ hồ | Giá trị địa chỉ (R1); cơ chế sai tên (R2); tuổi âm 44 hay 43 (R3) |
| **C4** | AIDET đủ 5 thành tố, **thứ tự linh hoạt**; E gồm cảm giác bình thường + 10 dấu hiệu cần gọi NVYT (kèm link Vinmec) | 🟡 Gần đủ | Tên điều dưỡng (R4); cơ chế chọn 5 câu, câu mồi nhử (R5) |
| **C5–C7** | "Chấp nhận lấy kết quả giả định, dùng ảnh giả định" | ✅ Chấp nhận [ĐX] | Giá trị [ĐX] ở §11.4 |
| **C8** | Chưa gửi (chưa bắt buộc cho M1) | ⏳ | Giữ placeholder cũ; chốt ở Gói 2 |
| **C9** | 2 ảnh card test nhóm máu: **Anti-A (+ ngưng kết), Anti-B (−), Control (−) → nhóm A**; ảnh 2 có dòng "Đọc kết quả sau khi thực hiện bước 5." | 🟡 Đã nhận ảnh tham khảo | Dùng ảnh gốc (che tên) hay vẽ lại card hư cấu; câu hỏi cụ thể (R8) |
| **C10** | Muốn đưa vài hình ảnh lâm sàng test nhóm máu cho ca tình huống; **chỉ có 2 giá trị Đúng/Sai**: SV đúng → pass, sai → trượt | 🟡 Chủ trương rõ | Câu hỏi Đúng/Sai cụ thể; phạm vi RỚT; số phận Nhánh B phản ứng chéo; Rh (R8) |
| **A1–A3** | Đã nhận 2 ảnh (lưu `assets/lab/reference/`) | 🟡 A1 xong | A2 (bảng tham chiếu), A3 (phản ứng chéo) chưa có → placeholder + chip |

### 11.2 Q1 – Nội dung đã nhận cho dòng "Đúng người bệnh"

**a) Định danh trực tiếp người bệnh**
- Yêu cầu người bệnh (nếu tỉnh táo) **tự đọc họ tên và năm sinh**; hỏi thêm **địa chỉ, nghề nghiệp [bắt buộc]**.
- Đối chiếu với **vòng đeo tay định danh**: họ tên, ngày tháng năm sinh, giới tính, số ID bệnh nhân.

**b) Đối chiếu hồ sơ và phiếu truyền máu**
- Khớp: họ tên, mã số người bệnh, buồng/giường bệnh, nhóm máu ABO/Rh, số lượng và y lệnh truyền.
- **Ghi lên túi máu:** họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện.

**c) Kiểm tra túi máu và nhãn hòa hợp**
- Khớp: mã đơn vị máu, nhóm máu, hạn dùng.
- Kiểm tra chất lượng túi **trước khi nối dây**: không thủng, không vón cục, không đổi màu bất thường.

**d) Điểm liệt tại Q1 – 6 lỗi**

| # | Hành vi | Ghi chú cho game |
|---|---|---|
| L1 | Xác định sai người bệnh | Chọn/tích nhầm người bệnh → RỚT |
| L2 | Xác định sai thông tin người bệnh (không hỏi người bệnh, chỉ check vòng đeo tay / hỏi người có mặt tại phòng…) | Người bệnh tỉnh táo mà không hỏi trực tiếp → RỚT |
| L3 | Không kiểm tra phiếu truyền máu | Bỏ qua bước đối chiếu phiếu → RỚT |
| L4 | Không check lại tính đúng sai của y lệnh | Bỏ qua kiểm tra y lệnh → RỚT |
| L5 | Không check lại thông tin túi máu | Bỏ qua đối chiếu mã/nhóm/hạn dùng → RỚT |
| L6 | Không kiểm tra chất lượng túi máu | Bỏ qua thủng/vón cục/đổi màu → RỚT |

**e) Trừ điểm tại Q1 – 4 lỗi**

| # | Hành vi | Ghi chú cho game |
|---|---|---|
| P1 | Không rửa tay trước khi giao tiếp với bệnh nhân | Bước 0 đầu Chặng 1 (R9) |
| P2 | Không thông báo việc sắp làm, giải thích | Gắn với AIDET (D/E) |
| P3 | Không ghi thông tin lên túi máu | Bước 5 – 4 trường bắt buộc |
| P4 | Chỉ hỏi tuổi, không hỏi năm sinh (có thể hiểu nhầm năm sinh âm/dương lịch) | Gắn với nhánh tuổi ở phần f |

**f) Quy tắc tuổi (C3)**
- Hỏi **năm sinh** → người bệnh trả lời **1984** (hợp lệ).
- Hỏi **bao nhiêu tuổi** → người bệnh trả lời **tuổi âm** = năm hiện tại − 1984 + 2 = **44** (2026) → nếu SV chấp nhận, tích "đúng" → **trừ điểm**.
- SV nhận ra và hỏi lại **tuổi dương lịch** → năm hiện tại − 1984 = **42** (hợp lệ), hoặc hỏi lại **năm sinh** → **1984** (hợp lệ).
- Cách hỏi có thể khác nhưng nội dung khai thác tương tự.

**g) 4 dòng còn lại của "5 đúng"**
- Dòng 1 = **Đúng người bệnh** (rubric trên).
- Dòng 2–5: tạm giữ đề xuất `QuyTrinh v0.3 §2.6` — *Đúng chế phẩm máu · Đúng thể tích–đơn vị · Đúng đường truyền · Đúng thời gian & theo dõi* — gắn chip **[CHỜ DUYỆT]** tới khi chốt R7.

### 11.3 Tác động thiết kế – luồng Chặng 1 mới (đề xuất [ĐX])

> Thay luồng P1-01…P1-05 cũ. Sau khi chốt vòng 2 sẽ cập nhật `NPSim_QuyTrinh_TruyenMau_Game` (v0.4), `NPSim_Wireframe_4ManHinh` (v0.3), `NPSim_Content_TruyenMau_v0.3.json` và spec mechanic.

| Bước | Hoạt động trên bàn chơi | Nguồn | Nếu thiếu / sai |
|---|---|---|---|
| **0** | **Vệ sinh tay trước khi giao tiếp** (chọn bồn rửa / chai sát khuẩn tay nhanh) | Q1 – P1 | Thiếu → **trừ điểm** (đề xuất −1 [ĐX], không RỚT). Vị trí: đầu Chặng 1, trước AIDET (R9) |
| **1** | **AIDET** – chọn/ghép đủ 5 thành tố A–I–D–E–T, **thứ tự linh hoạt** | C4 | Thiếu thông báo/giải thích (D/E) → **trừ điểm** (P2); thiếu A, I, T → đề xuất chưa qua bước, nhắc làm lại, không RỚT (R5) |
| **2** | **Định danh trực tiếp** – hỏi NB tự đọc: họ tên, năm sinh, địa chỉ, nghề nghiệp [bắt buộc]; đối chiếu vòng đeo tay (họ tên, ngày tháng năm sinh, giới tính, số ID) | Q1a · C1 · C3 | Chỉ đọc vòng tay/hỏi người nhà mà không hỏi NB → **điểm liệt** (L2); xác định sai NB → **điểm liệt** (L1); chỉ hỏi tuổi & chấp nhận tuổi âm 44 → **trừ điểm** (P4); cơ chế sai tên → R2 |
| **3** | **Đối chiếu hồ sơ – phiếu truyền máu – y lệnh** – khớp họ tên, mã BN, buồng/giường, nhóm máu ABO/Rh, số lượng; **kiểm tra tính đúng sai của y lệnh** | Q1b · C6–C7 | Bỏ kiểm tra phiếu → **điểm liệt** (L3); bỏ check tính đúng sai y lệnh → **điểm liệt** (L4) |
| **4** | **Kiểm tra túi máu & nhãn hòa hợp** – khớp mã đơn vị máu, nhóm máu, hạn dùng; quan sát túi: không thủng, không vón cục, không đổi màu bất thường | Q1c · C5 · C7 | Bỏ check lại thông tin túi → **điểm liệt** (L5); bỏ kiểm tra chất lượng túi → **điểm liệt** (L6) |
| **5** | **Ghi thông tin lên túi máu** – họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện | Q1b · C5–C6 | Thiếu → **trừ điểm** (P3) |
| **6** | **Đọc kết quả test nhóm máu (ảnh)** – câu hỏi 2 giá trị **Đúng / Sai** | C9–C10 · 2 ảnh | Đúng → pass bước; Sai → **RỚT** (chốt phạm vi ở R8) |
| **7** | **Phản ứng chéo tại giường (Nhánh B)** – giữ thành bước riêng hay gộp? | C10 | Chờ R8; chưa có ảnh → placeholder + chip |
| **8** | **Phiếu "5 đúng"** – dòng 1 "Đúng người bệnh" theo rubric mới + 4 dòng [ĐX]; cổng an toàn khi phát hiện bất thường | Q1 · [ĐX] | Chờ R7 |

**Mô hình chấm điểm mới (đề xuất [ĐX]):**

| Loại lỗi | Trường dữ liệu JSON | Hệ quả | Ví dụ |
|---|---|---|---|
| Điểm liệt | `critical: true` | **RỚT** (không đạt) | 6 lỗi Q1 (L1–L6) |
| Trừ điểm | `penalty: 1` (mới) | **−1 điểm/lỗi**, không gây RỚT | 4 lỗi Q1 (P1–P4) |
| Cổng ảnh XN | `gate: { wrong: "ROT" }` (mới) | Sai → **RỚT** cả lượt | Câu Đúng/Sai nhóm máu A |
| Vô khuẩn | `aseptic` | Theo `QuyTrinh §6.3` | Chạm mâm vô khuẩn… |

**Thay đổi dữ liệu (`NPSim_Content_TruyenMau_v0.3.json`):**
- Thay `P1-01…P1-05` bằng chuỗi bước 0–8 ở trên; thêm `identification` (câu hỏi, câu trả lời, nhánh tuổi, mồi nhử R2), `bagLabel` (4 trường ghi túi), `labTests.bloodGroup` (ảnh + đáp án + gate) và `labTests.crossMatch` (tách riêng, placeholder).
- `caseData`: đổi người bệnh sang **Trịnh Văn B** (nam, 1984, phòng D.401, nghề làm ruộng); túi máu **HC-0001** nhóm **A**, Rh D+ [ĐX]; sửa đại từ "bà" → "ông" trong `interactions`.
- Hỗ trợ nhãn song song cho câu hỏi Đúng/Sai và đáp án dạng `true/false`.

**Thay đổi giao diện (Wireframe Màn 1):**
- Danh sách bảng kiểm Chặng 1 tăng lên **9 bước** → bố trí lại cột trái (tiến trình dọc/cuộn được), vùng bàn chơi giữ nguyên.
- Thêm **3 mức phản hồi**: ✓ đúng (xanh lá) · ! trừ điểm (hổ phách) · ✗ điểm liệt/RỚT (đỏ).
- Bước 5: bảng nhập 4 trường trên nhãn túi (họ tên + năm sinh, giờ truyền, số giọt, tên điều dưỡng).
- Bước 6: thẻ ảnh test nhóm máu phóng to + 2 nút **Đúng / Sai** (mỗi nút có trạng thái chọn rõ ràng, chưa bấm thì chưa chấm).

### 11.4 Giá trị [ĐX] cho C5–C7 (chủ dự án đã chấp nhận "lấy kết quả giả định")

**Người bệnh & bệnh cảnh (C1–C2):**

| Trường | Giá trị | Nguồn |
|---|---|---|
| Họ tên | **Trịnh Văn B** | Chủ dự án |
| Giới | Nam | Chủ dự án |
| Năm sinh | **1984** → 2026: **42 tuổi dương**; tuổi âm theo công thức của bạn = **44** | Chủ dự án |
| Nghề nghiệp | Làm ruộng | Chủ dự án |
| Phòng | **D.401** | Chủ dự án |
| Giường | **3** | [ĐX] (R1) |
| Mã BN | **BN-0003** | [ĐX] (R1) |
| Địa chỉ | "Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An" (địa danh hư cấu) | [ĐX] (R1) |
| Vòng đeo tay định danh | "Trịnh Văn B · 12/03/1984 · Nam · BN-0003" (ngày/tháng sinh [ĐX]) | [ĐX] (R1) |
| Người nhà | Trịnh Thị C (con) | Chủ dự án |
| Lý do vào viện / chẩn đoán | Nôn ra máu / Xuất huyết tiêu hóa | Chủ dự án |
| Quá trình bệnh | Cách nhập viện 1 ngày: đau bụng + nôn ra máu → nhập viện | Chủ dự án |
| Tiền sử | Bản thân: tăng huyết áp · Gia đình: chưa phát hiện bất thường · Dị ứng: chưa ghi nhận | Chủ dự án |
| Thể trạng | 50 kg · 1m70 | Chủ dự án |

**Túi máu (C5):**

| Trường | Giá trị [ĐX] |
|---|---|
| Mã đơn vị máu / mã túi | **HC-0001** |
| Số lô | L-2612A (hư cấu) |
| Chế phẩm | Hồng cầu khối (khối hồng cầu) |
| Nhóm máu ABO | **A** — khớp ảnh test: Anti-A (+ ngưng kết), Anti-B (−), Control (−) |
| Rh | **D+** (giả định [ĐX]; ảnh test không có Anti-D) |
| Thể tích | 250 ml |
| Hạn dùng | 31/12/2026 |
| Bảo quản (nếu in nhãn) | 2–6 °C |

**Y lệnh truyền máu (C6):**

| Trường | Giá trị [ĐX] |
|---|---|
| Chỉ định | Truyền 250 ml hồng cầu khối nhóm A (Rh D+) đường tĩnh mạch |
| Thời điểm bắt đầu | 25/12/2026 – **09:00** |
| Tốc độ truyền (ban đầu & duy trì) | **20 giọt/phút** (≈ 60 ml/giờ → 250 ml trong ≈ 4 giờ, khớp AIDET "2–4 tiếng") |
| Theo dõi | Ở lại quan sát 15 phút đầu; sau đó theo dõi định kỳ |
| Bác sĩ ký y lệnh | BS. Lê Minh K (hư cấu) |

**Phiếu truyền máu (C7):** dùng đúng bộ giá trị trên — Trịnh Văn B · BN-0003 · phòng D.401 / giường 3 · nhóm A, Rh D+ · HC-0001 · hồng cầu khối 250 ml · hạn 31/12/2026 · 09:00 · 20 giọt/phút · BS. Lê Minh K.

**Nhãn ghi lên túi máu (bước 5, [ĐX]):** `Trịnh Văn B – 1984 · 09:00 · 20 giọt/phút · Ngô Thị D` (tên điều dưỡng chờ R4).

**Giữ nguyên placeholder chờ Gói 2 (C8):** HA 110/70 mmHg · mạch 86 l/p · nhiệt độ 37,0 °C · nhịp thở 18 l/p · SpO2 98%.

### 11.5 Vòng 2 – 9 câu hỏi cần chốt (R1–R9)

| Mã | Câu hỏi cần chốt | Đề xuất [ĐX] nếu bạn ghi "dùng đề xuất" |
|---|---|---|
| **R1** | **C1 còn thiếu:** địa chỉ, mã BN, số giường; vòng đeo tay ghi đủ ngày/tháng/năm sinh hay chỉ năm sinh? | Địa chỉ hư cấu "Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An" · mã BN **BN-0003** · giường **3** · vòng tay "Trịnh Văn B · 12/03/1984 · Nam · BN-0003" (hoặc chỉ năm sinh 1984) |
| **R2** | **Cơ chế "trả lời sai tên nhưng SV vẫn chấm đúng người → liệt":** có phải ý bạn là có câu dẫn dắt mồi nhử (vd "Ông có phải ông Trịnh Văn C không?" → NB gật), và nếu SV không đối chiếu vòng tay/hồ sơ mà vẫn tích "đúng người bệnh" → điểm liệt? | Hiểu theo hướng trên: thêm 1 câu mồi nhử tên gần giống **Trịnh Văn C**; SV phải hỏi lại/đối chiếu vòng tay, không tick theo lời người bệnh |
| **R3** | **Tuổi âm** dùng số nào: **44** (đúng công thức bạn ghi: 2026 − 1984 + 2) hay **43** (tuổi âm phổ thông: 2026 − 1984 + 1)? | Dùng **44** cho khớp công thức bạn đã ghi; điểm cốt lõi là 44 ≠ 42 (tuổi dương) |
| **R4** | **Tên điều dưỡng** dùng thống nhất ở AIDET (I) và chữ ký túi máu? (bạn ghi "điều dưỡng A", N2 cũ ghi "Nguyễn Văn B") | **Điều dưỡng Ngô Thị D (hư cấu)** — tránh trùng chữ "Văn B" với tên người bệnh |
| **R5** | **AIDET:** chỉ cần chọn/ghép đủ 5 thành tố, thứ tự tự do, có câu mồi nhử không? Thiếu thành tố khác (A, I, T) xử lý ra sao? | Không câu mồi nhử; đủ 5 thành tố là qua bước; thiếu D/E (thông báo/giải thích) → **trừ điểm**; thiếu A, I, T → chưa qua bước, nhắc làm lại, không RỚT |
| **R6** | **Mức "trừ điểm":** mỗi lỗi trừ bao nhiêu điểm? Danh sách điểm liệt Q1 có thay thế danh sách cũ ở `QuyTrinh §6.2`? | **−1 điểm/lỗi**, không gây RỚT; danh sách liệt cập nhật theo Q1 (chốt cuối cùng ở Q2 – Gói 3) |
| **R7** | **4 dòng còn lại của "5 đúng"** (Đúng chế phẩm máu · Đúng thể tích–đơn vị · Đúng đường truyền · Đúng thời gian & theo dõi): giữ đề xuất cũ hay bạn gửi tiếp? | Tạm giữ `QuyTrinh v0.3 §2.6` + chip [CHỜ DUYỆT] tới khi chuyên gia duyệt |
| **R8** | **Ảnh test nhóm máu & Nhánh B:** (a) dùng 2 ảnh gốc (có chữ "NG. V. HƯNG – 1942") hay vẽ lại card hư cấu "Trịnh Văn B – 1984"? (b) câu Đúng/Sai cụ thể là gì? (c) sai → RỚT **cả lượt** hay chỉ trượt bước? (d) **Nhánh B – phản ứng chéo tại giường** còn giữ riêng không? (e) ảnh không có Anti-D → Rh xử lý sao? | (a) **vẽ lại card hư cấu** cùng bố cục 3 giếng & phản ứng (hoặc dùng ảnh gốc đã che/xoá chữ viết tay); (b) 1 câu duy nhất: *"Kết quả test nhóm máu của người bệnh là nhóm A"* — **Đúng** (Anti-A +, Anti-B −, Control −); (c) sai → **RỚT** cả lượt; (d) giữ Nhánh B là bước riêng "Phản ứng chéo tại giường", kết quả hòa hợp [ĐX], chưa có ảnh → placeholder + chip; (e) Rh D+ [ĐX] trên nhãn túi/hồ sơ, ảnh chỉ đọc ABO |
| **R9** | **Rửa tay trước giao tiếp** đặt ở đầu Chặng 1 (trước AIDET)? | Đúng: **bước 0**, trước AIDET; thiếu → trừ điểm (P1) |

### 11.6 Ảnh đã nhận & cách xử lý

| Ảnh | Nội dung | Lưu tại | Đề xuất xử lý |
|---|---|---|---|
| 1 (`image.png`, 152.847 bytes) | Card test nhóm máu: 3 giếng **Anti-A (+ ngưng kết), Anti-B (−), Control (−)** → kết luận **nhóm A**; có chữ viết tay "NG. V. HƯNG", "1942" | `assets/lab/reference/kiem-tra-nhom-mau-tham-khao-1.png` | **Không đưa nguyên ảnh vào game** (tên/năm sinh trông như người thật, không khớp Trịnh Văn B – 1984) → vẽ lại card hư cấu cùng bố cục/phản ứng, hoặc dùng ảnh gốc đã che chữ viết tay; chờ R8(a) |
| 2 (`image.png`, 407.923 bytes) | Cùng card trong slide, kèm dòng "Đọc kết quả sau khi thực hiện bước 5." | `assets/lab/reference/kiem-tra-nhom-mau-tham-khao-2.png` | Chỉ tham khảo bố cục; dòng "Đọc kết quả sau khi thực hiện bước 5." là ghi chú của slide gốc, không đưa vào game (trừ khi bạn muốn) |

Ghi chú lưu trữ: `assets/lab/reference/README.md`.

### 11.7 Phụ lục – Nguyên văn phần C1–C4, AIDET chủ dự án đã gửi (25/12/2026)

> **C1–C2 – Danh tính & bệnh cảnh giả định**
> - Người bệnh: Trịnh Văn B · Năm sinh 1984 · Nam · Nghề: làm ruộng · Phòng D.401 · Vòng nhận diện: họ tên + năm sinh + mã BN
> - Người nhà: Trịnh Thị C (con) · *(địa chỉ, mã BN, giường: chưa điền)*
> - Lý do vào viện: nôn ra máu · Chẩn đoán: xuất huyết tiêu hóa
> - Quá trình bệnh: cách nhập viện 1 ngày bệnh nhân có triệu chứng đau bụng và nôn ra máu → nhập viện
> - Tiền sử bản thân: tăng huyết áp · Gia đình: chưa phát hiện triệu chứng bất thường · Dị ứng: chưa ghi nhận bất thường
> - Cân nặng 50 kg · Chiều cao 1m70
>
> **C3 – Câu trả lời khi hỏi**
> - Họ tên: hỏi "Ông tên gì?" → "Trịnh Văn B". *(Ghi chú của bạn: trả lời sai tên nhưng SV vẫn chấm đúng người → liệt.)*
> - Năm sinh: hỏi "Ông sinh năm bao nhiêu?" → năm sinh đúng. Nếu hỏi "Ông bao nhiêu tuổi?" → trả lời tuổi âm = năm hiện tại − 1984 + 2 (= 44). Nếu SV chấp nhận & tích đúng tuổi → trừ điểm. SV hỏi lại "tuổi dương lịch" → năm hiện tại − 1984 (= 42) → hợp lệ; hỏi lại năm sinh → trả lời như năm sinh đã nêu. Cách hỏi có thể khác nhưng nội dung khai thác tương tự.
> - Địa chỉ: trả lời đúng địa chỉ giả định *(chưa điền giá trị)*.
> - Nghề nghiệp: trả lời đúng nghề nghiệp giả định (làm ruộng).
>
> **C4 – AIDET** *(thứ tự có thể không chính xác nhưng miễn đủ 5 nội dung)*
> - **A:** "Chào ông."
> - **I:** "Con là điều dưỡng A, con đến để truyền máu cho ông."
> - **D:** "Trong vòng 5–10 phút tới là con sẽ thực hiện truyền máu cho ông nha. Thời gian dự kiến khoảng 2–4 tiếng truyền. 15 phút đầu con sẽ ở lại để quan sát theo dõi."
> - **E:** "Trong kĩ thuật này con sẽ truyền máu cho ông…" — lí do truyền, chế phẩm truyền (khối hồng cầu, huyết tương, tiểu cầu…) để cải thiện tình trạng thiếu máu hoặc rối loạn đông máu. Cảm giác bình thường: thường sẽ không đau, mát dọc cánh tay, hoặc hơi khó chịu nhẹ tại vị trí kim. Dấu hiệu cần kêu nhân viên y tế: ớn lạnh, rét run, sốt, nổi mề đay, đỏ bừng mặt, khó thở, chóng váng, tim đập nhanh, đau lưng, đau mạn sườn. *(Link tham khảo bạn gửi: https://www.vinmec.com/vie/bai-viet/tai-bien-thuong-gap-khi-truyen-mau-va-cach-xu-tri-vi)*
> - **T:** "Cảm ơn vì ông đã hợp tác."

---

## 12. Chốt vòng 2 (25/12/2026) – Cờ vàng / Cờ đỏ & luồng Chặng 1 cuối

> Chủ dự án đã trả lời **R1–R9**. Thay đổi lớn nhất: **bỏ cơ chế "trừ điểm / rớt ngay tại chỗ"**, thay bằng **cờ vàng / cờ đỏ** tính ở cuối màn (chi tiết: `NPSim_QuyTac_CoVaChamDiem_v0.1.md`). Gói 1 xem như **đã đủ để khoá nội dung Chặng 1** ở mức [ĐX]; các con số điểm sẽ cân chỉnh khi chơi thử.

### 12.1 Kết quả vòng 2

| Mã | Trả lời của chủ dự án | Chốt trong thiết kế / dữ liệu |
|---|---|---|
| **R1** | Đồng ý [ĐX]: địa chỉ hư cấu · BN-0003 · giường 3 · vòng tay "Trịnh Văn B · 12/03/1984 · Nam · BN-0003" | Áp dụng nguyên vào `caseData` (JSON v0.3) |
| **R2** | **Có** — dùng câu dẫn dắt mồi nhử tên gần giống | Thêm câu hỏi "Ông có phải ông Trịnh Văn C không?" → nếu chọn "Trịnh Văn C" làm người bệnh → **cờ đỏ R01 (xác định sai người bệnh)** |
| **R3** | **Có** — "làm sao miễn sai lệch thông tin là được" | Giữ tuổi âm = **44** (2026 − 1984 + 2) ≠ tuổi dương 42; chỉ hỏi tuổi & chấp nhận 44 → **cờ vàng Y03** |
| **R4** | **Có** — Điều dưỡng **Ngô Thị D** (hư cấu) | Dùng ở AIDET (I) + chữ ký túi máu + tên ĐD trên nhãn |
| **R5** | **Có** — không câu mồi nhử; đủ 5 thành tố, thứ tự tự do; thiếu D/E → trừ điểm (nay là **cờ vàng Y02**); thiếu A/I/T → chưa qua bước, nhắc làm lại | Áp dụng ở bước AIDET |
| **R6** | **Đổi cơ chế chấm:** dùng **cờ vàng** (có 1 cơ hội sửa; sửa → −1 điểm & bỏ cờ; không sửa → giữ cờ, cuối màn tính điểm; cờ vàng = −1 điểm; < 80% → rớt) và **cờ đỏ** (không trừ điểm, cuối màn rớt; cảnh báo + chỉ rõ lỗi sai cụ thể). "Cân chỉnh theo game, sắp tới bàn" | Thay toàn bộ `critical → RỚT ngay` + `penalty −1` ở §11.3 bằng `NPSim_QuyTac_CoVaChamDiem_v0.1.md` |
| **R7** | **Giữ đề xuất giả định** cho 4 dòng còn lại của "5 đúng" | 4 dòng 2–5 giữ `QuyTrinh v0.3 §2.6`, vẫn hiện chip [CHỜ DUYỆT] tới khi chuyên gia duyệt |
| **R8a** | **Vẽ card hư cấu** | Vẽ card test nhóm máu hư cấu "Trịnh Văn B – 1984" (`assets/lab/dinh-nhom-mau-card.svg`), không dùng ảnh gốc có tên "NG. V. HƯNG – 1942" |
| **R8b** | **Trắc nghiệm 4 đáp án** — chọn đúng pass | Câu hỏi: "Kết quả test nhóm máu của người bệnh là nhóm nào?" · 4 đáp án A / B / AB / O · đúng = **Nhóm A** *(thay cho Đúng/Sai ở §11)* |
| **R8c** | Sai → **cờ đỏ** | Chọn sai → cảnh báo + **cờ đỏ R07** → cuối màn RỚT |
| **R8d** | Tạm thời không giữ nhánh riêng phản ứng chéo; gộp chung vào 8 | Bỏ bước Nhánh B riêng; **gộp phản ứng chéo vào bước 8 – Phiếu "5 đúng"** dưới dạng thẻ bằng chứng "Hòa hợp (giả định [ĐX])", chưa có ảnh → chip [CHỜ DUYỆT] *(cách hiểu [ĐX], xem §12.4)* |
| **R8e** | Chỉ đọc ABO | Card & câu hỏi chỉ về ABO; Rh D+ vẫn là giả định [ĐX] trên nhãn túi/hồ sơ |
| **R9** | **Đúng** — rửa tay trước giao tiếp ở bước đầu Chặng 1 | Bước 1 (trước AIDET); thiếu → cờ vàng Y01 |

### 12.2 Luồng Chặng 1 cuối cùng (8 bước, đánh số 1–8)

| Bước | Tên bước | Nguồn nội dung | Cờ có thể gặp |
|---|---|---|---|
| **1** | Vệ sinh tay trước khi giao tiếp | Q1 (P1) · R9 | 🟡 `Y01` nếu bỏ qua rửa tay mà đi giao tiếp |
| **2** | AIDET – đủ 5 thành tố (A–I–D–E–T), thứ tự linh hoạt, không câu mồi nhử | C4 · R4 · R5 | 🟡 `Y02` nếu thiếu thông báo/giải thích (D/E); thiếu A/I/T → chưa qua bước; không sửa → giữ cờ tới cuối màn |
| **3** | Định danh trực tiếp – hỏi người bệnh họ tên, năm sinh, địa chỉ, nghề nghiệp; đối chiếu vòng đeo tay; mồi nhử tên "Trịnh Văn C"; tuổi âm 44 ≠ dương 42 | Q1a · C1 · C3 · R1–R3 | 🔴 `R02` không hỏi trực tiếp (chỉ xem vòng tay / hỏi người nhà) · 🔴 `R01` chọn sai người bệnh (Trịnh Văn C) · 🟡 `Y03` chỉ hỏi tuổi & chấp nhận tuổi âm 44 |
| **4** | Đối chiếu hồ sơ – phiếu truyền máu – y lệnh; kiểm tra tính đúng sai của y lệnh | Q1b · C6–C7 | 🔴 `R03` bỏ kiểm tra phiếu truyền máu · 🔴 `R04` bỏ kiểm tra tính đúng sai y lệnh |
| **5** | Kiểm tra túi máu: nhãn hòa hợp (mã đơn vị, nhóm máu, hạn dùng) + chất lượng túi (không thủng, không vón cục, không đổi màu bất thường) | Q1c · C5 · C7 | 🔴 `R05` bỏ kiểm tra thông tin túi · 🔴 `R06` bỏ kiểm tra chất lượng túi |
| **6** | Ghi thông tin lên túi máu: họ tên + năm sinh · giờ truyền · số giọt · tên điều dưỡng | Q1b · C5–C6 | 🟡 `Y04` thiếu trường / ghi sai |
| **7** | Đọc kết quả test nhóm máu trên card hư cấu – **trắc nghiệm 4 đáp án** (A / B / AB / O; đúng = Nhóm A) | C9 · R8a–R8c, R8e | 🔴 `R07` chọn sai đáp án |
| **8** | Phiếu "5 đúng": dòng 1 "Đúng người bệnh" (rubric Q1) + 4 dòng [ĐX] (chip [CHỜ DUYỆT]); mỗi dòng cần ≥2 nguồn bằng chứng; **gộp phản ứng chéo tại giường** (kết quả hòa hợp, giả định [ĐX], chưa có ảnh) vào thẻ bằng chứng tại đây; cổng an toàn (ca chuẩn: khớp hết) | Q1 · R7 · R8d | Không phát sinh cờ mới (cờ đã ghi ở các bước trước vẫn treo tới cuối màn) |

### 12.3 Cơ chế cờ – xác nhận lại (theo R6)

| | 🟡 Cờ vàng | 🔴 Cờ đỏ |
|---|---|---|
| Bản chất | Lỗi "trừ điểm" – sửa được | Lỗi "điểm liệt" – không sửa |
| Khi xuất hiện | Cắm cờ + nêu lỗi + **1 cơ hội sửa** | **Cảnh báo** + nêu lỗi cụ thể → cắm cờ |
| Sửa được? | Có, 1 lần | Không |
| Đã sửa | Bỏ cờ, quy thành **−1 điểm** | — |
| Chưa sửa | Giữ cờ đến cuối màn; tính **−1 điểm/cờ** | — |
| Trừ điểm | −1 điểm/cờ (đã sửa hay chưa) | **0 điểm** |
| Cuối màn | Góp vào tổng điểm | **≥ 1 cờ đỏ → RỚT** |

- **Công thức:** `Điểm = Điểm tối đa − số cờ vàng (− khoản trừ khác)`; `Tỉ lệ = Điểm / Điểm tối đa`; **RỚT** nếu có ≥ 1 cờ đỏ **hoặc** tỉ lệ < 80%; ngược lại **ĐẠT**.
- **Chưa chấm rớt ngay:** cờ đỏ chỉ làm RỚT ở cuối màn; trong lượt chơi vẫn đi tiếp để thấy hậu quả và học từ lỗi.
- **Chưa trừ điểm trực tiếp:** mọi lỗi hiện bằng cờ; con số −1/cờ và mốc 80% được quy đổi khi tổng kết (và trên thanh "Điểm tạm").
- Chi tiết + bảng ánh xạ lỗi → cờ + JSON: `NPSim_QuyTac_CoVaChamDiem_v0.1.md`.
- **Cần cân chỉnh khi làm game** (chủ dự án nói "sẽ bàn"): tổng điểm/mục, cờ vàng chưa sửa có nặng hơn không (đang bằng nhau −1), bỏ trạng thái "CHƯA ĐẠT", tổng điểm Chặng 1 (tạm tính 8) so với toàn game.

### 12.4 Những điểm thay đổi so với §11 (và 1 cách hiểu cần xác nhận)

| Nội dung §11 | Nay |
|---|---|
| `penalty: 1` (−1 điểm/lỗi) | Thay bằng **cờ vàng** (1 cơ hội sửa, −1 điểm/cờ, cuối màn tính) |
| `critical: true` → RỚT ngay | Thay bằng **cờ đỏ** (cảnh báo lỗi cụ thể, không trừ điểm, cuối màn rớt) |
| Bước 0…8 (9 bước) | Còn **8 bước** (1–8): bỏ bước 7 "Phản ứng chéo tại giường" riêng; bước 8 = Phiếu "5 đúng" |
| Câu test nhóm máu Đúng/Sai | **Trắc nghiệm 4 đáp án** (Nhóm A / B / AB / O); đúng pass, sai cờ đỏ |
| Ảnh gốc "NG. V. HƯNG – 1942" | **Card hư cấu "Trịnh Văn B – 1984"** |
| `C11` ca chuẩn "đúng hết" | Giữ: không có tình huống bất thường trong MVP; cổng an toàn chỉ hiển thị trạng thái "khớp hết" |

> **Cách hiểu [ĐX] chữ "gộp chung phản ứng chéo vô 8" (R8d):** không còn bước/nhánh riêng cho phản ứng chéo; thẻ kết quả "Phản ứng chéo tại giường: Hòa hợp (giả định [ĐX])" xuất hiện trong **bước 8 – Phiếu "5 đúng"** như một nguồn bằng chứng. Nếu ý chủ dự án là gộp vào bước đọc kết quả test (nay là bước 7), chỉ cần chuyển thẻ bằng chứng sang bước 7 — không đổi luật chơi.

### 12.5 Trạng thái Gói 1 sau vòng 2

| Mục | Trạng thái | Ghi chú |
|---|---|---|
| Q1, Q4 | 🟢 Đủ để khoá Chặng 1 | 4 dòng "5 đúng" còn lại vẫn [ĐX] + chip [CHỜ DUYỆT] (R7) |
| C1–C4 | 🟢 Đủ | Đã điền đủ địa chỉ, mã BN, giường, vòng tay, ĐD, mồi nhử, tuổi âm |
| C5–C7 | 🟢 Đủ [ĐX] | Túi nhóm A, Rh D+ [ĐX], 09:00, 20 giọt/phút, BS. Lê Minh K |
| C8 | ⏳ Chưa gửi (Gói 2) | Giữ placeholder: 110/70 · 86 l/p · 37,0 °C · 18 l/p · SpO2 98% |
| C9–C10 | 🟢 Đủ cho Chặng 1 | Card hư cấu vẽ lại; MCQ 4 đáp án; phản ứng chéo gộp bước 8 (chưa có ảnh, [ĐX]) |
| A1–A3 | 🟢 A1/A2 thay bằng card hư cấu | A3 (ảnh phản ứng chéo) tạm hoãn theo R8d |
| Scoring / flags | 🟡 Chạy bằng tham số [ĐX] | Chờ cân chỉnh khi chơi thử (`NPSim_QuyTac_CoVaChamDiem_v0.1.md` §7) |

### 12.6 Sản phẩm kèm theo vòng 2

- `NPSim_QuyTac_CoVaChamDiem_v0.1.md` — quy tắc cờ vàng / cờ đỏ & công thức điểm.
- `NPSim_Content_TruyenMau_v0.3.json` — dữ liệu Chặng 1 mới (Trịnh Văn B, 8 bước, `flagRules`, `labTest` 4 đáp án, `fiveRights` gộp phản ứng chéo).
- `assets/lab/dinh-nhom-mau-card.svg` — card test nhóm máu hư cấu vẽ lại (Anti-A +, Anti-B −, Control −).
- **M1 prototype** (nếu đã dựng): `index.html` + `app/` + `tools/` — xem hướng dẫn chạy trong README gốc.

### 12.7 Việc tiếp theo

1. Chủ dự án xác nhận lại 4 điểm cân chỉnh ở `NPSim_QuyTac_CoVaChamDiem_v0.1.md` §7 (chủ yếu C2 màu cờ/nặng nhẹ, C4 nghĩa "vô 8", C3 bỏ CHƯA ĐẠT).
2. Chơi thử M1 (Chặng 1) → bàn cân chỉnh điểm & nhịp game.
3. Gửi **Gói 2** (C8, K1–K8, Q3, Q7) để mở khoá M2 (Chặng 2 + 3).

*— Hết v0.1 (cập nhật §11–§12 ngày 25/12/2026) —*
