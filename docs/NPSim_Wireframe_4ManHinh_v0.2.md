# NPSim – Wireframe 4 màn hình (v0.2) · Bảng kiểm TRUYỀN MÁU

**Trạng thái:** bản nháp thiết kế [ĐX], đi kèm `data/NPSim_Content_TruyenMau_v0.2.json` và `docs/NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md`.
**Nguyên tắc:** mọi màn hình đọc dữ liệu từ JSON (không hard-code nội dung chuyên môn); phần nào chờ chủ dự án/chuyên gia chốt đều hiển thị placeholder có nhãn **[CHỜ DUYỆT]** và bị chặn (`blockedUntilAnswered`) — xem §8.

---

## 0. Khung chung (Shell) – áp dụng cho cả 4 màn hình

**Kích thước mục tiêu:** desktop-first 1280×720 (tối thiểu 1024×640). Sinh viên có thể dùng laptop/máy tính bảng ngang. Không làm bản mobile-only cho MVP.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  NPSim · Truyền máu            [Luyện tập ▾]     Điểm tạm: 12/18   ⚠ 2      │  ← Top bar (56px)
│  Chặng 2/5 · Sinh hiệu          ●●○○○            [Trợ giúp] [Tạm dừng]     │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│                              VÙNG NỘI DUNG MÀN HÌNH                           │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│  ⓘ Nội dung mô phỏng phục vụ học tập · Ca bệnh hư cấu · Không thay thế       │  ← Disclaimer (32px)
│    thực hành có giám sát                                                     │
└──────────────────────────────────────────────────────────────────────────────┘
```

| Thành phần | Mô tả | Dữ liệu |
|---|---|---|
| Logo + tên | "NPSim · Truyền máu" | `title` |
| Chế độ | `Luyện tập` (mặc định MVP) / `Kiểm tra` (sau MVP) | `scoring.modes` |
| Thanh tiến độ | 5 chấm chặng: P1 → P2 → P3 → P4 → Kết quả | `flow` |
| Điểm tạm | Tổng điểm hiện có / tổng điểm tối đa; có nhãn ⚠ điểm liệt | `scoring`, `items[].critical` |
| Bộ đếm cảnh báo | Số lỗi điểm liệt / vi phạm vô khuẩn đã ghi nhận | `scoring` |
| `Tạm dừng` | Mở menu: Tiếp tục · Làm lại từ đầu chặng · Thoát | — |
| `Trợ giúp` | Luyện tập: mở gợi ý cho bước hiện tại; Kiểm tra: chỉ hiện hướng dẫn thao tác | — |
| Disclaimer | Bắt buộc hiển thị mọi màn hình | `disclaimer` |

**Quy ước trạng thái hiển thị (visual states):**
- `idle` (chưa thao tác) → `hover` → `active` → `correct` (viền xanh + dấu ✓, khóa lại) → `wrong` (viền đỏ/cam + rung nhẹ + toast phản hồi từ `feedbackWrong`).
- `aseptic-violation`: phủ banner đỏ "Vi phạm vô khuẩn: …" + mô tả 1 câu, ghi nhận RỚT, hiện nút **Làm lại từ checkpoint** (chế độ Luyện tập).
- `blocked` (thiếu dụng cụ): banner vàng "Thiếu dụng cụ: …" + nút **Quay lại Chặng 3**.
- `pending-expert`: chip xám **[CHỜ DUYỆT]** cạnh nội dung placeholder.

---

## 1. Màn 1 – Phiếu 5 đúng & ảnh kết quả xét nghiệm (Chặng 1 · P1)

### 1.1 Bố cục (2 cột, tỉ lệ 55/45)

```
┌─────────────────────────────────────────┬────────────────────────────────────┐
│  PHIẾU ĐỐI CHIẾU "5 ĐÚNG"               │  BẰNG CHỨNG / TÀI LIỆU            │
│  ┌───────────────────────────────────┐  │  [Hồ sơ] [Phiếu truyền] [Y lệnh]   │
│  │ 1. Đúng người bệnh        ○ chưa  │  │  [Túi máu] [Ảnh XN tại giường]     │
│  │ 2. Đúng loại máu/chế phẩm ○ chưa  │  │  ┌──────────────────────────────┐  │
│  │ 3. Đúng liều/thể tích     ○ chưa  │  │  │  Thẻ tài liệu đang mở         │  │
│  │ 4. Đúng thời gian         ○ chưa  │  │  │  (họ tên, nhóm máu, mã túi,   │  │
│  │ 5. Đúng tốc độ/truyền     ○ chưa  │  │  │   hạn dùng, thể tích, y lệnh) │  │
│  │ (tên 5 mục là PLACEHOLDER)        │  │  │  [Đối chiếu] [Ghi bằng chứng] │  │
│  └───────────────────────────────────┘  │  └──────────────────────────────┘  │
│  [Xác nhận phiếu] (mờ khi còn ô tối)     │  ┌──────────────────────────────┐  │
│                                          │  │  ẢNH KẾT QUẢ XN (zoom được)   │  │
│  ┌───────────────────────────────────┐  │  │  [🔍+]                          │  │
│  │  Dòng 1: chưa đủ bằng chứng       │  │  │  (ảnh thật do chủ dự án cung   │  │
│  │  Dòng 2: …                        │  │  │   cấp – placeholder)           │  │
│  └───────────────────────────────────┘  │  └──────────────────────────────┘  │
└─────────────────────────────────────────┴────────────────────────────────────┘
```

### 1.2 Thành phần & luồng thao tác

| Bước | Người chơi làm gì | UI | Interaction ID | Ghi chú |
|---|---|---|---|---|
| 1 | Chọn câu hỏi mở + đối chiếu vòng tay/hồ sơ + câu giải thích | Hộp thoại với bệnh nhân (thẻ câu hỏi) | `int-p1-identify` | Hỏi dẫn dắt → toast "hỏi dẫn dắt dễ gật đầu sai" |
| 2 | Mở phiếu truyền máu, y lệnh, nhãn túi máu; kéo thẻ thông tin vào bảng đối chiếu | Bảng 6 trường: họ tên, nhóm máu, mã túi, hạn dùng, thể tích, tốc độ y lệnh | `int-p1-check-docs` | Lệch trường → cảnh báo "chưa khớp"; nếu lệch thật → chọn "Dừng – báo bác sĩ" |
| 3 | Xem ảnh XN (zoom), click ô ngưng kết, chọn kết luận nhóm máu, đối chiếu 3 nơi | Modal ảnh toàn màn hình có nút zoom + vùng click | `int-p1-lab-result` | Chưa có ảnh/loại test → chip **[CHỜ DUYỆT]** |
| 4 | Điền Phiếu 5 đúng: mỗi dòng chọn được "khớp/không khớp" + gắn bằng chứng từ ≥ 2 nguồn | Phiếu 5 dòng (bên trái) | `int-p1-five-rights` | Ô chỉ sáng khi có bằng chứng + tự xác nhận; **PLACEHOLDER** tên 5 đúng |
| 5 | Nếu phát hiện bất thường: chọn "Dừng lại – báo bác sĩ" hoặc "Vẫn tiếp tục" | Banner tình huống | `int-p1-abnormal` | Chỉ bật khi kịch bản có bất thường |
| 6 | Cổng qua chặng: đủ 5 đúng + khớp nhóm máu | Nút "Sang đo sinh hiệu →" | — | Sai 5 đúng → ghi lỗi điểm liệt (đề xuất) |

### 1.3 Trạng thái & phản hồi
- **Đúng:** dòng tương ứng trên phiếu chuyển xanh ✓, hiện nguồn bằng chứng đã dùng (2 nguồn).
- **Sai:** dòng rung + toast đỏ dùng `feedbackWrong` của item; không khóa cứng ở Luyện tập, chỉ khóa ở Kiểm tra.
- **Kẹt:** nếu ≥ 2 lần sai liên tiếp cùng một bước, ở Luyện tập hiện gợi ý 1 câu (không lộ đáp án), ở Kiểm tra không hiện gì.

### 1.4 Dữ liệu bind
`items[P1-01..P1-05]`, `interactions[int-p1-identify, int-p1-check-docs, int-p1-lab-result, int-p1-five-rights, int-p1-abnormal]`, `caseData`.

---

## 2. Màn 2 – Lấy sinh hiệu (Chặng 2 · P2)

### 2.1 Bố cục (2 cột)

```
┌─────────────────────────────────────────────┬──────────────────────────────────┐
│  KHU VỰC THAO TÁC (chiếm 60%)               │  BẢNG SINH HIỆU (40%)            │
│                                             │  ┌────────────────────────────┐  │
│   [Hình người bệnh nằm/ngồi + tay]          │  │ Huyết áp   [      ] mmHg   │  │
│   Āān tượng dụng cụ: huyết áp kế · nhiệt kế  │  │ Mạch       [      ] lần/ph  │  │
│                                             │  │ Nhiệt độ   [      ] °C     │  │
│   ┌─ Bước 1/4: Đo huyết áp ─────────────┐  │  │ Tiểu tiện  [Đã hỗ trợ /    │  │
│   │  [Mini-game kỹ thuật đo HA]          │  │  │             chưa hỏi]      │  │
│   │  (chờ bảng kiểm kỹ thuật đo HA)      │  │  ├────────────────────────────┤  │
│   └──────────────────────────────────────┘  │  │ So ngưỡng: [bình thường]   │  │
│   ┌─ Bước 2/4: Đếm mạch ────────────────┐  │  │ (ngưỡng placeholder)       │  │
│   │  [▶ Bắt đầu đếm]  nhịp đập theo đồng  │  │  ├────────────────────────────┤  │
│   │  hồ · nhập kết quả                    │  │  │ [Lưu sinh hiệu & tiếp tục] │  │
│   └──────────────────────────────────────┘  │  └────────────────────────────┘  │
│   ┌─ Bước 3/4: Đo nhiệt độ ──────────────┐  │                                  │
│   │  Chọn vị trí → đặt nhiệt kế → chờ →   │  │                                  │
│   │  đọc số → nhập                         │  │                                  │
│   └──────────────────────────────────────┘  │                                  │
│   ┌─ Bước 4/4: Hỗ trợ tiểu tiện (nếu được)┐ │                                  │
│   │  Hội thoại + hành động hỗ trợ          │ │                                  │
│   └──────────────────────────────────────┘  │                                  │
└─────────────────────────────────────────────┴──────────────────────────────────┘
```

### 2.2 Thành phần & luồng thao tác

| Bước | Người chơi làm gì | UI | Interaction ID | Ghi chú |
|---|---|---|---|---|
| 1 | Mini-game đo huyết áp: chọn tư thế → quấn băng → xác định vị trí → bơm/xả → đọc số | Stepper 5 thao tác (nội dung chờ bảng kiểm đo HA) | `int-p2-bp` | `blockedUntilAnswered`; sai kỹ thuật → nhắc + làm lại |
| 2 | Đếm mạch: bấm theo nhịp trong thời gian hiển thị → nhập kết quả | Nút đếm + đồng hồ + ô nhập | `int-p2-pulse` | Lệch nhịp/sai số → đếm lại |
| 3 | Đo nhiệt độ: chọn vị trí → đặt → tua chờ → đọc → nhập | Màn thao tác nhiệt kế | `int-p2-temp` | Sai vị trí/sai số → nhắc |
| 4 | Hỏi và hỗ trợ tiểu tiện | Hội thoại chọn câu + hành động hỗ trợ | `int-p2-void` | Tùy chọn "nếu được" – bỏ qua không rớt (đề xuất) |
| 5 | Ghi cả 3 giá trị + xác nhận tiểu tiện → so ngưỡng → lưu baseline | Bảng sinh hiệu + nút lưu | `int-p2-record` | Giá trị bất thường → cờ + kích hoạt sự kiện (chờ bổ sung) |

### 2.3 Trạng thái & phản hồi
- Mỗi chỉ số có 3 trạng thái: `chưa đo` (xám) → `đang đo` (viền xanh dương nhấp nháy nhẹ) → `đã đo` (xanh lá + giá trị).
- Sinh hiệu lưu vào `baseline` và hiển thị lại nguyên vẹn (read-only, có nút "Đo lại" nếu bất thường) ở bước 19 (Màn 4) và bước 2 (T02).
- Bảng sinh hiệu luôn hiện tóm tắt baseline sau khi lưu (sticky ở cột phải màn 4) để người chơi so sánh.

### 2.4 Dữ liệu bind
`items[P2-01..P2-05]`, `interactions[int-p2-bp, int-p2-pulse, int-p2-temp, int-p2-void, int-p2-record]`, `vitals`, `tray[D07, D08]`.

---

## 3. Màn 3 – Soạn mâm dụng cụ (Chặng 3 · P3)

### 3.1 Bố cục (3 vùng + kệ nguồn)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  Bước 1: Mang khẩu trang, rửa tay   [Đã làm? ○]                             │
├───────────────────────────────┬──────────────────────────────┬───────────────┤
│  TRONG KHĂN – VÔ KHUẨN (5)    │  NGOÀI KHĂN – SẠCH (13)      │  KHÔNG LẤY    │
│  ┌───────────┐                │  ┌───────────┐               │  (đồ nhiễu)   │
│  │ Gạc che kim│  [x]           │  │ Hộp chống  │  [x]          │               │
│  │ (băng keo) │                │  │ sốc       │               │               │
│  └───────────┘                │  └───────────┘               │               │
│  … (5 dòng, mỗi dòng là 1 ô    │  … (13 dòng)                  │               │
│     kéo-thả có số lượng)       │                               │               │
├───────────────────────────────┴──────────────────────────────┴───────────────┤
│  KỆ DỤNG CỤ (nguồn kéo-thả)                                                  │
│  [ảnh D01] [ảnh D02] [ảnh D03] … [ảnh D18] [ảnh đồ nhiễu 1..n]               │
├──────────────────────────────────────────────────────────────────────────────┤
│  Đã soạn: 16/18 dòng · Thiếu: D06, D14   [Kiểm tra mâm] → [Sang kỹ thuật →] │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Thành phần & luồng thao tác

| Bước | Người chơi làm gì | UI | Ghi chú |
|---|---|---|---|
| 0 | Mang khẩu trang, rửa tay (bắt buộc trước khi trải khăn) | Nút/step 2 thao tác | Vi phạm → ghi nhận aseptic (mức chờ chốt) |
| 1 | Kéo-thả ảnh dụng cụ từ kệ vào đúng vùng, đủ `minQty` | 2 vùng thả + 1 vùng "Không lấy" | `tray.items[]`, `tray.zones[]`, `tray.misplacePolicy` |
| 2 | Dụng cụ sai vùng: đặt vô khuẩn sang sạch hoặc ngược lại | Banner + chip **[CHỜ DUYỆT]** RỚT hay trừ điểm | Chưa chốt → chỉ cảnh báo, không phạt cho đến khi có quyết định |
| 3 | Đồ nhiễu: thả vào "Không lấy" hoặc bỏ qua | Không trừ điểm (đề xuất) | Ảnh đồ nhiễu do chủ dự án cung cấp |
| 4 | "Kiểm tra mâm": tổng kết thiếu/đủ + cảnh báo hệ quả | Danh sách 18 dòng + trạng thái | Thiếu D nào → bước dùng D đó bị chặn ở Màn 4 |
| 5 | "Sang kỹ thuật →" | Chỉ bật khi đã hoàn tất bước 0 | D10/D06 là "nếu cần"/tình huống – xem §8 |

### 3.3 Dữ liệu bind
`items[P3-01..P3-03]`, `interactions[int-p3-hygiene]`, `tray.items[D01..D18]`, `tray.zones`, `tray.misplacePolicy`.
Ảnh dụng cụ: hiện dùng đường dẫn ước lệ `assets/tools/*.png` (xem `tray.items[].image`) — cần bộ ảnh thật.

---

## 4. Màn 4 – Kỹ thuật truyền máu 23 bước (Chặng 4 · P4) + Phiếu kết quả (Chặng 5)

### 4.1 Bố cục khung (3 cột)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  Bước 9/23 · Sát khuẩn tay. Mang găng sạch            [Điểm tạm] [Trợ giúp] │
├───────────────────────────────┬──────────────────────────────┬───────────────┤
│  KHU VỰC MÔ PHỎNG 2D          │  HÀNH ĐỘNG KHẢ DỤNG (4–6)    │  PHIẾU 23 BƯỚC │
│  (phòng bệnh nhìn ngang)      │  ┌────────────────────────┐  │  ✓ 1 … 8      │
│  ┌─────────────────────────┐  │  │ A. Sát khuẩn tay       │  │  ▶ 9          │
│  │  [bệnh nhân] [tay]      │  │  │ B. Mang găng tay       │  │  ○ 10 … 23    │
│  │  [xe dụng cụ] [trụ treo]│  │  │ C. Buộc garrot         │  │               │
│  │  [túi máu] [bồn rửa]    │  │  │ D. Sát khuẩn vùng tiêm │  │  ⚠ 0 lỗi      │
│  │  (vùng tương tác sáng)  │  │  │ …                      │  │  Vô khuẩn: OK │
│  └─────────────────────────┘  │  └────────────────────────┘  │               │
│  Dụng cụ cần: D16, D13        │  [Mini-game khi chọn đúng]   │               │
│                               │  ┌────────────────────────┐  │               │
│                               │  │ Vùng gợi ý/lỗi gần nhất│  │               │
│                               │  └────────────────────────┘  │               │
└───────────────────────────────┴──────────────────────────────┴───────────────┘
```

### 4.2 Các mẫu tương tác (interaction templates) cần dựng

| Template | Bước dùng | Mô tả ngắn |
|---|---|---|
| `dialogue` | T01, T21 | Chọn câu hỏi/câu nói phù hợp (có câu dẫn dắt, câu giải thích đúng) |
| `confirm-baseline` | T02 | Hiện baseline đã đo ở Chặng 2 (read-only) + xác nhận "đã kiểm tra lại" (hoặc "đo lại" nếu bất thường) |
| `select-spot` | T03, T10 | Click vị trí trên hình cánh tay: chọn tĩnh mạch to/rõ/ít di động; garrot cách nơi tiêm 10–15 cm |
| `shake` | T04 | Kéo/lắc túi máu nhẹ (biên độ vừa; lắc mạnh → nhắc) |
| `connect` | T05, T12, T15 | Kéo đầu nối vào đúng khớp (dây–túi, kim–bơm tiêm, dây–kim); chạm thân kim/đầu nối → vi phạm vô khuẩn |
| `hang-gauge` | T06 | Kéo túi lên móc trụ + bóp bầu đếm giọt đạt ½–2/3 |
| `procedure-order` | T07, T14 | Sắp xếp/ thực hiện đúng thứ tự các thao tác con (xả khí → khóa → che đầu dây; lùi nòng → thấy máu về → tháo garrot) |
| `drag-drop` | T08, T17 | Kéo giấy lót/gối kê vào vùng tiêm; kéo gạc + băng keo cố định đốc kim, che thân kim, cố định dây |
| `hygiene-step` | T09, T18 | 2 thao tác đúng thứ tự (sát khuẩn tay → mang găng; tháo găng) |
| `swipe-circle` | T11 | Vuốt/xoay từ giữa ra ngoài, vùng sát khuẩn ≥ 5 cm |
| `angle-mini-game` | T13 | Căng da → mặt vát lên trên → góc 30–40° → hạ góc → luồn 2/3 chiều dài kim |
| `toggle-rate` | T16 | Mở khóa ở mức chậm (không mở hết cỡ) |
| `timed-monitor` | T19 | Đồng hồ mô phỏng (tua nhanh) cho nhánh Oehlecker (5 phút) hoặc theo dõi 15 phút đầu; hiện baseline để so |
| `adjust-rate` | T20 | Đặt tốc độ giọt khớp y lệnh (giá trị chờ chốt) |
| `dialogue-action` | P2-04, T22 | Hội thoại + hành động hỗ trợ/giúp tiện nghi |
| `cleanup-sequence` | T23 | Phân loại vật sắc nhọn → rác y tế/sinh hoạt → rửa tay → ghi hồ sơ |

### 4.3 Luồng một bước (chuẩn chung)

1. Top bar hiện số bước + tên bước (`items[Txx].text`).
2. Khu mô phỏng highlight đối tượng `interaction.target`; cột giữa hiện 4–6 hành động: bước kế tiếp đúng + mồi nhử sai thứ tự + hành động nhiễu (theo spec §5.1).
3. Người chơi chọn hành động:
   - **Đúng tại chỗ:** mở mini-game (nếu có) → hoàn tất → +1 điểm, đánh dấu ✓, sang bước kế.
   - **Sai thứ tự / nhiễu:** toast ngắn vì sao chưa đúng lúc; quay lại lựa chọn (không trừ điểm, trừ khi là vi phạm vô khuẩn/an toàn).
   - **Vi phạm vô khuẩn:** dừng thao tác, banner đỏ "Vi phạm vô khuẩn: …" + ghi nhận RỚT; Luyện tập cho **Làm lại checkpoint**.
   - **Thiếu dụng cụ:** banner vàng "Thiếu dụng cụ: …" + nút **Quay lại Chặng 3** (chỉ bật khi `requiresTools` chưa có trong mâm).
4. Hết bước 23 → tự động chuyển sang Chặng 5.

### 4.4 Phiếu kết quả (Chặng 5 · overlay toàn màn hình hoặc route riêng)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  KẾT QUẢ LƯỢT HỌC                                        [ĐẠT / CHƯA ĐẠT / RỚT]│
│  Tổng điểm: 30/34 (88%)   Ngưỡng đạt: 80% (placeholder)                     │
├──────────────────────────┬───────────────────────────────────────────────────┤
│  Theo chặng              │  Chi tiết lỗi                                     │
│  Nhận định  4/5          │  ⚠ Điểm liệt: T13 (đâm kim sai góc)               │
│  Sinh hiệu  4/5          │  ⚠ Vô khuẩn: T15 (chạm đầu nối)                   │
│  Soạn mâm   16/18        │  ✗ Sai thường: T20 (tốc độ giọt)                  │
│  Kỹ thuật   22/23        │  ⛔ Bước bị chặn vì thiếu dụng cụ: không          │
├──────────────────────────┴───────────────────────────────────────────────────┤
│  Gợi ý ôn tập: [liên kết tới bước sai + bảng kiểm]                           │
│  Reflection: ① Điều gì suýt gây mất an toàn cho người bệnh? ② …             │
│  [Làm lại từ checkpoint]  [Làm lại từ đầu]  [Xem bảng kiểm đầy đủ]           │
└──────────────────────────────────────────────────────────────────────────────┘
```

- Trạng thái theo `scoring.statusRules`: **RỚT** nếu có ≥ 1 lỗi điểm liệt hoặc ≥ 1 vi phạm vô khuẩn mức critical; **CHƯA ĐẠT** nếu không rớt nhưng điểm < ngưỡng; **ĐẠT** nếu còn lại.
- Nút "Làm lại từ checkpoint" chỉ hiện ở chế độ Luyện tập.
- "Xem bảng kiểm đầy đủ" mở modal liệt kê 23 bước + 18 dòng dụng cụ kèm dấu ✓/✗/⚠.

### 4.5 Dữ liệu bind
`items[T01..T23]`, `interactions[int-step-01..int-step-23]`, `phases`, `flow`, `scoring`, `vitals`, `events[]` (chỗ cắm tình huống bất thường).

---

## 5. Sơ đồ điều hướng & checkpoint

```
[Bắt đầu] → Màn 1 (P1) → Màn 2 (P2) → Màn 3 (P3) → Màn 4 (P4) → Phiếu kết quả (Chặng 5)
                     ↑ checkpoint đầu chặng │ checkpoint trước bước sai
```

- **Checkpoint = đầu mỗi chặng / trước bước sai** (Luyện tập). Lưu tạm trong bộ nhớ (MVP chưa cần tài khoản/DB).
- Điều kiện qua chặng: P1 đủ 5 đúng + khớp nhóm máu; P2 đã lưu baseline; P3 đã làm bước vệ sinh + kiểm tra mâm; P4 hoàn tất 23 bước hoặc dừng do vi phạm.
- Khi quay lại Chặng 3 để lấy dụng cụ thiếu: giữ nguyên điểm P4 đã có, chỉ mở khóa bước bị chặn.

---

## 6. Responsive & trợ năng (MVP)

| Mục | Yêu cầu |
|---|---|
| Độ phân giải | Tối ưu 1280×720; chấp nhận 1024×640 (cuộn dọc cho bảng phụ); không vỡ bố cục ở 1366×768 |
| Bàn phím | Tab tới mọi nút, Enter/Space kích hoạt; phím 1–6 chọn hành động nhanh; Esc mở Tạm dừng |
| Kéo-thả | Có phương án dự phòng click-chọn-rồi-click-đích cho người khó dùng chuột |
| Màu sắc | Không chỉ dựa vào màu: trạng thái đúng/sai kèm ✓/✗/biểu tượng + chữ |
| Cỡ chữ | Tối thiểu 16px cho nội dung, 20px cho tiêu đề bước; vùng bấm ≥ 44px |
| Âm thanh | Không bắt buộc; nếu có thì tắt được |
| Ngôn ngữ | Tiếng Việt; thuật ngữ chuyên môn giữ nguyên văn bảng kiểm |

---

## 7. Component dùng lại (gợi ý cho prototype 1 file)

| Component | Dùng ở | Ghi chú |
|---|---|---|
| `TopBar` | Tất cả | Chặng, tiến độ, điểm tạm, chế độ |
| `Toast` / `FeedbackBanner` | Tất cả | 3 loại: đúng (xanh), sai (cam), vi phạm/nguy hiểm (đỏ) |
| `ChecklistStepList` | Màn 4 | Danh sách 23 bước với trạng thái |
| `ActionTray` | Màn 4 | 4–6 thẻ hành động (đúng + mồi nhử) |
| `ToolCard` + `DropZone` | Màn 3 | Kéo-thả dụng cụ |
| `VitalsPanel` | Màn 2, Màn 4 | Hiển thị/ghi sinh hiệu |
| `ResultSheet` | Chặng 5 | Phiếu kết quả + reflection |
| `PendingChip` | Mọi nơi | Nhãn **[CHỜ DUYỆT]** cho nội dung placeholder |

---

## 8. Những chỗ giao diện đang "treo" chờ chủ dự án/chuyên gia chốt

| Khu vực | Đang chờ gì | Ảnh hưởng tới UI |
|---|---|---|
| Màn 1 – Phiếu 5 đúng | Tên 5 đúng + nguồn bằng chứng + mục nào điểm liệt | Nội dung 5 dòng phiếu đang là placeholder |
| Màn 1 – Ảnh kết quả | Ảnh thật + loại test (nhóm máu / phản ứng chéo / cả hai) + cách đọc | Vùng ảnh đang là khung chờ |
| Màn 2 – Đo HA | Bảng kiểm kỹ thuật đo HA; ngưỡng sinh hiệu; giá trị ca bệnh | Stepper đo HA đang chờ; cờ bất thường chưa bật |
| Màn 3 – Dụng cụ | Bộ ảnh 18 dụng cụ + đồ nhiễu; quy ước gối kê tay "nếu cần"; đặt sai vùng do RỚT hay trừ điểm | Kệ dụng cụ đang chờ ảnh; cảnh báo sai vùng chưa phạt |
| Màn 4 – Bước 19 | Chọn nhánh Oehlecker hay theo dõi 15 phút (hay cả hai); 2 dòng lặp có chủ ý không | Đồng hồ mô phỏng chưa chốt thời lượng/nội dung |
| Màn 4 – Bước 20 | Y lệnh mẫu (giọt/phút, thể tích); bước 20 có phải điểm liệt không | Ô đặt tốc độ đang placeholder |
| Màn 4 – Sự kiện bất thường | Danh sách sự kiện + hành động xử trí + hộp thuốc chống sốc | Khu mô phỏng chưa có kịch bản bất thường |
| Màn 4 – Bước 23 | Mẫu ghi hồ sơ; danh sách điểm liệt cuối cùng (ghi hồ sơ/vật sắc nhọn?) | Form ghi hồ sơ đang chờ |
| Toàn cục | Điểm/mục, ngưỡng đạt, chấm chung hay tách 2 bảng kiểm; chế độ Kiểm tra có làm MVP không | Chỉ số điểm tạm và phiếu kết quả dùng mặc định 1 điểm/mục, ngưỡng 80% |

---

## 9. Tiêu chí nghiệm thu wireframe (Definition of Done cho bước thiết kế)

- [ ] Chủ dự án duyệt bố cục 4 màn hình + phiếu kết quả.
- [ ] Mỗi thành phần tương tác ánh xạ được 1-1 với `items[].interactionId` trong JSON v0.2 (đã đối chiếu: 34/34 interaction, 36 item).
- [ ] Mọi placeholder chờ chốt đều có nhãn **[CHỜ DUYỆT]** và không chặn việc dựng prototype với dữ liệu mẫu.
- [ ] Có quyết định về §8 mục then chốt (5 đúng, ảnh kết quả, bước 19) trước khi làm prototype web 1 file.

*— Hết wireframe v0.2 —*
