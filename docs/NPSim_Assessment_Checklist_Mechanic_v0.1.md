# NPSim – Đặc tả cơ chế: Học qua Bảng kiểm trong bước Assessment

**Phiên bản:** v0.1 – bản nháp cơ chế (chờ bảng kiểm thật từ chủ dự án)
**Phạm vi:** chỉ bước **Assessment (Thu thập dữ kiện)** trong vòng ADPIE
**Trạng thái:** thiết kế cơ chế, chưa lập trình, chưa có nội dung chuyên môn chính thức

> Lưu ý: Mọi tên mục, nhóm và ví dụ trong tài liệu này chỉ là **chỗ giữ chỗ (placeholder)** để minh họa cơ chế.
> Nội dung chuyên môn thật sẽ lấy từ bảng kiểm do chủ dự án cung cấp và phải được chuyên gia Điều dưỡng rà soát.
> Trò chơi chỉ phục vụ học tập với ca hư cấu, không thay thế thực hành lâm sàng.

---

## 1. Tóm tắt một câu

> **Người chơi tương tác trực tiếp với bối cảnh ca bệnh 2D (hỏi, quan sát, đo, khám, đọc hồ sơ); mỗi mục trong bảng kiểm Assessment được "mở khóa" bằng chính hành động tương tác phù hợp, và bảng kiểm hiển thị chính là giao diện chơi.**

Nói cách khác: **bảng kiểm không phải tài liệu đọc kèm — nó là bàn chơi.** Học bảng kiểm = chơi cho đến khi bảng kiểm đầy.

---

## 2. Mục tiêu học tập của cơ chế

Sau khi hoàn thành phần Assessment trong game, sinh viên có thể:

1. **Nhớ được cấu trúc bảng kiểm:** gồm những nhóm dữ kiện nào và mỗi nhóm cần thu thập gì.
2. **Phân biệt cách thu thập phù hợp:** dữ kiện nào cần *hỏi*, cái nào cần *quan sát*, *đo*, *khám* hay *đọc hồ sơ*.
3. **Chủ động không bỏ sót dữ kiện:** tự kiểm tra bảng kiểm của mình và bổ sung phần còn thiếu.
4. **Nhận ra dữ kiện thu được dùng để làm gì:** kết quả Assessment là đầu vào cho bước Nursing Diagnosis.

**Không nhằm mục tiêu:** dạy quyết định lâm sàng, đào tạo thay thế thực hành có giám sát.

---

## 3. Năm nguyên tắc thiết kế

| Mã | Nguyên tắc | Diễn giải |
|---|---|---|
| P1 | **1 mục bảng kiểm = 1 tương tác được** | Mọi mục bắt buộc phải có ít nhất một hành động trong game để thu được. Không có mục nào chỉ hiện ra để đọc rồi nhớ. |
| P2 | **Bảng kiểm là giao diện chơi chính** | Không tách rời màn hình "học" và màn hình "chơi". Người chơi nhìn thấy bảng kiểm tiến triển song song với bối cảnh. |
| P3 | **Phản hồi ngay – giải thích ngắn – được làm lại** | Làm đúng: tích ô + ghi chú học tập 1 câu. Làm sai cách: gợi ý nhẹ, không trừng phạt, không khóa. |
| P4 | **Người chơi chủ động, game không tự điền** | Game không tự động tick ô. Mọi dữ kiện phải do người chơi tự tay thu thập. |
| P5 | **Nội dung tách khỏi code** | Bảng kiểm, hội thoại, phản hồi nằm trong tệp dữ liệu (JSON). Thay bảng kiểm thật = sửa dữ liệu, không sửa engine. |

---

## 4. Mô hình "Bảng kiểm sống" – 3 lớp

```
  LỚP A – BẢNG KIỂM CHUẨN (ẩn, đáp án của chuyên gia)
      │  dùng để đối chiếu và tổng kết cuối
      ▼
  LỚP B – BẢNG KIỂM HIỂN THỊ (bàn chơi: nhóm + ô + tiến độ)
      ▲  ô sáng lên + thẻ dữ kiện được thêm
      │
  LỚP C – DỮ KIỆN THU ĐƯỢC (thẻ bằng chứng: nguồn, cách thu, giá trị)
      ▲
  HÀNH ĐỘNG TƯƠNG TÁC (Hỏi / Quan sát / Đo / Khám / Đọc hồ sơ)
```

- **Lớp A – Bảng kiểm chuẩn:** danh sách đầy đủ các mục (nhóm, mục bắt buộc / tùy chọn, điều kiện tiên quyết, cách thu hợp lệ). Không hiện toàn bộ cho người chơi; dùng để chấm và tổng kết.
- **Lớp B – Bảng kiểm hiển thị:** những gì người chơi nhìn thấy ở cột phải. Gồm tên nhóm, các ô (slot) và tiến độ. Ở chế độ Hướng dẫn, ô hiện mô tả mục; ở chế độ Thử thách, ô chỉ hiện số lượng (xem §9).
- **Lớp C – Thẻ dữ kiện:** mỗi lần thu được dữ kiện, một thẻ được lưu vào "Sổ dữ kiện": *Nguồn* (bệnh nhân / người nhà / hồ sơ / môi trường) – *Cách thu* (Hỏi / Quan sát / Đo / Khám / Đọc hồ sơ) – *Giá trị* (câu trả lời, con số, mô tả phát hiện).

**Quy tắc khớp:** hành động → dữ kiện thô → đối chiếu Lớp A → nếu khớp ô nào thì ô đó sáng lên và thẻ dữ kiện được ghi vào đúng ô đó. Nếu không khớp ô nào, dữ kiện vẫn được ghi vào Sổ (tính vào "độ gọn", xem §8) và có thể là dữ kiện hữu ích ngoài bảng kiểm.

---

## 5. Vòng tương tác lõi

```
  ① CHỌN ĐỐI TƯỢNG          →  bệnh nhân / người nhà / hồ sơ / môi trường / thiết bị
           │
           ▼
  ② CHỌN HÀNH ĐỘNG          →  Hỏi / Quan sát / Đo / Khám / Đọc hồ sơ
           │
           ▼
  ③ GAME TRẢ KẾT QUẢ        →  thoại, mô tả, con số đo, hình ảnh phát hiện
           │
           ▼
  ④ ĐỐI CHIẾU BẢNG KIỂM     →  khớp ô nào? đúng cách chưa? (dựa trên Lớp A)
           │
           ▼
  ⑤ PHẢN HỒI TỨC THÌ        →  ✓ tích ô + ghi chú  |  ~ gợi ý sai cách  |  • ghi vào Sổ
           │
           ▼
  ⑥ CẬP NHẬT TIẾN ĐỘ        →  thanh tiến độ theo nhóm, gợi ý bước tiếp theo
           │
           └──► quay lại ① cho đến khi người chơi bấm "Hoàn tất thu thập"
```

**Một lượt tương tác lý tưởng kéo dài 10–30 giây.** Toàn bộ Assessment của một ca MVP ước tính 5–10 phút (sẽ chốt lại theo số mục trong bảng kiểm thật).

---

## 6. Năm loại hành động tương tác

| Hành động | Người chơi làm gì trong game 2D | Phù hợp với dạng dữ kiện | Phản hồi khi làm sai cách |
|---|---|---|---|
| **Hỏi** (bệnh nhân / người nhà) | Mở "vòng thoại", chọn câu hỏi soạn sẵn từ danh sách (câu hỏi mở, câu hỏi đóng, câu hỏi không phù hợp) | Thông tin chủ quan: cảm nhận, lý do, tiền sử, thói quen | Bệnh nhân trả lời ngắn hoặc lạc đề; hiện gợi ý "câu hỏi này chưa đi đúng hướng" |
| **Quan sát** | Di chuột/click vào các điểm nóng (hotspot) trong bối cảnh: dáng người, nét mặt, màu da, môi trường, thiết bị quanh giường | Dấu hiệu nhìn thấy được: biểu hiện bên ngoài, tư thế, vật dụng | "Không có gì bất thường ở đây" + ghi chú nhẹ; không mất lượt |
| **Đo** | Thao tác thiết bị đo mô phỏng: kẹp nhiệt kế, bơm huyết áp, đếm mạch/nhịp thở theo nhịp (mini-game ngắn) | Giá trị số: nhiệt độ, huyết áp, mạch, nhịp thở, SpO₂, cân nặng, chiều cao… | Làm sai thao tác → nhắc kỹ thuật; đo lại được ngay |
| **Khám** | Chọn vị trí trên hình người 2D + thao tác (nghe, sờ, gõ…) | Phát hiện khi khám: nghe phổi, sờ bụng, ấn điểm đau… | "Vị trí này không thu được thông tin cần tìm" + gợi ý vùng cần khám |
| **Đọc hồ sơ** | Mở hồ sơ/phiếu chỉ định/danh sách thuốc, cuộn để tìm dòng cần lấy | Dữ kiện có sẵn trên giấy tờ: thông tin hành chính, chỉ định, kết quả xét nghiệm… | Mở đúng tệp nhưng chưa bấm vào dòng cần lấy → gợi ý |

**Quy tắc quan trọng:** một ô bảng kiểm có thể chấp nhận **nhiều cách thu** (ví dụ đo mạch bằng máy hoặc đếm tay) — mục đó khai báo danh sách hành động hợp lệ; game ghi nhận cách làm và khen cách làm phù hợp. Làm bằng cách không hợp lệ thì chỉ nhận gợi ý, không tích ô.

---

## 7. Bảng kiểm hiển thị & bố cục màn hình

### 7.1 Bố cục (máy tính / laptop – ưu tiên MVP)

```
┌──────────────────────────────────────────────┬──────────────────────────┐
│  BỐI CẢNH 2D (ca bệnh hư cấu)                │  BẢNG KIỂM THU THẬP      │
│                                              │  Tiến độ: 5/12 ô         │
│   [Bệnh nhân]   [Người nhà]   [Hồ sơ]        │  ▸ Nhóm A   ✓✓✓○  3/4    │
│   [Môi trường]  [Thiết bị đo]                │  ▸ Nhóm B   ✓○○○  1/4    │
│                                              │  ▸ Nhóm C   🔒○○○ 1/4    │
│   (hover/click để chọn đối tượng)            │                          │
│                                              │  ┌────────────────────┐  │
├──────────────────────────────────────────────┤  │ ✓ Ô đã tích        │  │
│  HÀNH ĐỘNG: [Hỏi] [Quan sát] [Đo] [Khám]     │  │   (thẻ dữ kiện)    │  │
│             [Đọc hồ sơ]                      │  │ ? Ô còn trống      │  │
│                                              │  │ 🔒 Ô chưa mở khóa  │  │
├──────────────────────────────────────────────┴──┴────────────────────┘  │
│  PHẢN HỒI: "Chính xác! Đây là dữ kiện về …"  |  [Sổ dữ kiện]  [Hoàn tất]│
└──────────────────────────────────────────────────────────────────────────┘
```

- **Bối cảnh (trái, ~65%):** khung cảnh 2D, nhân vật và điểm nóng tương tác.
- **Bảng kiểm (phải, ~35%):** luôn hiển thị trong suốt bước Assessment.
- **Thanh hành động:** các nút/phím tắt tương ứng hành động hợp lệ với đối tượng đang chọn.
- **Thanh phản hồi (dưới):** thông điệp ngắn 1–2 câu; tự ẩn sau vài giây nhưng xem lại được trong Sổ.
- **Nút "Hoàn tất thu thập":** luôn bấm được; kết thúc Assessment bất cứ lúc nào → màn tổng kết.

### 7.2 Ba trạng thái của một ô bảng kiểm

| Trạng thái | Hiển thị | Ý nghĩa |
|---|---|---|
| **Chưa mở khóa** 🔒 | Xám, có biểu tượng khóa (chỉ khi có điều kiện tiên quyết) | Cần thu dữ kiện khác trước; di chuột thấy gợi ý mở khóa |
| **Đang mở** ○ | Viền nét đứt; chế độ Hướng dẫn hiện mô tả mục, chế độ Thử thách chỉ hiện số ô | Chưa thu được dữ kiện này |
| **Đã tích** ✓ | Xanh + biểu tượng ✓; bấm vào xem lại thẻ dữ kiện | Đã thu được; có thể xem nguồn, cách thu, giá trị |

### 7.3 Nguyên tắc hiển thị

- Nhóm nào cũng có **tiến độ riêng** (ví dụ 3/4) và tổng tiến độ chung.
- **Chỉ hiện ô của nhóm đã biết trước** ở chế độ Hướng dẫn; nhóm chưa "khám phá" có thể hiện dạng "Chưa rõ – còn ẩn" để kích thích tìm tòi (tùy chọn, sẽ chốt khi có bảng kiểm thật).
- Màu **không phải tín hiệu duy nhất**: luôn kèm biểu tượng và chữ.
- Cỡ chữ tối thiểu 14px, tương phản cao; hỗ trợ phím tắt bàn phím (tùy chọn cho MVP).

---

## 8. Phản hồi, chấm điểm & reflection

### 8.1 Phản hồi tức thì (sau mỗi hành động)

| Tình huống | Phản hồi của game | Hình thức |
|---|---|---|
| Đúng cách, khớp ô | Tích ô + thẻ dữ kiện + **ghi chú học tập 1 câu** (vì sao dữ kiện này quan trọng / nên ghi thế nào) | Âm thanh "tick" nhẹ, hiệu ứng sáng ô, dòng chữ xanh |
| Sai cách (đúng đối tượng, chưa đúng hành động) | Gợi ý hướng đúng, không tiết lộ đáp án ngay: "Dữ kiện này em cần **hỏi** bệnh nhân cảm giác thế nào" | Dòng chữ vàng, không mất gì |
| Đối tượng/vùng không liên quan | "Ở đây không có thông tin cần thu thập." Dữ kiện vẫn vào Sổ, tính vào độ gọn | Dòng chữ xám |
| Câu hỏi/khám không phù hợp (nhạy cảm, vượt phạm vi) | Bệnh nhân mô phỏng phản ứng tự nhiên + ghi chú giao tiếp | Dòng chữ xám, không trừng phạt |

### 8.2 Màn tổng kết cuối Assessment ("Phiếu thu thập của em")

Bấm "Hoàn tất thu thập" → hiện phiếu tổng kết gồm:

1. **Độ phủ:** số ô bắt buộc đã tích / tổng số ô bắt buộc (chỉ tiêu chính).
2. **Độ chính xác phương pháp:** số hành động thu đúng cách / tổng hành động có chủ đích.
3. **Độ gọn:** số dữ kiện khớp bảng kiểm / tổng số dữ kiện đã thu (khuyến khích thu thập có mục tiêu thay vì bấm tràn lan).
4. **Danh sách ô bỏ sót** (nếu có): tên mục + gợi ý "tìm ở đâu, bằng cách nào" (không hiện đáp án giá trị).
5. **Hai nút:** `Quay lại bổ sung` (quay về bối cảnh, giữ nguyên những gì đã tích) và `Chơi lại từ đầu`.
6. **Reflection:** 2–3 câu hỏi ngắn, trả lời tự luận 1–2 câu:
   - "Dữ kiện nào em bỏ sót và vì sao?"
   - "Em sẽ thay đổi cách thu thập gì ở lượt sau?"
   - "Dữ kiện nào là quan trọng nhất với ca này? Vì sao?"
   → Lưu vào **Sổ học tập** của người chơi cùng phiếu tổng kết.

**Mốc đạt (MVP):** tích đủ 100% ô bắt buộc → phiếu hiện nhãn "Hoàn thành". Chưa đủ → khuyến khích "Quay lại bổ sung".

**Nguyên tắc chấm điểm:** không xếp hạng, không so sánh giữa sinh viên, không có bảng điểm công khai. Các chỉ số chỉ để người học tự theo dõi tiến bộ và để giảng viên/nghiên cứu xem (nếu có đồng thuận). Đây là công cụ học tập, không phải kỳ thi.

### 8.3 Bàn giao sang bước Nursing Diagnosis (để sau)

Sổ dữ kiện của bước Assessment (các thẻ đã tích + các thẻ "ngoài bảng kiểm") chính là **đầu vào** cho bước Nursing Diagnosis. Vì vậy cấu trúc dữ liệu thẻ cần được thiết kế ngay từ bây giờ để dùng lại được.

---

## 9. Luật chơi & ràng buộc chi tiết

| Mã | Luật | Ghi chú |
|---|---|---|
| R1 | **Không giới hạn thời gian** ở chế độ Hướng dẫn | Chế độ Thử thách (sau này) mới có đồng hồ mềm |
| R2 | **Không giới hạn số lần thử** | Sai chỉ nhận gợi ý |
| R3 | **Khám phá tự do theo nhóm**, trừ ô có điều kiện tiên quyết | Ô có tiên quyết hiện 🔒 + gợi ý khi rê chuột |
| R4 | **Gợi ý tăng dần khi bí:** sau 3 lượt hành động không tích được ô nào → gợi ý cấp 1 (nhóm còn thiếu) → cấp 2 (vị trí/đối tượng) → cấp 3 (hành động) | Có nút "Gợi ý" chủ động; ghi nhận số gợi ý đã dùng vào phiếu tổng kết (không trừ điểm) |
| R5 | **Có thể kết thúc Assessment bất cứ lúc nào** | Không bị ép thu đủ mới được đi tiếp |
| R6 | **Hành động ngoài bảng kiểm không bị cấm** | Vẫn phản hồi, vẫn ghi Sổ, tính vào độ gọn |
| R7 | **Mỗi ô chỉ tích một lần**; làm lại một hành động đã làm chỉ phát lại kết quả, không tạo thẻ trùng | Tránh "cày" độ gọn |
| R8 | **Không có yếu tố gây hại cho "bệnh nhân" trong phần Assessment** | Hành động sai chỉ mất cơ hội học, không tạo hậu quả lâm sàng; ca mức rủi ro thấp |

**Hai chế độ hiển thị (cùng nội dung, khác mức trợ giúp):**

| | Chế độ Hướng dẫn (mặc định MVP) | Chế độ Thử thách (sau MVP) |
|---|---|---|
| Ô bảng kiểm | Hiện mô tả từng mục | Chỉ hiện tên nhóm + số ô |
| Gợi ý | Nút "Gợi ý" + gợi ý tự động sau 3 lượt bí | Chỉ gợi ý khi bấm nút, nội dung ngắn hơn |
| Thời gian | Không giới hạn | Đồng hồ mềm (hiển thị, không ép dừng) |
| Mục tiêu | Học cấu trúc bảng kiểm | Tự nhớ và tự thu thập |

---

## 10. Cấu trúc dữ liệu để thay bảng kiểm thật (JSON)

Toàn bộ nội dung là dữ liệu, không nằm trong code. Dưới đây là **lược đồ tối thiểu** cho MVP:

```json
{
  "caseId": "case-demo-01",
  "title": "Ca minh họa (hư cấu) – sẽ thay bằng ca thật",
  "disclaimer": "Tình huống hư cấu, chỉ dùng cho học tập.",
  "scene": {
    "targets": [
      { "id": "patient",  "label": "Bệnh nhân",     "actions": ["ask", "observe", "measure", "examine"] },
      { "id": "family",   "label": "Người nhà",     "actions": ["ask"], "optional": true },
      { "id": "chart",    "label": "Hồ sơ bệnh án", "actions": ["chart"] },
      { "id": "env",      "label": "Môi trường",    "actions": ["observe"] }
    ]
  },
  "checklist": [
    {
      "groupId": "G1",
      "groupLabel": "Tên nhóm minh họa 1",
      "items": [
        {
          "id": "I1",
          "label": "Tên mục minh họa 1.1",
          "required": true,
          "prerequisites": [],
          "accepts": [
            { "action": "ask", "target": "patient", "interactionId": "ask-01", "methodLabel": "Hỏi bệnh nhân" }
          ],
          "guidedPrompt": "Mô tả mục hiện trong chế độ Hướng dẫn",
          "feedbackCorrect": "Ghi chú học tập 1 câu khi tích ô",
          "feedbackMissed": "Gợi ý khi bỏ sót ở màn tổng kết"
        }
      ]
    }
  ],
  "interactions": [
    {
      "id": "ask-01",
      "action": "ask",
      "target": "patient",
      "prerequisites": [],
      "label": "Câu hỏi người chơi chọn (hiện trong vòng thoại)",
      "response": "Câu trả lời / mô tả / con số hiển thị",
      "dataCard": { "source": "Bệnh nhân", "method": "Hỏi", "value": "Giá trị dữ kiện thu được" },
      "fills": ["I1"]
    }
  ]
}
```

**Giải thích các trường quan trọng:**

| Trường | Ý nghĩa |
|---|---|
| `required` | `true` = mục bắt buộc (tính vào độ phủ); `false` = mục tùy chọn / nâng cao |
| `prerequisites` | Danh sách `interactionId` hoặc `itemId` phải xong trước khi hành động/ô này dùng được |
| `accepts` | Danh sách cách thu hợp lệ cho ô này (hành động + đối tượng + tương tác cụ thể) |
| `fills` | Các ô mà một tương tác sẽ tích khi thực hiện (thường 1 ô; có thể 0 = dữ kiện ngoài bảng kiểm) |
| `dataCard` | Thẻ dữ kiện hiển thị trong Sổ (nguồn, cách thu, giá trị) |
| `guidedPrompt` / `feedbackCorrect` / `feedbackMissed` | Nội dung sư phạm cho 3 thời điểm: đang làm, làm đúng, bỏ sót |

> Khi có bảng kiểm thật, mình sẽ điền đầy đủ JSON này (hoặc bảng tương đương) và ghi rõ mục nào cần chuyên gia điều dưỡng duyệt.

---

## 11. Quy trình đưa bảng kiểm thật vào game (authoring pipeline)

```
Bảng kiểm thật (em gửi)
   │
   ▼  ① Phân loại từng mục: nhóm, bắt buộc?, dạng dữ liệu, cách thu, nguồn, tiên quyết
Bảng quy đổi (Mục bảng kiểm → Tương tác trong game)
   │
   ▼  ② Đánh dấu mục nào KHÔNG quy đổi được thành tương tác → bàn với chuyên gia
   │
   ▼  ③ Dựng bối cảnh + hội thoại + hành động phủ 100% mục bắt buộc
   │
   ▼  ④ Chuyên gia điều dưỡng duyệt nội dung và phản hồi sư phạm
   │
   ▼  ⑤ Playtest thử với 3–5 sinh viên: thời gian, chỗ kẹt, mục bị bỏ sót nhiều
   │
   ▼  ⑥ Chỉnh sửa → chốt bản MVP của bước Assessment
```

### Mẫu "Bảng quy đổi" (sẽ điền khi có bảng kiểm thật)

| # | Mục trong bảng kiểm | Nhóm | Bắt buộc? | Dữ kiện thu được | Hành động hợp lệ | Đối tượng / Nơi tìm | Tiên quyết | Ghi chú sư phạm | Ghi chú kỹ thuật |
|---|---|---|---|---|---|---|---|---|---|
| 1 | *(chờ điền)* | | | | Hỏi / Quan sát / Đo / Khám / Đọc hồ sơ | | | | |
| 2 | | | | | | | | | |

**Tiêu chí "quy đổi được":** một mục quy đổi được khi tồn tại ít nhất một hành động trong 5 loại ở §6 mà khi thực hiện trong bối cảnh 2D sẽ tạo ra đúng dữ kiện đó. Nếu không → ghi "không quy đổi được" kèm lý do để chuyên gia quyết định (bỏ khỏi game, gộp mục, hay đổi cách dạy).

---

## 12. Phạm vi MVP & những gì để sau

**Trong MVP (bước Assessment):**
- 1 ca bệnh hư cấu, mức rủi ro thấp
- 1 bảng kiểm thật duy nhất (do chủ dự án cung cấp)
- 5 loại hành động: Hỏi, Quan sát, Đo, Khám, Đọc hồ sơ (loại nào không cần thì lược bỏ)
- Chế độ Hướng dẫn
- Sổ dữ kiện, phản hồi tức thì, phiếu tổng kết, reflection, chơi lại / bổ sung
- Chạy trên trình duyệt máy tính (màn hình ngang)

**Để sau (không làm trong đợt này):**
- Chế độ Thử thách, đồng hồ mềm, xếp hạng
- Nhiều ca bệnh, ngân hàng câu hỏi mở
- Di động / màn hình dọc
- Âm thanh – nhạc nền hoàn chỉnh (chỉ cần hiệu ứng tối giản)
- Kết nối đầy đủ sang Nursing Diagnosis, Planning, Implementation, Evaluation
- Phần nghiên cứu khoa học, đánh giá usability, pre/post-test (làm sau theo khung tổng thể)

---

## 13. Những câu cần em xác nhận khi gửi bảng kiểm thật

1. Bảng kiểm gốc ở định dạng nào (Word / Excel / ảnh chụp / chữ), đã chia nhóm sẵn chưa?
2. Ngôn ngữ hiển thị trong game: tiếng Việt, tiếng Anh, hay song ngữ?
3. Mục nào là **bắt buộc**, mục nào **tùy chọn / nâng cao**?
4. Ca bệnh hư cấu dự kiến là gì (tuổi, lý do vào viện, bối cảnh khám) và có người nhà đi cùng không?
5. Người chơi có sẵn sàng trả lời câu hỏi mở hay chỉ chọn câu hỏi soạn sẵn (MVP đề xuất: soạn sẵn)?
6. Thời lượng mong muốn cho một lượt Assessment (đề xuất: 5–10 phút)?
7. Có sẵn tiêu chí đánh giá / thang điểm nào từ phía nhà trường không, hay mình tự thiết kế phiếu tổng kết?
8. Ai là người duyệt chuyên môn (giảng viên Điều dưỡng) để đưa vào bước ④?

---

## 14. Việc tiếp theo

1. **Em gửi bảng kiểm Assessment thật** (và câu trả lời cho §13 nếu có).
2. Mình điền **Bảng quy đổi** (§11) cho từng mục và đánh dấu mục nào chưa quy đổi được.
3. Mình viết **JSON nội dung** theo lược đồ §10 + mô tả ngắn bối cảnh 2D (đối tượng, điểm nóng, vòng thoại).
4. Khi em duyệt nội dung → mới bàn tới việc làm prototype web chơi thử.

*— Hết v0.1 —*
