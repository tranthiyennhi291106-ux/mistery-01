// Nội dung Chặng 3, 4, 5 – Quy trình truyền máu (NPSim v0.3)

export const colsB = [
  {
    id: "p3", w: 520, color: "#d97706", dark: "#92400e", tint: "#fffbeb", light: "#fcd34d",
    header: "CHẶNG 3 · SOẠN MÂM DỤNG CỤ (BK soạn mâm)",
    cards: [
      {
        id: "p3-c1",
        title: "3.1 · THỨ TỰ SOẠN (BK soạn mâm – bước 3–5)",
        items: [
          { t: "p", text: "Bước 3: Mang khẩu trang, rửa tay" },
          { t: "p", text: "Bước 4: Trải khăn sạch, soạn dụng cụ vô khuẩn TRONG KHĂN" },
          { t: "p", text: "Bước 5: Soạn dụng cụ sạch NGOÀI KHĂN" },
          { t: "p", text: "Kiểm tra lần 2: đối chiếu phiếu truyền máu – y lệnh – túi máu" },
        ],
      },
      {
        id: "p3-c2",
        title: "3.2 · TRONG KHĂN – VÔ KHUẨN (5 dòng)",
        badge: { text: "VÔ KHUẨN", bg: "#dcfce7", fg: "#166534" },
        items: [
          { t: "p", text: "1. Gạc che kim (băng keo cá nhân)" },
          { t: "p", text: "2. Bơm tiêm, kim (cỡ 18–21 G)" },
          { t: "p", text: "3. Hộp gòn vô khuẩn, chai dung dịch sát khuẩn (cồn 70°) hoặc alcohol pads" },
          { t: "p", text: "4. Bộ dây truyền máu" },
          { t: "p", text: "5. Bình kềm sát trùng da" },
        ],
      },
      {
        id: "p3-c3",
        title: "3.3 · NGOÀI KHĂN – SẠCH (13 dòng)",
        items: [
          { t: "p", text: "1. Hộp thuốc chống sốc" },
          { t: "p", text: "2. Máy đo huyết áp, cây đo nhiệt độ" },
          { t: "p", text: "3. Đồng hồ có kim giây" },
          { t: "p", text: "4. Dây garrot" },
          { t: "p", text: "5. Gối kê tay (nếu cần)" },
          { t: "p", text: "6. Giấy lót tay" },
          { t: "p", text: "7. Bồn hạt đậu có chứa dung dịch khử khuẩn" },
          { t: "p", text: "8. Găng tay sạch" },
          { t: "p", text: "9. Băng keo (ít nhất 3 miếng)" },
          { t: "p", text: "10. Trụ treo" },
          { t: "p", text: "11. Chai dung dịch sát khuẩn tay nhanh" },
          { t: "p", text: "12. Hộp đựng vật sắt nhọn" },
          { t: "p", text: "13. Túi đựng rác thải y tế, sinh hoạt" },
        ],
      },
      {
        id: "p3-c4",
        title: "3.4 · KHÔNG LẤY & HỆ QUẢ",
        items: [
          { t: "bullet", text: 'Vùng "KHÔNG LẤY": dụng cụ không thuộc bảng kiểm (đồ nhiễu) [CHỜ ảnh]' },
          { t: "bullet", text: "Đúng dụng cụ, đúng vùng, đủ số lượng → +1 điểm / dụng cụ" },
          { t: "bullet", text: "Thiếu dụng cụ → bước dùng dụng cụ đó bị CHẶN → quay lại lấy (mất điểm)" },
          { t: "bullet", text: "Đặt dụng cụ vô khuẩn sang vùng sạch (hoặc ngược lại) → [HỎI] có tính vi phạm vô khuẩn không?" },
          { t: "note", text: "Nối bước: bồn hạt đậu → bước 7 · garrot → bước 10, 14 · găng → bước 9, 18 · băng keo ≥ 3 → bước 17 · bộ dây truyền → bước 5–7, 15 · hộp vật sắt nhọn + túi rác → bước 23" },
        ],
      },
    ],
  },
  {
    id: "p4", w: 880, color: "#7c3aed", dark: "#5b21b6", tint: "#f5f3ff", light: "#c4b5fd",
    header: "CHẶNG 4 · KỸ THUẬT TRUYỀN MÁU – 23 BƯỚC ĐÚNG TRÌNH TỰ",
    cards: [
      {
        id: "p4-c0",
        title: "CÁCH CHƠI CHẶNG 4",
        dashed: true, fill: "#f8fafc", stroke: "#94a3b8", dark: "#334155", accent: "#94a3b8",
        items: [
          { t: "p", text: "Mỗi lượt: chọn bước kế tiếp đúng trong 4–6 hành động (có mồi nhử sai thứ tự + hành động nhiễu)" },
          { t: "p", text: "★ = mini-game thao tác · ⚠ = ứng viên điểm liệt [ĐX] · [vô khuẩn] = có rủi ro vô khuẩn" },
          { t: "p", text: "Bước 1 dùng AIDET + 4 thông tin (kiểm tra lần 3 tại giường) · bước 2 dùng baseline Chặng 2" },
        ],
      },
      {
        id: "p4-g1",
        title: "NHÓM 4.1 · KIỂM TRA & SINH HIỆU TẠI GIƯỜNG",
        badge: { text: "BƯỚC 1–2", bg: "#ede9fe", fg: "#5b21b6" },
        items: [
          { t: "p", text: "1. Chào hỏi, xác định đúng người bệnh, báo và giải thích việc sắp làm   ★ ⚠   (AIDET + 4 thông tin – kiểm tra lần 3)" },
          { t: "p", text: "2. Đo huyết áp, đếm mạch, đo nhiệt độ, cho người bệnh tiểu tiện (nếu được)   ★   (dùng baseline Chặng 2)" },
        ],
      },
      {
        id: "p4-g2",
        title: "NHÓM 4.2 · CHUẨN BỊ TÚI MÁU & DÂY TRUYỀN",
        badge: { text: "BƯỚC 3–8", bg: "#ede9fe", fg: "#5b21b6" },
        items: [
          { t: "p", text: "3. Để lộ vùng tiêm, xác định vị trí tiêm truyền (lưu ý chọn tĩnh mạch to, rõ, ít di động)   ★" },
          { t: "p", text: "4. Lắc đều túi máu nhẹ nhàng   ★" },
          { t: "p", text: "5. Cắm dây truyền máu vào túi máu   ★ [vô khuẩn]" },
          { t: "p", text: "6. Treo túi máu lên trụ, cho máu vào ½ hoặc 2/3 bầu đếm giọt   ★" },
          { t: "p", text: "7. Đuổi khí vào bồn hạt đậu có chứa dung dịch khử khuẩn, khóa lại, che chở đầu dây truyền an toàn   ★ ⚠ [vô khuẩn]" },
          { t: "p", text: "8. Lót giấy và đặt gối kê tay dưới vùng tiêm (nếu cần)   ★" },
        ],
      },
      {
        id: "p4-g3",
        title: "NHÓM 4.3 · ĐƯA KIM – CỐ ĐỊNH – BẮT ĐẦU TRUYỀN",
        badge: { text: "BƯỚC 9–18", bg: "#ede9fe", fg: "#5b21b6" },
        items: [
          { t: "p", text: "9. Sát khuẩn tay. Mang găng sạch   ★ ⚠ [vô khuẩn]" },
          { t: "p", text: "10. Buộc garrot cách nơi tiêm 10–15 cm   ★" },
          { t: "p", text: "11. Sát khuẩn vùng tiêm rộng 5 cm   ★ ⚠ [vô khuẩn]" },
          { t: "p", text: "12. Dùng bơm tiêm gắn kim truyền máu vào   ★ [vô khuẩn]" },
          { t: "p", text: "13. Căng da, để mặt vát kim lên trên, đâm kim qua da góc 30–40°, hạ góc tiêm xuống, luồn kim vào tĩnh mạch 2/3 chiều dài kim   ★ ⚠" },
          { t: "p", text: "14. Lùi nòng, kiểm tra có máu, tháo garrot   ★" },
          { t: "p", text: "15. Tháo bơm tiêm, lắp dây truyền máu vào kim an toàn   ★ ⚠ [vô khuẩn]" },
          { t: "p", text: "16. Mở khóa cho máu chảy vào với tốc độ chậm   ★" },
          { t: "p", text: "17. Cố định đốc kim, che thân kim bằng gạc vô khuẩn (băng keo cá nhân), cố định dây truyền an toàn   ★ [vô khuẩn]" },
          { t: "p", text: "18. Tháo găng tay   ★" },
        ],
      },
      {
        id: "p4-g4",
        title: "NHÓM 4.4 · THEO DÕI & ĐIỀU CHỈNH",
        badge: { text: "BƯỚC 19–20", bg: "#ede9fe", fg: "#5b21b6" },
        items: [
          { t: "p", text: "19. Làm phản ứng sinh vật (Oehlecker): – Chảy theo y lệnh khoảng 20 ml máu; – Chảy chậm lại 8–10 giọt/phút trong 5 phút; (2 dòng này lặp 2 lần trong PDF – [HỎI]) Hoặc theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu   ★ ⚠" },
          { t: "p", text: "20. Điều chỉnh giọt theo y lệnh   ★" },
          { t: "note", text: "Đồng hồ mô phỏng + tua nhanh · [CHỜ] tình huống bất thường (phản ứng truyền máu) & giá trị y lệnh giọt/phút mẫu" },
        ],
      },
      {
        id: "p4-g5",
        title: "NHÓM 4.5 · HOÀN TẤT & GHI HỒ SƠ",
        badge: { text: "BƯỚC 21–23", bg: "#ede9fe", fg: "#5b21b6" },
        items: [
          { t: "p", text: "21. Dặn dò người bệnh những điều cần thiết (nếu được)   ★" },
          { t: "p", text: "22. Báo cho người bệnh biết việc đã xong, giúp người bệnh tiện nghi   ★" },
          { t: "p", text: "23. Thu dọn dụng cụ, rửa tay, ghi hồ sơ   ★ ⚠ [đề xuất]" },
          { t: "note", text: "Bước 23: phân loại rác (vật sắc nhọn → hộp vật sắt nhọn; rác y tế/sinh hoạt đúng túi) + rửa tay + điền phiếu theo dõi từ số liệu đã đo" },
        ],
      },
    ],
  },
  {
    id: "p5", w: 512, color: "#dc2626", dark: "#991b1b", tint: "#fef2f2", light: "#fca5a5",
    header: "CHẶNG 5 · KẾT QUẢ, ĐIỂM & VÔ KHUẨN",
    cards: [
      {
        id: "p5-c1",
        title: "5.1 · CÁCH TÍNH ĐIỂM",
        items: [
          { t: "bullet", text: "Mỗi mục/bước làm đúng: +1 điểm" },
          { t: "bullet", text: "Điểm liệt (critical): sai HOẶC bỏ sót → RỚT" },
          { t: "bullet", text: "Vi phạm vô khuẩn mức critical → RỚT + ghi rõ hành vi" },
          { t: "bullet", text: "Ngưỡng đạt đề xuất: 80% [ĐX]" },
        ],
      },
      {
        id: "p5-c2",
        title: "5.2 · BA TRẠNG THÁI",
        items: [
          { t: "strong", text: "ĐẠT: không rớt + điểm ≥ ngưỡng" },
          { t: "strong", text: "CHƯA ĐẠT: không rớt nhưng điểm < ngưỡng" },
          { t: "strong", text: "RỚT: có ≥ 1 lỗi điểm liệt HOẶC ≥ 1 vi phạm vô khuẩn" },
        ],
      },
      {
        id: "p5-c3",
        title: "5.3 · HAI CHẾ ĐỘ",
        items: [
          { t: "bullet", text: "Luyện tập: hiện nhãn ⚠ điểm liệt, có gợi ý, quay lại checkpoint" },
          { t: "bullet", text: "Kiểm tra: ẩn nhãn điểm liệt, không gợi ý, 1 lượt" },
        ],
      },
      {
        id: "p5-c4",
        title: "5.4 · PHIẾU KẾT QUẢ & REFLECTION",
        items: [
          { t: "p", text: "Điểm theo chặng · danh sách lỗi · điểm liệt · vi phạm vô khuẩn · bước bị chặn do thiếu dụng cụ · gợi ý ôn tập · 2–3 câu reflection" },
        ],
      },
      {
        id: "p5-c5",
        title: "5.5 · ỨNG VIÊN VI PHẠM VÔ KHUẨN [ĐX – chờ chốt]",
        items: [
          { t: "bullet", text: "Không sát khuẩn tay trước khi mang găng / mang găng trước rồi mới sát khuẩn tay (bước 9)" },
          { t: "bullet", text: "Không rửa tay, không mang khẩu trang khi soạn mâm (BK-1 bước 3)" },
          { t: "bullet", text: "Đầu dây/đầu nối chạm bề mặt ngoài, để hở khi đuổi khí (bước 7)" },
          { t: "bullet", text: "Tay/đầu nối chạm thân kim (bước 5, 12, 15)" },
          { t: "bullet", text: "Sát khuẩn vùng tiêm < 5 cm, xoay ngược, chạm lại vùng vừa sát khuẩn (bước 11)" },
          { t: "bullet", text: "Gạc che kim không vô khuẩn (bước 17)" },
          { t: "note", text: "Xử lý: báo lỗi → đánh dấu phiếu → RỚT → làm lại từ checkpoint" },
        ],
      },
    ],
  },
];
