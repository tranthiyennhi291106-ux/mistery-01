# Demo Crayon — Rule bố cục & chuyển động Morph (v1)

Áp dụng **chỉ cho `demo-crayon/`**. CSS (`crayon.css`) là nguồn chạy; tài liệu này là rule chốt để thêm/sửa entity không phá chuyển động.

## 1. Rule bố cục
- **Bên trái = khung cảnh + toàn bộ tiêu đề**: logo, eyebrow, `h1`, tiêu ngữ (`lead`), mặt trời, mây, núi/đồng, bảng cờ, giọt máu. Không đặt chữ tiêu đề nào bên phải.
- **Bên phải = thông tin ngắn**: kicker, 3 chip, 2 dòng tóm tắt ca, sơ đồ 4 chặng mini, nút `Bắt đầu Chặng 1`, ghi chú nhỏ.
- **Trạng thái mở** (`stage.is-open`): cảnh trái co giãn ngang thành **banner trên cùng** (cách mép 14px, cao 200px, bo 22px); panel chi tiết phủ toàn màn hình phía dưới banner (`padding-top: 214px`), cuộn bên trong.

## 2. Rule entity (đối tượng morph)
1. Mọi thứ cần "nhảy" phải có `class="entity"` + `data-entity="<tên>"`, là con trực tiếp của `.scene` (trừ mây nằm trong `.clouds` vẫn `position:absolute` theo viewport).
2. Chỉ định vị bằng `left` + `top` (+ `width` khi đổi cỡ); **không** dùng `right`/`bottom` để tránh nhảy giật khi đổi trạng thái. Đơn vị tự do (`px`, `%`, `vw`, `vh`, `calc()`), trình duyệt tự nội suy.
3. `.scene` luôn `position:absolute; inset:0` (full viewport); đóng/mở chỉ đổi `clip-path` → mọi toạ độ entity ổn định, không phụ thuộc kích thước khung đang animate.
4. Chuyển động của entity do CSS lo (`left/top/width` + `font-size` cho tiêu đề), **không** dùng JS FLIP; JS chỉ bật/tắt `stage.is-open`.

### Bảng toạ độ (desktop)
| data-entity | Đóng (bên trái) | Mở (banner) | Ghi chú |
|---|---|---|---|
| `brand` | left 28px · top 24px | left 34px · top 26px | giữ nguyên cỡ |
| `sun` | left 44vw · top 30px · w 100px | left `100vw-128px` · top 34px · w 84px | nút đổi ngày/chiều |
| `title` | left 5.4vw · top 26vh · w 46vw | left 176px · top 58px · w 48vw | `h1` 58px→28px, `lead` mờ dần |
| `mascot` | left 6.5vw · top 68vh · w 172px | left 34px · top 92px · w 116px | nút mẹo; bong bóng ẩn khi mở |
| `cloud1..3` | 8%/27%/33% · top 92/168/36px | 38%/55%/72% · top 16/70/22px | trôi bằng `transform` riêng |
| `flags` | left 41.5vw · top 69vh | left `100vw-300px` · top 78px | nút cờ vàng/đỏ |

### Cảnh nền
- `.tall-landscape` (dọc bên trái): mờ + `scaleX(.86)` khi mở.
- `.wide-landscape` (panorama banner): hiện dần, `scaleX(.55) → 1`, gốc dưới giữa.
- Vân giấy `.paper-grain` và filter sáp (`#crayon`, `#crayon-soft`) giữ cố định, không animate.

## 3. Rule thời gian & nhịp
- Token bắt buộc: `--morph-dur: 700ms`, `--morph-ease: cubic-bezier(.22,1,.36,1)`.
- Stagger theo thứ tự: brand 0 → sun 20 → mascot 30 → title 40 → cloud1 40 → flags 70 → cloud2 90 → cloud3 110ms. Entity mới thêm đặt `--delay` riêng, không vượt 140ms.
- `clip-path` của `.scene` và hình học `.info` chạy cùng 700ms cùng easing.
- Chi tiết (`detail-body`) chỉ hiện sau khi bắt đầu mở: `fade-up .5s` trễ `160ms`; đóng thì ẩn ngay để cảnh về chỗ cũ.
- Chuyển sáng/tối (mặt trời): `0.9s ease` cho `scene-dusk` + filter, không đổi vị trí entity.

## 4. Rule tương tác & trợ năng
- `#startBtn` mở (`stage.is-open`, `aria-expanded=true`), `#closeBtn` hoặc `Esc` đóng; focus trả về nút mở/đóng tương ứng.
- Nút trong cảnh (`sunBtn`, `.flag-btn`, `dropBtn`) vẫn bấm được ở cả 2 trạng thái; khi mở, mẹo giọt máu hiện bằng toast (bong bóng bị ẩn).
- `prefers-reduced-motion: reduce` → tắt toàn bộ animation/transition, đổi trạng thái tức thì.

## 5. Checklist thêm entity mới
- [ ] `class="entity"` + `data-entity` + `--delay` (0–140ms).
- [ ] Có toạ độ `left`/`top` ở cả trạng thái đóng và `.stage.is-open`.
- [ ] `z-index` nằm đúng lớp: nền 1 · mây 2 · trang trí 4–7 · mascot/flags 6–8 · tiêu đề 9 · brand 10 · viền banner 15.
- [ ] Trong vùng clip banner (cao 200px, cách mép 14px) khi mở; không đè panel chi tiết (bắt đầu y ≈ 228px).
