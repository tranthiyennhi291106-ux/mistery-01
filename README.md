<img src="assets/icon.svg" width="72" height="72" alt="Biểu tượng NPSim: bảng kiểm y tế và trái tim">

# Mistery:01 — NPSim (Nursing Process Simulator)

Trò chơi mô phỏng Quy trình Điều dưỡng trên web (2D, desktop-first), dùng **Bảng kiểm Truyền máu 2026** làm giao diện chơi. Repo chứa tài liệu thiết kế cơ chế, luồng chơi, wireframe và dữ liệu nội dung cho phiên bản truyền máu.

> Game chỉ phục vụ học tập với ca hư cấu; không thay thế thực hành lâm sàng có giám sát.

## Cấu trúc repo

```text
mistery-01/
├─ docs/                                      # Tài liệu thiết kế & đặc tả (đọc trước)
│  ├─ NPSim_Project_Master_Outline.docx       # Khung tổng thể dự án
│  ├─ NPSim_Assessment_Checklist_Mechanic_v0.1.md
│  ├─ NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md
│  ├─ NPSim_QuyTrinh_TruyenMau_Game_v0.3.md
│  ├─ NPSim_Wireframe_4ManHinh_v0.2.md
│  ├─ NPSim_BK_TruyenMau_Flow_v0.3.svg       # Sơ đồ phân nhánh 5 chặng (sinh tự động)
│  └─ references/BK TRUYỀN MÁU -2026.pdf     # Bảng kiểm gốc (nguồn chuyên môn)
├─ data/
│  └─ NPSim_Content_TruyenMau_v0.2.json      # Nội dung chơi dạng JSON (nháp v0.2)
├─ tools/                                     # Script sinh sơ đồ SVG
├─ assets/icon.svg
└─ README.md
```

## Bảng tra nhanh

| Tệp | Vai trò | Phiên bản | Trạng thái |
|---|---|---|---|
| [`docs/NPSim_Project_Master_Outline.docx`](docs/NPSim_Project_Master_Outline.docx) | Khung tổng thể dự án (nghiên cứu, thiết kế, phát triển, đánh giá) | — | Định hướng ban đầu |
| [`docs/NPSim_Assessment_Checklist_Mechanic_v0.1.md`](docs/NPSim_Assessment_Checklist_Mechanic_v0.1.md) | Cơ chế "Bảng kiểm sống" ở bước Assessment (ADPIE) | v0.1 | Nháp cơ chế (placeholder) |
| [`docs/NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md`](docs/NPSim_BK_TruyenMau_Checklist_Mechanic_v0.2.md) | Cơ chế học qua Bảng kiểm Truyền máu | v0.2 | Nháp, chờ chuyên gia chốt |
| [`docs/NPSim_QuyTrinh_TruyenMau_Game_v0.3.md`](docs/NPSim_QuyTrinh_TruyenMau_Game_v0.3.md) | Luồng chơi đầy đủ 5 chặng của quy trình truyền máu | v0.3 | Bản thiết kế chính |
| [`docs/NPSim_Wireframe_4ManHinh_v0.2.md`](docs/NPSim_Wireframe_4ManHinh_v0.2.md) | Wireframe 4 màn hình | v0.2 | Nháp thiết kế |
| [`data/NPSim_Content_TruyenMau_v0.2.json`](data/NPSim_Content_TruyenMau_v0.2.json) | Nội dung chơi dạng JSON | v0.2 | Nháp (chưa đồng bộ v0.3) |
| [`docs/NPSim_BK_TruyenMau_Flow_v0.3.svg`](docs/NPSim_BK_TruyenMau_Flow_v0.3.svg) | Sơ đồ phân nhánh 5 chặng (sửa trực tiếp được thẻ `<text>`) | v0.3 | Sinh tự động |
| [`docs/references/BK TRUYỀN MÁU -2026.pdf`](docs/references/BK%20TRUY%E1%BB%80N%20M%C3%81U%20-2026.pdf) | Bảng kiểm gốc 2026 (2 trang) | 2026 | Nguồn chuyên môn |

## Quy ước nhãn

- **[PDF]** trích từ bảng kiểm gốc · **[BVHV]** theo hướng dẫn BV Hùng Vương · **[KS]** khung sườn chủ dự án
- **[ĐX]** đề xuất của người thiết kế, chờ chuyên gia chốt · **[HỎI]** cần chủ dự án xác nhận · **[CHỜ]** chờ ảnh/nội dung

## Sinh lại sơ đồ SVG

```bash
node tools/gen_truyenmau_flow_svg.mjs
# hoặc ghi ra đường dẫn khác:
node tools/gen_truyenmau_flow_svg.mjs path/to/out.svg
```

Sửa chữ trong sơ đồ: sửa `tools/content_a.mjs` / `tools/content_b.mjs` rồi chạy lại, hoặc mở `docs/NPSim_BK_TruyenMau_Flow_v0.3.svg` sửa trực tiếp trong thẻ `<text>`.
