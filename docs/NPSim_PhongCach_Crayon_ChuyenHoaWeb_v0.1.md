# NPSim — Phong cách Crayon chuyển hóa thành chất liệu web (v0.1)

> Nguồn tham chiếu: Lemo-Opuscar (`C:\Users\gia bao\lemo-opuscar`), thư mục `styles/`
> - `crayon-book/STYLE.md` — **Crayon Picture Book**: trang sách giấy được vẽ trực tiếp bằng bút sáp, có lớp watercolor.
> - `crayon-world/STYLE.md` — **Crayon World 3D**: thế giới 3D thật được vẽ lại bằng bút sáp mỗi 1/12 giây.
>
> Ghi chú: không có style tên "crayyone"; đây là 2 style crayon duy nhất trong thư viện.
> License: tài liệu (STYLE.md/DEMO.md) CC BY-NC 4.0, code demo MIT. Ghi credit tác giả nếu dùng lại kỹ thuật/code:
> *Lemo-Opuscar by Lemomo (LemoLab)*; **Crayon World 3D** by 2nd1st.

## 1. Chọn style nào cho web NPSim?

| | Crayon Picture Book | Crayon World 3D |
|---|---|---|
| Bản chất | 1 trang giấy phẳng được vẽ dần; camera trượt trên giấy | Thế giới 3D, camera đi bên trong, mỗi khung hình vẽ lại bằng sáp |
| Chất liệu web phù hợp | **Nền, thẻ, minh họa, khung cảnh tĩnh/động nhẹ** | Hero có chiều sâu parallax / cảnh 3D tương tác |
| Chi phí | Thấp–trung bình (SVG/Canvas/WebP tĩnh + animation nhẹ) | Cao (WebGL2 + render 3D + trace vùng + canvas sáp) |
| Độ đọc chữ | Tốt nếu chữ chính dùng font thường, sáp chỉ làm điểm nhấn | Dễ rối; hợp cảnh nền, không hợp khối nội dung |
| Khuyến nghị NPSim | **Chính** — dùng làm chất liệu giao diện game | Phụ — chỉ dùng nếu sau này làm màn hình mở đầu 3D |

## 2. Cách tái tạo khung cảnh (Crayon Picture Book)

**Quy trình vật lý — không phải filter lên vector:**
1. **Giấy**: nền trắng ngà ấm `#f4efe3`, vân giấy (tooth) 3 octave nhiễu + sợi ngang, cố định theo trang giấy (không đứng yên theo màn hình), emboss nhẹ, vignette ấm.
2. **Độ bám của sáp**: mỗi lớp sáp là canvas RGB = màu, A = lực nhấn; sáp chỉ dính ở đỉnh vân giấy (`tooth > 1 − k×pressure`). Nhấn nhẹ → lấm tấm; nhấn mạnh → gần đặc, hơi sẫm.
3. **Nét**: dải nét có lắc tay nhẹ (1–2 px), độ rộng ±15%, đầu thuôn, có 1–2 vệt sáng mảnh. Nhân vật/công trình nét đậm; đồ vật tinh tế nét mảnh hơn.
4. **Tô màu**: hatch zig-zag qua lại, để hở khoảng trắng, **chờm ra ngoài viền vài px**; vùng lớn thêm lớp cross-hatch nhạt.
5. **Watercolor** (tùy chọn, tối đa 1 màu): lớp density nhân lên trang; pigment đọng mép, nhiễu hạt, bị sáp đẩy ra (`×(1 − 0.9×wax)`). Không tô lên nhân vật.
6. **Occlusion kiểu trẻ con**: nhân vật "giữ giấy trắng" phía sau — knock-out trả giấy về trắng rồi tô quanh, không vẽ chồng.
7. **Nhân vật**: đầu tròn (~2,5 đầu cao), mắt chấm có chấm sáng sáp trắng, má hồng, tay chân ống, găng tay bao; góc nhìn trẻ con (nhà mặt hồi + tường nghiêng, người to hơn cửa).

**Màu**: hộp khoảng 12 cây sáp, viền bằng 1 màu tối duy nhất (chàm/nâu đỏ/mận), **không bao giờ dùng đen**; đậm nhạt đến từ lực nhấn + lớp dark-side, không thêm màu. Giấy trắng là màu của vật trắng (mây, tường trắng) — chỉ viền. Một màu accent duy nhất mang ý nghĩa câu chuyện.

**Chữ**: font viết tay (Patrick Hand / Gaegu) trong màu viền, đặt trên mảng giấy trắng chừa sẵn (knock-out), không đặt trong hộp/viền. Chữ chính của web vẫn nên là font sans hiện tại để đọc lâu.

**Chuyển động**:
- Nét/vẽ/tô/nhân vật bước **12 fps**; camera và viền wash 24 fps.
- **Boil**: mỗi nét rung lại <1 px mỗi 2 frame (nhân vật full, nền ~0.6, tô nền đứng yên). Vào lúc tĩnh có thể giảm một nửa.
- Vẽ dần: nét hiện dọc theo chiều dài 0.4–0.9 s; tô từng hàng; chữ từng ký tự.
- Hành động = tô màu (quàng chăn = tô chăn; đêm xuống = wash phủ).
- Camera: khóa toàn trang, đẩy tới nhân vật, lia theo ánh nhìn, bám nét vẽ, lia ngang trang, lật trang; không dùng dissolve.

**Mẹo chống lỗi**: hở trắng giữa các dải wash → chồng mép; vân giấy phải neo vào trang; nền không boil; không dùng grain ffmpeg.

## 3. Cách biến hóa thành chất liệu web (không cần render video)

1. **Texture nền giấy**: 1 SVG filter (`feTurbulence` + `feDiffuseLighting` kiểu emboss) hoặc 1 tile WebP 256×256 nền `#f4efe3`; đặt `background-attachment` theo khung nội dung, vignette CSS bằng `radial-gradient`.
2. **Khung/thẻ sáp**: SVG tĩnh viền nét run tay (path đã wobble sẵn), màu viền chàm `#3b3560`, các mảng tô hatch SVG `<pattern>` chờm viền; giữ chữ là HTML thường phía trên.
3. **Minh họa cảnh**: dựng cảnh bằng shape cơ bản rồi "vẽ lại" bằng thuật toán nét sáp (tham khảo `demo/crayon.js`: line/fill/text; `demo/gl.js`: paper/wax/knockout/wash). Xem `styles/crayon-book/poster.jpg` và `demo/` để biết code mẫu.
4. **Hộp màu NPSim gợi ý** (điều chỉnh theo token hiện có): viền chàm, giấy kem `#f4efe3`, đỏ máu `#c8452f` làm accent truyền máu, xanh dương nhạt, vàng nhạt, xám nâu; không dùng đen thuần.
5. **Chuyển động web**: chỉ boil ở hình minh họa/icon bằng CSS/JS đổi 2–3 frame SVG mỗi ~166ms; tắt khi `prefers-reduced-motion`; không boil vùng chữ.
6. **Hiệu năng**: ưu tiên SVG/WebP tĩnh cho màn hình game; nếu cần vẽ động dùng Canvas2D 12 fps với kích thước giới hạn; WebGL2 chỉ khi thực sự cần 3D (crayon-world).
7. **UI game giữ nguyên hành vi**: chỉ thay lớp CSS/skin (xem `app/editor.js` và `design/tokens.css`); không đụng `data-action`, `data-id`, `f-*` để test khỏi vỡ.

## 4. Việc cần làm tiếp (đề xuất)

- Tạo bộ vật liệu: `assets/crayon/paper-tile.webp`, `crayon-frame.svg`, `crayon-icon-*.svg`, `tokens-crayon.css`.
- Áp thử skin crayon cho màn hình briefing (`index.html`) trước, đối chiếu 1280×720.
- Chụp/so ảnh trước–sau, kiểm tra chữ đủ tương phản (WCAG AA), tắt được hiệu ứng chuyển động.
- Ghi credit vào README chân trang khi phát hành bản dùng phong cách này.
