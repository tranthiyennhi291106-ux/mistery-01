# NPSim – Cơ chế học qua Bảng kiểm: BẢNG KIỂM TRUYỀN MÁU (v0.2)

**Nguồn:**
- `docs/references/BK TRUYỀN MÁU -2026.pdf` (2 trang, 2 bảng kiểm) – ký hiệu **[PDF]**
- Khung sườn 6 điểm của chủ dự án – ký hiệu **[KS]**
- Cơ chế "Bảng kiểm sống" chung v0.1 – phần còn lại là **[ĐX]** (đề xuất của người thiết kế, **chờ chuyên gia chốt**)
- **[HỎI]** = cần chủ dự án xác nhận

> Mọi nội dung chuyên môn lấy nguyên văn từ bảng kiểm gốc; các đề xuất [ĐX] chỉ là cơ chế chơi, không phải chuẩn lâm sàng.
> Ca bệnh là hư cấu; game chỉ hỗ trợ học tập, không thay thế thực hành có giám sát.

---

## 0. Bảng kiểm gốc – tóm tắt cấu trúc

### BK-1: Bảng kiểm soạn mâm dụng cụ truyền máu [PDF trang 1]

| # | Nội dung | Ghi chú |
|---|---|---|
| 1 | Kiểm tra phiếu truyền máu, y lệnh và túi máu | thuộc Chặng 1 |
| 2 | Thực hiện và kiểm tra kết quả phản ứng chéo tại giường | thuộc Chặng 1 |
| 3 | Mang khẩu trang, rửa tay | đầu Chặng 3 |
| 4 | Trải khăn sạch, soạn dụng cụ vô khuẩn **trong khăn** | 5 dòng dụng cụ |
| 5 | Soạn dụng cụ sạch **ngoài khăn** | 13 dòng dụng cụ |

**Dụng cụ vô khuẩn trong khăn (5 dòng):** gạc che kim (băng keo cá nhân); bơm tiêm, kim (cỡ 18–21 G); hộp gòn vô khuẩn + chai dung dịch sát khuẩn (cồn 70°) hoặc alcohol pads; bộ dây truyền máu; bình kềm sát trùng da.

**Dụng cụ sạch ngoài khăn (13 dòng):** hộp thuốc chống sốc; máy đo huyết áp + cây đo nhiệt độ; đồng hồ có kim giây; dây garrot; gối kê tay (nếu cần); giấy lót tay; bồn hạt đậu có chứa dung dịch khử khuẩn; găng tay sạch; băng keo (ít nhất 3 miếng); trụ treo; chai dung dịch sát khuẩn tay nhanh; hộp đựng vật sắt nhọn; túi đựng rác thải y tế, sinh hoạt.

### BK-2: Bảng kiểm kỹ thuật truyền máu [PDF trang 2]

Gồm **23 bước**, đánh số 1–23; bước 19 có các dòng con và một nhánh "Hoặc…". Toàn bộ nguyên văn được đưa vào bảng quy đổi ở §5.

### Các lỗi gõ trong PDF gốc nên sửa [HỎI]

| Vị trí | Đang ghi | Ghi chú |
|---|---|---|
| BK-2 bước 13 | "góc 30 – 400" | nhiều khả năng là **30–40°** |
| BK-2 bước 19 | "Ochlecber" | nhiều khả năng là **Oehlecker** (phản ứng sinh vật) |
| BK-2 bước 19 | 2 dòng "Chảy theo y lệnh khoảng 20ml máu / Chảy chậm lại 8–10 giọt/phút trong 5 phút" **lặp lại 2 lần** | cần xác nhận: cố ý lặp chu kỳ hay lỗi copy? |
| BK-2 bước 2 | "nếu đươc" | lỗi gõ |

---

## 1. Cấu trúc một lượt chơi (5 chặng)

```
CHẶNG 1 – NHẬN ĐỊNH NGƯỜI BỆNH & "5 ĐÚNG"            [KS 1]
   • Phiếu đối chiếu 5 đúng  • xác định đúng người bệnh (hỏi mở + vòng tay + hồ sơ)
   • kiểm tra phiếu truyền máu, y lệnh, túi máu       [PDF BK-1 bước 1]
   • xem ảnh kết quả xét nghiệm tại giường → xác nhận nhóm máu / phản ứng chéo [PDF BK-1 bước 2]
           │  (cổng: trả lời đủ 5 đúng + khớp nhóm máu)
           ▼
CHẶNG 2 – LẤY SINH HIỆU                               [KS 2; PDF BK-2 bước 2]
   • đo huyết áp (mini-game kỹ thuật)  • đếm mạch  • đo nhiệt độ
   • cho người bệnh tiểu tiện (nếu được)  • ghi sinh hiệu → so ngưỡng → cờ bất thường
           │  (giá trị lưu thành MỐC SO SÁNH cho bước 19)
           ▼
CHẶNG 3 – SOẠN MÂM DỤNG CỤ                            [KS 3; PDF BK-1 bước 3–5]
   • mang khẩu trang, rửa tay  • trải khăn sạch
   • kéo-thả dụng cụ vào 2 vùng: TRONG KHĂN (vô khuẩn) / NGOÀI KHĂN (sạch)
   • đủ số lượng — thiếu dụng cụ nào thì bước dùng dụng cụ đó về sau bị chặn
           │
           ▼
CHẶNG 4 – THỰC HIỆN KỸ THUẬT TRUYỀN MÁU (23 bước)     [KS 4; PDF BK-2 bước 1–23]
   • mỗi bước = một node theo đúng trình tự bảng kiểm
   • chọn hành động đúng tiếp theo + mini-game cho bước kỹ năng
   • bước 19–20: đồng hồ mô phỏng 5 phút / 15 phút, giọt/phút
           │
           ▼
CHẶNG 5 – KẾT QUẢ                                     [KS 5–6]
   • phiếu kết quả: điểm từng chặng, lỗi, điểm liệt, vi phạm vô khuẩn
   • ĐẠT / CHƯA ĐẠT / RỚT + reflection + làm lại từ checkpoint
```

**Đối chiếu 6 yêu cầu của khung sườn [KS] với bảng kiểm thật:**

| Yêu cầu [KS] | Bảng kiểm tương ứng | Ghi chú thiết kế |
|---|---|---|
| 1. Nhận định NB – 5 đúng + nhóm máu | BK-1 bước 1–2 + phần 5 đúng [KS] | 5 đúng **không có trong PDF** → cần em gửi định nghĩa |
| 2. Nhận định NB – sinh hiệu | BK-2 bước 2 (và dùng lại ở bước 19) | Đo huyết áp có mini-game kỹ thuật riêng |
| 3. Soạn dụng cụ | BK-1 bước 3–5 | Chọn ảnh, đủ số lượng, đúng vùng |
| 4. Thực hiện kỹ thuật theo bảng kiểm | BK-2 bước 1–23 | Đúng trình tự, có mồi nhử sai thứ tự |
| 5. Nguyên tắc vô khuẩn | Rải rác trong BK-1, BK-2 (bước 3, 7, 9, 11, 12, 13, 15, 17, 18, 23) | Danh sách hành vi vi phạm: §7 |
| 6. Điểm & câu điểm liệt | Toàn bộ | Mô hình điểm: §8 |

---

## 2. Chặng 1 – Nhận định người bệnh & "5 đúng"

### 2.1 Cơ chế "Phiếu đối chiếu 5 đúng" [KS 1]

- Đây là một **bảng 5 dòng** (5 ô "đúng"). Mỗi ô chỉ sáng khi người chơi:
  1. **thu được bằng chứng** từ nguồn phù hợp, và
  2. **tự xác nhận** (chọn "khớp / không khớp" hoặc trả lời câu hỏi kiểm tra).
- **[ĐX] Đối chiếu chéo:** mỗi ô "đúng" nên yêu cầu bằng chứng từ **≥ 2 nguồn khác nhau** (ví dụ: hồ sơ + túi máu; hoặc hỏi bệnh nhân + vòng tay) để học viên làm quen việc kiểm tra chéo thay vì tin một nguồn.
- **[HỎI] Chưa có nội dung 5 đúng trong PDF.** Cần em gửi: tên 5 "đúng" + nguồn cung cấp thông tin cho từng cái + cái nào là điểm liệt.

**Bảng quy đổi Chặng 1:**

| Hoạt động | Người chơi làm gì trong game | Nguồn / bằng chứng | Phản hồi khi làm sai [ĐX] | Điểm liệt [ĐX] |
|---|---|---|---|---|
| Xác định đúng người bệnh **[PDF bước 1]** | Chọn câu **hỏi mở** (tên + năm sinh), đối chiếu vòng tay và hồ sơ; chọn lời giải thích việc sắp làm | Lời bệnh nhân, vòng tay, hồ sơ | Câu hỏi dẫn dắt kiểu "Anh có phải ông A không?" → nhắc "hỏi dẫn dắt dễ gật đầu sai"; thiếu 1 trong 2 thông tin nhận dạng → chưa xác định được | Có |
| Kiểm tra phiếu truyền máu, y lệnh, túi máu **[PDF BK-1 bước 1]** | Mở 3 tài liệu, kéo các thẻ thông tin đối chiếu: họ tên, nhóm máu, mã túi, hạn dùng, thể tích, tốc độ y lệnh | Phiếu truyền máu, y lệnh, nhãn túi máu | Lệch 1 trường → cảnh báo "chưa khớp, kiểm tra lại"; người chơi phải chọn "dừng và báo" nếu lệch thật | Có |
| Xem kết quả xét nghiệm tại giường: nhóm máu / phản ứng chéo **[PDF BK-1 bước 2; KS 1]** | Xem ảnh kết quả thật (zoom được) → **click vào ô có ngưng kết / phản ứng** → chọn kết luận nhóm máu → đối chiếu với hồ sơ và nhãn túi máu | Ảnh kết quả, hồ sơ, túi máu | Chọn sai kết luận; không đối chiếu → nhắc "kết luận phải khớp cả 3 nơi" | Có |
| **5 đúng** **[KS 1]** | Điền Phiếu đối chiếu 5 đúng (5 dòng) từ bằng chứng đã thu | Hồ sơ, phiếu, túi máu, lời bệnh nhân, kết quả test | Dòng thiếu bằng chứng vẫn tối; xác nhận sai → đánh dấu lỗi | Có (đề xuất: sai 5 đúng = điểm liệt) |
| Bất thường phát hiện khi nhận định (lệch nhóm máu, thiếu thông tin…) | Hiện nút hành động an toàn: **"Dừng lại – báo bác sĩ"** [ĐX] | — | Bấm "vẫn tiếp tục truyền" khi có bất thường → lỗi nghiêm trọng | (thuộc nhóm tình huống bất thường, em bổ sung) |

### 2.2 Đọc ảnh kết quả nhóm máu – yêu cầu tương tác [KS 1]

- Ảnh do em cung cấp, hiển thị đủ lớn; có **nút zoom**; người chơi phải **tự nhìn** rồi click/chọn, game không gợi ý đáp án.
- Luồng: `mở ảnh → zoom → click ô phản ứng → chọn kết luận → so với hồ sơ + túi máu → xác nhận`.
- Nếu kết quả không khớp với hồ sơ/túi máu: đáp án đúng là **không truyền, báo lại** (hành vi an toàn).
- **[HỎI] Thuật ngữ đang lệch:** PDF ghi "**phản ứng chéo tại giường**" (cross-match), còn [KS] ghi "**test thử nhóm máu tại giường / thử nhóm máu**". Đây là 2 xét nghiệm khác nhau. Cần em chốt:
  1. Game mô phỏng **thử nhóm máu**, **phản ứng chéo**, hay **cả hai**?
  2. Ảnh kết quả thật trông thế nào (phiếu thử nhóm máu tại giường / phiếu phản ứng chéo)? Có cần chọn nhóm ABO + Rh không?

---

## 3. Chặng 2 – Lấy sinh hiệu

| Hoạt động | Tương tác trong game [ĐX] | Cạm bẫy / lỗi cần bắt | Ghi chú |
|---|---|---|---|
| **Đo huyết áp** (mini-game kỹ thuật) | Theo bảng kiểm kỹ thuật đo HA của em: chọn tư thế, quấn băng đo, xác định vị trí, bơm/xả, đọc số, ghi giá trị | Chưa có nội dung → **[HỎI] gửi bảng kiểm kỹ thuật đo HA** | Giá trị lưu vào **baseline** cho bước 19 |
| **Đếm mạch** | Bấm đếm theo nhịp mạch trong thời gian hiển thị, nhập kết quả | Đếm lệch nhịp | Lưu baseline |
| **Đo nhiệt độ** | Đặt nhiệt kế đúng vị trí, chờ (tua nhanh), đọc số, ghi | Đọc/ghi sai | Lưu baseline |
| **Cho người bệnh tiểu tiện (nếu được)** [PDF bước 2] | Hội thoại/hành động hỗ trợ (dìu, chỉ chỗ…) | Bỏ qua hoàn toàn | Đừng bỏ sót vì nằm chung bước 2 |
| **Ghi sinh hiệu & so ngưỡng** | Kéo giá trị vào bảng sinh hiệu; hệ thống so ngưỡng → hiện cờ bất thường | Không ghi giá trị đã đo | Giá trị bất thường → kích hoạt tình huống bất thường (em bổ sung sau) |

**Liên kết quan trọng:** sinh hiệu nền (Chặng 2) là **mốc so sánh** ở bước 19 (theo dõi 15 phút đầu / phản ứng sinh vật). Game phải lưu và hiển thị lại khi người chơi theo dõi ở bước 19.

---

## 4. Chặng 3 – Soạn mâm dụng cụ (BK-1)

### 4.1 Cách chơi [KS 3]

- Màn hình "mâm dụng cụ" có **3 vùng**:
  - **Trong khăn – vô khuẩn** (5 dòng dụng cụ)
  - **Ngoài khăn – sạch** (13 dòng dụng cụ)
  - **Không lấy** (kệ chứa dụng cụ không thuộc bảng kiểm / đồ nhiễu – em cung cấp ảnh)
- Người chơi **kéo-thả ảnh dụng cụ** vào đúng vùng, đủ số lượng.
- **Điều kiện trước khi soạn mâm** (đúng trình tự PDF): bước 3 *Mang khẩu trang, rửa tay* → bước 4 *Trải khăn sạch, soạn dụng cụ vô khuẩn trong khăn* → bước 5 *Soạn dụng cụ sạch ngoài khăn*.
- **[ĐX] Hệ quả chuẩn bị:** dụng cụ đã soạn sẽ được "dùng" ở các bước tương ứng phía sau. Nếu thiếu, tới bước đó game báo **"Thiếu dụng cụ: …"** → người chơi phải quay lại lấy (mất điểm bước đó hoặc mất cơ hội điểm của dụng cụ). Đây là vòng "chuẩn bị → hệ quả" giúp bảng kiểm soạn mâm có ý nghĩa.

### 4.2 Bảng quy đổi dụng cụ (nguyên văn PDF)

**A. Dụng cụ vô khuẩn trong khăn**

| # | Dụng cụ [PDF] | Số lượng / lưu ý | Dùng ở bước [ĐX] |
|---|---|---|---|
| 1 | Gạc che kim (băng keo cá nhân) | 1 | bước 17 |
| 2 | Bơm tiêm, kim (cỡ 18–21 G) | 1 bộ, kim đúng cỡ | bước 12–15 |
| 3 | Hộp gòn vô khuẩn, chai dung dịch sát khuẩn (cồn 70°) hoặc alcohol pads | 1 | bước 11 |
| 4 | Bộ dây truyền máu | 1 | bước 5–7, 15 |
| 5 | Bình kềm sát trùng da | 1 | bước 11 |

**B. Dụng cụ sạch ngoài khăn**

| # | Dụng cụ [PDF] | Số lượng / lưu ý | Dùng ở bước [ĐX] |
|---|---|---|---|
| 1 | Hộp thuốc chống sốc | 1 | xử trí phản ứng (tình huống bất thường, em bổ sung sau) |
| 2 | Máy đo huyết áp, cây đo nhiệt độ | 1 bộ | bước 2, 19 |
| 3 | Đồng hồ có kim giây | 1 | bước 19 (đếm giọt, tính phút) |
| 4 | Dây garrot | 1 | bước 10, 14 |
| 5 | Gối kê tay (nếu cần) | 1 | bước 8 |
| 6 | Giấy lót tay | 1 | bước 8 |
| 7 | Bồn hạt đậu có chứa dung dịch khử khuẩn | 1 | bước 7 |
| 8 | Găng tay sạch | 1 đôi | bước 9, 18 |
| 9 | Băng keo (ít nhất 3 miếng) | **≥ 3** | bước 17 (và cố định khác) |
| 10 | Trụ treo | 1 | bước 6 |
| 11 | Chai dung dịch sát khuẩn tay nhanh | 1 | bước 9, 23 |
| 12 | Hộp đựng vật sắt nhọn | 1 | bước 23 (và thải bỏ kim) |
| 13 | Túi đựng rác thải y tế, sinh hoạt | **[HỎI] 1 hay 2 túi?** | bước 23 |

> Cột "Dùng ở bước" là đối chiếu đề xuất để nối Chặng 3 với Chặng 4, chưa có trong PDF → em xác nhận lại.

### 4.3 Chấm điểm soạn mâm [ĐX]

| Hành vi | Kết quả |
|---|---|
| Lấy đúng dụng cụ, đúng vùng, đủ số lượng | +1 điểm / dụng cụ |
| Thiếu dụng cụ | 0 điểm + ghi "thiếu" vào phiếu + chặn bước dùng dụng cụ đó về sau |
| Lấy dụng cụ không có trong bảng kiểm (đồ nhiễu) | 0 điểm + ghi chú (có thể trừ nếu em muốn) |
| Đặt dụng cụ vô khuẩn xuống vùng sạch / ngược lại | **[HỎI]** tính là vi phạm vô khuẩn → RỚT hay chỉ trừ điểm? |
| Bỏ qua bước "Mang khẩu trang, rửa tay" | tính vào vô khuẩn (§7) |

---

## 5. Chặng 4 – Kỹ thuật truyền máu: bảng quy đổi 23 bước

### 5.1 Cơ chế "đúng trình tự"

- Mỗi bước là một **node**; người chơi chỉ được thực hiện **bước kế tiếp hợp lệ**.
- Ở đầu mỗi lượt, game đưa ra **4–6 hành động để chọn**, gồm:
  - bước kế tiếp đúng,
  - các **mồi nhử sai thứ tự** (lấy từ chính các bước khác trong bảng kiểm, ví dụ: "Buộc garrot" xuất hiện khi chưa sát khuẩn tay; "Tháo garrot" khi chưa thấy máu trở về; "Điều chỉnh giọt theo y lệnh" khi chưa làm phản ứng sinh vật/theo dõi),
  - các hành động nhiễu (không có trong bảng kiểm).
- Chọn sai → phản hồi ngắn gọn vì sao bước đó chưa/không đúng lúc → trở lại lựa chọn. Nếu là lỗi vô khuẩn/an toàn → ghi nhận theo §7–§8.
- Bước kỹ năng (đánh số ★) không chỉ chọn đáp án mà có **mini-game thao tác** ngắn (kéo-thả, căn góc, canh giọt, xoay vùng sát khuẩn…).

### 5.2 Bảng quy đổi chi tiết

| # | Bước (BK-2, nguyên văn rút gọn) | Kiểu tương tác [ĐX] | Cạm bẫy / lỗi cần bắt [ĐX] | Điểm liệt [ĐX] | Phụ thuộc / ghi chú |
|---|---|---|---|---|---|
| 1 | Chào hỏi, xác định đúng người bệnh, báo và giải thích việc sắp làm | Hội thoại ★ | Hỏi dẫn dắt; không giải thích; không đối chiếu vòng tay | **Có** | Lặp lại xác định NB (củng cố) |
| 2 | Đo huyết áp, đếm mạch, đo nhiệt độ, cho người bệnh tiểu tiện (nếu được) | 3 mini-game đo/nhập + hội thoại ★ | Đo sai kỹ thuật; bỏ tiểu tiện; quên ghi | Không (đề xuất: bỏ qua tiểu tiện không rớt) | **[HỎI]** đo sinh hiệu 1 lần hay 2 lần (Chặng 2 và bước 2)? Kết quả → baseline cho bước 19 |
| 3 | Để lộ vùng tiêm, xác định vị trí tiêm truyền (tĩnh mạch to, rõ, ít di động) | Chọn tĩnh mạch trên hình cánh tay ★ | Chọn mạch nhỏ/gần khớp/ngoằn ngoèo | Không | Mồi nhử: vị trí không phù hợp |
| 4 | Lắc đều túi máu nhẹ nhàng | Cử chỉ kéo/lắc túi máu ★ | Không lắc; lắc quá mạnh | Không | Biên độ nhẹ |
| 5 | Cắm dây truyền máu vào túi máu | Kéo-thả đầu dây vào cổng túi ★ | Chạm tay vào đầu nối | Có thể (vô khuẩn) | Dụng cụ: bộ dây truyền |
| 6 | Treo túi máu lên trụ, cho máu vào ½ hoặc 2/3 bầu đếm giọt | Kéo túi lên móc + bóp bầu đếm giọt ★ | Bóp quá đầy (>2/3) hoặc quá ít (<1/2) | Không | Dụng cụ: trụ treo |
| 7 | Đuổi khí vào bồn hạt đậu có dung dịch khử khuẩn, khóa lại, che chở đầu dây truyền an toàn | Chuỗi 3 thao tác: xả khí → khóa → che đầu dây ★ | Để đầu dây hở/chạm bề mặt ngoài | Có (vô khuẩn) | Dụng cụ: bồn hạt đậu; bước 5, 6 phải xong trước |
| 8 | Lót giấy và đặt gối kê tay dưới vùng tiêm (nếu cần) | Kéo-thả ★ | Bỏ qua (nếu cần) | Không | Dụng cụ: giấy lót, gối kê |
| 9 | Sát khuẩn tay. Mang găng sạch | 2 thao tác đúng thứ tự ★ | Mang găng trước rồi mới sát khuẩn tay | **Có** (vô khuẩn) | Dụng cụ: dung dịch sát khuẩn tay, găng |
| 10 | Buộc garrot cách nơi tiêm 10–15 cm | Kéo garrot, thước hiển thị khoảng cách ★ | Đặt quá gần (<10 cm) hoặc quá xa (>15 cm) | Không | Dụng cụ: dây garrot |
| 11 | Sát khuẩn vùng tiêm rộng 5 cm | Xoay/vuốt từ giữa ra ngoài, vùng sát khuẩn ≥ 5 cm ★ | Vùng < 5 cm; xoay ngược; chạm lại vùng đã sát khuẩn | **Có** | Dụng cụ: gòn + cồn 70°, bình kềm |
| 12 | Dùng bơm tiêm gắn kim truyền máu vào | Kéo-thả kim vào bơm tiêm ★ | Chạm thân kim | Có thể (vô khuẩn) | Dụng cụ: bơm tiêm, kim 18–21 G |
| 13 | Căng da, để mặt vát kim lên, đâm kim qua da góc 30–40°, hạ góc tiêm xuống, luồn kim vào tĩnh mạch 2/3 chiều dài kim | Mini-game căn góc (30–40°) → hạ góc → độ sâu 2/3 ★ | Góc sai; luồn nông/quá sâu; quên căng da | **Có** (đề xuất) | Cần hình cánh tay + kim minh họa |
| 14 | Lùi nòng, kiểm tra có máu, tháo garrot | Kéo nòng → quan sát máu trở về → tháo garrot ★ | Tháo garrot trước khi kiểm tra máu trở về | Không | Dụng cụ: dây garrot |
| 15 | Tháo bơm tiêm, lắp dây truyền máu vào kim an toàn | Kéo-thả dây truyền vào kim ★ | Chạm đầu nối | Có (vô khuẩn) | Dụng cụ: bộ dây truyền; thải bỏ bơm tiêm, kim an toàn |
| 16 | Mở khóa cho máu chảy vào với tốc độ chậm | Mở khóa + quan sát giọt ★ | Mở hết cỡ (nhanh) | Không | Nối tiếp bước 15 |
| 17 | Cố định đốc kim, che thân kim bằng gạc vô khuẩn (băng keo cá nhân), cố định dây truyền an toàn | Kéo gạc + băng keo vào vị trí ★ | Che hở kim; băng keo không đủ | Không | Dụng cụ: gạc che kim, băng keo ≥ 3 miếng |
| 18 | Tháo găng tay | Thao tác ★ | Quên tháo găng | Không | Dụng cụ: — |
| 19 | Làm phản ứng sinh vật (Oehlecker) **HOẶC** theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu | Đồng hồ mô phỏng: đặt tốc độ 8–10 giọt/phút trong 5 phút + 20 ml theo y lệnh (nhánh 1) hoặc quan sát tri giác, sinh hiệu, dấu hiệu bất thường trong 15 phút (nhánh 2) ★ | Bỏ qua theo dõi; bỏ lỡ dấu hiệu bất thường; không so với baseline | **Có** (an toàn) | **[HỎI]** chọn nhánh nào / có lặp chu kỳ không; sự kiện bất thường do em bổ sung |
| 20 | Điều chỉnh giọt theo y lệnh | Đặt tốc độ giọt khớp y lệnh (số giọt/phút) ★ | Sai tốc độ | Không | Cần giá trị y lệnh mẫu |
| 21 | Dặn dò người bệnh những điều cần thiết (nếu được) | Chọn nội dung dặn dò ★ | Bỏ qua; dặn dò thiếu dấu hiệu cần báo | Không | Nội dung do chuyên gia duyệt |
| 22 | Báo cho người bệnh biết việc đã xong, giúp người bệnh tiện nghi | Hội thoại + hành động ★ | Bỏ qua | Không | — |
| 23 | Thu dọn dụng cụ, rửa tay, ghi hồ sơ | Phân loại rác (vật sắc nhọn → hộp đựng vật sắt nhọn; rác y tế / sinh hoạt đúng túi) + rửa tay + điền phiếu theo dõi từ số liệu đã đo ★ | Bỏ kim sai hộp; rửa tay không đúng; ghi sai/không ghi | Có thể (đề xuất: ghi hồ sơ + vật sắc nhọn) | Dụng cụ: hộp vật sắt nhọn, túi rác; đối chiếu số liệu với baseline |

> Toàn bộ cột "Kiểu tương tác", "Cạm bẫy", "Điểm liệt" là **[ĐX]**, chờ chuyên gia chốt.

### 5.3 Bước 19 – đồng hồ mô phỏng [ĐX]

- Không bắt người chơi chờ 5–15 phút thật: có đồng hồ mô phỏng + nút tua nhanh.
- Người chơi đặt tốc độ giọt (mục tiêu 8–10 giọt/phút trong 5 phút cho nhánh Oehlecker), game đếm thời gian, số giọt, thể tích.
- Trong 15 phút đầu, có thể xảy ra **sự kiện bất thường** (em bổ sung: sốt, ớn lạnh, khó thở, ngứa, đau ngực…). Người chơi phải quan sát bệnh nhân + so sinh hiệu với baseline → chọn hành động đúng (dừng truyền, báo bác sĩ, xử trí theo y lệnh/hộp thuốc chống sốc… — nội dung do chuyên gia cung cấp).
- Đây là "chỗ cắm" cho tình huống bất thường: chỉ cần thêm bản ghi `event` trong dữ liệu, không phải sửa engine.

---

## 6. Chặng 5 – Kết quả & chấm điểm

### 6.1 Mô hình điểm [KS 6 + ĐX]

- **Điểm hành động:** mỗi mục/bước làm đúng = **+1 điểm** (có thể trọng số sau; MVP để 1).
- **Điểm liệt (critical):** một số mục được đánh dấu `critical = true`. **Sai HOẶC bỏ qua** một mục điểm liệt → kết quả **RỚT**, dù tổng điểm cao.
- **Vi phạm vô khuẩn:** bất kỳ vi phạm mức `critical` → **RỚT** (đánh rớt) + ghi rõ hành vi vi phạm.
- **Ba trạng thái kết quả:**

| Trạng thái | Điều kiện [ĐX] |
|---|---|
| **ĐẠT** | Không sai/thiếu mục điểm liệt, không vi phạm vô khuẩn, điểm ≥ ngưỡng (đề xuất 80%) |
| **CHƯA ĐẠT** | Không rớt nhưng điểm < ngưỡng |
| **RỚT** | Có ≥ 1 lỗi điểm liệt HOẶC ≥ 1 vi phạm vô khuẩn (hoặc điểm liệt do em định nghĩa) |

- **Phiếu kết quả** gồm: điểm từng chặng (nhận định / sinh hiệu / soạn mâm / kỹ thuật), danh sách lỗi, lỗi điểm liệt, vi phạm vô khuẩn, bước bị chặn vì thiếu dụng cụ, gợi ý ôn tập, 2–3 câu reflection.
- **Hai chế độ:**
  - **Luyện tập:** hiện nhãn ⚠ "điểm liệt" cạnh các mục; có gợi ý; khi rớt được quay lại từ checkpoint (đầu chặng / trước bước sai).
  - **Kiểm tra:** ẩn nhãn điểm liệt; không gợi ý; không quay lại checkpoint; tính 1 lượt. (Nếu em muốn đơn giản, MVP chỉ làm Luyện tập.)

### 6.2 Danh sách ứng viên "điểm liệt" [ĐX – chờ chuyên gia chốt]

| Mục | Lý do đề xuất |
|---|---|
| Xác định đúng người bệnh (hỏi mở + đối chiếu vòng tay/hồ sơ) | An toàn người bệnh |
| Kiểm tra phiếu truyền máu, y lệnh, túi máu + đối chiếu chéo | An toàn truyền máu |
| Xem ảnh kết quả và xác nhận nhóm máu / phản ứng chéo đúng | An toàn truyền máu |
| 5 đúng | [KS] 1 |
| Sát khuẩn tay → mang găng đúng thứ tự | Vô khuẩn |
| Sát khuẩn vùng tiêm ≥ 5 cm, đúng kỹ thuật | Vô khuẩn |
| Đâm kim đúng góc 30–40°, luồn 2/3 chiều dài kim | Kỹ thuật |
| Làm phản ứng sinh vật / theo dõi 15 phút đầu | An toàn |
| Điều chỉnh tốc độ giọt theo y lệnh | An toàn |
| Xử trí khi phát hiện bất thường (dừng truyền, báo bác sĩ…) | An toàn – nội dung bổ sung sau |
| Ghi hồ sơ đầy đủ, đúng số liệu | Hồ sơ |

> **[HỎI]** Em chốt danh sách cuối cùng + điểm từng mục + ngưỡng đạt giúp mình.

---

## 7. Nguyên tắc vô khuẩn & vi phạm [KS 5]

### 7.1 Ứng viên hành vi vi phạm [ĐX – suy ra từ các bước vô khuẩn của PDF]

| Hành vi vi phạm | Bước liên quan | Mức đề xuất |
|---|---|---|
| Không sát khuẩn tay trước khi mang găng; mang găng trước rồi mới sát khuẩn tay | bước 9 | RỚT |
| Không rửa tay / không mang khẩu trang khi soạn mâm | BK-1 bước 3 | RỚT (hoặc trừ điểm – [HỎI]) |
| Đặt dụng cụ vô khuẩn sang vùng sạch hoặc ngược lại | BK-1 bước 4–5 | [HỎI] RỚT hay trừ điểm |
| Đầu dây truyền/đầu nối chạm bề mặt ngoài, để hở khi đuổi khí | bước 7 | RỚT |
| Tay/đầu nối chạm vào thân kim | bước 5, 12, 15 | RỚT |
| Sát khuẩn vùng tiêm < 5 cm, xoay ngược, chạm lại vùng vừa sát khuẩn | bước 11 | RỚT |
| Che thân kim bằng gạc không vô khuẩn | bước 17 | RỚT |
| Không tháo găng tay đúng lúc / chạm vật không sạch khi đang mang găng | bước 9–18 | Trừ điểm hoặc RỚT – [HỎI] |

### 7.2 Cách game phản hồi khi vi phạm [ĐX]

1. Dừng thao tác, hiện phản hồi rõ: **"Vi phạm vô khuẩn: …"** + giải thích 1 câu.
2. Đánh dấu hành vi vào phiếu kết quả (kèm minh họa nhiễm khuẩn: tay/vật dụng bị đánh dấu màu).
3. Ghi nhận **RỚT** cho lượt này.
4. Cho phép **"Làm lại từ checkpoint"** (đầu bước hoặc đầu chặng) để người học sửa ngay — không bắt chơi lại toàn bộ.
5. Trong Luyện tập: có thể cho "xem giải thích đầy đủ"; trong Kiểm tra: chỉ báo vi phạm, không gợi ý.

---

## 8. Cấu trúc dữ liệu bổ sung (mở rộng từ v0.1 §10)

```json
{
  "procedureId": "truyen-mau",
  "title": "Quy trình truyền máu",
  "sourceDoc": "docs/references/BK TRUYỀN MÁU -2026.pdf",
  "phases": [
    { "id": "P1", "name": "Nhận định & 5 đúng" },
    { "id": "P2", "name": "Sinh hiệu" },
    { "id": "P3", "name": "Soạn mâm dụng cụ" },
    { "id": "P4", "name": "Kỹ thuật truyền máu" }
  ],
  "items": [
    {
      "id": "T01",
      "sourceRef": "BK-2 bước 1",
      "phase": "P4",
      "order": 1,
      "text": "Chào hỏi, xác định đúng người bệnh, báo và giải thích việc sắp làm",
      "kind": "step",
      "points": 1,
      "critical": true,
      "aseptic": "none",
      "dependsOn": [],
      "requiresTools": [],
      "interactionId": "int-step-01",
      "feedbackWrong": "…",
      "feedbackDone": "…"
    }
  ],
  "tray": {
    "zones": ["trong-khan-vo-khuan", "ngoai-khan-sach", "khong-lay"],
    "items": [
      {
        "id": "D01",
        "text": "Gạc che kim (băng keo cá nhân)",
        "zone": "trong-khan-vo-khuan",
        "minQty": 1,
        "usedAtSteps": [17],
        "image": "assets/tools/gac-che-kim.png"
      }
    ]
  },
  "vitals": { "baseline": ["bloodPressure", "pulse", "temperature"], "compareAtStep": 19 },
  "events": [],
  "scoring": {
    "pointPerItem": 1,
    "passThreshold": 0.8,
    "criticalRule": "wrong_or_skipped => ROT",
    "asepticRule": "aseptic_violation_critical => ROT"
  }
}
```

**Các trường mới so với v0.1:**

| Trường | Ý nghĩa |
|---|---|
| `phase`, `order` | Gắn mục với chặng và thứ tự trong bảng kiểm |
| `critical` | Điểm liệt [KS 6] |
| `aseptic` (`none` / `minor` / `critical`) | Mức rủi ro vô khuẩn [KS 5] |
| `dependsOn` | Các bước phải xong trước (trình tự) |
| `requiresTools` | Dụng cụ phải có trong mâm mới làm được bước này |
| `tray.*` | Dữ liệu soạn mâm: vùng, số lượng tối thiểu, ảnh, dùng ở bước nào |
| `vitals` | Sinh hiệu nền lưu lại để so sánh ở bước 19 |
| `events` | Chỗ cắm tình huống bất thường (bổ sung sau) |
| `scoring` | Luật điểm, ngưỡng đạt, điểm liệt, vô khuẩn |

---

## 9. Những điểm cần em chốt / bổ sung [HỎI]

| # | Câu hỏi | Vì sao cần |
|---|---|---|
| 1 | **5 đúng** gồm đúng những gì? Nguồn nào cung cấp bằng chứng cho từng cái? Có cái nào là điểm liệt? | Không có trong PDF |
| 2 | Mô phỏng **thử nhóm máu**, **phản ứng chéo tại giường**, hay cả hai? Ảnh kết quả thật? Cách đọc (ô ngưng kết, ABO + Rh)? | PDF ghi "phản ứng chéo tại giường"; [KS] ghi "test nhóm máu" |
| 3 | Danh sách **điểm liệt** cuối cùng + điểm mỗi mục + ngưỡng đạt? | [KS 6] |
| 4 | Danh sách **hành vi vi phạm vô khuẩn** và mức xử lý (RỚT ngay / trừ điểm)? | [KS 5] |
| 5 | **Tình huống bất thường:** sinh hiệu bất thường nào, kích hoạt lúc nào; phản ứng truyền máu (dấu hiệu, xử trí đúng, dùng hộp thuốc chống sốc)? | Em nói sẽ bổ sung |
| 6 | **Bảng kiểm kỹ thuật đo huyết áp** (các bước con để chấm mini-game)? | Mini-game đo HA cần nội dung |
| 7 | **Ảnh dụng cụ** (tên file, số lượng, đồ nhiễu) + quy ước dụng cụ "nếu cần" có tính điểm không? | [KS 3] |
| 8 | Bước 19: dùng **Oehlecker**, **theo dõi 15 phút**, hay **cả hai**? 2 dòng lặp có phải chủ ý? Y lệnh mẫu (giọt/phút, thể tích)? | PDF bước 19 |
| 9 | **Ca bệnh hư cấu:** tên, tuổi, lý do truyền, nhóm máu, túi máu, y lệnh, kết quả test (nhãn "hư cấu" rõ ràng) | Dữ liệu đầu vào |
| 10 | **Đo sinh hiệu 1 lần hay 2 lần** (Chặng 2 trước soạn mâm và bước 2 trong 23 bước)? | Tránh trùng lặp cảm giác chơi |
| 11 | Hai bảng kiểm (soạn mâm + kỹ thuật) chấm **chung một lượt** hay tách? | Ảnh hưởng cấu trúc lượt chơi |

---

## 10. Gợi ý thứ tự làm tiếp

1. Em trả lời §9 (quan trọng nhất: #1, #2, #3, #4, #5).
2. Mình hoàn thiện **JSON nội dung đầy đủ** cho bảng kiểm truyền máu (đủ 5 mục + 18 dòng dụng cụ + 23 bước + câu hỏi 5 đúng).
3. Chốt **wireframe 4 màn hình**: Phiếu 5 đúng + ảnh kết quả → Sinh hiệu → Mâm dụng cụ → 23 bước + phiếu kết quả.
4. Khi em duyệt nội dung → làm **prototype web 1 file** để chơi thử vòng đầu, rồi mới mở rộng sang bảng kiểm khác.

*— Hết v0.2 —*
