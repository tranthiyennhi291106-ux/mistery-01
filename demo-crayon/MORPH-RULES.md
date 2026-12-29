# Demo Crayon · Sổ thực hành NPSim

Mở [index.html](index.html) bằng trình duyệt. Toàn bộ phông chữ, tranh và dữ liệu nằm trong thư mục này. Có thể chạy qua `file://` hoặc máy chủ tĩnh.

## Bố cục và chuyển động

- Bìa dùng một bức tranh phủ toàn màn hình. Tiêu đề nằm trong vùng trời bên trái, điều dưỡng, giọt máu và bảng cờ nằm dưới chân núi. Hồ sơ là một cuốn sổ riêng bên phải. Khi chiều rộng còn 900 px trở xuống, sổ chuyển xuống dưới tranh và cả trang cuộn dọc.
- Nút **Bắt đầu mô phỏng** mở hồ sơ và y lệnh. Các nút 1–4 mở thẳng danh sách bước tương ứng để xem trước. Cả hai cách đều bắt đầu lượt thực hành từ chặng 1 khi bấm **Vào chặng 1**.
- Khi thêm lớp tranh chuyển động, dùng `.entity`, `data-entity` và biến `--delay` từ 0 đến 140 ms. Đặt `left`, `top`, `width` cho cả hai trạng thái. Tọa độ được tính theo `.scene`. Dùng `transform` cho hiệu ứng riêng của từng đối tượng.
- `.stage.is-open` thu tranh thành dải ngang qua `clip-path`. Hai tranh `.tall-landscape` và `.wide-landscape` đổi độ mờ và kích thước theo mép dưới. Thời gian mặc định là 700 ms với `cubic-bezier(.22,1,.36,1)`. Dải ngang cao 200 px trên máy tính và giảm trên màn hình nhỏ theo `--banner-h`.
- Mặt trời đổi màu khung cảnh, giọt máu đưa ra mẹo, mỗi lá cờ giải thích một quy tắc. Các nút này hoạt động trên bìa và trong dải ngang. Khi bật chế độ giảm chuyển động của hệ thống, giao diện đổi trạng thái ngay.
- Trong hồ sơ, **Quay lại** hoặc **Esc** đưa tiêu điểm về đúng nút đã mở. Trong lượt thực hành, **Esc** đóng hộp thoại đang mở hoặc tạm dừng ở bước hiện tại.

## Các tệp cần chỉnh

| Tệp | Nội dung |
|---|---|
| [index.html](index.html), [art/](art/) | Bìa, minh họa SVG, hồ sơ, nội dung y lệnh hư cấu |
| [crayon.css](crayon.css) | Bảng màu, chữ, hai bố cục của bìa, vị trí từng lớp tranh, hiệu ứng mở hồ sơ |
| [crayon.js](crayon.js) | Chuyển trạng thái bìa, hướng dẫn chơi, xem trước từng chặng từ dữ liệu thực tế |
| [practice.css](practice.css), [mobile.css](mobile.css) | Màn chơi, điểm, hộp thoại, bảng đối chiếu và vùng chạm trên điện thoại |
| [simulation/app.js](simulation/app.js) | Điều hướng, lưu lượt, hiển thị điểm, Sổ học tập |

Tiến độ theo tab dùng `npsim.crayon.session.v0.4`. Sổ học tập đọc tối đa 10 lượt gần nhất từ `npsim.crayon.journal.v1`. Hai khóa này độc lập với trò chơi ở thư mục gốc.

## Kiểm tra

Từ thư mục gốc, đặt `NPSIM_BROWSER` trỏ tới trình duyệt Chromium hoặc dùng môi trường kiểm thử ở [README](../README.md). Chạy `node tools/e2e_browser.mjs --crayon` để kiểm tra bìa, 4 chặng và kết quả. Dùng hồ sơ trình duyệt thử nghiệm riêng vì mỗi kịch bản sẽ đặt lại lượt và sổ của phiên bản đang kiểm tra.

Khi sửa giao diện, kiểm tra thêm ở 1280×720 và 390×844, xoay màn hình ở chặng 4 và thử mở hồ sơ bằng bàn phím. Kiểm tra cả trường hợp có cờ, quay về lấy bổ sung dụng cụ và xem lại điểm sau khi tải lại trang.
