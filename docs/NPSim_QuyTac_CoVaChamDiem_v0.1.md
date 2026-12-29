# NPSim – QUY TẮC CỜ & CHẤM ĐIỂM (khối Truyền máu) – v0.1

**Một câu:** không chấm rớt ngay tại chỗ và không trừ điểm trực tiếp — mọi lỗi được ghi bằng **cờ vàng** (lỗi trừ điểm, có 1 cơ hội sửa) hoặc **cờ đỏ** (lỗi điểm liệt, không trừ điểm), đến **cuối màn** mới quy ra điểm và xếp loại.

| Hạng mục | Nội dung |
|---|---|
| Trạng thái | v0.1 – ghi theo chỉ đạo chủ dự án ngày 25/12/2026 (R6, R8); các con số là [ĐX] **sẽ cân chỉnh khi làm game** |
| Thay thế | Cơ chế `critical → RỚT ngay` + `penalty −1` đề xuất ở `NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md` §11.3 |
| Nguồn | Chủ dự án: Q1 (25/12/2026), R5–R8 vòng 2 (25/12/2026) |
| Liên quan | `NPSim_Content_TruyenMau_v0.3.json` (`scoring`, `flagCatalog`), `NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md` §12 |

> **Nguyên tắc gốc (nguyên văn chủ dự án):** *"Thay vì chấm rớt ngay vị trí lúc đó thì cho các loại cờ. Thay vì trừ điểm hãy cắm cờ… cờ vàng tương ứng là trừ 1 điểm… Cờ đỏ: cắm cờ, không trừ điểm, cuối màn rớt; trước đó cảnh báo cờ đỏ, chỉ ra lỗi sai cụ thể."*

---

## 1. Hai loại cờ

| | 🟡 **Cờ vàng** | 🔴 **Cờ đỏ** |
|---|---|---|
| Dùng cho | Lỗi **"trừ điểm"** (sai thường, sửa được) | Lỗi **"điểm liệt"** (sai nghiêm trọng, không sửa trong lượt) |
| Khi lỗi xảy ra | Cắm cờ vàng + chỉ rõ lỗi + mở **1 cơ hội sửa** | **Cảnh báo cờ đỏ** + chỉ rõ lỗi sai cụ thể → cắm cờ đỏ |
| Người chơi sửa được? | **Có — 1 lần duy nhất** | **Không** |
| Nếu sửa | **Bỏ cờ**, quy đổi thành **−1 điểm** (ghi vào khoản trừ) | — |
| Nếu không sửa (bỏ qua / sửa sai) | **Giữ cờ đến cuối màn**; cuối màn tính **−1 điểm/cờ** | — |
| Trừ điểm? | **−1 điểm/cờ** (dù đã sửa hay chưa sửa) | **Không trừ điểm** |
| Hệ quả cuối màn | Cộng dồn vào điểm; góp phần làm tỉ lệ < 80% → RỚT | **≥ 1 cờ đỏ → RỚT** (bất kể điểm) |
| Có làm gián đoạn lượt chơi? | Không — chỉ mở cơ hội sửa | Không đẩy ra ngay — cảnh báo rồi đi tiếp đến hết màn |

**Ghi chú [ĐX]:** "trước đó cảnh báo cờ đỏ, chỉ ra lỗi sai cụ thể" được hiểu là **ngay khi lỗi xảy ra**, trước khi người chơi đi tiếp, game hiện cảnh báo nêu đúng hành vi sai (không cắm cờ im lặng). Nếu chủ dự án muốn thêm bước "xác nhận vẫn tiếp tục" trước khi cắm cờ đỏ thì thêm 1 nút ở modal cảnh báo — không đổi luật.

---

## 2. Cờ vàng – luồng xử lý

```
SV phạm lỗi "trừ điểm"
   └─► 🟡 Cắm cờ vàng + nêu lỗi cụ thể + mở 1 cơ hội sửa
         ├─► Sửa đúng ──► Bỏ cờ khỏi bảng kiểm
         │                 └─► Ghi khoản trừ −1 điểm (deduction)
         └─► Không sửa / bỏ qua / sửa sai
                           └─► Giữ cờ vàng trên bảng kiểm đến cuối màn
                                 └─► Cuối màn: −1 điểm cho cờ đó
```

- **"1 cơ hội"** nghĩa là sau khi cờ vàng xuất hiện, người chơi được thao tác sửa **một lần**: làm đúng hành động sửa → cờ biến mất, ghi −1 điểm; làm sai hoặc chọn bỏ qua → cơ hội đóng, cờ ở lại.
- Cờ vàng **đã sửa** và **chưa sửa** đều là −1 điểm; khác nhau ở chỗ: đã sửa thì hành vi được sửa trong lượt chơi và cờ không còn treo; chưa sửa thì cờ còn treo trên bảng kiểm / phiếu kết quả để người chơi thấy rõ lỗi chưa khắc phục. *(Nếu muốn cờ chưa sửa nặng hơn, ví dụ −2 điểm, chỉ cần đổi tham số `yellowFlag.unfixedDeduction` — bàn khi cân chỉnh.)*

**Danh sách lỗi cờ vàng hiện có (từ Q1):**

| Mã cờ | Hành vi | Bước |
|---|---|---|
| `Y01` | Không rửa tay trước khi giao tiếp với bệnh nhân | Bước 1 – Vệ sinh tay |
| `Y02` | Không thông báo việc sắp làm, giải thích (thiếu D/E trong AIDET) | Bước 2 – AIDET |
| `Y03` | Chỉ hỏi tuổi và chấp nhận tuổi âm (44) làm thông tin xác định | Bước 3 – Định danh |
| `Y04` | Không ghi đủ thông tin lên túi máu (thiếu trường) | Bước 6 – Ghi túi máu |

---

## 3. Cờ đỏ – luồng xử lý

```
SV phạm lỗi "điểm liệt"
   └─► ⚠ Cảnh báo cờ đỏ: nêu lỗi sai cụ thể
         └─► 🔴 Cắm cờ đỏ (không trừ điểm, không có cơ hội sửa)
               └─► Người chơi đi tiếp đến hết màn
                     └─► Cuối màn: có ≥ 1 cờ đỏ → RỚT
```

**Danh sách lỗi cờ đỏ hiện có (từ Q1 + R8):**

| Mã cờ | Hành vi | Bước |
|---|---|---|
| `R01` | Xác định sai người bệnh (chọn Trịnh Văn C theo câu dẫn dắt) | Bước 3 – Định danh |
| `R02` | Xác định sai thông tin người bệnh: không hỏi trực tiếp người bệnh (chỉ xem vòng đeo tay / hỏi người nhà) | Bước 3 – Định danh |
| `R03` | Không kiểm tra phiếu truyền máu | Bước 4 – Đối chiếu |
| `R04` | Không kiểm tra tính đúng sai của y lệnh | Bước 4 – Đối chiếu |
| `R05` | Không kiểm tra lại thông tin túi máu | Bước 5 – Kiểm tra túi máu |
| `R06` | Không kiểm tra chất lượng túi máu | Bước 5 – Kiểm tra túi máu |
| `R07` | Chọn sai kết quả test nhóm máu (câu trắc nghiệm 4 đáp án: A / B / AB / O) | Bước 7 – Đọc kết quả test |

---

## 4. Công thức điểm & xếp loại cuối màn

- **Điểm tối đa (`maxPoints`)** = tổng điểm của các mục (mặc định **1 điểm/mục** [ĐX] — sẽ cân chỉnh theo game).
- **Điểm hiện có** = `maxPoints − Σ(cờ vàng) − các khoản trừ khác` (cờ đỏ **không** trừ điểm; điểm tối thiểu 0).
- **Tỉ lệ** = `điểm hiện có / maxPoints`.
- **Xếp loại cuối màn (Chặng 5):**

| Điều kiện | Kết quả |
|---|---|
| Có **≥ 1 cờ đỏ** | 🔴 **RỚT** (bất kể điểm) |
| Không có cờ đỏ, tỉ lệ **< 80%** | 🔴 **RỚT** |
| Không có cờ đỏ, tỉ lệ **≥ 80%** | 🟢 **ĐẠT** |

- **Bỏ trạng thái "CHƯA ĐẠT"** [ĐX]: theo luật mới, dưới 80% đã là RỚT; chỉ còn **ĐẠT / RỚT**. *(Xác nhận khi cân chỉnh.)*
- **Thời điểm tính:** điểm chỉ chốt ở **cuối màn** (Chặng 5 – Kết quả). Trong lúc chơi, thanh trên chỉ hiện **điểm tạm** = `maxPoints − cờ vàng − khoản trừ`, kèm bộ đếm 🟡 và 🔴.
- **Ví dụ với Chặng 1 (8 bước × 1 điểm = 8):**

| Tình huống | Điểm | Tỉ lệ | Kết quả |
|---|---|---|---|
| Không cờ | 8/8 | 100% | ĐẠT |
| 1 cờ vàng (đã sửa hoặc chưa sửa) | 7/8 | 87,5% | ĐẠT |
| 2 cờ vàng | 6/8 | 75% | RỚT |
| 1 cờ đỏ, không cờ vàng | 8/8 | 100% | **RỚT** (do cờ đỏ) |
| 1 cờ đỏ + 1 cờ vàng | 7/8 | 87,5% | **RỚT** (do cờ đỏ) |

> **Lưu ý:** khi gộp cả 4 chặng, `maxPoints` sẽ lớn hơn nhiều (1 cờ vàng không còn quá nặng); con số 8 điểm của Chặng 1 chỉ là **tạm tính** cho M1 và sẽ cân chỉnh khi có đủ 4 chặng.

---

## 5. Hiển thị trên giao diện (đề xuất [ĐX])

| Thành phần | Nội dung |
|---|---|
| Top bar | `Điểm tạm: 7/8` · `🟡 1` · `🔴 0` (bấm vào xem danh sách cờ) |
| Thẻ cờ vàng | Nền hổ phách nhạt (`--warn-tint`), icon cờ vàng, câu lỗi cụ thể, nút **"Sửa ngay"** + dòng **"Bỏ qua – giữ cờ"**; sau khi sửa: nhãn "Đã sửa · −1 điểm" |
| Thẻ cờ đỏ | Nền đỏ nhạt (`--blood-tint`), icon cờ đỏ, câu lỗi cụ thể (không đổ lỗi chung chung), ghi chú "Cờ đỏ không trừ điểm nhưng cuối màn sẽ RỚT"; nút **"Đã hiểu – tiếp tục"** |
| Bảng kiểm bước | Bước đúng ✓ xanh · bước có cờ vàng đã sửa: ✓ xanh kèm badge "−1" · cờ vàng chưa sửa: 🟡 treo · cờ đỏ: 🔴 treo |
| Phiếu kết quả (Chặng 5) | Con dấu ĐẠT / RỚT; tỉ lệ %; bảng chia theo chặng; danh sách cờ vàng (đã sửa/chưa sửa) + cờ đỏ kèm lỗi cụ thể; reflection |

**Quy tắc màu:** cờ đỏ thuộc nhóm "đỏ chỉ dành cho máu / lỗi nghiêm trọng / RỚT" của hướng A; cờ vàng dùng hổ phách (`--warn`), không dùng đỏ cho lỗi trừ điểm.

---

## 6. Cấu trúc dữ liệu (`scoring` + `flagCatalog` trong JSON v0.3)

```json
"scoring": {
  "mode": "flags",
  "pointModel": "max-minus-flags",
  "pointPerItemDefault": 1,
  "passThreshold": 0.8,
  "yellowFlag": {
    "deduction": 1,
    "unfixedDeduction": 1,
    "retryChances": 1,
    "ifFixed": "convert-to-deduction-and-remove-flag",
    "ifNotFixed": "keep-until-end-and-deduct"
  },
  "redFlag": {
    "deduction": 0,
    "retryChances": 0,
    "warning": "specific-error-before-continue",
    "endRule": "any-red-flag => ROT"
  },
  "statuses": ["DAT", "ROT"],
  "statusRules": {
    "ROT": "≥1 cờ đỏ HOẶC tỉ lệ điểm < 0.8",
    "DAT": "không có cờ đỏ VÀ tỉ lệ điểm ≥ 0.8"
  },
  "tuning": "Các con số (điểm/mục, −1/cờ vàng, 80%, Chặng 1 = 8 điểm tạm tính) sẽ cân chỉnh khi làm game."
}
```

---

## 7. Điểm [ĐX] cần cân chỉnh / xác nhận (sẽ bàn khi làm game)

| # | Nội dung | Đang dùng [ĐX] |
|---|---|---|
| C1 | Điểm mỗi mục & tổng điểm toàn game | 1 điểm/mục; Chặng 1 = 8 điểm tạm tính |
| C2 | Cờ vàng **chưa sửa** có nặng hơn cờ vàng **đã sửa** không? | Bằng nhau: −1 điểm |
| C3 | Còn giữ trạng thái "CHƯA ĐẠT" không? | Bỏ — chỉ còn ĐẠT / RỚT; < 80% là RỚT |
| C4 | "Gộp chung phản ứng chéo vô 8": gộp vào **bước 8 – Phiếu "5 đúng"** (thẻ bằng chứng, không còn bước Nhánh B riêng) đúng ý chưa? | Hiểu theo nghĩa đen "vô 8" sau khi đánh số lại 1–8 |
| C5 | Cờ vàng ngoài 4 lỗi Q1 (cho các chặng 2–4) | Bổ sung khi làm M2–M3 |

*— Hết v0.1 —*
