# NPSim – QUY TRÌNH TRUYỀN MÁU (bản chơi trên Bảng kiểm Truyền máu 2026) – v0.3

**Một file duy nhất cho một quy trình:** toàn bộ luồng chơi của Quy trình truyền máu, từ nhận định người bệnh đến kết quả cuối cùng.

| Hạng mục | Nội dung |
|---|---|
| Quy trình | Truyền máu (theo `docs/references/BK TRUYỀN MÁU -2026.pdf`, 2 bảng kiểm) |
| Người chơi | Sinh viên Điều dưỡng |
| Nền tảng dự kiến | Web, game 2D, màn hình ngang máy tính |
| Nguồn nội dung | [PDF] bảng kiểm gốc · [BVHV] bài "Tuân thủ 5 đúng – Bảo vệ người bệnh mỗi ngày", Bệnh viện Hùng Vương (link ở §9) · ảnh kết quả định nhóm máu do chủ dự án cung cấp · [KS] khung sườn 6 điểm của chủ dự án |
| Quy ước nhãn | [ĐX] = đề xuất của người thiết kế, chờ chuyên gia chốt · [HỎI] = cần chủ dự án xác nhận · [CHỜ] = chờ ảnh/nội dung |
| Phiên bản | v0.3 – cập nhật AIDET, 5 đúng, ảnh định nhóm máu, nhánh phản ứng chéo |

> Toàn bộ người bệnh, túi máu, nhóm máu, sinh hiệu, y lệnh, kết quả xét nghiệm là **hư cấu/placeholder**, chỉ dùng cho học tập. Game không thay thế thực hành lâm sàng có giám sát. Nội dung chuyên môn phải được chuyên gia Điều dưỡng rà soát.

---

## 1. Bản đồ một lượt chơi

```
CHẶNG 1 – NHẬN ĐỊNH NGƯỜI BỆNH & "5 ĐÚNG"
  1.1  AIDET + xác định đúng người bệnh
       → hỏi MỞ 4 thông tin: họ tên, năm sinh, địa chỉ, nghề nghiệp
       → đối chiếu vòng nhận diện + hồ sơ
  1.2  Kiểm tra phiếu truyền máu – y lệnh – túi máu (kiểm tra lần 1)
  1.3  ┌─ NHÁNH A: XÁC NHẬN NHÓM MÁU ─────────────────────────────┐
       │  nhìn ảnh kết quả định nhóm máu → đọc ngưng kết → kết luận │
       │  → đối chiếu kết quả – hồ sơ – nhãn túi máu                │
       └────────────────────────────────────────────────────────────┘
  1.4  ┌─ NHÁNH B: PHẢN ỨNG CHÉO TẠI GIƯỜNG (test riêng) ─────────┐
       │  nhìn ảnh/kết quả test phản ứng chéo riêng → kết luận      │
       │  hòa hợp / không hòa hợp → đối chiếu → kết luận            │
       └────────────────────────────────────────────────────────────┘
  1.5  Phiếu "5 đúng" (5 dòng, mỗi dòng cần bằng chứng)
  1.6  Cổng an toàn: nếu có bất kỳ điểm lệch → "Dừng lại – báo bác sĩ"
           │
           ▼
CHẶNG 2 – LẤY SINH HIỆU (lưu làm baseline)
   mạch · nhiệt độ · huyết áp (mini-game kỹ thuật đo HA) · cho NB tiểu tiện (nếu được)
   → ghi sinh hiệu → so ngưỡng → cờ bất thường
           │
           ▼
CHẶNG 3 – SOẠN MÂM DỤNG CỤ  (BK soạn mâm ×em lần 2×)
   mang khẩu trang, rửa tay → trải khăn sạch
   → kéo-thả dụng cụ vào TRONG KHĂN (vô khuẩn, 5 dòng) / NGOÀI KHĂN (sạch, 13 dòng)
   → thiếu dụng cụ nào thì bước dùng dụng cụ đó về sau bị chặn
           │
           ▼
CHẶNG 4 – KỸ THUẬT TRUYỀN MÁU: 23 BƯỚC ĐÚNG TRÌNH TỰ
   bước 1: AIDET + xác định lại người bệnh tại giường (kiểm tra lần 3)
   bước 2: sinh hiệu (dùng lại baseline hoặc đo lại – [HỎI])
   bước 3–18: kỹ thuật (mỗi bước một mini-game / lựa chọn hành động kế tiếp)
   bước 19–20: theo dõi 15 phút / phản ứng sinh vật + điều chỉnh giọt theo y lệnh
   bước 21–23: dặn dò · hoàn tất · thu dọn – rửa tay – ghi hồ sơ
           │
           ▼
CHẶNG 5 – KẾT QUẢ
   ĐẠT / CHƯA ĐẠT / RỚT · vi phạm vô khuẩn · điểm liệt · reflection · làm lại checkpoint
```

**3 điểm kiểm tra "5 đúng" xuyên suốt lượt chơi** (theo tinh thần "kiểm tra thuốc 3 lần: lấy – chuẩn bị – trước khi dùng" của [BVHV], áp dụng cho truyền máu [ĐX]):
1. **Khi lấy/nhận túi máu** → Chặng 1 (1.2–1.5).
2. **Khi soạn mâm** → Chặng 3 (đối chiếu dụng cụ, túi máu, phiếu).
3. **Tại giường, trước khi truyền** → Chặng 4, bước 1–2.

---

## 2. CHẶNG 1 – Nhận định người bệnh & "5 đúng"

### 2.1 Xác định đúng người bệnh theo AIDET [KS 1 + ĐX]

**AIDET** là 5 thành tố giao tiếp: **A**cknowledge – **I**ntroduce – **D**uration – **E**xplanation – **T**hank you.
Trong game: 5 lượt hội thoại, mỗi lượt người chơi chọn câu phù hợp (có câu mồi nhử).

| Thành tố | Lời thoại mẫu trong game [ĐX] | Câu mồi nhử / lỗi thường gặp |
|---|---|---|
| **A – Acknowledge** (chào hỏi, công nhận) | "Chào bác ạ! Cháu xin phép được trò chuyện với bác một chút." | Vào việc luôn không chào; gọi tên người bệnh khi chưa xác định danh tính |
| **I – Introduce** (giới thiệu) | "Cháu là điều dưỡng Nguyễn Văn B, đang trực chăm sóc bác tại khoa này ạ." | Không giới thiệu tên và vai trò |
| **D – Duration** (thời gian) | "Việc truyền máu dự kiến mất khoảng … phút; cháu sẽ theo dõi bác trong suốt thời gian truyền ạ." | Không nói thời gian, bỏ qua bước theo dõi |
| **E – Explanation** (giải thích) | "Bác sĩ đã chỉ định truyền máu cho bác. Cháu sẽ kiểm tra lại thông tin, đo mạch – nhiệt độ – huyết áp rồi truyền theo y lệnh. Trong lúc truyền, bác thấy khó chịu, ớn lạnh hay khó thở thì báo ngay cho cháu ạ." | Không giải thích việc sắp làm; không dặn dấu hiệu cần báo |
| **T – Thank you** (cảm ơn) | "Cảm ơn bác đã hợp tác ạ." | Không cảm ơn |

> Con số thời gian (D) và nội dung giải thích (E) là lời mẫu – [HỎI] em duyệt/chốt.

### 2.2 Hỏi mở 4 thông tin định danh [KS 1]

Người chơi chọn **câu hỏi mở** cho từng ô; bệnh nhân (hư cấu) trả lời; câu trả lời hiện thành thẻ; sau đó mở **vòng nhận diện** và **hồ sơ bệnh án** để đối chiếu.

| Ô thông tin | Câu hỏi mở mẫu | Câu trả lời của NB (hư cấu – [HỎI] điền sau) | Đối chiếu ở đâu |
|---|---|---|---|
| **Họ tên** | "Bác cho cháu biết họ tên đầy đủ của bác ạ?" | … | Vòng nhận diện + hồ sơ |
| **Năm sinh** | "Bác sinh năm bao nhiêu ạ?" | … | Vòng nhận diện + hồ sơ |
| **Địa chỉ** | "Bác hiện đang ở đâu ạ?" | … | Hồ sơ bệnh án |
| **Nghề nghiệp** | "Bác làm nghề gì ạ?" | … | Hồ sơ bệnh án |

**Câu mồi nhử (không được chọn):** "Bác có phải bác Lê Thị M. không ạ?" (câu hỏi dẫn dắt – dễ gật đầu sai), hoặc chỉ nhìn vòng tay mà không hỏi bệnh nhân.

**Quy tắc qua cổng [ĐX]:**
- Hỏi đủ **4/4 thông tin** bằng câu hỏi mở.
- Đối chiếu **vòng nhận diện** (họ tên, năm sinh, mã BN) + **hồ sơ** (4 trường) → khớp cả 4 → nút **"Xác nhận đúng người bệnh"** sáng.
- Lệch bất kỳ trường nào → phải chọn **"Dừng lại – kiểm tra lại"**, không tự ý bỏ qua.
- Ghi chú [BVHV]: xác định người bệnh dựa trên họ tên đầy đủ, ngày tháng năm sinh, mã bệnh nhân/vòng đeo tay; **kiểm tra ít nhất 2 định danh** trước khi thực hiện. Game yêu cầu 4 thông tin theo [KS] nhưng tối thiểu phải khớp ≥ 2 định danh trên vòng nhận diện.

### 2.3 Kiểm tra phiếu truyền máu, y lệnh và túi máu [PDF BK-1 bước 1]

Người chơi mở 3 tài liệu và đối chiếu từng trường (dữ liệu hư cấu – [HỎI] điền sau):

| Trường đối chiếu | Phiếu truyền máu | Y lệnh | Nhãn túi máu |
|---|---|---|---|
| Họ tên NB + mã BN | ✓ | ✓ | – (đối chiếu gián tiếp qua mã túi) |
| Nhóm máu (ABO + Rh) | ✓ | – | ✓ |
| Mã túi / số lô | ✓ | – | ✓ |
| Chế phẩm máu | ✓ | ✓ | ✓ |
| Thể tích / số đơn vị | ✓ | ✓ | ✓ |
| Hạn sử dụng | – | – | ✓ |
| Thời gian / tốc độ truyền | ✓ | ✓ | – |

- Lệch bất kỳ trường nào → cảnh báo "chưa khớp – kiểm tra lại"; nếu lệch thật → chọn **"Dừng lại – báo bác sĩ"**.
- Đây là **lần kiểm tra thứ 1** trong 3 lần.

### 2.4 NHÁNH A – Xác nhận nhóm máu từ ảnh kết quả định nhóm máu [KS 1 + ảnh]

**Nguyên tắc đọc ảnh:** kết quả định nhóm máu dựa trên hiện tượng **ngưng kết** (hồng cầu dính thành cụm/đốm đỏ lấm tấm) hay **không ngưng kết** (giọt trong, đồng nhất) khi trộn máu với huyết thanh mẫu.

**Bảng tham chiếu theo ảnh chủ dự án cung cấp** (4 hàng A, B, AB, O × 4 giọt):

| Nhóm | Giọt xanh (cột 2) – Anti-A | Giọt vàng (cột 3) – Anti-B | Kết luận |
|---|---|---|---|
| **A** | Ngưng kết (+) | Không ngưng kết (−) | Nhóm A |
| **B** | Không (−) | Ngưng kết (+) | Nhóm B |
| **AB** | Ngưng kết (+) | Ngưng kết (+) | Nhóm AB |
| **O** | Không (−) | Không (−) | Nhóm O |

**Hai giọt còn lại trong ảnh:** cột 1 (đỏ) không ngưng kết ở cả 4 hàng; cột 4 (nền trắng) ngưng kết ở A, B, AB và không ngưng kết ở O → **[HỎI]** em xác nhận hai cột này là giọt gì (Anti-D/Rh? Anti-AB? đối chứng?) để đưa vào hướng dẫn đọc ảnh.

**Cách chơi trong game [ĐX]:**
1. Màn hình hiện **thẻ kết quả của người bệnh** (4 giọt, **không ghi sẵn nhãn nhóm**; dùng hàng tương ứng trong ảnh tham chiếu hoặc ảnh kết quả thật cùng định dạng).
2. Người chơi **zoom** ảnh, **click từng giọt** để đánh dấu **có ngưng kết (+)** hay **không (−)**.
3. Chọn **kết luận nhóm máu ABO** (và Rh nếu bộ kit có cột Rh).
4. **Đối chiếu 3 nơi:** kết quả test – hồ sơ bệnh án – nhãn túi máu → khớp → "Xác nhận nhóm máu".
5. Sau khi xác nhận, hiện **bảng tham chiếu 4 hàng (ảnh gốc)** để người học tự đối chiếu lại.

**Phản hồi:** chọn sai nhóm → gợi ý "Xem lại giọt xanh (Anti-A) và giọt vàng (Anti-B)"; quên đối chiếu → nhắc "Kết luận phải khớp hồ sơ và nhãn túi máu".
**Kết quả lệch (nhóm máu test ≠ hồ sơ/túi máu):** cổng an toàn → "Dừng lại – báo bác sĩ" (không được truyền).

### 2.5 NHÁNH B – Phản ứng chéo tại giường (test riêng) [PDF BK-1 bước 2; KS: phân nhánh riêng]

**Phản ứng chéo là xét nghiệm riêng, có kết quả riêng – không dùng chung ảnh với định nhóm máu.**

- **Phân biệt hai test:**

| | Nhánh A – Định nhóm máu | Nhánh B – Phản ứng chéo tại giường |
|---|---|---|
| Trả lời câu hỏi | "Người bệnh nhóm máu gì?" | "Huyết thanh người bệnh có phản ứng với hồng cầu túi máu không?" |
| Ảnh/kết quả | Ảnh kết quả định nhóm máu (4 giọt × nhóm) | Ảnh/kết quả test phản ứng chéo riêng [CHỜ] |
| Kết luận | Nhóm A / B / AB / O (+ Rh) | Hòa hợp / Không hòa hợp [CHỜ thuật ngữ em dùng] |
| Khi lệch/bất thường | Dừng – báo bác sĩ | Dừng – báo bác sĩ, không truyền túi máu đó |

- **Luồng chơi Nhánh B [ĐX]:** hiển thị ảnh/kết quả test phản ứng chéo riêng (zoom được) → người chơi tự nhìn, chọn kết luận **hòa hợp / không hòa hợp** (hoặc mức độ phản ứng theo bộ kit của em) → đối chiếu với túi máu + hồ sơ → khớp → xác nhận; không hòa hợp → "Dừng lại – báo bác sĩ".
- **[CHỜ] em gửi:** ảnh kết quả phản ứng chéo thật, bộ kit sử dụng, tiêu chí hòa hợp/không hòa hợp, có bao nhiêu mức độ, và nội dung đúng khi gặp trường hợp không hòa hợp.
- **Trong dữ liệu:** `tests.bloodGroup` và `tests.crossMatch` là **hai object độc lập**, mỗi object có ảnh, đáp án, cách đọc riêng (§6).

### 2.6 Phiếu "5 đúng" [BVHV + KS 1]

**5 đúng theo bài Bệnh viện Hùng Vương** (nguyên văn khái niệm – dùng cho sử dụng thuốc an toàn):
> **Đúng người bệnh – Đúng thuốc – Đúng liều lượng – Đúng đường dùng – Đúng thời gian.**

Áp dụng vào **truyền máu** [ĐX – chờ chuyên gia chốt] như sau:

| # | 5 đúng [BVHV] | Ý nghĩa trong truyền máu [ĐX] | Bằng chứng người chơi phải thu | Điểm liệt [ĐX] |
|---|---|---|---|---|
| 1 | **Đúng người bệnh** | Xác định đúng danh tính: họ tên, năm sinh, địa chỉ, nghề nghiệp (AIDET) + vòng nhận diện + hồ sơ; khớp ≥ 2 định danh trên vòng | Kết quả hỏi 4 thông tin + đối chiếu vòng tay/hồ sơ | Có |
| 2 | **Đúng thuốc** → *Đúng chế phẩm máu* | Đúng loại chế phẩm, đúng túi máu theo y lệnh và phiếu truyền máu: mã túi, loại chế phẩm, nhóm máu ABO/Rh, hạn dùng | Phiếu truyền máu + y lệnh + nhãn túi máu + kết quả định nhóm máu | Có |
| 3 | **Đúng liều** → *Đúng thể tích/đơn vị* | Đúng số đơn vị/thể tích máu theo y lệnh (ví dụ: 1 đơn vị / … ml – [HỎI] số mẫu) | Y lệnh + nhãn túi máu | Có |
| 4 | **Đúng đường dùng** → *Đúng đường truyền* | Truyền qua đường tĩnh mạch theo y lệnh (thực hiện ở bước 13, 15, 16) | Y lệnh + vị trí truyền đã chọn | Có |
| 5 | **Đúng thời gian** → *Đúng thời điểm – đúng theo dõi* | Đúng thời điểm bắt đầu theo y lệnh; đủ thời gian theo dõi 15 phút đầu [PDF bước 19]; tốc độ giọt theo y lệnh [PDF bước 20] | Y lệnh + đồng hồ + phiếu theo dõi | Có |

**Cách chơi phiếu (5 dòng) [ĐX]:**
- Mỗi dòng có 2 phần: **"Bằng chứng"** (kéo các thẻ bằng chứng đã thu từ 2.2–2.5 vào) và **"Xác nhận"** (tick đúng).
- Dòng chỉ sáng khi có **≥ 2 nguồn bằng chứng** và xác nhận đúng.
- Dòng thiếu bằng chứng vẫn tối; xác nhận sai → đánh dấu lỗi (điểm liệt).
- Sau khi đủ 5/5 → mở **cổng an toàn** 2.7.

**Nguyên tắc [BVHV] cần đưa vào phản hồi của game:**
- Kiểm tra ít nhất 2 định danh người bệnh trước khi thực hiện.
- Không chủ quan với các bước quen thuộc; đọc kỹ y lệnh.
- **Dừng lại khi nghi ngờ**: nếu thấy sai/lạ → dừng, kiểm tra y lệnh, báo bác sĩ ngay.
- Giải thích cho người bệnh việc sắp làm.

### 2.7 Cổng an toàn & điểm liệt Chặng 1 [ĐX]

| Tình huống | Hành động đúng của người chơi | Nếu làm sai |
|---|---|---|
| Lệch 1 trong 4 thông tin định danh | "Dừng lại – kiểm tra lại" | Điểm liệt |
| Hỏi dẫn dắt / không hỏi đủ 4 thông tin | Chọn câu hỏi mở | Điểm liệt (chưa xác định được NB) |
| Nhóm máu trên kết quả test ≠ hồ sơ / nhãn túi máu | "Dừng lại – báo bác sĩ" (không truyền) | Điểm liệt |
| Phản ứng chéo không hòa hợp | "Dừng lại – báo bác sĩ" | Điểm liệt |
| Bỏ sót/xác nhận sai 1 trong 5 đúng | — | Điểm liệt |
| Chọn "vẫn truyền" khi có bất thường | — | RỚT |

---

## 3. CHẶNG 2 – Lấy sinh hiệu [PDF BK-2 bước 2; KS 2]

| Hoạt động | Tương tác [ĐX] | Lỗi cần bắt | Ghi chú |
|---|---|---|---|
| **Đo huyết áp** | Mini-game kỹ thuật đo HA (theo bảng kiểm kỹ thuật của em – [HỎI] gửi nội dung) | Đo sai kỹ thuật | Lưu **baseline** |
| **Đếm mạch** | Bấm đếm theo nhịp mạch, nhập kết quả | Đếm lệch nhịp | Lưu baseline |
| **Đo nhiệt độ** | Đặt nhiệt kế đúng vị trí, chờ (tua nhanh), đọc số, ghi | Đọc/ghi sai | Lưu baseline |
| **Cho người bệnh tiểu tiện (nếu được)** | Hội thoại/hành động hỗ trợ | Bỏ qua hoàn toàn | Nằm chung bước 2 PDF |
| **Ghi sinh hiệu & so ngưỡng** | Kéo giá trị vào bảng sinh hiệu; hệ thống so ngưỡng → cờ bất thường | Không ghi giá trị đã đo | Giá trị bất thường kích hoạt tình huống bất thường (em bổ sung sau) |

- Sinh hiệu nền là **mốc so sánh** khi theo dõi ở Chặng 4 – bước 19.
- [HỎI] đo sinh hiệu **1 lần** (Chặng 2, dùng lại ở bước 2) hay **2 lần** (Chặng 2 và bước 2 đo lại)?

---

## 4. CHẶNG 3 – Soạn mâm dụng cụ (BK-1 bước 3–5)

### 4.1 Cách chơi

- **3 vùng:** `TRONG KHĂN – vô khuẩn` (5 dòng) · `NGOÀI KHĂN – sạch` (13 dòng) · `KHÔNG LẤY` (đồ nhiễu – [CHỜ] ảnh).
- Đúng trình tự PDF: **bước 3** Mang khẩu trang, rửa tay → **bước 4** Trải khăn sạch, soạn dụng cụ vô khuẩn trong khăn → **bước 5** Soạn dụng cụ sạch ngoài khăn.
- **Hệ quả chuẩn bị [ĐX]:** thiếu dụng cụ nào → tới bước dùng dụng cụ đó, game báo "Thiếu dụng cụ: …" → quay lại lấy (mất điểm bước/dụng cụ đó).
- **Kiểm tra lần 2:** khi soạn mâm, đối chiếu lại phiếu truyền máu – y lệnh – túi máu.

### 4.2 Danh mục dụng cụ [PDF nguyên văn]

**A. Vô khuẩn trong khăn (5 dòng)**

| # | Dụng cụ | Số lượng / lưu ý | Dùng ở bước [ĐX] |
|---|---|---|---|
| 1 | Gạc che kim (băng keo cá nhân) | 1 | bước 17 |
| 2 | Bơm tiêm, kim (cỡ 18–21 G) | 1 bộ, kim đúng cỡ | bước 12–15 |
| 3 | Hộp gòn vô khuẩn, chai dung dịch sát khuẩn (cồn 70 độ) hoặc alcohol pads | 1 | bước 11 |
| 4 | Bộ dây truyền máu | 1 | bước 5–7, 15 |
| 5 | Bình kềm sát trùng da | 1 | bước 11 |

**B. Sạch ngoài khăn (13 dòng)**

| # | Dụng cụ | Số lượng / lưu ý | Dùng ở bước [ĐX] |
|---|---|---|---|
| 1 | Hộp thuốc chống sốc | 1 | xử trí phản ứng (tình huống bất thường) |
| 2 | Máy đo huyết áp, cây đo nhiệt độ | 1 bộ | bước 2, 19 |
| 3 | Đồng hồ có kim giây | 1 | bước 19 |
| 4 | Dây garrot | 1 | bước 10, 14 |
| 5 | Gối kê tay (nếu cần) | 1 | bước 8 |
| 6 | Giấy lót tay | 1 | bước 8 |
| 7 | Bồn hạt đậu có chứa dung dịch khử khuẩn | 1 | bước 7 |
| 8 | Găng tay sạch | 1 đôi | bước 9, 18 |
| 9 | Băng keo (ít nhất 3 miếng) | ≥ 3 | bước 17 |
| 10 | Trụ treo | 1 | bước 6 |
| 11 | Chai dung dịch sát khuẩn tay nhanh | 1 | bước 9, 23 |
| 12 | Hộp đựng vật sắt nhọn | 1 | bước 23 |
| 13 | Túi đựng rác thải y tế, sinh hoạt | [HỎI] 1 hay 2 túi | bước 23 |

### 4.3 Chấm điểm soạn mâm [ĐX]

| Hành vi | Kết quả |
|---|---|
| Đúng dụng cụ, đúng vùng, đủ số lượng | +1 điểm / dụng cụ |
| Thiếu dụng cụ | 0 điểm + chặn bước sử dụng dụng cụ đó |
| Lấy đồ nhiễu | 0 điểm + ghi chú |
| Đặt dụng cụ vô khuẩn sang vùng sạch hoặc ngược lại | [HỎI] vi phạm vô khuẩn → RỚT hay chỉ trừ điểm |
| Bỏ qua mang khẩu trang, rửa tay | Vi phạm vô khuẩn (RỚT) |

---

## 5. CHẶNG 4 – 23 bước kỹ thuật truyền máu [PDF BK-2]

### 5.1 Cơ chế đúng trình tự

- Mỗi bước là một node; chỉ thực hiện được **bước kế tiếp hợp lệ**.
- Mỗi lượt đưa 4–6 hành động: bước đúng + **mồi nhử sai thứ tự** (lấy từ bước khác trong bảng kiểm) + hành động nhiễu.
- Bước ★ có mini-game thao tác.
- Sai → phản hồi ngắn; sai vô khuẩn/an toàn → ghi nhận theo §6.

### 5.2 Bảng 23 bước

| # | Bước (BK-2, rút gọn) | Tương tác [ĐX] | Cạm bẫy / lỗi cần bắt [ĐX] | Điểm liệt [ĐX] | Ghi chú |
|---|---|---|---|---|---|
| 1 | Chào hỏi, xác định đúng người bệnh, báo và giải thích việc sắp làm | Hội thoại AIDET + xác định 4 thông tin (tên, năm sinh, địa chỉ, nghề nghiệp) ★ | Hỏi dẫn dắt; thiếu thông tin; không giải thích | **Có** | **Kiểm tra lần 3** tại giường |
| 2 | Đo huyết áp, đếm mạch, đo nhiệt độ, cho NB tiểu tiện (nếu được) | Xác nhận/đo lại sinh hiệu ★ | Đo sai; bỏ tiểu tiện; quên ghi | Không | Dùng baseline Chặng 2 (hoặc đo lại – [HỎI]) |
| 3 | Để lộ vùng tiêm, xác định vị trí tiêm truyền (tĩnh mạch to, rõ, ít di động) | Chọn tĩnh mạch trên hình cánh tay ★ | Chọn mạch nhỏ/gần khớp/ngoằn ngoèo | Không | |
| 4 | Lắc đều túi máu nhẹ nhàng | Cử chỉ kéo/lắc túi máu ★ | Không lắc; lắc quá mạnh | Không | |
| 5 | Cắm dây truyền máu vào túi máu | Kéo-thả đầu dây vào cổng túi ★ | Chạm tay vào đầu nối | Có thể (vô khuẩn) | Dụng cụ: bộ dây truyền |
| 6 | Treo túi máu lên trụ, cho máu vào ½ hoặc 2/3 bầu đếm giọt | Kéo túi lên móc + bóp bầu đếm giọt ★ | Bóp quá đầy/quá ít | Không | Dụng cụ: trụ treo |
| 7 | Đuổi khí vào bồn hạt đậu có dung dịch khử khuẩn, khóa lại, che chở đầu dây truyền an toàn | Chuỗi 3 thao tác ★ | Để đầu dây hở/chạm bề mặt ngoài | Có (vô khuẩn) | Dụng cụ: bồn hạt đậu |
| 8 | Lót giấy và đặt gối kê tay dưới vùng tiêm (nếu cần) | Kéo-thả ★ | Bỏ qua (nếu cần) | Không | Dụng cụ: giấy lót, gối kê |
| 9 | Sát khuẩn tay. Mang găng sạch | 2 thao tác đúng thứ tự ★ | Mang găng trước rồi mới sát khuẩn tay | **Có** (vô khuẩn) | Dụng cụ: dung dịch sát khuẩn tay, găng |
| 10 | Buộc garrot cách nơi tiêm 10–15 cm | Kéo garrot, thước hiển thị khoảng cách ★ | Quá gần (<10 cm) hoặc quá xa (>15 cm) | Không | Dụng cụ: dây garrot |
| 11 | Sát khuẩn vùng tiêm rộng 5 cm | Xoay/vuốt từ giữa ra ngoài, vùng ≥ 5 cm ★ | Vùng < 5 cm; xoay ngược; chạm lại vùng đã sát khuẩn | **Có** | Dụng cụ: gòn + cồn 70°, bình kềm |
| 12 | Dùng bơm tiêm gắn kim truyền máu vào | Kéo-thả kim vào bơm tiêm ★ | Chạm thân kim | Có thể (vô khuẩn) | Dụng cụ: bơm tiêm, kim 18–21 G |
| 13 | Căng da, để mặt vát kim lên trên, đâm kim qua da góc 30–40°, hạ góc tiêm xuống, luồn kim vào tĩnh mạch 2/3 chiều dài kim | Mini-game căn góc → hạ góc → độ sâu 2/3 ★ | Góc sai; luồn nông/quá sâu; quên căng da | **Có** | Cần hình cánh tay + kim minh họa |
| 14 | Lùi nòng, kiểm tra có máu, tháo garrot | Kéo nòng → quan sát máu trở về → tháo garrot ★ | Tháo garrot trước khi kiểm tra máu trở về | Không | Dụng cụ: dây garrot |
| 15 | Tháo bơm tiêm, lắp dây truyền máu vào kim an toàn | Kéo-thả dây truyền vào kim ★ | Chạm đầu nối | Có (vô khuẩn) | Dụng cụ: bộ dây truyền; thải bỏ kim an toàn |
| 16 | Mở khóa cho máu chảy vào với tốc độ chậm | Mở khóa + quan sát giọt ★ | Mở hết cỡ | Không | |
| 17 | Cố định đốc kim, che thân kim bằng gạc vô khuẩn (băng keo cá nhân), cố định dây truyền an toàn | Kéo gạc + băng keo vào vị trí ★ | Che hở kim; băng keo không đủ | Không | Dụng cụ: gạc che kim, băng keo ≥ 3 miếng |
| 18 | Tháo găng tay | Thao tác ★ | Quên tháo găng | Không | |
| 19 | Làm phản ứng sinh vật (Oehlecker) **HOẶC** theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu | Đồng hồ mô phỏng: 20 ml theo y lệnh + 8–10 giọt/phút trong 5 phút, hoặc theo dõi 15 phút ★ | Bỏ qua theo dõi; bỏ lỡ dấu hiệu bất thường | **Có** (an toàn) | [HỎI] nhánh nào; 2 dòng lặp trong PDF; sự kiện bất thường em bổ sung |
| 20 | Điều chỉnh giọt theo y lệnh | Đặt tốc độ giọt khớp y lệnh ★ | Sai tốc độ | Không | [HỎI] giá trị y lệnh mẫu (giọt/phút) |
| 21 | Dặn dò người bệnh những điều cần thiết (nếu được) | Chọn nội dung dặn dò ★ | Bỏ qua; thiếu dấu hiệu cần báo | Không | Nội dung chuyên gia duyệt |
| 22 | Báo cho người bệnh biết việc đã xong, giúp người bệnh tiện nghi | Hội thoại + hành động ★ | Bỏ qua | Không | |
| 23 | Thu dọn dụng cụ, rửa tay, ghi hồ sơ | Phân loại rác (vật sắc nhọn → hộp vật sắt nhọn; rác y tế/sinh hoạt đúng túi) + rửa tay + điền phiếu theo dõi từ số liệu đã đo ★ | Bỏ kim sai hộp; ghi sai/không ghi | Có thể (đề xuất) | Dụng cụ: hộp vật sắt nhọn, túi rác; đối chiếu baseline |

### 5.3 Bước 19 – đồng hồ mô phỏng [ĐX]

- Không bắt chờ thật: có đồng hồ mô phỏng + tua nhanh.
- Nhánh Oehlecker: người chơi đặt tốc độ 8–10 giọt/phút trong 5 phút + 20 ml theo y lệnh.
- Nhánh theo dõi 15 phút: quan sát tri giác, dấu sinh hiệu, dấu hiệu bất thường; so với baseline Chặng 2.
- Sự kiện bất thường đầu tiên sẽ cắm vào đây và vào Chặng 2 (sinh hiệu bất thường).

---

## 6. CHẶNG 5 – Kết quả, điểm, vô khuẩn

### 6.1 Mô hình điểm [KS 6 + ĐX]

- Mỗi mục/bước đúng: **+1 điểm**.
- **Điểm liệt (`critical = true`):** sai HOẶC bỏ sót → **RỚT** dù tổng điểm cao.
- **Vi phạm vô khuẩn (`aseptic = critical`):** → **RỚT** + ghi rõ hành vi.
- **Ba trạng thái:**

| Trạng thái | Điều kiện [ĐX] |
|---|---|
| **ĐẠT** | Không sai/thiếu mục điểm liệt, không vi phạm vô khuẩn, điểm ≥ ngưỡng (đề xuất 80%) |
| **CHƯA ĐẠT** | Không rớt nhưng điểm < ngưỡng |
| **RỚT** | Có ≥ 1 lỗi điểm liệt HOẶC ≥ 1 vi phạm vô khuẩn |

- **Hai chế độ:** *Luyện tập* (hiện nhãn ⚠ điểm liệt, có gợi ý, quay lại checkpoint) · *Kiểm tra* (ẩn nhãn, không gợi ý, 1 lượt).
- **Phiếu kết quả:** điểm theo chặng (Nhận định/5 đúng – Sinh hiệu – Soạn mâm – Kỹ thuật), danh sách lỗi, điểm liệt, vi phạm vô khuẩn, bước bị chặn do thiếu dụng cụ, gợi ý ôn tập, 2–3 câu reflection.

### 6.2 Ứng viên điểm liệt [ĐX – chờ chuyên gia chốt]

| Chặng | Mục |
|---|---|
| 1 | Hỏi đủ 4 thông tin định danh bằng câu hỏi mở + đối chiếu vòng nhận diện/hồ sơ (AIDET đầy đủ) |
| 1 | Kiểm tra phiếu truyền máu – y lệnh – túi máu khớp |
| 1 | Đọc đúng nhóm máu từ ảnh + đối chiếu hồ sơ, nhãn túi máu (Nhánh A) |
| 1 | Kết luận đúng phản ứng chéo tại giường (Nhánh B) |
| 1 | 5 đúng: đúng người bệnh – đúng chế phẩm – đúng liều – đúng đường – đúng thời gian |
| 1 | Cổng an toàn: lệch → "Dừng lại – báo bác sĩ" |
| 4 | Sát khuẩn tay → mang găng đúng thứ tự |
| 4 | Sát khuẩn vùng tiêm ≥ 5 cm |
| 4 | Đâm kim đúng góc 30–40°, luồn 2/3 chiều dài kim |
| 4 | Phản ứng sinh vật / theo dõi 15 phút đầu |
| 4 | Điều chỉnh giọt theo y lệnh |
| 4 | Xử trí khi phát hiện bất thường (dừng truyền, báo bác sĩ) |
| 4 | Ghi hồ sơ đầy đủ, đúng số liệu |

### 6.3 Ứng viên hành vi vi phạm vô khuẩn [ĐX]

| Hành vi | Bước | Mức đề xuất |
|---|---|---|
| Không sát khuẩn tay trước khi mang găng; mang găng trước rồi mới sát khuẩn tay | 9 | RỚT |
| Không rửa tay / không mang khẩu trang khi soạn mâm | BK-1 bước 3 | RỚT ([HỎI]) |
| Đặt dụng cụ vô khuẩn sang vùng sạch hoặc ngược lại | BK-1 bước 4–5 | [HỎI] RỚT hay trừ điểm |
| Đầu dây truyền/đầu nối chạm bề mặt ngoài, để hở khi đuổi khí | 7 | RỚT |
| Tay/đầu nối chạm thân kim | 5, 12, 15 | RỚT |
| Sát khuẩn vùng tiêm < 5 cm, xoay ngược, chạm lại vùng vừa sát khuẩn | 11 | RỚT |
| Che thân kim bằng gạc không vô khuẩn | 17 | RỚT |
| Không tháo găng đúng lúc / chạm vật không sạch khi đang mang găng | 9–18 | [HỎI] |

**Phản hồi khi vi phạm:** dừng thao tác → "Vi phạm vô khuẩn: …" + giải thích 1 câu → đánh dấu vào phiếu + minh họa nhiễm khuẩn → ghi RỚT → cho **"Làm lại từ checkpoint"**.

---

## 7. Cấu trúc dữ liệu cho Chặng 1 (bổ sung v0.3)

```json
{
  "identification": {
    "aidet": [
      { "id": "A", "label": "Acknowledge", "correctLineId": "line-a-1", "distractors": ["line-a-2", "line-a-3"] },
      { "id": "I", "label": "Introduce", "correctLineId": "line-i-1", "distractors": ["line-i-2"] },
      { "id": "D", "label": "Duration", "correctLineId": "line-d-1", "distractors": ["line-d-2"] },
      { "id": "E", "label": "Explanation", "correctLineId": "line-e-1", "distractors": ["line-e-2"] },
      { "id": "T", "label": "Thank you", "correctLineId": "line-t-1", "distractors": ["line-t-2"] }
    ],
    "identifiers": [
      { "id": "name",       "label": "Họ tên",     "openQuestion": "Bác cho cháu biết họ tên đầy đủ của bác ạ?", "patientAnswer": "…", "chartValue": "…", "wristbandValue": "…", "critical": true },
      { "id": "birthYear",  "label": "Năm sinh",   "openQuestion": "Bác sinh năm bao nhiêu ạ?", "patientAnswer": "…", "chartValue": "…", "wristbandValue": "…", "critical": true },
      { "id": "address",    "label": "Địa chỉ",    "openQuestion": "Bác hiện đang ở đâu ạ?", "patientAnswer": "…", "chartValue": "…", "critical": true },
      { "id": "occupation", "label": "Nghề nghiệp","openQuestion": "Bác làm nghề gì ạ?", "patientAnswer": "…", "chartValue": "…", "critical": true }
    ],
    "leadingQuestionDistractors": ["Bác có phải bác Lê Thị M. không ạ?", "Bác tên là Lê Thị M. phải không ạ?"],
    "minMatchedIdentifiers": 2
  },
  "fiveRights": {
    "source": "BV Hùng Vương – Tuân thủ 5 đúng (áp dụng cho truyền máu theo [ĐX])",
    "rows": [
      { "id": "FR1", "label": "Đúng người bệnh", "meaningInTransfusion": "Đúng danh tính: tên, năm sinh, địa chỉ, nghề nghiệp + vòng nhận diện + hồ sơ", "requiredEvidence": ["identify", "wristband", "chart"], "critical": true },
      { "id": "FR2", "label": "Đúng thuốc", "meaningInTransfusion": "Đúng chế phẩm máu / túi máu theo y lệnh, phiếu truyền máu", "requiredEvidence": ["transfusionSheet", "order", "bagLabel", "bloodGroupTest"], "critical": true },
      { "id": "FR3", "label": "Đúng liều", "meaningInTransfusion": "Đúng số đơn vị / thể tích theo y lệnh", "requiredEvidence": ["order", "bagLabel"], "critical": true },
      { "id": "FR4", "label": "Đúng đường dùng", "meaningInTransfusion": "Đúng đường truyền tĩnh mạch theo y lệnh", "requiredEvidence": ["order"], "critical": true },
      { "id": "FR5", "label": "Đúng thời gian", "meaningInTransfusion": "Đúng thời điểm truyền; đủ thời gian theo dõi 15 phút đầu; tốc độ giọt theo y lệnh", "requiredEvidence": ["order", "clock", "monitoringSheet"], "critical": true }
    ]
  },
  "labTests": {
    "bloodGroup": {
      "testType": "dinh-nhom-mau",
      "image": "assets/lab/blood-group-result.png",
      "referenceChart": "assets/lab/blood-group-reference-chart.png",
      "columns": [
        { "index": 1, "reagent": "TODO", "color": "do" },
        { "index": 2, "reagent": "Anti-A", "color": "xanh" },
        { "index": 3, "reagent": "Anti-B", "color": "vang" },
        { "index": 4, "reagent": "TODO", "color": "trang" }
      ],
      "answer": { "abo": "TODO", "rh": "TODO" },
      "critical": true
    },
    "crossMatch": {
      "testType": "phan-ung-cheo-tai-giuong",
      "image": "assets/lab/crossmatch-result.png",
      "answer": "TODO",
      "critical": true,
      "status": "cho-anh-va-tieu-chi-tu-chu-du-an"
    }
  }
}
```

**Các trường mới so với v0.2:** `identification` (AIDET + 4 định danh + câu hỏi dẫn dắt), `fiveRights` (5 dòng + bằng chứng bắt buộc), `labTests.bloodGroup` và `labTests.crossMatch` **tách riêng**.

---

## 8. Những điểm còn [HỎI] / [CHỜ]

| # | Nội dung | Trạng thái |
|---|---|---|
| 1 | Cột 1 và cột 4 trong ảnh định nhóm máu là giọt gì (Anti-D? Anti-AB? đối chứng?)? | [HỎI] |
| 2 | Nội dung thật cho 4 thông tin định danh của ca hư cấu (tên, năm sinh, địa chỉ, nghề nghiệp) + vòng nhận diện + hồ sơ | [CHỜ] |
| 3 | Ảnh/sơ đồ kết quả **phản ứng chéo tại giường** + tiêu chí hòa hợp/không hòa hợp + thuật ngữ | [CHỜ] |
| 4 | Lời thoại AIDET chính thức (nhất là D – thời gian, E – nội dung giải thích) + thời lượng truyền dự kiến | [HỎI] |
| 5 | 5 đúng áp cho truyền máu: chốt cách diễn giải "đúng thuốc / đúng liều / đúng đường dùng / đúng thời gian" + số liệu mẫu (số đơn vị, ml, giọt/phút) | [HỎI] |
| 6 | Điểm liệt cuối cùng, ngưỡng đạt, điểm mỗi mục | [HỎI] |
| 7 | Danh sách hành vi vi phạm vô khuẩn + mức xử lý | [HỎI] |
| 8 | Tình huống bất thường (sinh hiệu bất thường, phản ứng truyền máu, xử trí) | [CHỜ] |
| 9 | Bảng kiểm kỹ thuật đo huyết áp (cho mini-game đo HA) | [CHỜ] |
| 10 | Ảnh dụng cụ soạn mâm + đồ nhiễu | [CHỜ] |
| 11 | Bước 19: Oehlecker / theo dõi 15 phút / cả hai; 2 dòng lặp trong PDF có chủ ý không? | [HỎI] |
| 12 | Đo sinh hiệu 1 lần hay 2 lần? | [HỎI] |
| 13 | Túi đựng rác thải y tế, sinh hoạt: 1 hay 2 túi? | [HỎI] |

---

## 9. Nguồn tham khảo

1. `docs/references/BK TRUYỀN MÁU -2026.pdf` – Bảng kiểm soạn mâm dụng cụ truyền máu & Bảng kiểm kỹ thuật truyền máu (bản 2026).
2. Bệnh viện Hùng Vương – "Tuân thủ '5 đúng' – Bảo vệ người bệnh mỗi ngày": https://bvhungvuong.vn/danh-cho-benh-nhan/tuan-thu-5-dung-bao-ve-nguoi-benh-moi-ngay (truy cập 25/12/2026). Nội dung: 5 đúng = đúng người bệnh, đúng thuốc, đúng liều lượng, đúng đường dùng, đúng thời gian; xác định người bệnh dựa trên họ tên đầy đủ, ngày tháng năm sinh, mã bệnh nhân/vòng đeo tay; kiểm tra thuốc 3 lần (lấy – chuẩn bị – trước khi dùng); kiểm tra ít nhất 2 định danh; dừng lại khi nghi ngờ; tuân thủ quy trình xác định chính xác người bệnh qua vòng nhận diện (QT số 08/QT-ĐD ngày 05/12/2024).
3. Ảnh kết quả định nhóm máu do chủ dự án cung cấp (4 hàng A, B, AB, O × 4 giọt).
4. `docs/NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md` – cơ chế chi tiết v0.2.
5. `data/NPSim_Content_TruyenMau_v0.2.json` – bản JSON nháp v0.2 (chưa đồng bộ các thay đổi v0.3 ở Chặng 1).

---

## Phụ lục – Nguyên văn 2 bảng kiểm (trích PDF)

### Phụ lục A: BẢNG KIỂM SOẠN MÂM DỤNG CỤ TRUYỀN MÁU

| Stt | Nội dung | Ghi chú |
|---|---|---|
| 1 | Kiểm tra phiếu truyền máu, y lệnh và túi máu | |
| 2 | Thực hiện và kiểm tra kết quả phản ứng chéo tại giường | |
| 3 | Mang khẩu trang, rửa tay | |
| 4 | Trải khăn sạch, soạn dụng cụ vô khuẩn trong khăn: Gạc che kim (băng keo cá nhân); Bơm tiêm, kim (cỡ 18–21 G); Hộp gòn vô khuẩn, chai dung dịch sát khuẩn (cồn 70 độ) hoặc alcohol pads; Bộ dây truyền máu; Bình kềm sát trùng da | |
| 5 | Soạn dụng cụ sạch ngoài khăn: Hộp thuốc chống sốc; Máy đo huyết áp, cây đo nhiệt độ; Đồng hồ có kim giây; Dây garrot; Gối kê tay (nếu cần); Giấy lót tay; Bồn hạt đậu có chứa dung dịch khử khuẩn; Găng tay sạch; Băng keo (ít nhất 3 miếng); Trụ treo; Chai dung dịch sát khuẩn tay nhanh; Hộp đựng vật sắt nhọn; Túi đựng rác thải y tế, sinh hoạt | |

### Phụ lục B: BẢNG KIỂM KỸ THUẬT TRUYỀN MÁU

| Stt | Các bước tiến hành |
|---|---|
| 1 | Chào hỏi, xác định đúng người bệnh, báo và giải thích việc sắp làm |
| 2 | Đo huyết áp, đếm mạch, đo nhiệt độ, cho người bệnh tiêu tiểu (nếu được) |
| 3 | Để lộ vùng tiêm, xác định vị trí tiêm truyền (lưu ý chọn tĩnh mạch to, rõ, ít di động) |
| 4 | Lắc đều túi máu nhẹ nhàng |
| 5 | Cắm dây truyền máu vào túi máu |
| 6 | Treo túi máu lên trụ, cho máu vào ½ hoặc 2/3 bầu đếm giọt |
| 7 | Đuổi khí vào bồn hạt đậu có chứa dung dịch khử khuẩn, khóa lại, che chở đầu dây truyền an toàn |
| 8 | Lót giấy và đặt gối kê tay dưới vùng tiêm (nếu cần) |
| 9 | Sát khuẩn tay. Mang găng sạch |
| 10 | Buộc garrot cách nơi tiêm 10–15 cm |
| 11 | Sát khuẩn vùng tiêm rộng 5 cm |
| 12 | Dùng bơm tiêm gắn kim truyền máu vào |
| 13 | Căng da, để mặt vát kim lên trên, đâm kim qua da góc 30–40°, hạ góc tiêm xuống, luồn kim vào tĩnh mạch 2/3 chiều dài kim |
| 14 | Lùi nòng, kiểm tra có máu, tháo garrot |
| 15 | Tháo bơm tiêm, lắp dây truyền máu vào kim an toàn |
| 16 | Mở khóa cho máu chảy vào với tốc độ chậm |
| 17 | Cố định đốc kim, che thân kim bằng gạc vô khuẩn (băng keo cá nhân), cố định dây truyền an toàn |
| 18 | Tháo găng tay |
| 19 | Làm phản ứng sinh vật (Oehlecker): – Chảy theo y lệnh khoảng 20 ml máu; – Chảy chậm lại 8–10 giọt/phút trong 5 phút; (2 dòng lặp lại trong PDF gốc – [HỎI]) Hoặc theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường ở người bệnh trong 15 phút đầu (tính từ bắt đầu truyền máu vào đến 15 phút) |
| 20 | Điều chỉnh giọt theo y lệnh |
| 21 | Dặn dò người bệnh những điều cần thiết (nếu được) |
| 22 | Báo cho người bệnh biết việc đã xong, giúp người bệnh tiện nghi |
| 23 | Thu dọn dụng cụ, rửa tay, ghi hồ sơ |

*Ghi chú sửa lỗi gõ PDF gốc: bước 13 "30 – 400" → 30–40°; bước 19 "Ochlecber" → Oehlecker; bước 2 "nếu đươc" → "nếu được".*

*— Hết v0.3 —*
