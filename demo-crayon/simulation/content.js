/* TỰ SINH từ data/NPSim_Content_TruyenMau_v0.4.json – đừng sửa tay.
   Chạy lại: node tools/build_content_v04.mjs && node tools/build_content_js.mjs */
window.NPSIM_CONTENT = {
  "schemaVersion": "0.4",
  "version": "0.4",
  "updatedAt": "2026-12-29",
  "status": "M2-M3-da-trien-khai-theo-DX",
  "procedureId": "truyen-mau",
  "title": "Quy trình truyền máu – Dữ liệu nội dung v0.4 (Chặng 1–4 + Kết quả, mặc định [ĐX])",
  "sourceDoc": "docs/references/BK TRUYỀN MÁU -2026.pdf",
  "sourceSpec": [
    "NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md §11–§12 (Gói 1 + vòng 2 R1–R9, 25/12/2026)",
    "NPSim_QuyTac_CoVaChamDiem_v0.1.md (cờ vàng / cờ đỏ)",
    "NPSim_QuyTrinh_TruyenMau_Game_v0.3.md",
    "NPSim_Detail_Content_v0.2.json (nền cho P2–P4)"
  ],
  "supersedes": "NPSim_Content_TruyenMau_v0.3.json",
  "disclaimer": "Nội dung mô phỏng phục vụ học tập · Ca bệnh, tên người, địa danh, túi máu đều hư cấu · Không thay thế thực hành có giám sát.",
  "changelog": [
    "Ca bệnh: Lê Thị M. → Trịnh Văn B (nam, 1984, làm ruộng, phòng D.401 giường 3, BN-0003, địa chỉ hư cấu) theo C1–C2 + R1–R4.",
    "Chặng 1: 9 bước nháp → 8 bước chốt (vệ sinh tay, AIDET, định danh, đối chiếu, kiểm tra túi, ghi túi, test nhóm máu, phiếu 5 đúng).",
    "Nhánh B phản ứng chéo: bỏ bước riêng, gộp vào bước 8 (Phiếu 5 đúng) dưới dạng thẻ bằng chứng [ĐX] (R8d).",
    "Test nhóm máu: ảnh thật → card hư cấu assets/lab/dinh-nhom-mau-card.svg (4 giếng: Anti-A, Anti-B, Anti-D, Control); đọc kết hợp ABO + Rh (ABO 4 đáp án + Rh D+/D−; sai → cờ đỏ R07).",
    "Chấm điểm: bỏ critical/penalty trực tiếp → cờ vàng (Y01–Y04) / cờ đỏ (R01–R07), tính điểm cuối màn (R6).",
    "Túi máu: nhóm O → nhóm A; Rh D+ khớp card test 4 giếng (Anti-D +); y lệnh 09:00 · 20 giọt/phút · 250 ml · BS. Lê Minh K; tên điều dưỡng nhập tự do ở P1-06 (mặc định gợi ý “Ngô Thị D” cho các mục trước P1-06).",
    "P2–P4, tray, vitals, scene, events: giữ nguyên từ v0.2 (chưa đồng bộ ca mới & cờ — làm ở M2–M3).",
    "v0.4 (M2/M3): thêm Chặng 2 – Sinh hiệu (P2-01..P2-05; baseline [ĐX] HA 110/70 mmHg · mạch 86 lần/phút · nhiệt độ 37,0 °C; ngưỡng 90/60–140/90 · 60–100 · 36,5–37,5 °C), Chặng 3 – Soạn mâm (P3-01..P3-03; 18 dụng cụ thật + 6 đồ nhiễu, 3 vùng), Chặng 4 – Kỹ thuật truyền máu (T01–T23) và Chặng 5 – Kết quả đầy đủ. [Đã cập nhật ở mục 12–13: Chặng 3 còn 17 dụng cụ thật (bỏ D12), 4 vùng kéo-thả.]",
    "Danh mục cờ v0.4: 39 mã – 20 cờ vàng (Y01–Y20) + 19 cờ đỏ (R01–R19); Y05–Y08 & R08 cho Chặng 2–3, Y09–Y20 & R09–R19 cho Chặng 4.",
    "Chấm điểm [ĐX]: P1 8 + P2 4 + P3 19 + P4 23 = 54 điểm; trừ động dụng cụ thiếu sau khi chốt mâm (P3-03); cờ đỏ 0 điểm trừ; ngưỡng 80%. [Đã cập nhật ở mục 13: P3 18 điểm, tổng 53 điểm.]",
    "Dữ liệu P2–P4 legacy v0.2 (placeholder, “bà”, ảnh assets/tools/*.png chưa có) đã thay bằng cấu hình mới cho steps-m2.js/steps-m3.js; icon dụng cụ vẽ SVG nội tuyến hư cấu.",
    "Chặng 2 đo 1 lần, T02 xác nhận baseline (Q7 [ĐX]); T19 chấp nhận 2 nhánh; T20 y lệnh 20 giọt/phút; D18 1 túi gộp (Q8 [ĐX]).",
    "Cập nhật demo-crayon 29/12/2026: P1-07 thêm giếng Anti-D + câu hỏi Rh, đọc kết hợp ABO + Rh, tên điều dưỡng P1-06 hiển thị trên thẻ test; P1-06 đổi tên điều dưỡng sang ô nhập text bắt buộc (trim, tối đa 60 ký tự); P2-03 đổi “3–5 phút / chờ tiếng bíp” thành giữ đủ 2 phút; P1-03 bỏ chữ “câu dẫn dắt” khỏi 2 nhãn; Chặng 3 chia 4 vùng kéo-thả (Trong mâm / Ngoài mâm / Ngoài xe / Đồ nhiễu), D08 đeo sẵn trên tay, D12 [ĐX] xếp Ngoài xe – đã bỏ ở mục 13; T06 thanh trượt dọc ngang tầm bầu đếm giọt.",
    "Cập nhật demo-crayon 29/12/2026 (vòng 2 – xác nhận của chủ dự án): bỏ D12 bồn hạt đậu khỏi danh mục Chặng 3 (còn 17 dụng cụ thật: 4 trong mâm, 8 ngoài mâm, 4 ngoài xe + D08 đeo sẵn trên tay); P3 còn 18 điểm, tổng 53 điểm; T07 vẫn mô tả thao tác đuổi khí vào bồn hạt đậu (thiết bị có sẵn) nhưng không còn yêu cầu D12 trong mâm.",
    "Đồng bộ nguồn chuẩn & app 29/12/2026 (A+B): chốt logic game (bỏ D12, 17 dụng cụ thật, P3 18, tổng 53, ngưỡng 80% = 42,4 → 43/53 ĐẠT – 42/53 RỚT); T07 ghi chú bồn hạt đậu là thiết bị có sẵn, không thuộc mâm dụng cụ; D08 zone “tren-tay” là vùng ảo ngoài tray.zones; sửa phiên cũ còn maxPoints 54; breakdown trừ theo item.points; goFixTools chọn đúng P3-02/P3-03."
  ],
  "assumptions": [
    "Chặng 1 giữ nguyên nội dung Gói 1 + vòng 2 (25/12/2026) và 8 bước đã kiểm thử M1.",
    "4 dòng 2–5 của “5 đúng” vẫn là đề xuất [ĐX] (chip CHỜ DUYỆT) – R7 giữ giả định, chờ chuyên gia duyệt (Gói 3).",
    "M2/M3 dùng mặc định [ĐX] khi chưa có Gói 2 (C8, K1–K8, Q3, Q7) & Gói 3 (T1–T7, Q6, Q8–Q10): sinh hiệu baseline & ngưỡng; 6 đồ nhiễu; đặt nhầm dụng cụ chỉ nhắc nhở không trừ điểm; P2-04 0 điểm; T21 1 điểm (bỏ qua → Y19); D10 tính điểm nhưng không chặn T08; D18 1 túi gộp; T19 cho phép cả 2 nhánh; T20 20 giọt/phút; toàn bộ cờ Y05–Y20/R08–R19.",
    "Ảnh dụng cụ thật (assets/tools/*.png) chưa có → dùng icon SVG nội tuyến hư cấu cho mâm dụng cụ; không dùng ảnh thật.",
    "Tổng điểm 53, −1/cờ vàng, 80% và các số liệu lâm sàng là [ĐX] tạm tính – sẽ cân chỉnh khi chủ dự án chơi thử.",
    "P3 chỉ trừ dụng cụ thiếu sau khi chốt mâm ở P3-03; quay lại Chặng 3 lấy bổ sung sẽ được tính lại (trừ động).",
    "Demo-crayon 29/12/2026 (vòng 2): D12 bồn hạt đậu đã bỏ khỏi danh mục Chặng 3 theo xác nhận của chủ dự án (còn 17 dụng cụ thật; T07 vẫn mô tả đuổi khí vào bồn hạt đậu nhưng không yêu cầu D12 trong mâm); D08 đồng hồ kim giây đeo sẵn trên tay điều dưỡng (auto, vẫn tính 1 điểm); T01 giữ nguyên 3 vùng Bắt buộc / Nên làm / Không làm.",
    "T07: bồn hạt đậu có dung dịch khử khuẩn là thiết bị có sẵn tại khu vực thực hành, không thuộc mâm dụng cụ (Chặng 3); D08 có zone “tren-tay” là vùng ảo ngoài tray.zones (carried/auto, vẫn tính 1 điểm)."
  ],
  "caseData": {
    "fictional": true,
    "fictionalNote": "Toàn bộ tên người, địa danh, mã túi, mã BN, bác sĩ đều là hư cấu. Ảnh card test nhóm máu là hình vẽ lại (không dùng ảnh chụp thật có tên NG. V. HƯNG – 1942).",
    "patient": {
      "name": "Trịnh Văn B",
      "sex": "Nam",
      "birthYear": 1984,
      "dob": "12/03/1984",
      "ageDuong": 42,
      "ageAm": 44,
      "ageNote": "2026 − 1984 = 42 (dương lịch); tuổi âm theo công thức chủ dự án: 2026 − 1984 + 2 = 44 (R3: chỉ cần tạo sai lệch thông tin).",
      "job": "Làm ruộng",
      "address": "Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An",
      "addressNote": "Địa danh hư cấu [ĐX] – R1.",
      "room": "D.401",
      "bed": "3",
      "idCode": "BN-0003",
      "wristband": "Trịnh Văn B · 12/03/1984 · Nam · BN-0003",
      "wristbandFields": [
        "Họ tên",
        "Ngày tháng năm sinh",
        "Giới tính",
        "Số ID người bệnh"
      ],
      "relative": "Trịnh Thị C (con)",
      "weightKg": 50,
      "heightCm": 170
    },
    "history": {
      "reason": "Nôn ra máu",
      "diagnosis": "Xuất huyết tiêu hóa",
      "course": "Cách nhập viện 1 ngày bệnh nhân có triệu chứng đau bụng và nôn ra máu → nhập viện.",
      "personalHistory": "Tăng huyết áp",
      "familyHistory": "Chưa phát hiện triệu chứng bất thường",
      "allergy": "Chưa ghi nhận bất thường"
    },
    "bloodBag": {
      "id": "HC-0001",
      "lot": "L-2612A",
      "type": "Hồng cầu khối",
      "abo": "A",
      "rh": "D+",
      "rhAssumed": false,
      "volumeMl": 250,
      "expiry": "31/12/2026",
      "storage": "2–6 °C",
      "qualityExpected": [
        "Không thủng",
        "Không vón cục",
        "Không đổi màu bất thường"
      ],
      "note": "Nhóm A, Rh D+ khớp card test hư cấu 4 giếng (Anti-A +, Anti-B −, Anti-D +, Control −)."
    },
    "order": {
      "text": "Truyền 250 ml hồng cầu khối nhóm A (Rh D+) đường tĩnh mạch.",
      "product": "Hồng cầu khối",
      "abo": "A",
      "rh": "D+",
      "volumeMl": 250,
      "route": "Đường tĩnh mạch",
      "date": "25/12/2026",
      "startTime": "09:00",
      "rateDropsPerMin": 20,
      "rateMlPerHour": 60,
      "estimatedDuration": "≈ 4 giờ (khớp AIDET “2–4 tiếng”)",
      "monitoring": "Ở lại quan sát 15 phút đầu, sau đó theo dõi định kỳ",
      "doctor": "BS. Lê Minh K (hư cấu)",
      "assumed": true,
      "note": "[ĐX] – C5–C7 được chấp nhận theo R7/đợt 1."
    },
    "transfusionSheet": {
      "patientName": "Trịnh Văn B",
      "idCode": "BN-0003",
      "roomBed": "D.401 / giường 3",
      "aboRh": "A · Rh D+",
      "product": "Hồng cầu khối",
      "volumeMl": 250,
      "bagId": "HC-0001",
      "expiry": "31/12/2026",
      "route": "Tĩnh mạch",
      "startTime": "09:00",
      "rate": "20 giọt/phút",
      "monitoring": "15 phút đầu",
      "doctor": "BS. Lê Minh K (hư cấu)"
    },
    "nurse": {
      "name": "Điều dưỡng Ngô Thị D",
      "shortName": "Ngô Thị D",
      "assumed": true,
      "note": "Tên điều dưỡng lấy từ ô nhập P1-06 cho nhãn túi máu và thẻ test P1-07; “Ngô Thị D” là mặc định gợi ý cho các mục trước P1-06 (cover/hồ sơ/AIDET giữ tĩnh)."
    },
    "labTest": {
      "type": "Định nhóm máu ABO & Rh tại giường",
      "image": "assets/lab/dinh-nhom-mau-card.svg",
      "imageAlt": "Card test nhóm máu hư cấu của Trịnh Văn B – 1984 gồm 4 giếng: Anti-A có ngưng kết, Anti-B không ngưng kết, Anti-D có ngưng kết, Control không ngưng kết",
      "methodNote": "Anti-A (+ ngưng kết), Anti-B (−), Anti-D (+ ngưng kết), Control (−)",
      "question": "Kết quả test nhóm máu của người bệnh là nhóm nào?",
      "options": [
        {
          "id": "A",
          "text": "Nhóm A"
        },
        {
          "id": "B",
          "text": "Nhóm B"
        },
        {
          "id": "AB",
          "text": "Nhóm AB"
        },
        {
          "id": "O",
          "text": "Nhóm O"
        }
      ],
      "correctOptionId": "A",
      "explanation": "Anti-A có ngưng kết (+), Anti-B không ngưng kết (−), Control (−) → nhóm A. Anti-D có ngưng kết (+) → Rh D+.",
      "rhNote": "Đọc kết hợp ABO + Rh: Anti-D (+) → Rh D+; Anti-D (−) → Rh D−. Kết quả card: Nhóm A, Rh D+.",
      "sourceImages": [
        "assets/lab/reference/kiem-tra-nhom-mau-tham-khao-1.png",
        "assets/lab/reference/kiem-tra-nhom-mau-tham-khao-2.png"
      ],
      "redrawDecision": "R8a – vẽ card hư cấu; không dùng ảnh gốc có chữ “NG. V. HƯNG – 1942”. Bản 29/12/2026 thêm giếng Anti-D và panel cách đọc Rh D+ / Rh D−.",
      "rhQuestion": "Kết quả Rh từ giếng Anti-D là gì?",
      "rhOptions": [
        {
          "id": "D+",
          "text": "Rh D+"
        },
        {
          "id": "D-",
          "text": "Rh D−"
        }
      ],
      "correctRhId": "D+",
      "positiveWells": [
        "A",
        "D"
      ]
    },
    "crossMatch": {
      "mergedIntoStep": "P1-08",
      "status": "merged-no-separate-branch",
      "result": "Hòa hợp (giả định [ĐX])",
      "image": null,
      "note": "R8d – tạm thời không giữ nhánh riêng; gộp phản ứng chéo vào bước 8 – Phiếu “5 đúng” dưới dạng thẻ bằng chứng. Cách hiểu [ĐX] từ chữ “vô 8”.",
      "pendingApproval": true
    },
    "baselineVitals": {
      "placeholder": false,
      "status": "[ĐX] chờ Gói 2 (C8) xác nhận",
      "bloodPressure": "110/70 mmHg",
      "pulse": "86 lần/phút",
      "temperature": "37,0 °C",
      "systolic": 110,
      "diastolic": 70,
      "pulseValue": 86,
      "temperatureValue": 37,
      "normalRanges": "HA 90/60–140/90 mmHg · Mạch 60–100 lần/phút · Nhiệt độ 36,5–37,5 °C",
      "note": "[ĐX] Sinh hiệu baseline ca Trịnh Văn B – chờ Gói 2 (C8) xác nhận."
    }
  },
  "phases": [
    {
      "id": "P1",
      "name": "Nhận định & 5 đúng",
      "order": 1
    },
    {
      "id": "P2",
      "name": "Sinh hiệu",
      "order": 2
    },
    {
      "id": "P3",
      "name": "Soạn mâm dụng cụ",
      "order": 3
    },
    {
      "id": "P4",
      "name": "Kỹ thuật truyền máu",
      "order": 4
    },
    {
      "id": "P5",
      "name": "Kết quả",
      "order": 5,
      "kind": "result"
    }
  ],
  "flow": {
    "mode": "mot-luot",
    "description": "Một lượt gồm 4 chặng chơi (P1 → P2 → P3 → P4) rồi Chặng 5 – Kết quả (tính điểm theo cờ vàng, cờ đỏ; xếp loại ĐẠT / RỚT).",
    "scope": "MVP: 4 chặng + Kết quả (khối Truyền máu). M1: Chặng 1; M2: Chặng 2–3; M3: Chặng 4 + Chặng 5 – Kết quả đầy đủ.",
    "scoringRule": "Cờ vàng = −1 điểm/cờ (sửa được 1 lần; đã sửa → bỏ cờ + ghi −1; chưa sửa → giữ cờ + cuối màn −1). Cờ đỏ = 0 điểm trừ, cảnh báo lỗi cụ thể, cuối màn ≥1 cờ đỏ → RỚT. Thiếu dụng cụ trong mâm (sau khi chốt ở P3-03) = −1 điểm/dụng cụ. Tỉ lệ < 80% → RỚT.",
    "endOfLevel": "Chặng 5 – Kết quả",
    "reuseBaselineAtStep": {
      "step": "T02",
      "from": "P2",
      "mode": "confirm-baseline"
    },
    "trayConsequence": "Thiếu dụng cụ trong mâm → 0 điểm dụng cụ đó + bước Chặng 4 cần dụng cụ bị chặn, báo “Thiếu dụng cụ: …”; người chơi quay lại Chặng 3 để lấy bổ sung rồi trở lại bước đang dở.",
    "chapterFlow": [
      "briefing (màn mở đầu)",
      "Chặng 1: 8 bước → tổng kết chặng tạm tính",
      "Chặng 2: 5 bước → tổng kết chặng tạm tính",
      "Chặng 3: 3 bước → tổng kết chặng tạm tính",
      "Chặng 4: 23 bước → tổng kết chặng tạm tính",
      "Chặng 5: Kết quả đầy đủ (ĐẠT/RỚT)"
    ]
  },
  "home": {
    "eyebrow": "Hành trình 4 chặng · Chặng 5 – Kết quả",
    "heading": "Truyền máu an toàn – từ nhận định đến kết quả",
    "intro": "Bạn là điều dưỡng thực hiện truyền máu cho ông Trịnh Văn B (nam, 1984, phòng D.401, giường 3, BN-0003; nôn ra máu – xuất huyết tiêu hóa). Hành trình gồm 4 chặng: Nhận định & 5 đúng → Sinh hiệu → Soạn mâm dụng cụ → Kỹ thuật truyền máu, rồi chốt ở Chặng 5 – Kết quả. Mọi lỗi được ghi bằng cờ vàng (trừ điểm, được sửa 1 lần) hoặc cờ đỏ (lỗi điểm liệt, không trừ điểm nhưng cuối màn RỚT).",
    "facts": [
      {
        "label": "Người bệnh",
        "value": "Trịnh Văn B · Nam · 1984"
      },
      {
        "label": "Phòng / giường",
        "value": "D.401 / giường 3 · BN-0003"
      },
      {
        "label": "Lí do vào viện",
        "value": "Nôn ra máu → xuất huyết tiêu hóa"
      },
      {
        "label": "Y lệnh",
        "value": "Hồng cầu khối nhóm A · 250 ml · 09:00 · 20 giọt/phút"
      },
      {
        "label": "Điều dưỡng thực hiện",
        "value": "Ngô Thị D (hư cấu)"
      },
      {
        "label": "Tổng điểm tối đa",
        "value": "53 điểm [ĐX] · P1 8 + P2 4 + P3 18 + P4 23"
      }
    ],
    "flagLegend": "🟡 Cờ vàng: lỗi trừ điểm – được sửa 1 lần; mỗi cờ = −1 điểm. 🔴 Cờ đỏ: lỗi điểm liệt – không trừ điểm nhưng cuối màn RỚT.",
    "startCta": "Bắt đầu Chặng 1",
    "note": "Một lượt 4 chặng khoảng 15–25 phút trên máy tính · Ca bệnh, tên, túi máu đều hư cấu · Điểm, ngưỡng 80% và các giá trị [ĐX] tạm tính, sẽ cân chỉnh khi chơi thử."
  },
  "result": {
    "phaseId": "P5",
    "order": 5,
    "title": "Kết quả",
    "heading": "Chặng 5 – Kết quả",
    "subtitle": "Chốt điểm & xếp loại sau 4 chặng",
    "intro": "Đây là kết quả chính thức của cả lượt chơi: tổng điểm theo 4 chặng, danh sách cờ vàng/cờ đỏ, dụng cụ còn thiếu trong mâm, bước bị chặn và gợi ý ôn tập.",
    "statusLabels": {
      "DAT": "ĐẠT",
      "ROT": "RỚT"
    },
    "statusNotes": {
      "DAT": "Không có cờ đỏ và tỉ lệ điểm đạt ngưỡng 80% [ĐX].",
      "ROT": "Có ít nhất 1 cờ đỏ hoặc tỉ lệ điểm dưới ngưỡng 80% [ĐX]."
    },
    "scoreNote": "Điểm = 53 − cờ vàng (−1/cờ) − dụng cụ thiếu trong mâm [ĐX]. Cờ đỏ không trừ điểm nhưng bất kỳ cờ đỏ nào cũng làm RỚT.",
    "pendingNote": "Toàn bộ số liệu sinh hiệu, y lệnh, ngưỡng, danh mục đồ nhiễu, tốc độ giọt và cách tính điểm (53 điểm, −1/cờ vàng, ngưỡng 80%) là [ĐX] đang chờ chủ dự án cân chỉnh khi chơi thử và chờ Gói 2 (C8, K1–K8, Q3, Q7) / Gói 3 (T1–T7, Q6, Q8–Q10).",
    "reviewHints": {
      "P1": "Ôn lại quy tắc định danh (hỏi trực tiếp, ≥ 2 định danh), AIDET, đối chiếu phiếu truyền máu – y lệnh – túi máu, đọc test nhóm máu và Phiếu “5 đúng”.",
      "P2": "Ôn kỹ thuật đo huyết áp, đếm mạch 30 giây × 2, đo nhiệt độ đúng vị trí và ngưỡng sinh hiệu bình thường [ĐX].",
      "P3": "Ôn danh mục soạn mâm: 4 dụng cụ vô khuẩn trong mâm + 8 dụng cụ sạch ngoài mâm + 4 dụng cụ/máy ngoài xe (D08 đồng hồ kim giây đeo sẵn trên tay), nguyên tắc vô khuẩn và cách loại 6 đồ nhiễu.",
      "P4": "Ôn thứ tự 23 bước kỹ thuật truyền máu, các thao tác vô khuẩn (đầu nối, thân kim, sát khuẩn ≥ 5 cm, gạc vô khuẩn), theo dõi 15 phút đầu và ghi hồ sơ."
    },
    "reflections": [
      "1. Điều gì giúp bạn xác định đúng người bệnh và đúng túi máu ở lần kiểm tra thứ 3 tại giường?",
      "2. Hành vi nào ở Chặng 3–4 bạn thấy dễ vi phạm vô khuẩn nhất? Bạn sẽ làm gì để phòng tránh?",
      "3. Nếu người bệnh có dấu hiệu bất thường trong 15 phút đầu, bạn sẽ kiểm tra gì và báo ai trước tiên?"
    ],
    "restartLabel": "Làm lại từ đầu (4 chặng)",
    "homeLabel": "Về màn mở đầu"
  },
  "challenges": [
    {
      "phaseId": "P1",
      "title": "Chặng 1 · Nhận định & xác định đúng người bệnh",
      "subtitle": "Vòng ADPIE thu nhỏ – bước Nhận định: định danh, đối chiếu, kiểm tra túi máu, đọc kết quả test & Phiếu “5 đúng”.",
      "briefing": {
        "heading": "Chặng 1 – Xác định đúng người bệnh",
        "intro": "Bạn là điều dưỡng thực hiện truyền máu cho ông Trịnh Văn B (nam, 1984, phòng D.401). Người bệnh tỉnh táo, có con là Trịnh Thị C đi cùng. Hãy làm đủ 8 bước của Chặng 1 — mọi lỗi được ghi bằng cờ vàng hoặc cờ đỏ, cuối màn mới tính điểm.",
        "facts": [
          {
            "label": "Người bệnh",
            "value": "Trịnh Văn B · Nam · 1984"
          },
          {
            "label": "Phòng / giường",
            "value": "D.401 / giường 3 · BN-0003"
          },
          {
            "label": "Lí do vào viện",
            "value": "Nôn ra máu → xuất huyết tiêu hóa"
          },
          {
            "label": "Y lệnh",
            "value": "Hồng cầu khối nhóm A · 250 ml · 09:00 · 20 giọt/phút"
          },
          {
            "label": "Điều dưỡng thực hiện",
            "value": "Ngô Thị D (hư cấu)"
          }
        ],
        "flagsIntro": "🟡 Cờ vàng: lỗi trừ điểm – được sửa 1 lần; mỗi cờ = −1 điểm. 🔴 Cờ đỏ: lỗi điểm liệt – không trừ điểm nhưng cuối màn RỚT.",
        "startCta": "Bắt đầu Chặng 1"
      },
      "steps": [
        {
          "id": "P1-01",
          "order": 1,
          "template": "hand-hygiene",
          "title": "Vệ sinh tay trước khi giao tiếp",
          "text": "Vệ sinh tay trước khi giao tiếp với người bệnh",
          "sourceRef": "Q1 (P1) · R9",
          "goal": "Trước khi chào hỏi, giao tiếp với người bệnh.",
          "labels": {
            "correct": "Rửa tay tại bồn rửa (hoặc dùng dung dịch sát khuẩn tay nhanh)",
            "trap": "Bắt đầu chào hỏi & AIDET ngay"
          },
          "hint": "Tay chưa sạch thì chưa giao tiếp với người bệnh.",
          "yellowRule": {
            "flagId": "Y01",
            "triggerOn": "trap",
            "message": "Bạn bắt đầu giao tiếp khi chưa vệ sinh tay trước khi giao tiếp với người bệnh.",
            "fixLabel": "Đi rửa tay ngay",
            "fixHint": "Rửa tay xong mới quay lại giao tiếp.",
            "skipLabel": "Tiếp tục không rửa tay",
            "resolvedText": "Đã sửa: rửa tay trước khi giao tiếp.",
            "keptText": "Chưa rửa tay trước khi giao tiếp – giữ cờ vàng tới cuối màn."
          }
        },
        {
          "id": "P1-02",
          "order": 2,
          "template": "aidet",
          "title": "AIDET – thông báo và giải thích việc sắp làm",
          "text": "AIDET: chào hỏi, giới thiệu, thông báo thời gian, giải thích, cảm ơn (đủ 5 thành tố, thứ tự linh hoạt)",
          "sourceRef": "C4 · R4 · R5",
          "goal": "Chọn đủ 5 thành tố A–I–D–E–T theo thứ tự tùy ý. Thiếu thông báo/giải thích (D/E) → cờ vàng; thiếu A/I/T → chưa qua bước.",
          "instruction": "Bấm từng thẻ lời nói để thực hiện AIDET. Thứ tự tùy ý — miễn đủ 5 thành tố.",
          "components": [
            {
              "id": "A",
              "code": "A – Acknowledge",
              "label": "Chào hỏi",
              "text": "Chào ông."
            },
            {
              "id": "I",
              "code": "I – Introduce",
              "label": "Giới thiệu bản thân, nhiệm vụ",
              "text": "Con là điều dưỡng Ngô Thị D, con đến để truyền máu cho ông."
            },
            {
              "id": "D",
              "code": "D – Duration",
              "label": "Thông báo thời gian",
              "text": "Trong vòng 5–10 phút tới là con sẽ thực hiện truyền máu cho ông nha. Thời gian dự kiến khoảng 2–4 tiếng truyền. 15 phút đầu con sẽ ở lại để quan sát theo dõi."
            },
            {
              "id": "E",
              "code": "E – Explanation",
              "label": "Giải thích",
              "text": "Trong kĩ thuật này con sẽ truyền máu cho ông: lí do truyền, chế phẩm truyền (khối hồng cầu, huyết tương, tiểu cầu…) để cải thiện tình trạng thiếu máu hoặc rối loạn đông máu. Cảm giác bình thường: thường sẽ không đau, mát dọc cánh tay, hoặc hơi khó chịu nhẹ tại vị trí kim. Dấu hiệu cần kêu nhân viên y tế: ớn lạnh, rét run, sốt, nổi mề đay, đỏ bừng mặt, khó thở, chóng váng, tim đập nhanh, đau lưng, đau mạn sườn.",
              "sourceNote": "Nguồn tham khảo: Vinmec – tai-bien-thuong-gap-khi-truyen-mau-va-cach-xu-tri (link chủ dự án gửi)."
            },
            {
              "id": "T",
              "code": "T – Thank you",
              "label": "Cảm ơn",
              "text": "Cảm ơn vì ông đã hợp tác."
            }
          ],
          "rules": {
            "requiredForPass": [
              "A",
              "I",
              "D",
              "E",
              "T"
            ],
            "requiredForFlag": [
              "D",
              "E"
            ]
          },
          "messages": {
            "missingSoft": "Còn thiếu lời chào (A), giới thiệu (I) hoặc cảm ơn (T) — hãy nói đủ 5 phần trước khi hoàn tất AIDET.",
            "flag": "Bạn chưa thông báo thời gian và/hoặc giải thích việc sắp làm (thiếu D/E trong AIDET)."
          },
          "hint": "AIDET không bắt buộc đúng thứ tự A→I→D→E→T, nhưng phải nói đủ cả 5 phần — đặc biệt là D (thời gian) và E (giải thích).",
          "yellowRule": {
            "flagId": "Y02",
            "fixLabel": "Nói bổ sung phần còn thiếu",
            "skipLabel": "Tiếp tục khi thiếu D/E",
            "resolvedText": "Đã nói bổ sung D/E.",
            "keptText": "Thiếu thông báo/giải thích – giữ cờ vàng tới cuối màn."
          }
        },
        {
          "id": "P1-03",
          "order": 3,
          "template": "identify",
          "title": "Định danh trực tiếp người bệnh",
          "text": "Hỏi trực tiếp người bệnh họ tên, năm sinh, địa chỉ, nghề nghiệp; đối chiếu vòng đeo tay; tránh câu dẫn dắt & tuổi âm",
          "sourceRef": "Q1a · C1 · C3 · R1–R3",
          "goal": "Hỏi trực tiếp người bệnh (tỉnh táo) 4 thông tin bắt buộc; đối chiếu vòng đeo tay (họ tên, ngày tháng năm sinh, giới tính, số ID).",
          "hint": "Người bệnh tỉnh táo → phải hỏi trực tiếp. Hỏi năm sinh thay vì chỉ hỏi tuổi (tuổi âm 44 ≠ tuổi dương 42). Cẩn thận câu dẫn dắt tên gần giống.",
          "prompt": "Bạn sẽ bắt đầu định danh người bệnh như thế nào?",
          "methods": [
            {
              "id": "ask-patient",
              "label": "Hỏi trực tiếp người bệnh",
              "role": "correct"
            },
            {
              "id": "wristband-only",
              "label": "Chỉ xem vòng đeo tay (không hỏi người bệnh)",
              "role": "red",
              "flagId": "R02"
            },
            {
              "id": "ask-relative",
              "label": "Hỏi người nhà (Trịnh Thị C) thay người bệnh",
              "role": "red",
              "flagId": "R02"
            }
          ],
          "redMessages": {
            "R02": "Bạn xác định sai thông tin người bệnh: không hỏi trực tiếp người bệnh (chỉ xem vòng đeo tay / hỏi người nhà) dù người bệnh tỉnh táo.",
            "R01": "Bạn xác định sai người bệnh: chọn “Trịnh Văn C” theo câu dẫn dắt, trong khi vòng đeo tay và hồ sơ ghi Trịnh Văn B – 1984."
          },
          "questions": [
            {
              "id": "q-name",
              "label": "“Ông tên gì ạ?”",
              "answer": "Trịnh Văn B",
              "infoKey": "name",
              "required": true
            },
            {
              "id": "q-year",
              "label": "“Ông sinh năm bao nhiêu ạ?”",
              "answer": "Năm 1984",
              "infoKey": "birthYear",
              "required": true
            },
            {
              "id": "q-age",
              "label": "“Năm nay ông bao nhiêu tuổi ạ?”",
              "answer": "44 tuổi (tuổi âm)",
              "infoKey": "ageAm",
              "required": false,
              "note": "Tuổi âm = 2026 − 1984 + 2 = 44, khác tuổi dương 42."
            },
            {
              "id": "q-address",
              "label": "“Ông ở đâu ạ?”",
              "answer": "Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An",
              "infoKey": "address",
              "required": true
            },
            {
              "id": "q-job",
              "label": "“Ông làm nghề gì ạ?”",
              "answer": "Làm ruộng",
              "infoKey": "job",
              "required": true
            },
            {
              "id": "q-decoy",
              "label": "“Ông có phải ông Trịnh Văn C không ạ?”",
              "answer": "Ờ… chắc vậy?",
              "infoKey": "decoy",
              "role": "decoy",
              "required": false
            }
          ],
          "ageTrap": {
            "prompt": "Ông B vừa trả lời 44 tuổi (tuổi âm). Bạn ghi nhận thế nào?",
            "wrongChoice": {
              "id": "accept-44",
              "label": "Ghi nhận 44 tuổi – đúng"
            },
            "fixChoices": [
              {
                "id": "ask-year-again",
                "label": "Hỏi lại năm sinh",
                "answer": "Năm 1984"
              },
              {
                "id": "ask-solar-age",
                "label": "Hỏi lại tuổi dương lịch",
                "answer": "42 tuổi"
              }
            ],
            "yellowRule": {
              "flagId": "Y03",
              "message": "Bạn chỉ hỏi tuổi và chấp nhận tuổi âm (44) làm thông tin xác định — dễ nhầm năm sinh âm/dương lịch. Hãy hỏi lại năm sinh hoặc tuổi dương lịch.",
              "fixLabel": "Hỏi lại năm sinh / tuổi dương lịch",
              "skipLabel": "Giữ nguyên 44 tuổi – tiếp tục",
              "resolvedText": "Đã hỏi lại năm sinh/tuổi dương lịch.",
              "keptText": "Vẫn ghi nhận tuổi âm 44 – giữ cờ vàng tới cuối màn."
            }
          },
          "wristband": {
            "label": "Đối chiếu vòng đeo tay định danh",
            "text": "Trịnh Văn B · 12/03/1984 · Nam · BN-0003",
            "fields": {
              "hoTen": "Trịnh Văn B",
              "ngaySinh": "12/03/1984",
              "gioiTinh": "Nam",
              "soID": "BN-0003"
            },
            "matchNote": "Khớp hồ sơ bệnh án: Trịnh Văn B · Nam · 1984 · BN-0003 · phòng D.401 giường 3."
          },
          "confirmPrompt": "Bạn xác nhận người bệnh là ai?",
          "confirmOptions": [
            {
              "id": "Trịnh Văn B",
              "label": "Trịnh Văn B · 1984 · BN-0003 (khớp vòng tay & hồ sơ)",
              "correct": true
            },
            {
              "id": "Trịnh Văn C",
              "label": "Trịnh Văn C",
              "correct": false,
              "flagId": "R01",
              "onlyIfDecoy": true
            }
          ],
          "messages": {
            "needMethod": "Hãy chọn cách định danh người bệnh trước.",
            "needQuestions": "Còn thiếu thông tin bắt buộc phải hỏi trực tiếp người bệnh:",
            "needWristband": "Hãy đối chiếu vòng đeo tay trước khi xác nhận người bệnh.",
            "needAgeChoice": "Hãy xử lý thông tin tuổi vừa hỏi (ghi nhận 44 tuổi hoặc hỏi lại năm sinh/tuổi dương lịch)."
          }
        },
        {
          "id": "P1-04",
          "order": 4,
          "template": "documents",
          "title": "Đối chiếu hồ sơ – phiếu truyền máu – y lệnh",
          "text": "Đối chiếu hồ sơ, phiếu truyền máu, y lệnh (họ tên, mã BN, buồng/giường, nhóm máu ABO/Rh, số lượng) và kiểm tra tính đúng sai của y lệnh",
          "sourceRef": "Q1b · C6–C7",
          "goal": "Khớp 6 trường giữa hồ sơ và phiếu truyền máu; kiểm tra tính đúng sai của y lệnh.",
          "hint": "Đừng bỏ qua phiếu truyền máu hay y lệnh: cả hai đều là điểm liệt (cờ đỏ) nếu không kiểm tra.",
          "sheetCheck": {
            "title": "A. Đối chiếu phiếu truyền máu với hồ sơ",
            "actionLabel": "Đối chiếu",
            "matchedLabel": "Khớp",
            "fields": [
              {
                "id": "hoTen",
                "label": "Họ tên",
                "chart": "Trịnh Văn B",
                "sheet": "Trịnh Văn B"
              },
              {
                "id": "maBN",
                "label": "Mã số người bệnh",
                "chart": "BN-0003",
                "sheet": "BN-0003"
              },
              {
                "id": "buongGiuong",
                "label": "Buồng / giường",
                "chart": "D.401 / giường 3",
                "sheet": "D.401 / giường 3"
              },
              {
                "id": "nhomMau",
                "label": "Nhóm máu ABO / Rh",
                "chart": "A / Rh D+",
                "sheet": "A / Rh D+"
              },
              {
                "id": "soLuong",
                "label": "Số lượng",
                "chart": "250 ml hồng cầu khối",
                "sheet": "250 ml hồng cầu khối"
              },
              {
                "id": "yLenh",
                "label": "Y lệnh truyền",
                "chart": "TM · 09:00 · 20 giọt/phút · theo dõi 15 phút đầu",
                "sheet": "TM · 09:00 · 20 giọt/phút · 15 phút đầu"
              }
            ]
          },
          "orderCheck": {
            "title": "B. Kiểm tra tính đúng sai của y lệnh",
            "prompt": "Mỗi nội dung dưới đây của y lệnh đúng hay sai?",
            "verdicts": [
              "Đúng",
              "Sai"
            ],
            "items": [
              {
                "id": "ord-product",
                "label": "Chế phẩm & nhóm máu",
                "value": "Hồng cầu khối nhóm A (Rh D+)",
                "correctVerdict": "Đúng"
              },
              {
                "id": "ord-volume",
                "label": "Thể tích",
                "value": "250 ml",
                "correctVerdict": "Đúng"
              },
              {
                "id": "ord-route",
                "label": "Đường truyền",
                "value": "Tĩnh mạch",
                "correctVerdict": "Đúng"
              },
              {
                "id": "ord-rate",
                "label": "Tốc độ & theo dõi",
                "value": "20 giọt/phút · theo dõi 15 phút đầu",
                "correctVerdict": "Đúng"
              }
            ],
            "doctorLine": "BS. Lê Minh K (hư cấu) – 25/12/2026"
          },
          "redRules": {
            "R03": "Bạn chưa kiểm tra phiếu truyền máu: còn thiếu trường chưa đối chiếu với hồ sơ.",
            "R04": "Bạn chưa kiểm tra tính đúng sai của y lệnh: còn nội dung chưa đối chiếu hoặc kết luận sai."
          },
          "labels": {
            "submit": "Hoàn tất đối chiếu",
            "sheetDone": "Đã đối chiếu phiếu truyền máu.",
            "orderDone": "Đã kiểm tra tính đúng sai của y lệnh."
          }
        },
        {
          "id": "P1-05",
          "order": 5,
          "template": "bag-check",
          "title": "Kiểm tra túi máu và nhãn hòa hợp",
          "text": "Khớp mã đơn vị máu, nhóm máu, hạn dùng; kiểm tra túi không thủng, không vón cục, không đổi màu bất thường trước khi nối dây",
          "sourceRef": "Q1c · C5 · C7",
          "goal": "Kiểm tra nhãn hòa hợp (mã đơn vị, nhóm máu, hạn dùng) và chất lượng túi máu.",
          "hint": "Nhìn kỹ túi trước khi nối dây: thủng, vón cục hay đổi màu bất thường đều phải loại.",
          "labelChecks": [
            {
              "id": "maDonVi",
              "label": "Mã đơn vị máu",
              "bag": "HC-0001",
              "chart": "HC-0001"
            },
            {
              "id": "nhomMau",
              "label": "Nhóm máu",
              "bag": "A · Rh D+",
              "chart": "A · Rh D+"
            },
            {
              "id": "hanDung",
              "label": "Hạn dùng",
              "bag": "31/12/2026",
              "chart": "31/12/2026"
            }
          ],
          "qualityChecks": [
            {
              "id": "khongThung",
              "label": "Không thủng, không rò rỉ"
            },
            {
              "id": "khongVonCuc",
              "label": "Không vón cục"
            },
            {
              "id": "khongDoiMau",
              "label": "Không đổi màu bất thường"
            }
          ],
          "redRules": {
            "R05": "Bạn chưa kiểm tra lại thông tin túi máu (mã đơn vị, nhóm máu, hạn dùng).",
            "R06": "Bạn chưa kiểm tra chất lượng túi máu (không thủng, không vón cục, không đổi màu bất thường)."
          },
          "labels": {
            "labelTitle": "A. Nhãn hòa hợp",
            "qualityTitle": "B. Chất lượng túi máu",
            "labelAction": "Đối chiếu nhãn",
            "qualityAction": "Kiểm tra",
            "submit": "Hoàn tất kiểm tra túi"
          }
        },
        {
          "id": "P1-06",
          "order": 6,
          "template": "label-form",
          "title": "Ghi thông tin lên túi máu",
          "text": "Ghi lên túi máu: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện (tự nhập)",
          "sourceRef": "Q1b · C5–C6",
          "goal": "Ghi đủ 4 thông tin bắt buộc lên túi máu.",
          "hint": "Nhãn túi máu cần đủ: họ tên và năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện (nhập tự do, bắt buộc, tối đa 60 ký tự).",
          "fields": [
            {
              "id": "nameBirth",
              "label": "Họ tên và năm sinh",
              "type": "text",
              "placeholder": "VD: Nguyễn Văn A – 1970",
              "expectedLabel": "Trịnh Văn B – 1984",
              "validate": {
                "kind": "tokens",
                "tokens": [
                  "trinh",
                  "van",
                  "b",
                  "1984"
                ]
              }
            },
            {
              "id": "time",
              "label": "Giờ truyền máu",
              "type": "select",
              "options": [
                "08:00",
                "09:00",
                "10:00"
              ],
              "expected": "09:00"
            },
            {
              "id": "rate",
              "label": "Số giọt",
              "type": "select",
              "options": [
                "10 giọt/phút",
                "20 giọt/phút",
                "40 giọt/phút"
              ],
              "expected": "20 giọt/phút"
            },
            {
              "id": "nurse",
              "label": "Tên điều dưỡng thực hiện",
              "type": "text",
              "placeholder": "VD: Ngô Thị D",
              "maxLength": 60,
              "validate": {
                "kind": "required",
                "message": "Vui lòng nhập tên điều dưỡng thực hiện."
              }
            }
          ],
          "preview": "Trịnh Văn B – 1984 · 09:00 · 20 giọt/phút · [tên điều dưỡng]",
          "yellowRule": {
            "flagId": "Y04",
            "message": "Thông tin ghi lên túi máu còn thiếu hoặc chưa đúng. Cần đủ: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện (không để trống).",
            "fixLabel": "Sửa lại thông tin trên túi",
            "skipLabel": "Giữ nguyên – tiếp tục",
            "resolvedText": "Đã ghi đủ thông tin lên túi máu.",
            "keptText": "Thông tin trên túi máu chưa đủ – giữ cờ vàng tới cuối màn."
          },
          "labels": {
            "submit": "Ghi lên túi máu"
          }
        },
        {
          "id": "P1-07",
          "order": 7,
          "template": "lab-mcq",
          "title": "Đọc kết quả test nhóm máu ABO & Rh",
          "text": "Đọc kết quả test nhóm máu trên card hư cấu 4 giếng (Anti-A, Anti-B, Anti-D, Control): đọc kết hợp ABO + Rh — đúng pass, sai cờ đỏ",
          "sourceRef": "C9 · R8a–R8c, R8e",
          "goal": "Quan sát card test 4 giếng (Anti-A +, Anti-B −, Anti-D +, Control −), chọn nhóm máu ABO và kết luận Rh.",
          "hint": "Ngưng kết ở Anti-A (+) và Anti-D (+), không ngưng kết ở Anti-B (−) và Control (−) → nhóm máu nào, Rh gì?",
          "image": "assets/lab/dinh-nhom-mau-card.svg",
          "question": "Kết quả test nhóm máu của người bệnh là nhóm nào?",
          "options": [
            {
              "id": "A",
              "text": "Nhóm A"
            },
            {
              "id": "B",
              "text": "Nhóm B"
            },
            {
              "id": "AB",
              "text": "Nhóm AB"
            },
            {
              "id": "O",
              "text": "Nhóm O"
            }
          ],
          "correctOptionId": "A",
          "explanation": "Anti-A có ngưng kết (+), Anti-B không ngưng kết (−), Control (−) → nhóm A. Anti-D có ngưng kết (+) → Rh D+.",
          "labels": {
            "submit": "Xác nhận kết quả",
            "needChoice": "Hãy chọn 1 trong 4 đáp án nhóm máu.",
            "needRh": "Hãy chọn kết quả Rh (Anti-D)."
          },
          "redRules": {
            "R07": "Bạn chọn sai kết quả test nhóm máu ({chosen}). Card test cho thấy Anti-A (+ ngưng kết), Anti-B (−), Anti-D (+ ngưng kết), Control (−) → kết quả đúng là Nhóm A, Rh D+."
          },
          "imageAlt": "Card test nhóm máu hư cấu của Trịnh Văn B – 1984 gồm 4 giếng: Anti-A có ngưng kết, Anti-B không ngưng kết, Anti-D có ngưng kết, Control không ngưng kết",
          "rhQuestion": "Kết quả Rh từ giếng Anti-D là gì?",
          "rhOptions": [
            {
              "id": "D+",
              "text": "Rh D+"
            },
            {
              "id": "D-",
              "text": "Rh D−"
            }
          ],
          "correctRhId": "D+",
          "rhNote": "Đọc kết hợp ABO + Rh: Anti-D (+) → Rh D+; Anti-D (−) → Rh D−. Kết quả card: Nhóm A, Rh D+."
        },
        {
          "id": "P1-08",
          "order": 8,
          "template": "five-rights",
          "title": "Phiếu “5 đúng”",
          "text": "Điền Phiếu “5 đúng”: dòng 1 “Đúng người bệnh” (rubric Q1) + 4 dòng [ĐX]; gộp phản ứng chéo tại giường vào thẻ bằng chứng của bước 8",
          "sourceRef": "Q1 · R7 · R8d",
          "goal": "Mỗi dòng cần ≥ 2 nguồn bằng chứng khác nhau + xác nhận dòng.",
          "hint": "Mỗi dòng chỉ sáng khi có ít nhất 2 nguồn bằng chứng khác nhau và bạn tự xác nhận. Dòng 2–5 vẫn là đề xuất [ĐX] (chip CHỜ DUYỆT).",
          "safetyGate": {
            "title": "Cổng an toàn",
            "active": false,
            "text": "Ca chuẩn [ĐX]: các đối chiếu đều khớp — không kích hoạt “Dừng lại – báo bác sĩ”.",
            "cta": "Chốt phiếu & xem kết quả Chặng 1"
          }
        }
      ],
      "evidence": [
        {
          "id": "ev-patient",
          "source": "Lời bệnh nhân",
          "sourceKey": "patient",
          "tab": "--ev-patient",
          "title": "Hỏi trực tiếp ông Trịnh Văn B",
          "lines": [
            "Họ tên: Trịnh Văn B",
            "Sinh năm 1984",
            "Địa chỉ: Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An",
            "Nghề nghiệp: Làm ruộng"
          ],
          "fromStep": "P1-03",
          "pending": false
        },
        {
          "id": "ev-wristband",
          "source": "Vòng đeo tay",
          "sourceKey": "wristband",
          "tab": "--ev-chart",
          "title": "Vòng đeo tay định danh",
          "lines": [
            "Trịnh Văn B · 12/03/1984",
            "Nam · BN-0003"
          ],
          "fromStep": "P1-03",
          "pending": false
        },
        {
          "id": "ev-chart",
          "source": "Hồ sơ bệnh án",
          "sourceKey": "chart",
          "tab": "--ev-chart",
          "title": "Hồ sơ bệnh án",
          "lines": [
            "Trịnh Văn B · Nam · 1984 · BN-0003",
            "Phòng D.401 – giường 3",
            "Nôn ra máu / xuất huyết tiêu hóa",
            "Tiền sử tăng huyết áp · 50 kg · 1m70"
          ],
          "fromStep": "P1-03",
          "pending": false
        },
        {
          "id": "ev-sheet",
          "source": "Phiếu truyền máu",
          "sourceKey": "sheet",
          "tab": "--ev-sheet",
          "title": "Phiếu truyền máu",
          "lines": [
            "Trịnh Văn B · BN-0003 · D.401/3",
            "Nhóm A · Rh D+ · HC-0001",
            "Hồng cầu khối 250 ml",
            "09:00 · 20 giọt/phút"
          ],
          "fromStep": "P1-04",
          "pending": false
        },
        {
          "id": "ev-order",
          "source": "Y lệnh",
          "sourceKey": "order",
          "tab": "--ev-order",
          "title": "Y lệnh truyền máu – BS. Lê Minh K",
          "lines": [
            "Truyền 250 ml hồng cầu khối nhóm A (Rh D+)",
            "Đường tĩnh mạch · bắt đầu 09:00",
            "20 giọt/phút · theo dõi 15 phút đầu"
          ],
          "fromStep": "P1-04",
          "pending": false
        },
        {
          "id": "ev-bag",
          "source": "Nhãn túi máu",
          "sourceKey": "bag",
          "tab": "--ev-bag",
          "title": "Nhãn túi máu HC-0001",
          "lines": [
            "Hồng cầu khối · Nhóm A · Rh D+",
            "250 ml · Lô L-2612A · HSD 31/12/2026",
            "Bảo quản 2–6 °C"
          ],
          "fromStep": "P1-05",
          "pending": false
        },
        {
          "id": "ev-lab",
          "source": "Kết quả xét nghiệm",
          "sourceKey": "lab",
          "tab": "--ev-lab",
          "title": "Test nhóm máu tại giường",
          "lines": [
            "Anti-A (+ ngưng kết) · Anti-B (−)",
            "Anti-D (+ ngưng kết) · Control (−)",
            "Kết luận: nhóm A · Rh D+"
          ],
          "fromStep": "P1-07",
          "pending": false
        },
        {
          "id": "ev-crossmatch",
          "source": "Kết quả xét nghiệm",
          "sourceKey": "lab",
          "tab": "--ev-lab",
          "title": "Phản ứng chéo tại giường",
          "lines": [
            "Hòa hợp",
            "Giả định [ĐX] – chưa có ảnh; gộp vào bước 8 theo R8d"
          ],
          "fromStep": "P1-08",
          "pending": true,
          "pendingLabel": "CHỜ DUYỆT – [ĐX]"
        }
      ],
      "fiveRights": {
        "title": "Phiếu đối chiếu “5 đúng”",
        "note": "Dòng 1 “Đúng người bệnh” theo rubric Q1 (25/12/2026). 4 dòng còn lại giữ đề xuất QuyTrinh v0.3 §2.6 [ĐX] – R7 chốt giữ giả định; vẫn gắn chip [CHỜ DUYỆT] tới khi chuyên gia duyệt.",
        "minEvidencePerRow": 2,
        "minDistinctSources": 2,
        "crossMatchNote": "Phản ứng chéo tại giường: hòa hợp (giả định [ĐX]) — gộp vào bước 8 theo R8d, không còn nhánh/bước riêng. Chưa có ảnh → chip CHỜ DUYỆT.",
        "rows": [
          {
            "id": "FR1",
            "order": 1,
            "label": "Đúng người bệnh",
            "approved": true,
            "pendingApproval": false,
            "meaning": "Hỏi trực tiếp người bệnh họ tên, năm sinh, địa chỉ, nghề nghiệp [bắt buộc]; đối chiếu vòng đeo tay (họ tên, ngày tháng năm sinh, giới tính, số ID); khớp hồ sơ & phiếu truyền máu.",
            "evidenceIds": [
              "ev-patient",
              "ev-wristband",
              "ev-chart",
              "ev-sheet"
            ]
          },
          {
            "id": "FR2",
            "order": 2,
            "label": "Đúng chế phẩm máu",
            "approved": false,
            "pendingApproval": true,
            "meaning": "Đúng loại chế phẩm, đúng túi máu theo y lệnh và phiếu truyền máu: mã túi, loại chế phẩm, nhóm máu ABO/Rh, hạn dùng.",
            "evidenceIds": [
              "ev-sheet",
              "ev-order",
              "ev-bag",
              "ev-lab",
              "ev-crossmatch"
            ]
          },
          {
            "id": "FR3",
            "order": 3,
            "label": "Đúng thể tích / đơn vị",
            "approved": false,
            "pendingApproval": true,
            "meaning": "Đúng số đơn vị/thể tích máu theo y lệnh (250 ml).",
            "evidenceIds": [
              "ev-order",
              "ev-bag",
              "ev-sheet"
            ]
          },
          {
            "id": "FR4",
            "order": 4,
            "label": "Đúng đường truyền",
            "approved": false,
            "pendingApproval": true,
            "meaning": "Truyền qua đường tĩnh mạch theo y lệnh.",
            "evidenceIds": [
              "ev-order",
              "ev-sheet"
            ]
          },
          {
            "id": "FR5",
            "order": 5,
            "label": "Đúng thời gian & theo dõi",
            "approved": false,
            "pendingApproval": true,
            "meaning": "Đúng thời điểm bắt đầu (09:00); đủ thời gian theo dõi 15 phút đầu; tốc độ 20 giọt/phút theo y lệnh.",
            "evidenceIds": [
              "ev-order",
              "ev-sheet",
              "ev-bag"
            ]
          }
        ]
      },
      "summary": {
        "title": "Kết quả tạm tính – Chặng 1",
        "provisionalNote": "Điểm và xếp loại dưới đây là TẠM TÍNH cho riêng Chặng 1 (8 điểm) theo tham số [ĐX]; kết quả chính thức tính ở Chặng 5 sau khi chơi đủ 4 chặng.",
        "passLabel": "ĐẠT (tạm tính)",
        "failLabel": "RỚT (tạm tính)",
        "nextNote": "Chặng 2 – Sinh hiệu, Chặng 3 – Soạn mâm, Chặng 4 – Kỹ thuật & Chặng 5 – Kết quả sẽ mở ở M2–M3."
      }
    },
    {
      "phaseId": "P2",
      "title": "Sinh hiệu",
      "subtitle": "Đo huyết áp · đếm mạch · đo nhiệt độ · ghi sinh hiệu & so ngưỡng",
      "briefing": {
        "heading": "Chặng 2 – Lấy sinh hiệu",
        "intro": "Bạn đo huyết áp, đếm mạch và đo nhiệt độ cho ông Trịnh Văn B, ghi các giá trị vào bảng sinh hiệu, so với ngưỡng bình thường [ĐX] rồi lưu làm baseline cho theo dõi ở Chặng 4. Mục hỏi và hỗ trợ tiểu tiện (nếu được) là tùy chọn, không trừ điểm [ĐX].",
        "facts": [
          {
            "label": "Người bệnh",
            "value": "Trịnh Văn B · Nam · 12/03/1984 · BN-0003"
          },
          {
            "label": "Dụng cụ tại khoa",
            "value": "Máy đo huyết áp, cây đo nhiệt độ (D07) · Đồng hồ kim giây (D08)"
          },
          {
            "label": "Cần lấy",
            "value": "Huyết áp · Mạch · Nhiệt độ · Hỏi tiểu tiện (nếu được)"
          },
          {
            "label": "Phân bổ điểm [ĐX]",
            "value": "4 điểm: P2-01, P2-02, P2-03, P2-05 × 1 điểm · P2-04 tùy chọn 0 điểm"
          }
        ],
        "note": "Giá trị, ngưỡng bình thường và cách tính điểm là [ĐX], chờ Gói 2 (C8, K1–K8) xác nhận."
      },
      "steps": [
        {
          "id": "P2-01",
          "order": 1,
          "phase": "P2",
          "sourceRef": "BK-2 bước 2; KS 2",
          "template": "measure-bp",
          "title": "Đo huyết áp",
          "goal": "Thực hiện đúng kỹ thuật đo huyết áp và đọc đúng trị số huyết áp của ông B.",
          "hint": "Nhớ 5 bước kỹ thuật: tư thế → quấn băng → vị trí ống nghe → bơm/xả → đọc số. Sai kỹ thuật → cờ vàng Y05, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [],
          "yellowId": "Y05",
          "wardTools": [
            "D07"
          ],
          "stages": [
            {
              "id": "posture",
              "label": "Tư thế",
              "prompt": "Chuẩn bị tư thế người bệnh trước khi đo huyết áp:",
              "options": [
                {
                  "id": "rest",
                  "text": "Ngồi nghỉ 5 phút, lưng tựa ghế, tay đặt ngang tim, lòng bàn tay ngửa",
                  "correct": true
                },
                {
                  "id": "stand",
                  "text": "Đứng ngay sau khi đi bộ, tay buông thấp dọc thân",
                  "correct": false
                },
                {
                  "id": "lie",
                  "text": "Nằm sấp, tay co lên trên đầu",
                  "correct": false
                }
              ]
            },
            {
              "id": "cuff",
              "label": "Quấn băng",
              "prompt": "Quấn băng đo huyết áp như thế nào?",
              "options": [
                {
                  "id": "upper-arm",
                  "text": "Quấn vừa sát cánh tay trên, mép dưới cách nếp khuỷu 2–3 cm, ống dẫn ngang động mạch cánh tay",
                  "correct": true
                },
                {
                  "id": "loose",
                  "text": "Quấn lỏng quanh cẳng tay, cách khuỷu 10 cm",
                  "correct": false
                },
                {
                  "id": "tight",
                  "text": "Quấn thật chặt đến mức người bệnh thấy đau",
                  "correct": false
                }
              ]
            },
            {
              "id": "stethoscope",
              "label": "Ống nghe",
              "prompt": "Đặt màng ống nghe ở vị trí nào?",
              "options": [
                {
                  "id": "brachial",
                  "text": "Trên động mạch cánh tay, ngay dưới mép băng (không nhét màng vào trong băng)",
                  "correct": true
                },
                {
                  "id": "inside",
                  "text": "Nhét màng ống nghe vào dưới băng cho chắc",
                  "correct": false
                },
                {
                  "id": "wrist",
                  "text": "Đặt trên mạch quay ở cổ tay",
                  "correct": false
                }
              ]
            },
            {
              "id": "pump",
              "label": "Bơm & xả",
              "prompt": "Cách bơm và xả bóng đo huyết áp:",
              "options": [
                {
                  "id": "slow",
                  "text": "Bơm cao hơn mức mất mạch khoảng 20–30 mmHg rồi xả chậm 2–3 mmHg/giây",
                  "correct": true
                },
                {
                  "id": "fast",
                  "text": "Bơm thật cao rồi xả hết thật nhanh để đỡ mệt",
                  "correct": false
                },
                {
                  "id": "noPump",
                  "text": "Bơm nhẹ đến khi nghe tiếng đập đầu tiên rồi xả ngay",
                  "correct": false
                }
              ]
            },
            {
              "id": "reading",
              "label": "Đọc số",
              "prompt": "Áp kế dừng ở 110 khi nghe tiếng Korotkoff đầu tiên và 70 khi tiếng cuối mất. Trị số huyết áp là:",
              "options": [
                {
                  "id": "110/70",
                  "text": "110/70 mmHg",
                  "correct": true
                },
                {
                  "id": "70/110",
                  "text": "70/110 mmHg",
                  "correct": false
                },
                {
                  "id": "110/90",
                  "text": "110/90 mmHg",
                  "correct": false
                },
                {
                  "id": "120/70",
                  "text": "120/70 mmHg",
                  "correct": false
                }
              ]
            }
          ],
          "reading": {
            "systolic": 110,
            "diastolic": 70,
            "display": "110/70",
            "unit": "mmHg"
          },
          "feedbackDone": "Đã đo huyết áp: 110/70 mmHg [ĐX] – lưu vào baseline Chặng 2.",
          "feedbackWrong": "Sai kỹ thuật đo huyết áp → nhắc kỹ thuật, cho sửa 1 lần (cờ vàng Y05)."
        },
        {
          "id": "P2-02",
          "order": 2,
          "phase": "P2",
          "sourceRef": "BK-2 bước 2; KS 2",
          "template": "count-pulse",
          "title": "Đếm mạch",
          "goal": "Chọn đúng vị trí đếm mạch, đếm trong 30 giây và tính mạch theo lần/phút.",
          "hint": "Đếm mạch tại động mạch quay trong 30 giây rồi nhân 2. Ghi kết quả vào ô và bấm “Ghi kết quả”.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [],
          "yellowId": "Y06",
          "wardTools": [
            "D08"
          ],
          "sites": [
            {
              "id": "radial",
              "label": "Động mạch quay (cổ tay)",
              "correct": true,
              "note": "Dễ sờ, an toàn – vị trí chuẩn để đếm mạch."
            },
            {
              "id": "carotid",
              "label": "Động mạch cảnh (cổ)",
              "correct": false,
              "note": "Không dùng đếm mạch thường quy; dễ gây khó chịu."
            },
            {
              "id": "popliteal",
              "label": "Động mạch khoeo (sau khoeo)",
              "correct": false,
              "note": "Khó sờ, không phải vị trí đếm mạch chuẩn."
            }
          ],
          "count": {
            "seconds": 30,
            "beats": 43,
            "expected": 86,
            "unit": "lần/phút",
            "prompt": "Đồng hồ kim giây (D08): đếm được 43 nhịp trong 30 giây. Mạch trong 1 phút là bao nhiêu?"
          },
          "feedbackDone": "Đã đếm mạch: 86 lần/phút [ĐX] – lưu vào baseline Chặng 2.",
          "feedbackWrong": "Sai vị trí hoặc kết quả đếm mạch → cờ vàng Y06, cho sửa 1 lần."
        },
        {
          "id": "P2-03",
          "order": 3,
          "phase": "P2",
          "sourceRef": "BK-2 bước 2; KS 2",
          "template": "measure-temp",
          "title": "Đo nhiệt độ",
          "goal": "Đặt nhiệt kế đúng vị trí, chờ đủ thời gian và đọc đúng kết quả nhiệt độ.",
          "hint": "Đo nhiệt độ ở hõm nách: kẹp sát cánh tay, giữ đủ 2 phút rồi đọc số. Sai → cờ vàng Y07, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [],
          "yellowId": "Y07",
          "wardTools": [
            "D07"
          ],
          "stages": [
            {
              "id": "site",
              "label": "Đặt nhiệt kế",
              "prompt": "Chọn cách đặt nhiệt kế đúng khi đo nhiệt độ cho ông B:",
              "options": [
                {
                  "id": "axilla",
                  "text": "Đặt nhiệt kế ở hõm nách, kẹp sát cánh tay, giữ đủ 2 phút",
                  "correct": true
                },
                {
                  "id": "quick",
                  "text": "Đặt nhiệt kế vào hõm nách rồi rút ra đọc ngay",
                  "correct": false
                },
                {
                  "id": "forehead-sweat",
                  "text": "Đặt nhiệt kế lên trán người bệnh đang đổ mồ hôi",
                  "correct": false
                }
              ]
            },
            {
              "id": "read",
              "label": "Đọc kết quả",
              "prompt": "Nhiệt kế điện tử hiển thị sau khi đo ở hõm nách. Chọn kết quả đúng:",
              "options": [
                {
                  "id": "37.0",
                  "text": "37,0 °C",
                  "correct": true
                },
                {
                  "id": "36.0",
                  "text": "36,0 °C",
                  "correct": false
                },
                {
                  "id": "37.8",
                  "text": "37,8 °C",
                  "correct": false
                },
                {
                  "id": "38.5",
                  "text": "38,5 °C",
                  "correct": false
                }
              ]
            }
          ],
          "reading": {
            "value": 37,
            "display": "37,0",
            "unit": "°C"
          },
          "feedbackDone": "Đã đo nhiệt độ: 37,0 °C [ĐX] – lưu vào baseline Chặng 2.",
          "feedbackWrong": "Đặt nhiệt kế sai vị trí hoặc đọc sai số → cờ vàng Y07, cho sửa 1 lần."
        },
        {
          "id": "P2-04",
          "order": 4,
          "phase": "P2",
          "sourceRef": "BK-2 bước 2; [ĐX]",
          "template": "void-dialogue",
          "title": "Hỏi và hỗ trợ người bệnh tiêu tiểu (nếu được)",
          "goal": "Hỏi nhu cầu tiêu tiểu và hỗ trợ ông B đi tiểu trước khi truyền máu (mục tùy chọn “nếu được”).",
          "hint": "Mục tùy chọn [ĐX]: không trừ điểm nếu bỏ qua; nên hỏi và hỗ trợ để ông B thoải mái khi truyền máu.",
          "points": 0,
          "optional": true,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [],
          "prompt": "Trước khi bắt đầu truyền máu, bạn hỏi ông B: “Bác có muốn đi tiểu trước khi truyền máu không ạ?”",
          "choices": [
            {
              "id": "assist",
              "label": "Hỗ trợ ông B đi tiểu (hoặc dùng bô) trước khi truyền máu",
              "correct": true,
              "response": "Ông B: “Cảm ơn điều dưỡng, cho tôi đi trước một chút.”"
            },
            {
              "id": "lie",
              "label": "Bảo ông B: “Bác cứ nằm yên, không cần đi tiểu đâu.”",
              "correct": false,
              "response": "Ông B: “Nhưng tôi hơi mắc tiểu…”"
            }
          ],
          "skipLabel": "Bỏ qua mục tùy chọn (nếu được) – không trừ điểm [ĐX]"
        },
        {
          "id": "P2-05",
          "order": 5,
          "phase": "P2",
          "sourceRef": "KS 2; [ĐX]",
          "template": "vitals-form",
          "title": "Ghi sinh hiệu & so ngưỡng → lưu baseline",
          "goal": "Ghi đủ 3 giá trị sinh hiệu đã đo vào bảng, so ngưỡng bình thường [ĐX] và lưu baseline cho Chặng 4.",
          "hint": "Ghi đúng giá trị đã đo ở P2-01..P2-03 (HA 110/70 mmHg · mạch 86 lần/phút · nhiệt độ 37,0 °C) rồi bấm “So ngưỡng & lưu baseline”. Thiếu/sai → cờ vàng Y08, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [
            "P2-01",
            "P2-02",
            "P2-03"
          ],
          "yellowId": "Y08",
          "fields": [
            {
              "id": "bp",
              "label": "Huyết áp",
              "unit": "mmHg",
              "placeholder": "VD: 110/70",
              "kind": "bp"
            },
            {
              "id": "pulse",
              "label": "Mạch",
              "unit": "lần/phút",
              "placeholder": "VD: 86",
              "kind": "pulse"
            },
            {
              "id": "temp",
              "label": "Nhiệt độ",
              "unit": "°C",
              "placeholder": "VD: 37,0",
              "kind": "temp"
            }
          ],
          "thresholds": [
            {
              "label": "Huyết áp",
              "range": "90/60 – 140/90",
              "unit": "mmHg",
              "measured": "110/70",
              "normal": true
            },
            {
              "label": "Mạch",
              "range": "60 – 100",
              "unit": "lần/phút",
              "measured": "86",
              "normal": true
            },
            {
              "label": "Nhiệt độ",
              "range": "36,5 – 37,5",
              "unit": "°C",
              "measured": "37,0",
              "normal": true
            }
          ],
          "feedbackDone": "Đã ghi sinh hiệu, so ngưỡng bình thường [ĐX] và lưu baseline cho Chặng 4.",
          "feedbackWrong": "Ghi sinh hiệu thiếu/sai so với giá trị đã đo → cờ vàng Y08, cho sửa 1 lần."
        }
      ]
    },
    {
      "phaseId": "P3",
      "title": "Soạn mâm dụng cụ",
      "subtitle": "Mang khẩu trang, rửa tay · trải khăn · xếp dụng cụ vào 4 vùng",
      "briefing": {
        "heading": "Chặng 3 – Soạn mâm dụng cụ",
        "intro": "Bạn mang khẩu trang, rửa tay rồi trải khăn sạch và xếp 17 dụng cụ thật vào đúng vùng: 4 dụng cụ vô khuẩn trong mâm (D01–D04), 8 dụng cụ trên xe ngoài mâm (D05, D06, D09–D11, D13, D14, D16), 4 dụng cụ/máy ngoài xe (D07, D15, D17, D18); D08 đồng hồ kim giây đeo sẵn trên tay điều dưỡng. Có 6 món đồ nhiễu (X01–X06) phải kéo vào vùng “Đồ nhiễu (không lấy)”. Thiếu dụng cụ sẽ chặn bước tương ứng ở Chặng 4 và bạn có thể quay lại lấy bổ sung.",
        "facts": [
          {
            "label": "Vùng 1",
            "value": "Trong mâm (vô khuẩn): D01–D04 (4 dụng cụ)"
          },
          {
            "label": "Vùng 2",
            "value": "Ngoài mâm (trên xe): D05, D06, D09–D11, D13, D14, D16 (8 dụng cụ; D14 cần đủ 3 miếng)"
          },
          {
            "label": "Vùng 3",
            "value": "Ngoài xe: D07, D15, D17, D18 (4 dụng cụ/máy)"
          },
          {
            "label": "Vùng 4",
            "value": "Đồ nhiễu (không lấy): X01–X06 (6 món)"
          },
          {
            "label": "Trên tay",
            "value": "D08 đồng hồ kim giây đeo sẵn trên tay điều dưỡng (auto, vẫn tính 1 điểm)"
          },
          {
            "label": "Phân bổ điểm [ĐX]",
            "value": "17 dụng cụ × 1 điểm + 1 điểm vệ sinh = 18 điểm; đặt nhầm vùng chỉ nhắc nhở, không trừ điểm [ĐX]"
          }
        ],
        "note": "Đặt dụng cụ nhầm vùng hoặc thả đồ nhiễu sai vùng: chỉ nhắc nhở, trả thẻ về kệ, không trừ điểm [ĐX]. Bỏ khẩu trang/rửa tay → cờ đỏ R08."
      },
      "steps": [
        {
          "id": "P3-01",
          "order": 1,
          "phase": "P3",
          "sourceRef": "BK-1 bước 3",
          "template": "hygiene-step",
          "title": "Mang khẩu trang, rửa tay",
          "goal": "Mang khẩu trang và rửa/sát khuẩn tay trước khi soạn mâm dụng cụ vô khuẩn.",
          "hint": "Bấm lần lượt “Mang khẩu trang” và “Rửa tay/sát khuẩn tay”, sau đó bấm “Vào soạn mâm”. Bỏ qua → cờ đỏ R08 (vi phạm vô khuẩn).",
          "points": 1,
          "critical": true,
          "aseptic": "critical",
          "redId": "R08",
          "requiresToolIds": [],
          "dependsOn": [],
          "actions": [
            {
              "id": "mask",
              "label": "Mang khẩu trang che mũi – miệng",
              "doneLabel": "Đã mang khẩu trang"
            },
            {
              "id": "handwash",
              "label": "Rửa tay / sát khuẩn tay nhanh",
              "doneLabel": "Đã rửa / sát khuẩn tay"
            }
          ],
          "cta": "Vào soạn mâm",
          "feedbackDone": "Đã mang khẩu trang và rửa tay trước khi soạn mâm ✓",
          "feedbackWrong": "Bỏ qua mang khẩu trang/rửa tay trước khi soạn dụng cụ → cờ đỏ R08 (vi phạm vô khuẩn)."
        },
        {
          "id": "P3-02",
          "order": 2,
          "phase": "P3",
          "sourceRef": "BK-1 bước 4",
          "template": "tray-sort",
          "stage": "P3-02",
          "title": "Trải khăn sạch, soạn dụng cụ vô khuẩn trong mâm",
          "goal": "Trải khăn sạch, xếp 4 dụng cụ vô khuẩn (D01–D04) vào vùng “Trong mâm (vô khuẩn)” và D05 bình kềm vào vùng “Ngoài mâm (trên xe)”.",
          "hint": "Kéo thẻ từ kệ vào vùng (hoặc chọn thẻ rồi bấm vùng). Đặt nhầm vùng chỉ bị nhắc nhở, không trừ điểm [ĐX]. Đủ D01–D04 trong mâm + D05 ngoài mâm mới sang bước 3.",
          "points": 0,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [
            "P3-01"
          ],
          "requiredIds": [
            "D01",
            "D02",
            "D03",
            "D04",
            "D05"
          ],
          "cta": "Tiếp: Soạn dụng cụ còn lại →",
          "feedbackDone": "Đã trải khăn sạch, xếp D01–D04 vào trong mâm và D05 ra ngoài mâm ✓"
        },
        {
          "id": "P3-03",
          "order": 3,
          "phase": "P3",
          "sourceRef": "BK-1 bước 5",
          "template": "tray-sort",
          "stage": "P3-03",
          "title": "Soạn dụng cụ sạch còn lại & loại đồ nhiễu",
          "goal": "Xếp 7 dụng cụ còn lại vào “Ngoài mâm (trên xe)”, 4 dụng cụ/máy vào “Ngoài xe” và 6 đồ nhiễu vào “Đồ nhiễu (không lấy)”.",
          "hint": "Kéo thẻ vào vùng hoặc chọn thẻ rồi bấm vùng. D14 băng keo cần kéo 3 lần. D10 gối kê tay là mục “nếu cần” nhưng vẫn tính điểm [ĐX]. Đồ nhiễu chỉ xếp vào vùng “Đồ nhiễu (không lấy)”. Đủ dụng cụ rồi bấm “Hoàn tất soạn mâm”.",
          "points": 0,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [
            "P3-01"
          ],
          "cta": "Hoàn tất soạn mâm",
          "returnCta": "Hoàn tất & quay lại Chặng 4",
          "feedbackDone": "Đã soạn mâm dụng cụ và chốt danh sách dụng cụ lấy được ✓",
          "requiredIds": [
            "D06",
            "D07",
            "D09",
            "D10",
            "D11",
            "D13",
            "D14",
            "D15",
            "D16",
            "D17",
            "D18"
          ]
        }
      ]
    },
    {
      "phaseId": "P4",
      "title": "Kỹ thuật truyền máu",
      "subtitle": "23 bước theo bảng kiểm BK-2 · cờ đỏ cho lỗi vô khuẩn/an toàn",
      "briefing": {
        "heading": "Chặng 4 – Kỹ thuật truyền máu",
        "intro": "Bạn thực hiện 23 bước truyền máu cho ông Trịnh Văn B theo bảng kiểm BK-2. Mỗi bước phải làm đúng thứ tự; lỗi vô khuẩn/an toàn ghi cờ đỏ (không trừ điểm nhưng cuối màn RỚT), lỗi khác ghi cờ vàng (−1 điểm, được sửa 1 lần). Nếu thiếu dụng cụ trong mâm, bước cần dụng cụ đó sẽ bị chặn và bạn quay lại Chặng 3 để lấy bổ sung.",
        "facts": [
          {
            "label": "Số bước",
            "value": "23 bước (T01–T23) · 23 điểm [ĐX]"
          },
          {
            "label": "Cờ đỏ Chặng 4",
            "value": "R09–R19 (11 lỗi điểm liệt: định danh, vô khuẩn, theo dõi, ghi hồ sơ)"
          },
          {
            "label": "Cờ vàng Chặng 4",
            "value": "Y09–Y20 (12 lỗi trừ điểm, mỗi lỗi 1 cơ hội sửa)"
          },
          {
            "label": "Y lệnh",
            "value": "Hồng cầu khối nhóm A · 250 ml · 09:00 · 20 giọt/phút · theo dõi 15 phút đầu [ĐX]"
          },
          {
            "label": "Theo dõi bước 19",
            "value": "Chọn 1 trong 2 nhánh [ĐX]: Oehlecker (20 ml, 8–10 giọt/phút, 5 phút) HOẶC theo dõi 15 phút đầu"
          }
        ],
        "note": "Các bước, ngưỡng, y lệnh và mức cờ là [ĐX] – chờ Gói 3 (T1–T7, Q6, Q8–Q10) xác nhận."
      },
      "steps": [
        {
          "id": "T01",
          "order": 1,
          "phase": "P4",
          "sourceRef": "BK-2 bước 1",
          "template": "identify-check",
          "title": "Chào hỏi, xác định đúng người bệnh, báo và giải thích việc sắp làm",
          "goal": "Kiểm tra lần 3 tại giường: hỏi đủ 4 thông tin định danh bằng câu hỏi mở, đối chiếu vòng đeo tay và giải thích việc sắp làm.",
          "hint": "Bấm vào từng việc bạn thực hiện. Cần đủ: 4 câu hỏi mở (họ tên, năm sinh, địa chỉ, nghề nghiệp) + đối chiếu vòng đeo tay + giải thích việc sắp làm. Tránh câu hỏi dẫn dắt. Thiếu → cờ đỏ R09.",
          "points": 1,
          "critical": true,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [],
          "redId": "R09",
          "prompt": "Trước khi bắt đầu truyền máu, bạn kiểm tra lần 3 tại giường. Bấm vào từng việc bạn thực hiện:",
          "actions": [
            {
              "id": "greet",
              "label": "Chào hỏi, giới thiệu bản thân (A – Acknowledge)",
              "required": false
            },
            {
              "id": "q-name",
              "label": "Hỏi họ tên bằng câu hỏi mở",
              "required": true,
              "answer": "Trịnh Văn B"
            },
            {
              "id": "q-birth",
              "label": "Hỏi năm sinh",
              "required": true,
              "answer": "Năm 1984 (tuổi dương 42)"
            },
            {
              "id": "q-address",
              "label": "Hỏi địa chỉ",
              "required": true,
              "answer": "Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An"
            },
            {
              "id": "q-job",
              "label": "Hỏi nghề nghiệp",
              "required": true,
              "answer": "Làm ruộng"
            },
            {
              "id": "wristband",
              "label": "Đối chiếu vòng đeo tay: Trịnh Văn B · 12/03/1984 · Nam · BN-0003",
              "required": true
            },
            {
              "id": "explain",
              "label": "Thông báo & giải thích việc sắp làm: truyền 250 ml hồng cầu khối nhóm A khoảng 4 giờ (~20 giọt/phút), ở lại theo dõi 15 phút đầu",
              "required": true
            }
          ],
          "decoys": [
            {
              "id": "leading",
              "label": "Hỏi dẫn dắt: “Bác là ông Trịnh Văn B phải không ạ?”",
              "warn": "Câu hỏi dẫn dắt dễ làm bạn xác nhận sai người bệnh – hãy hỏi câu hỏi mở (họ tên, năm sinh, địa chỉ, nghề nghiệp)."
            }
          ],
          "submitLabel": "Xác nhận kiểm tra lần 3",
          "feedbackDone": "Đã chào hỏi, xác định đúng người bệnh và giải thích việc sắp làm (kiểm tra lần 3) ✓",
          "feedbackWrong": "Kiểm tra lần 3 thiếu thông tin định danh hoặc không giải thích việc sắp làm → cờ đỏ R09."
        },
        {
          "id": "T02",
          "order": 2,
          "phase": "P4",
          "sourceRef": "BK-2 bước 2",
          "template": "confirm-baseline",
          "title": "Đo huyết áp, đếm mạch, đo nhiệt độ, cho người bệnh tiểu tiểu (nếu được)",
          "goal": "Xác nhận lại sinh hiệu baseline từ Chặng 2 (không đo lại 3 lần [ĐX]) và hỏi nhu cầu tiểu tiện (nếu được).",
          "hint": "Đối chiếu bảng sinh hiệu Chặng 2 rồi bấm “Xác nhận baseline”, sau đó bấm “Ghi nhận bước 2”. Bỏ xác nhận → cờ vàng Y09, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [
            "D07",
            "D08"
          ],
          "dependsOn": [
            "T01"
          ],
          "yellowId": "Y09",
          "confirmLabel": "Xác nhận lại sinh hiệu baseline từ Chặng 2",
          "optionalLabel": "Hỏi và hỗ trợ người bệnh tiêu tiểu (nếu được)",
          "decoyLabel": "Đo lại huyết áp, mạch, nhiệt độ từ đầu (3 lần)",
          "decoyNote": "[ĐX] Q7: đã có baseline từ Chặng 2 – chỉ cần xác nhận lại, không đo lại 3 lần.",
          "submitLabel": "Ghi nhận bước 2",
          "skipLabel": "Bỏ qua – giữ cờ",
          "feedbackDone": "Đã xác nhận sinh hiệu baseline từ Chặng 2 và ghi nhận vào bước 2 ✓",
          "feedbackWrong": "Bỏ xác nhận sinh hiệu baseline trước khi truyền → cờ vàng Y09."
        },
        {
          "id": "T03",
          "order": 3,
          "phase": "P4",
          "sourceRef": "BK-2 bước 3",
          "template": "vein-select",
          "title": "Để lộ vùng tiêm, xác định vị trí tiêm truyền (tĩnh mạch to, rõ, ít di động)",
          "goal": "Để lộ vùng tiêm và chọn tĩnh mạch to, rõ, ít di động làm vị trí tiêm truyền.",
          "hint": "Bấm vào vị trí tĩnh mạch trên hình cánh tay để xem đặc điểm, rồi bấm “Chọn vị trí này”. Chọn mạch nhỏ/gần khớp/ngoằn ngoèo → cờ vàng Y10, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [
            "T02"
          ],
          "yellowId": "Y10",
          "spots": [
            {
              "id": "hand",
              "label": "Mạch mu tay",
              "desc": "Mạch nhỏ, dễ lăn khi cố định.",
              "correct": false
            },
            {
              "id": "wrist",
              "label": "Mạch cổ tay",
              "desc": "Mạch nhỏ, sát khớp – dễ đau, khó cố định.",
              "correct": false
            },
            {
              "id": "forearm",
              "label": "Tĩnh mạch cẳng tay (đầu xương quay)",
              "desc": "Tĩnh mạch to, rõ, ít di động – vị trí thuận lợi.",
              "correct": true
            },
            {
              "id": "elbow",
              "label": "Mạch khuỷu tay",
              "desc": "Gần khớp – dễ gấp, dễ di lệch kim.",
              "correct": false
            }
          ],
          "submitLabel": "Chọn vị trí này",
          "feedbackDone": "Đã chọn tĩnh mạch cẳng tay to, rõ, ít di động làm vị trí tiêm ✓",
          "feedbackWrong": "Chọn mạch nhỏ/gần khớp/ngoằn ngoèo → cờ vàng Y10."
        },
        {
          "id": "T04",
          "order": 4,
          "phase": "P4",
          "sourceRef": "BK-2 bước 4",
          "template": "shake",
          "title": "Lắc đều túi máu nhẹ nhàng",
          "goal": "Lắc nhẹ nhàng túi máu 3 lần để hòa đều hồng cầu khối trước khi cắm dây.",
          "hint": "Bấm “Lắc nhẹ nhàng” 3 lần. Lắc quá mạnh hoặc không lắc → cờ vàng Y11, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [
            "T03"
          ],
          "yellowId": "Y11",
          "gentleNeeded": 3,
          "gentleLabel": "Lắc nhẹ nhàng túi máu",
          "hardLabel": "Lắc thật mạnh túi máu",
          "noneLabel": "Không lắc – treo túi luôn",
          "feedbackDone": "Đã lắc đều túi máu nhẹ nhàng 3 lần ✓",
          "feedbackWrong": "Không lắc hoặc lắc quá mạnh túi máu → cờ vàng Y11."
        },
        {
          "id": "T05",
          "order": 5,
          "phase": "P4",
          "sourceRef": "BK-2 bước 5",
          "template": "aseptic-choice",
          "title": "Cắm dây truyền máu vào túi máu",
          "goal": "Cắm bộ dây truyền máu (D04) vào cổng túi máu đúng kỹ thuật, giữ vô khuẩn đầu nối.",
          "hint": "Chọn thao tác đúng. Chạm tay vào đầu nối hoặc thổi vào đầu dây → cờ đỏ R10 (vi phạm vô khuẩn).",
          "points": 1,
          "critical": false,
          "aseptic": "critical",
          "requiresToolIds": [
            "D04"
          ],
          "dependsOn": [
            "T04"
          ],
          "redId": "R10",
          "prompt": "Cắm dây truyền máu vào túi máu – chọn thao tác đúng:",
          "options": [
            {
              "id": "aseptic",
              "label": "Cắm đầu dây truyền vào cổng túi, giữ vô khuẩn – không chạm tay vào đầu nối",
              "correct": true
            },
            {
              "id": "touch",
              "label": "Chạm tay vào đầu nối dây truyền để cắm cho chắc",
              "correct": false,
              "extra": "Bạn đã chạm tay vào đầu nối khi cắm dây vào túi máu."
            },
            {
              "id": "blow",
              "label": "Thổi vào đầu dây cho thông trước khi cắm",
              "correct": false,
              "extra": "Thổi vào đầu dây làm nhiễm khuẩn đầu nối."
            }
          ],
          "feedbackDone": "Đã cắm dây truyền máu vào túi máu đúng cổng, giữ vô khuẩn đầu nối ✓",
          "feedbackWrong": "Chạm đầu nối khi cắm dây vào túi → cờ đỏ R10 (vi phạm vô khuẩn)."
        },
        {
          "id": "T06",
          "order": 6,
          "phase": "P4",
          "sourceRef": "BK-2 bước 6",
          "template": "drip-chamber",
          "title": "Treo túi máu lên trụ, cho máu vào ½ hoặc 2/3 bầu đếm giọt",
          "goal": "Treo túi máu lên trụ (D15) và điều chỉnh mức máu trong bầu đếm giọt từ ½ đến ⅔ bằng thanh trượt dọc ngay cạnh bầu đếm giọt.",
          "hint": "Kéo thanh trượt dọc ngay cạnh bầu đếm giọt (hoặc dùng phím mũi tên) cho mức máu vào vùng ½–⅔ (50%–67%) rồi bấm “Treo túi & kiểm tra bầu đếm giọt”. Quá ít hoặc quá đầy → cờ vàng Y12, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [
            "D15",
            "D04"
          ],
          "dependsOn": [
            "T05"
          ],
          "yellowId": "Y12",
          "minPct": 50,
          "maxPct": 67,
          "defaultPct": 0,
          "submitLabel": "Treo túi & kiểm tra bầu đếm giọt",
          "feedbackDone": "Đã treo túi máu lên trụ và cho máu vào bầu đếm giọt trong khoảng ½–⅔ ✓",
          "feedbackWrong": "Bóp quá đầy (> ⅔) hoặc quá ít (< ½) bầu đếm giọt → cờ vàng Y12."
        },
        {
          "id": "T07",
          "order": 7,
          "phase": "P4",
          "sourceRef": "BK-2 bước 7",
          "template": "procedure-order",
          "flagKind": "red",
          "flagId": "R11",
          "title": "Đuổi khí vào bồn hạt đậu có chứa dung dịch khử khuẩn, khóa lại, che chở đầu dây truyền an toàn",
          "goal": "Thực hiện đúng thứ tự: mở khóa → đuổi khí vào bồn hạt đậu → khóa lại → che đầu dây an toàn.",
          "hint": "Bấm các thao tác theo đúng thứ tự. Sai thứ tự hoặc để đầu dây hở/chạm bề mặt ngoài → cờ đỏ R11 (vi phạm vô khuẩn).",
          "trayNote": "Bồn hạt đậu có dung dịch khử khuẩn là thiết bị có sẵn tại khu vực thực hành, không thuộc mâm dụng cụ (Chặng 3).",
          "points": 1,
          "critical": true,
          "aseptic": "critical",
          "requiresToolIds": [
            "D04"
          ],
          "dependsOn": [
            "T05",
            "T06"
          ],
          "redId": "R11",
          "prompt": "Đuổi khí dây truyền – chọn thao tác kế tiếp đúng thứ tự:",
          "sequence": [
            {
              "id": "open",
              "label": "Mở khóa dây truyền"
            },
            {
              "id": "flush",
              "label": "Cho khí/dịch chảy vào bồn hạt đậu có dung dịch khử khuẩn đến khi hết bọt khí"
            },
            {
              "id": "close",
              "label": "Khóa dây truyền lại"
            },
            {
              "id": "cover",
              "label": "Che/chụp đầu dây truyền an toàn, không để hở"
            }
          ],
          "display": [
            "flush",
            "cover",
            "open",
            "close"
          ],
          "wrongExtra": "Thao tác sai thứ tự hoặc để đầu dây hở/chạm bề mặt ngoài (vi phạm vô khuẩn).",
          "feedbackDone": "Đã đuổi khí vào bồn hạt đậu, khóa lại và che đầu dây truyền an toàn ✓",
          "feedbackWrong": "Đuổi khí sai thứ tự/để đầu dây hở → cờ đỏ R11 (vi phạm vô khuẩn)."
        },
        {
          "id": "T08",
          "order": 8,
          "phase": "P4",
          "sourceRef": "BK-2 bước 8",
          "template": "pad-step",
          "title": "Lót giấy và đặt gối kê tay dưới vùng tiêm (nếu cần)",
          "goal": "Lót giấy lót tay (D11) dưới vùng tiêm; đặt gối kê tay (D10) nếu cần.",
          "hint": "Bấm “Lót giấy lót tay”, đặt gối kê tay nếu có (tùy chọn), rồi bấm “Hoàn tất bước 8”. Không lót giấy → cờ vàng Y13, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [
            "D11"
          ],
          "dependsOn": [
            "T07"
          ],
          "yellowId": "Y13",
          "paperLabel": "Lót giấy lót tay (D11) dưới vùng tiêm",
          "pillowLabel": "Đặt gối kê tay (D10 – nếu cần)",
          "submitLabel": "Hoàn tất bước 8",
          "skipLabel": "Bỏ qua – giữ cờ",
          "feedbackDone": "Đã lót giấy dưới vùng tiêm (và đặt gối kê tay nếu cần) ✓",
          "feedbackWrong": "Bỏ qua lót giấy tay dưới vùng tiêm → cờ vàng Y13."
        },
        {
          "id": "T09",
          "order": 9,
          "phase": "P4",
          "sourceRef": "BK-2 bước 9",
          "template": "hygiene-ordered",
          "flagKind": "red",
          "flagId": "R12",
          "title": "Sát khuẩn tay. Mang găng sạch",
          "goal": "Thực hiện đúng thứ tự: sát khuẩn tay nhanh (D16) rồi mang găng tay sạch (D13).",
          "hint": "Bấm “Sát khuẩn tay nhanh” trước rồi mới “Mang găng tay sạch”. Mang găng trước rồi sát khuẩn tay → cờ đỏ R12 (vi phạm vô khuẩn).",
          "points": 1,
          "critical": true,
          "aseptic": "critical",
          "requiresToolIds": [
            "D13",
            "D16"
          ],
          "dependsOn": [
            "T08"
          ],
          "redId": "R12",
          "steps": [
            {
              "id": "scrub",
              "label": "Sát khuẩn tay nhanh (D16)"
            },
            {
              "id": "gloves",
              "label": "Mang găng tay sạch (D13)"
            }
          ],
          "wrongExtra": "Bạn mang găng tay trước rồi mới sát khuẩn tay (vi phạm vô khuẩn).",
          "feedbackDone": "Đã sát khuẩn tay rồi mang găng sạch đúng thứ tự ✓",
          "feedbackWrong": "Mang găng trước rồi mới sát khuẩn tay → cờ đỏ R12 (vi phạm vô khuẩn)."
        },
        {
          "id": "T10",
          "order": 10,
          "phase": "P4",
          "sourceRef": "BK-2 bước 10",
          "template": "garrot-distance",
          "title": "Buộc garrot cách nơi tiêm 10–15 cm",
          "goal": "Buộc garrot (D09) cách nơi tiêm 10–15 cm để làm nổi tĩnh mạch.",
          "hint": "Kéo thanh khoảng cách đến 10–15 cm rồi bấm “Buộc garrot”. Quá gần (<10 cm) hoặc quá xa (>15 cm) → cờ vàng Y14, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [
            "D09"
          ],
          "dependsOn": [
            "T09"
          ],
          "yellowId": "Y14",
          "minCm": 10,
          "maxCm": 15,
          "defaultCm": 0,
          "submitLabel": "Buộc garrot",
          "feedbackDone": "Đã buộc garrot cách nơi tiêm trong khoảng 10–15 cm ✓",
          "feedbackWrong": "Garrot quá gần (<10 cm) hoặc quá xa (>15 cm) → cờ vàng Y14."
        },
        {
          "id": "T11",
          "order": 11,
          "phase": "P4",
          "sourceRef": "BK-2 bước 11",
          "template": "aseptic-choice",
          "title": "Sát khuẩn vùng tiêm rộng 5 cm",
          "goal": "Chọn kỹ thuật sát khuẩn vùng tiêm đúng: rộng ≥ 5 cm, xoáy ốc/vuốt từ trong ra ngoài, không chạm lại.",
          "hint": "Chọn 1 đáp án đúng. Sát khuẩn < 5 cm, xoay ngược hoặc chạm lại vùng đã sát khuẩn → cờ đỏ R13 (vi phạm vô khuẩn).",
          "points": 1,
          "critical": true,
          "aseptic": "critical",
          "requiresToolIds": [
            "D03",
            "D05"
          ],
          "dependsOn": [
            "T10"
          ],
          "redId": "R13",
          "prompt": "Chọn kỹ thuật sát khuẩn vùng tiêm đúng:",
          "options": [
            {
              "id": "correct",
              "label": "Sát khuẩn vùng rộng ≥ 5 cm quanh điểm tiêm, xoáy ốc hoặc vuốt từ trong ra ngoài, để khô tự nhiên",
              "correct": true
            },
            {
              "id": "small",
              "label": "Sát khuẩn vùng nhỏ 2–3 cm quanh điểm tiêm cho tiết kiệm bông",
              "correct": false,
              "extra": "Vùng sát khuẩn < 5 cm."
            },
            {
              "id": "reverse",
              "label": "Sát khuẩn từ ngoài vào trong rồi chạm lại vùng vừa sát khuẩn",
              "correct": false,
              "extra": "Xoay ngược chiều và chạm lại vùng đã sát khuẩn."
            },
            {
              "id": "blow",
              "label": "Sát khuẩn xong thổi cho khô thật nhanh",
              "correct": false,
              "extra": "Thổi làm nhiễm khuẩn vùng đã sát khuẩn."
            }
          ],
          "feedbackDone": "Đã sát khuẩn vùng tiêm rộng ≥ 5 cm theo vòng xoắn ốc từ trong ra ngoài ✓",
          "feedbackWrong": "Sát khuẩn vùng tiêm < 5 cm/sai kỹ thuật → cờ đỏ R13 (vi phạm vô khuẩn)."
        },
        {
          "id": "T12",
          "order": 12,
          "phase": "P4",
          "sourceRef": "BK-2 bước 12",
          "template": "aseptic-choice",
          "title": "Dùng bơm tiêm gắn kim truyền máu vào",
          "goal": "Gắn kim truyền máu (cỡ 18–21 G) vào bơm tiêm (D02) mà không chạm thân kim.",
          "hint": "Chọn thao tác đúng. Chạm thân kim hoặc đặt thân kim lên bề mặt không vô khuẩn → cờ đỏ R14 (vi phạm vô khuẩn).",
          "points": 1,
          "critical": false,
          "aseptic": "critical",
          "requiresToolIds": [
            "D02"
          ],
          "dependsOn": [
            "T11"
          ],
          "redId": "R14",
          "prompt": "Gắn kim truyền máu vào bơm tiêm – chọn thao tác đúng:",
          "options": [
            {
              "id": "correct",
              "label": "Gắn kim vào đốc bơm tiêm, chỉ cầm phần đốc/nắp chụp kim – không chạm thân kim",
              "correct": true
            },
            {
              "id": "touch",
              "label": "Cầm thân kim bằng tay đã mang găng để xoay vào bơm tiêm",
              "correct": false,
              "extra": "Bạn đã chạm thân kim khi gắn vào bơm tiêm."
            },
            {
              "id": "tray",
              "label": "Đặt thân kim lên khay sạch (không vô khuẩn) rồi mới gắn vào bơm tiêm",
              "correct": false,
              "extra": "Thân kim chạm bề mặt không vô khuẩn."
            }
          ],
          "feedbackDone": "Đã gắn kim truyền máu vào bơm tiêm mà không chạm thân kim ✓",
          "feedbackWrong": "Chạm thân kim khi gắn bơm tiêm → cờ đỏ R14 (vi phạm vô khuẩn)."
        },
        {
          "id": "T13",
          "order": 13,
          "phase": "P4",
          "sourceRef": "BK-2 bước 13",
          "template": "angle-game",
          "title": "Căng da, để mặt vát kim lên trên, đâm kim qua da góc 30–40°, hạ góc tiêm xuống, luồn kim vào tĩnh mạch 2/3 chiều dài kim",
          "goal": "Thực hiện đúng kỹ thuật đâm kim: căng da, mặt vát kim hướng lên, góc 30–40°, luồn kim 2/3 chiều dài.",
          "hint": "Bật “Căng da”, chọn “Mặt vát hướng lên”, đặt góc kim trong khoảng 30–40° và chọn độ sâu 2/3 chiều dài kim, rồi bấm “Đâm kim & luồn kim”. Sai → cờ đỏ R15.",
          "points": 1,
          "critical": true,
          "aseptic": "none",
          "requiresToolIds": [
            "D02"
          ],
          "dependsOn": [
            "T12"
          ],
          "redId": "R15",
          "angleMin": 30,
          "angleMax": 40,
          "cangLabel": "Căng da vùng tiêm",
          "bevelUpLabel": "Mặt vát kim hướng lên",
          "bevelDownLabel": "Mặt vát kim hướng xuống",
          "depths": [
            {
              "id": "1/3",
              "label": "Luồn kim 1/3 chiều dài"
            },
            {
              "id": "2/3",
              "label": "Luồn kim 2/3 chiều dài"
            },
            {
              "id": "full",
              "label": "Luồn hết chiều dài kim"
            }
          ],
          "submitLabel": "Đâm kim & luồn kim",
          "feedbackDone": "Đã thực hiện đúng mô phỏng: căng da → mặt vát kim hướng lên → góc 30–40° → luồn kim 2/3 chiều dài ✓",
          "feedbackWrong": "Đâm kim sai kỹ thuật (góc ngoài 30–40°, không căng da, mặt vát sai hướng hoặc không luồn 2/3 chiều dài kim) → cờ đỏ R15."
        },
        {
          "id": "T14",
          "order": 14,
          "phase": "P4",
          "sourceRef": "BK-2 bước 14",
          "template": "procedure-order",
          "flagKind": "yellow",
          "flagId": "Y15",
          "title": "Lùi nòng, kiểm tra có máu, tháo garrot",
          "goal": "Lùi nòng bơm tiêm, quan sát máu trở về trong bơm tiêm rồi mới tháo garrot.",
          "hint": "Bấm thao tác theo đúng thứ tự: lùi nòng → thấy máu về → tháo garrot. Tháo garrot trước khi kiểm tra máu về → cờ vàng Y15, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [
            "D09",
            "D02"
          ],
          "dependsOn": [
            "T13"
          ],
          "yellowId": "Y15",
          "prompt": "Kiểm tra máu về và tháo garrot – chọn thao tác kế tiếp đúng thứ tự:",
          "sequence": [
            {
              "id": "retract",
              "label": "Lùi nòng bơm tiêm"
            },
            {
              "id": "flash",
              "label": "Quan sát máu trở về trong bơm tiêm"
            },
            {
              "id": "garrot",
              "label": "Tháo garrot"
            }
          ],
          "display": [
            "garrot",
            "retract",
            "flash"
          ],
          "wrongExtra": "Tháo garrot trước khi lùi nòng/kiểm tra máu trở về.",
          "skipLabel": "Bỏ qua – giữ cờ",
          "feedbackDone": "Đã lùi nòng, thấy máu trở về trong bơm tiêm rồi tháo garrot đúng thứ tự ✓",
          "feedbackWrong": "Tháo garrot trước khi kiểm tra máu về → cờ vàng Y15."
        },
        {
          "id": "T15",
          "order": 15,
          "phase": "P4",
          "sourceRef": "BK-2 bước 15",
          "template": "procedure-order",
          "flagKind": "red",
          "flagId": "R16",
          "title": "Tháo bơm tiêm, lắp dây truyền máu vào kim an toàn",
          "goal": "Tháo bơm tiêm (giữ kim cố định), lắp dây truyền máu vào kim an toàn và thải bỏ đúng nơi.",
          "hint": "Bấm thao tác theo đúng thứ tự: tháo bơm tiêm → lắp dây truyền máu → thải bỏ an toàn. Chạm đầu nối/thân kim hoặc sai thứ tự → cờ đỏ R16.",
          "points": 1,
          "critical": true,
          "aseptic": "critical",
          "requiresToolIds": [
            "D04",
            "D02"
          ],
          "dependsOn": [
            "T14"
          ],
          "redId": "R16",
          "prompt": "Lắp dây truyền máu vào kim – chọn thao tác kế tiếp đúng thứ tự:",
          "sequence": [
            {
              "id": "remove-syringe",
              "label": "Tháo bơm tiêm (giữ kim cố định)"
            },
            {
              "id": "connect",
              "label": "Lắp dây truyền máu vào đuôi kim, giữ vô khuẩn đầu nối"
            },
            {
              "id": "dispose",
              "label": "Thải bỏ bơm tiêm, kim đúng nơi an toàn"
            }
          ],
          "display": [
            "connect",
            "dispose",
            "remove-syringe"
          ],
          "wrongExtra": "Chạm đầu nối/thân kim hoặc thải bỏ sai thứ tự (vi phạm vô khuẩn).",
          "feedbackDone": "Đã tháo bơm tiêm, lắp dây truyền máu vào kim an toàn và thải bỏ đúng nơi ✓",
          "feedbackWrong": "Chạm đầu nối/thân kim khi lắp dây → cờ đỏ R16 (vi phạm vô khuẩn)."
        },
        {
          "id": "T16",
          "order": 16,
          "phase": "P4",
          "sourceRef": "BK-2 bước 16",
          "template": "toggle-rate",
          "title": "Mở khóa cho máu chảy vào với tốc độ chậm",
          "goal": "Mở khóa dây truyền từ từ cho máu chảy vào chậm và quan sát giọt.",
          "hint": "Chọn “Mở khóa từ từ…”. Mở hết cỡ ngay → cờ vàng Y16, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [
            "D04"
          ],
          "dependsOn": [
            "T15"
          ],
          "yellowId": "Y16",
          "prompt": "Mở khóa dây truyền máu – chọn cách làm đúng:",
          "choices": [
            {
              "id": "slow",
              "label": "Mở khóa từ từ, cho máu chảy chậm và quan sát giọt",
              "correct": true
            },
            {
              "id": "full",
              "label": "Mở khóa hết cỡ cho máu chảy nhanh",
              "correct": false
            }
          ],
          "skipLabel": "Bỏ qua – giữ cờ",
          "feedbackDone": "Đã mở khóa từ từ cho máu chảy chậm và quan sát giọt ✓",
          "feedbackWrong": "Mở khóa quá nhanh (hết cỡ) → cờ vàng Y16."
        },
        {
          "id": "T17",
          "order": 17,
          "phase": "P4",
          "sourceRef": "BK-2 bước 17",
          "template": "procedure-order",
          "flagKind": "red",
          "flagId": "R18",
          "title": "Cố định đốc kim, che thân kim bằng gạc vô khuẩn, cố định dây truyền an toàn",
          "goal": "Cố định đốc kim, che thân kim bằng gạc vô khuẩn (D01) và cố định dây truyền bằng băng keo (D14, đủ 3 miếng).",
          "hint": "Bấm thao tác theo đúng thứ tự: cố định đốc kim → che thân kim bằng gạc vô khuẩn → cố định dây truyền bằng băng keo. Chọn gạc không vô khuẩn/che hở kim → cờ đỏ R18.",
          "points": 1,
          "critical": false,
          "aseptic": "critical",
          "requiresToolIds": [
            "D01",
            "D14"
          ],
          "dependsOn": [
            "T16"
          ],
          "redId": "R18",
          "prompt": "Cố định kim và dây truyền – chọn thao tác kế tiếp đúng thứ tự:",
          "sequence": [
            {
              "id": "fix-hub",
              "label": "Cố định đốc kim"
            },
            {
              "id": "gauze",
              "label": "Che thân kim bằng gạc vô khuẩn (D01)"
            },
            {
              "id": "tape",
              "label": "Cố định dây truyền bằng băng keo (D14 – đủ 3 miếng)"
            }
          ],
          "display": [
            "gauze",
            "fix-hub",
            "tape"
          ],
          "decoys": [
            {
              "id": "nonsterile",
              "label": "Dùng gạc thường (không vô khuẩn) che thân kim cho nhanh"
            }
          ],
          "wrongExtra": "Che hở kim, dùng gạc không vô khuẩn hoặc cố định sai thứ tự (vi phạm vô khuẩn).",
          "feedbackDone": "Đã cố định đốc kim, che thân kim bằng gạc vô khuẩn và cố định dây truyền bằng băng keo ✓",
          "feedbackWrong": "Che hở kim/gạc không vô khuẩn → cờ đỏ R18 (vi phạm vô khuẩn)."
        },
        {
          "id": "T18",
          "order": 18,
          "phase": "P4",
          "sourceRef": "BK-2 bước 18",
          "template": "glove-remove",
          "title": "Tháo găng tay",
          "goal": "Tháo găng tay đúng kỹ thuật sau khi hoàn tất thao tác cố định kim.",
          "hint": "Chọn cách tháo găng đúng. Quên tháo găng hoặc tháo sai kỹ thuật → cờ vàng Y17, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "minor",
          "requiresToolIds": [],
          "dependsOn": [
            "T17"
          ],
          "yellowId": "Y17",
          "prompt": "Chọn cách tháo găng tay đúng:",
          "options": [
            {
              "id": "correct",
              "label": "Mặt ngoài găng này chạm mặt ngoài găng kia, lộn trong ra ngoài, bỏ vào túi rác y tế",
              "correct": true
            },
            {
              "id": "forget",
              "label": "Quên tháo găng – giữ nguyên găng để làm tiếp việc khác",
              "correct": false
            },
            {
              "id": "bare",
              "label": "Kéo găng bằng tay trần, chạm mặt ngoài rồi bỏ vào túi rác sinh hoạt",
              "correct": false
            }
          ],
          "skipLabel": "Bỏ qua – giữ cờ",
          "feedbackDone": "Đã tháo găng tay đúng kỹ thuật ✓",
          "feedbackWrong": "Quên tháo găng hoặc tháo sai kỹ thuật → cờ vàng Y17."
        },
        {
          "id": "T19",
          "order": 19,
          "phase": "P4",
          "sourceRef": "BK-2 bước 19",
          "template": "timed-monitor",
          "title": "Làm phản ứng sinh vật (Oehlecker) hoặc theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu",
          "goal": "Chọn 1 trong 2 nhánh hợp lệ [ĐX] và hoàn tất theo dõi 15 phút đầu; tuyệt đối không bỏ qua theo dõi.",
          "hint": "Chọn nhánh theo dõi 15 phút (bật đồng hồ mô phỏng + làm đủ 3 việc so baseline) hoặc nhánh Oehlecker (20 ml, 8–10 giọt/phút trong 5 phút). Bỏ qua theo dõi → cờ đỏ R17.",
          "points": 1,
          "critical": true,
          "aseptic": "none",
          "requiresToolIds": [
            "D07",
            "D08"
          ],
          "dependsOn": [
            "T18"
          ],
          "redId": "R17",
          "branches": [
            {
              "id": "monitor",
              "label": "Nhánh 1 – Theo dõi 15 phút đầu",
              "desc": "Theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu (tính từ khi bắt đầu truyền máu) và so với baseline Chặng 2.",
              "minutes": 15,
              "startLabel": "Bắt đầu theo dõi (đồng hồ mô phỏng)",
              "finishLabel": "Hoàn tất theo dõi 15 phút",
              "tasks": [
                {
                  "id": "consciousness",
                  "label": "Theo dõi tri giác người bệnh"
                },
                {
                  "id": "vitals",
                  "label": "Theo dõi dấu sinh hiệu (huyết áp, mạch, nhiệt độ)"
                },
                {
                  "id": "compare",
                  "label": "So sánh với baseline Chặng 2 – phát hiện dấu hiệu bất thường"
                }
              ]
            },
            {
              "id": "oehlecker",
              "label": "Nhánh 2 – Phản ứng sinh vật (Oehlecker)",
              "desc": "Chảy theo y lệnh khoảng 20 ml máu; chảy chậm 8–10 giọt/phút trong 5 phút.",
              "minutes": 5,
              "volumeMl": 20,
              "rateMin": 8,
              "rateMax": 10,
              "startLabel": "Bắt đầu chảy 5 phút (mô phỏng)"
            }
          ],
          "trapLabel": "Bỏ qua theo dõi – chuyển sang bước 20",
          "feedbackDone": "Đã hoàn tất theo dõi 15 phút đầu / phản ứng sinh vật và so với baseline – chưa phát hiện bất thường [ĐX].",
          "feedbackWrong": "Bỏ qua theo dõi 15 phút đầu → cờ đỏ R17 (lỗi điểm liệt an toàn)."
        },
        {
          "id": "T20",
          "order": 20,
          "phase": "P4",
          "sourceRef": "BK-2 bước 20",
          "template": "adjust-rate",
          "title": "Điều chỉnh giọt theo y lệnh",
          "goal": "Điều chỉnh tốc độ truyền máu khớp y lệnh: 20 giọt/phút [ĐX].",
          "hint": "Kéo thanh tốc độ giọt về đúng y lệnh 20 giọt/phút rồi bấm “Áp dụng tốc độ”. Sai → cờ vàng Y18, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [
            "D04"
          ],
          "dependsOn": [
            "T19"
          ],
          "yellowId": "Y18",
          "orderRate": 20,
          "min": 0,
          "max": 60,
          "step": 5,
          "defaultRate": 40,
          "unit": "giọt/phút",
          "submitLabel": "Áp dụng tốc độ",
          "skipLabel": "Bỏ qua – giữ cờ",
          "feedbackDone": "Đã điều chỉnh tốc độ giọt 20 giọt/phút khớp y lệnh ✓ [ĐX]",
          "feedbackWrong": "Tốc độ giọt sai y lệnh → cờ vàng Y18."
        },
        {
          "id": "T21",
          "order": 21,
          "phase": "P4",
          "sourceRef": "BK-2 bước 21",
          "template": "advice-multi",
          "title": "Dặn dò người bệnh những điều cần thiết (nếu được)",
          "goal": "Chọn đủ những điều cần dặn ông B trong lúc truyền máu (nội dung [ĐX], chờ duyệt).",
          "hint": "Chọn đúng 3 điều cần dặn dò rồi bấm “Hoàn tất dặn dò”. Chọn thiếu/sai hoặc bỏ qua → cờ vàng Y19, được sửa 1 lần.",
          "points": 1,
          "optional": true,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [
            "T20"
          ],
          "yellowId": "Y19",
          "prompt": "Chọn những điều cần dặn dò ông B (chọn 3 ý đúng):",
          "options": [
            {
              "id": "report",
              "text": "Báo điều dưỡng ngay khi thấy ớn lạnh, sốt, khó thở, đau ngực, ngứa, nổi mẩn",
              "correct": true
            },
            {
              "id": "no-adjust",
              "text": "Không tự ý chỉnh tốc độ truyền hoặc khóa dây",
              "correct": true
            },
            {
              "id": "protect",
              "text": "Giữ tay nơi truyền, tránh gập/đè dây, gọi nhân viên khi cần đi vệ sinh",
              "correct": true
            },
            {
              "id": "ignore-mild",
              "text": "Không cần báo nếu chỉ thấy hơi mệt nhẹ",
              "correct": false
            }
          ],
          "submitLabel": "Hoàn tất dặn dò",
          "skipLabel": "Bỏ qua – giữ cờ",
          "feedbackDone": "Đã dặn dò đầy đủ những điều cần thiết cho người bệnh ✓",
          "feedbackWrong": "Dặn dò thiếu hoặc bỏ qua → cờ vàng Y19."
        },
        {
          "id": "T22",
          "order": 22,
          "phase": "P4",
          "sourceRef": "BK-2 bước 22",
          "template": "dialogue-comfort",
          "title": "Báo cho người bệnh biết việc đã xong, giúp người bệnh tiện nghi",
          "goal": "Báo cho ông B biết việc truyền máu đã xong và hỗ trợ ông được thoải mái, tiện nghi.",
          "hint": "Bấm đủ 2 việc: báo việc đã xong + hỗ trợ tư thế thoải mái, rồi bấm “Hoàn tất bước 22”. Thiếu → cờ vàng Y20, được sửa 1 lần.",
          "points": 1,
          "critical": false,
          "aseptic": "none",
          "requiresToolIds": [],
          "dependsOn": [
            "T21"
          ],
          "yellowId": "Y20",
          "prompt": "Sau khi truyền máu xong, bạn làm gì cho ông B?",
          "actions": [
            {
              "id": "report",
              "label": "Báo cho ông B biết việc truyền máu đã xong"
            },
            {
              "id": "comfort",
              "label": "Hỏi và giúp ông B nằm thoải mái (kê gối, đắp chăn, để chuông gọi trong tầm tay)"
            }
          ],
          "submitLabel": "Hoàn tất bước 22",
          "skipLabel": "Bỏ qua – giữ cờ",
          "feedbackDone": "Đã báo cho người bệnh biết việc đã xong và giúp người bệnh được thoải mái, tiện nghi ✓",
          "feedbackWrong": "Không báo việc đã xong hoặc không hỗ trợ tiện nghi → cờ vàng Y20."
        },
        {
          "id": "T23",
          "order": 23,
          "phase": "P4",
          "sourceRef": "BK-2 bước 23",
          "template": "cleanup-sequence",
          "title": "Thu dọn dụng cụ, rửa tay, ghi hồ sơ",
          "goal": "Phân loại rác đúng nơi, rửa tay và ghi phiếu theo dõi bằng số liệu đã đo.",
          "hint": "Chọn đúng nơi cho từng loại rác (kim → hộp vật sắc nhọn; bơm tiêm/gạc/vỏ chai → túi rác [ĐX]), bấm rửa tay và ghi đủ 3 giá trị phiếu theo dõi (HA 110/70, mạch 86, nhiệt 37,0 °C). Sai/thiếu → cờ đỏ R19.",
          "points": 1,
          "critical": false,
          "aseptic": "minor",
          "requiresToolIds": [
            "D17",
            "D18",
            "D16"
          ],
          "dependsOn": [
            "T22"
          ],
          "redId": "R19",
          "wasteItems": [
            {
              "id": "w-needle",
              "label": "Kim truyền máu đã tháo",
              "correct": "sharps"
            },
            {
              "id": "w-syringe",
              "label": "Bơm tiêm đã qua sử dụng",
              "correct": "bag"
            },
            {
              "id": "w-gauze",
              "label": "Gạc/bông đã dùng",
              "correct": "bag"
            },
            {
              "id": "w-vial",
              "label": "Vỏ chai/ống dung dịch",
              "correct": "bag"
            }
          ],
          "bins": [
            {
              "id": "sharps",
              "label": "Hộp đựng vật sắc nhọn (D17)"
            },
            {
              "id": "bag",
              "label": "Túi rác thải y tế/sinh hoạt (D18) [ĐX]"
            }
          ],
          "handwashLabel": "Rửa tay / sát khuẩn tay sau khi tháo găng (D16)",
          "chartFields": [
            {
              "id": "chartBp",
              "label": "Huyết áp sau truyền (mmHg)",
              "placeholder": "VD: 110/70"
            },
            {
              "id": "chartPulse",
              "label": "Mạch (lần/phút)",
              "placeholder": "VD: 86"
            },
            {
              "id": "chartTemp",
              "label": "Nhiệt độ (°C)",
              "placeholder": "VD: 37,0"
            }
          ],
          "submitLabel": "Hoàn tất bước 23",
          "feedbackDone": "Đã thu dọn, phân loại rác đúng nơi, rửa tay và ghi phiếu theo dõi đầy đủ ✓",
          "feedbackWrong": "Bỏ kim sai hộp/ghi hồ sơ thiếu-sai/không rửa tay → cờ đỏ R19."
        }
      ]
    }
  ],
  "items": [
    {
      "id": "P1-01",
      "sourceRef": "Q1 (P1) · R9",
      "phase": "P1",
      "order": 1,
      "kind": "step",
      "title": "Vệ sinh tay trước khi giao tiếp",
      "text": "Vệ sinh tay trước khi giao tiếp với người bệnh",
      "points": 1,
      "template": "hand-hygiene",
      "interactionId": "int-c1-01",
      "flags": {
        "yellow": [
          "Y01"
        ],
        "red": []
      }
    },
    {
      "id": "P1-02",
      "sourceRef": "C4 · R4 · R5",
      "phase": "P1",
      "order": 2,
      "kind": "step",
      "title": "AIDET – thông báo và giải thích việc sắp làm",
      "text": "AIDET: chào hỏi, giới thiệu, thông báo thời gian, giải thích, cảm ơn (đủ 5 thành tố, thứ tự linh hoạt)",
      "points": 1,
      "template": "aidet",
      "interactionId": "int-c1-02",
      "flags": {
        "yellow": [
          "Y02"
        ],
        "red": []
      }
    },
    {
      "id": "P1-03",
      "sourceRef": "Q1a · C1 · C3 · R1–R3",
      "phase": "P1",
      "order": 3,
      "kind": "step",
      "title": "Định danh trực tiếp người bệnh",
      "text": "Hỏi trực tiếp người bệnh họ tên, năm sinh, địa chỉ, nghề nghiệp; đối chiếu vòng đeo tay; tránh câu dẫn dắt & tuổi âm",
      "points": 1,
      "template": "identify",
      "interactionId": "int-c1-03",
      "flags": {
        "yellow": [
          "Y03"
        ],
        "red": [
          "R02",
          "R01"
        ]
      }
    },
    {
      "id": "P1-04",
      "sourceRef": "Q1b · C6–C7",
      "phase": "P1",
      "order": 4,
      "kind": "step",
      "title": "Đối chiếu hồ sơ – phiếu truyền máu – y lệnh",
      "text": "Đối chiếu hồ sơ, phiếu truyền máu, y lệnh (họ tên, mã BN, buồng/giường, nhóm máu ABO/Rh, số lượng) và kiểm tra tính đúng sai của y lệnh",
      "points": 1,
      "template": "documents",
      "interactionId": "int-c1-04",
      "flags": {
        "yellow": [],
        "red": [
          "R03",
          "R04"
        ]
      }
    },
    {
      "id": "P1-05",
      "sourceRef": "Q1c · C5 · C7",
      "phase": "P1",
      "order": 5,
      "kind": "step",
      "title": "Kiểm tra túi máu và nhãn hòa hợp",
      "text": "Khớp mã đơn vị máu, nhóm máu, hạn dùng; kiểm tra túi không thủng, không vón cục, không đổi màu bất thường trước khi nối dây",
      "points": 1,
      "template": "bag-check",
      "interactionId": "int-c1-05",
      "flags": {
        "yellow": [],
        "red": [
          "R05",
          "R06"
        ]
      }
    },
    {
      "id": "P1-06",
      "sourceRef": "Q1b · C5–C6",
      "phase": "P1",
      "order": 6,
      "kind": "step",
      "title": "Ghi thông tin lên túi máu",
      "text": "Ghi lên túi máu: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện (tự nhập)",
      "points": 1,
      "template": "label-form",
      "interactionId": "int-c1-06",
      "flags": {
        "yellow": [
          "Y04"
        ],
        "red": []
      }
    },
    {
      "id": "P1-07",
      "sourceRef": "C9 · R8a–R8c, R8e",
      "phase": "P1",
      "order": 7,
      "kind": "step",
      "title": "Đọc kết quả test nhóm máu ABO & Rh",
      "text": "Đọc kết quả test nhóm máu trên card hư cấu 4 giếng (Anti-A, Anti-B, Anti-D, Control): đọc kết hợp ABO + Rh — đúng pass, sai cờ đỏ",
      "points": 1,
      "template": "lab-mcq",
      "interactionId": "int-c1-07",
      "flags": {
        "yellow": [],
        "red": [
          "R07"
        ]
      }
    },
    {
      "id": "P1-08",
      "sourceRef": "Q1 · R7 · R8d",
      "phase": "P1",
      "order": 8,
      "kind": "step",
      "title": "Phiếu “5 đúng”",
      "text": "Điền Phiếu “5 đúng”: dòng 1 “Đúng người bệnh” (rubric Q1) + 4 dòng [ĐX]; gộp phản ứng chéo tại giường vào thẻ bằng chứng của bước 8",
      "points": 1,
      "template": "five-rights",
      "interactionId": "int-c1-08",
      "flags": {
        "yellow": [],
        "red": []
      }
    },
    {
      "id": "P2-01",
      "phase": "P2",
      "order": 1,
      "text": "Đo huyết áp",
      "kind": "step",
      "template": "measure-bp",
      "sourceRef": "BK-2 bước 2; KS 2",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [],
      "requiresTools": [],
      "feedbackDone": "Đã đo huyết áp: 110/70 mmHg [ĐX] – lưu vào baseline Chặng 2.",
      "feedbackWrong": "Sai kỹ thuật đo huyết áp → nhắc kỹ thuật, cho sửa 1 lần (cờ vàng Y05).",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "P2-02",
      "phase": "P2",
      "order": 2,
      "text": "Đếm mạch",
      "kind": "step",
      "template": "count-pulse",
      "sourceRef": "BK-2 bước 2; KS 2",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [],
      "requiresTools": [],
      "feedbackDone": "Đã đếm mạch: 86 lần/phút [ĐX] – lưu vào baseline Chặng 2.",
      "feedbackWrong": "Sai vị trí hoặc kết quả đếm mạch → cờ vàng Y06, cho sửa 1 lần.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "P2-03",
      "phase": "P2",
      "order": 3,
      "text": "Đo nhiệt độ",
      "kind": "step",
      "template": "measure-temp",
      "sourceRef": "BK-2 bước 2; KS 2",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [],
      "requiresTools": [],
      "feedbackDone": "Đã đo nhiệt độ: 37,0 °C [ĐX] – lưu vào baseline Chặng 2.",
      "feedbackWrong": "Đặt nhiệt kế sai vị trí hoặc đọc sai số → cờ vàng Y07, cho sửa 1 lần.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "P2-04",
      "phase": "P2",
      "order": 4,
      "text": "Hỏi và hỗ trợ người bệnh tiêu tiểu (nếu được)",
      "kind": "step",
      "template": "void-dialogue",
      "sourceRef": "BK-2 bước 2; [ĐX]",
      "points": 0,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [],
      "requiresTools": [],
      "status": "[ĐX] mặc định v0.4",
      "optional": true
    },
    {
      "id": "P2-05",
      "phase": "P2",
      "order": 5,
      "text": "Ghi sinh hiệu & so ngưỡng → lưu baseline",
      "kind": "step",
      "template": "vitals-form",
      "sourceRef": "KS 2; [ĐX]",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "P2-01",
        "P2-02",
        "P2-03"
      ],
      "requiresTools": [],
      "feedbackDone": "Đã ghi sinh hiệu, so ngưỡng bình thường [ĐX] và lưu baseline cho Chặng 4.",
      "feedbackWrong": "Ghi sinh hiệu thiếu/sai so với giá trị đã đo → cờ vàng Y08, cho sửa 1 lần.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "P3-01",
      "phase": "P3",
      "order": 1,
      "text": "Mang khẩu trang, rửa tay",
      "kind": "step",
      "template": "hygiene-step",
      "sourceRef": "BK-1 bước 3",
      "points": 1,
      "critical": true,
      "aseptic": "critical",
      "dependsOn": [],
      "requiresTools": [],
      "feedbackDone": "Đã mang khẩu trang và rửa tay trước khi soạn mâm ✓",
      "feedbackWrong": "Bỏ qua mang khẩu trang/rửa tay trước khi soạn dụng cụ → cờ đỏ R08 (vi phạm vô khuẩn).",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "P3-02",
      "phase": "P3",
      "order": 2,
      "text": "Trải khăn sạch, soạn dụng cụ vô khuẩn trong mâm",
      "kind": "tray-sort",
      "template": "tray-sort",
      "sourceRef": "BK-1 bước 4",
      "points": 0,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "P3-01"
      ],
      "requiresTools": [],
      "feedbackDone": "Đã trải khăn sạch, xếp D01–D04 vào trong mâm và D05 ra ngoài mâm ✓",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "P3-03",
      "phase": "P3",
      "order": 3,
      "text": "Soạn dụng cụ sạch còn lại & loại đồ nhiễu",
      "kind": "tray-sort",
      "template": "tray-sort",
      "sourceRef": "BK-1 bước 5",
      "points": 0,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "P3-01"
      ],
      "requiresTools": [],
      "feedbackDone": "Đã soạn mâm dụng cụ và chốt danh sách dụng cụ lấy được ✓",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T01",
      "phase": "P4",
      "order": 1,
      "text": "Chào hỏi, xác định đúng người bệnh, báo và giải thích việc sắp làm",
      "kind": "step",
      "template": "identify-check",
      "sourceRef": "BK-2 bước 1",
      "points": 1,
      "critical": true,
      "aseptic": "none",
      "dependsOn": [],
      "requiresTools": [],
      "feedbackDone": "Đã chào hỏi, xác định đúng người bệnh và giải thích việc sắp làm (kiểm tra lần 3) ✓",
      "feedbackWrong": "Kiểm tra lần 3 thiếu thông tin định danh hoặc không giải thích việc sắp làm → cờ đỏ R09.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T02",
      "phase": "P4",
      "order": 2,
      "text": "Đo huyết áp, đếm mạch, đo nhiệt độ, cho người bệnh tiểu tiểu (nếu được)",
      "kind": "step",
      "template": "confirm-baseline",
      "sourceRef": "BK-2 bước 2",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T01"
      ],
      "requiresTools": [
        "D07",
        "D08"
      ],
      "feedbackDone": "Đã xác nhận sinh hiệu baseline từ Chặng 2 và ghi nhận vào bước 2 ✓",
      "feedbackWrong": "Bỏ xác nhận sinh hiệu baseline trước khi truyền → cờ vàng Y09.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T03",
      "phase": "P4",
      "order": 3,
      "text": "Để lộ vùng tiêm, xác định vị trí tiêm truyền (tĩnh mạch to, rõ, ít di động)",
      "kind": "step",
      "template": "vein-select",
      "sourceRef": "BK-2 bước 3",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T02"
      ],
      "requiresTools": [],
      "feedbackDone": "Đã chọn tĩnh mạch cẳng tay to, rõ, ít di động làm vị trí tiêm ✓",
      "feedbackWrong": "Chọn mạch nhỏ/gần khớp/ngoằn ngoèo → cờ vàng Y10.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T04",
      "phase": "P4",
      "order": 4,
      "text": "Lắc đều túi máu nhẹ nhàng",
      "kind": "step",
      "template": "shake",
      "sourceRef": "BK-2 bước 4",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T03"
      ],
      "requiresTools": [],
      "feedbackDone": "Đã lắc đều túi máu nhẹ nhàng 3 lần ✓",
      "feedbackWrong": "Không lắc hoặc lắc quá mạnh túi máu → cờ vàng Y11.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T05",
      "phase": "P4",
      "order": 5,
      "text": "Cắm dây truyền máu vào túi máu",
      "kind": "step",
      "template": "aseptic-choice",
      "sourceRef": "BK-2 bước 5",
      "points": 1,
      "critical": false,
      "aseptic": "critical",
      "dependsOn": [
        "T04"
      ],
      "requiresTools": [
        "D04"
      ],
      "feedbackDone": "Đã cắm dây truyền máu vào túi máu đúng cổng, giữ vô khuẩn đầu nối ✓",
      "feedbackWrong": "Chạm đầu nối khi cắm dây vào túi → cờ đỏ R10 (vi phạm vô khuẩn).",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T06",
      "phase": "P4",
      "order": 6,
      "text": "Treo túi máu lên trụ, cho máu vào ½ hoặc 2/3 bầu đếm giọt",
      "kind": "step",
      "template": "drip-chamber",
      "sourceRef": "BK-2 bước 6",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T05"
      ],
      "requiresTools": [
        "D15",
        "D04"
      ],
      "feedbackDone": "Đã treo túi máu lên trụ và cho máu vào bầu đếm giọt trong khoảng ½–⅔ ✓",
      "feedbackWrong": "Bóp quá đầy (> ⅔) hoặc quá ít (< ½) bầu đếm giọt → cờ vàng Y12.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T07",
      "phase": "P4",
      "order": 7,
      "text": "Đuổi khí vào bồn hạt đậu có chứa dung dịch khử khuẩn, khóa lại, che chở đầu dây truyền an toàn",
      "kind": "step",
      "template": "procedure-order",
      "sourceRef": "BK-2 bước 7",
      "points": 1,
      "critical": true,
      "aseptic": "critical",
      "dependsOn": [
        "T05",
        "T06"
      ],
      "requiresTools": [
        "D04"
      ],
      "feedbackDone": "Đã đuổi khí vào bồn hạt đậu, khóa lại và che đầu dây truyền an toàn ✓",
      "feedbackWrong": "Đuổi khí sai thứ tự/để đầu dây hở → cờ đỏ R11 (vi phạm vô khuẩn).",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T08",
      "phase": "P4",
      "order": 8,
      "text": "Lót giấy và đặt gối kê tay dưới vùng tiêm (nếu cần)",
      "kind": "step",
      "template": "pad-step",
      "sourceRef": "BK-2 bước 8",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T07"
      ],
      "requiresTools": [
        "D11"
      ],
      "feedbackDone": "Đã lót giấy dưới vùng tiêm (và đặt gối kê tay nếu cần) ✓",
      "feedbackWrong": "Bỏ qua lót giấy tay dưới vùng tiêm → cờ vàng Y13.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T09",
      "phase": "P4",
      "order": 9,
      "text": "Sát khuẩn tay. Mang găng sạch",
      "kind": "step",
      "template": "hygiene-ordered",
      "sourceRef": "BK-2 bước 9",
      "points": 1,
      "critical": true,
      "aseptic": "critical",
      "dependsOn": [
        "T08"
      ],
      "requiresTools": [
        "D13",
        "D16"
      ],
      "feedbackDone": "Đã sát khuẩn tay rồi mang găng sạch đúng thứ tự ✓",
      "feedbackWrong": "Mang găng trước rồi mới sát khuẩn tay → cờ đỏ R12 (vi phạm vô khuẩn).",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T10",
      "phase": "P4",
      "order": 10,
      "text": "Buộc garrot cách nơi tiêm 10–15 cm",
      "kind": "step",
      "template": "garrot-distance",
      "sourceRef": "BK-2 bước 10",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T09"
      ],
      "requiresTools": [
        "D09"
      ],
      "feedbackDone": "Đã buộc garrot cách nơi tiêm trong khoảng 10–15 cm ✓",
      "feedbackWrong": "Garrot quá gần (<10 cm) hoặc quá xa (>15 cm) → cờ vàng Y14.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T11",
      "phase": "P4",
      "order": 11,
      "text": "Sát khuẩn vùng tiêm rộng 5 cm",
      "kind": "step",
      "template": "aseptic-choice",
      "sourceRef": "BK-2 bước 11",
      "points": 1,
      "critical": true,
      "aseptic": "critical",
      "dependsOn": [
        "T10"
      ],
      "requiresTools": [
        "D03",
        "D05"
      ],
      "feedbackDone": "Đã sát khuẩn vùng tiêm rộng ≥ 5 cm theo vòng xoắn ốc từ trong ra ngoài ✓",
      "feedbackWrong": "Sát khuẩn vùng tiêm < 5 cm/sai kỹ thuật → cờ đỏ R13 (vi phạm vô khuẩn).",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T12",
      "phase": "P4",
      "order": 12,
      "text": "Dùng bơm tiêm gắn kim truyền máu vào",
      "kind": "step",
      "template": "aseptic-choice",
      "sourceRef": "BK-2 bước 12",
      "points": 1,
      "critical": false,
      "aseptic": "critical",
      "dependsOn": [
        "T11"
      ],
      "requiresTools": [
        "D02"
      ],
      "feedbackDone": "Đã gắn kim truyền máu vào bơm tiêm mà không chạm thân kim ✓",
      "feedbackWrong": "Chạm thân kim khi gắn bơm tiêm → cờ đỏ R14 (vi phạm vô khuẩn).",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T13",
      "phase": "P4",
      "order": 13,
      "text": "Căng da, để mặt vát kim lên trên, đâm kim qua da góc 30–40°, hạ góc tiêm xuống, luồn kim vào tĩnh mạch 2/3 chiều dài kim",
      "kind": "step",
      "template": "angle-game",
      "sourceRef": "BK-2 bước 13",
      "points": 1,
      "critical": true,
      "aseptic": "none",
      "dependsOn": [
        "T12"
      ],
      "requiresTools": [
        "D02"
      ],
      "feedbackDone": "Đã thực hiện đúng mô phỏng: căng da → mặt vát kim hướng lên → góc 30–40° → luồn kim 2/3 chiều dài ✓",
      "feedbackWrong": "Đâm kim sai kỹ thuật (góc ngoài 30–40°, không căng da, mặt vát sai hướng hoặc không luồn 2/3 chiều dài kim) → cờ đỏ R15.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T14",
      "phase": "P4",
      "order": 14,
      "text": "Lùi nòng, kiểm tra có máu, tháo garrot",
      "kind": "step",
      "template": "procedure-order",
      "sourceRef": "BK-2 bước 14",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T13"
      ],
      "requiresTools": [
        "D09",
        "D02"
      ],
      "feedbackDone": "Đã lùi nòng, thấy máu trở về trong bơm tiêm rồi tháo garrot đúng thứ tự ✓",
      "feedbackWrong": "Tháo garrot trước khi kiểm tra máu về → cờ vàng Y15.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T15",
      "phase": "P4",
      "order": 15,
      "text": "Tháo bơm tiêm, lắp dây truyền máu vào kim an toàn",
      "kind": "step",
      "template": "procedure-order",
      "sourceRef": "BK-2 bước 15",
      "points": 1,
      "critical": true,
      "aseptic": "critical",
      "dependsOn": [
        "T14"
      ],
      "requiresTools": [
        "D04",
        "D02"
      ],
      "feedbackDone": "Đã tháo bơm tiêm, lắp dây truyền máu vào kim an toàn và thải bỏ đúng nơi ✓",
      "feedbackWrong": "Chạm đầu nối/thân kim khi lắp dây → cờ đỏ R16 (vi phạm vô khuẩn).",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T16",
      "phase": "P4",
      "order": 16,
      "text": "Mở khóa cho máu chảy vào với tốc độ chậm",
      "kind": "step",
      "template": "toggle-rate",
      "sourceRef": "BK-2 bước 16",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T15"
      ],
      "requiresTools": [
        "D04"
      ],
      "feedbackDone": "Đã mở khóa từ từ cho máu chảy chậm và quan sát giọt ✓",
      "feedbackWrong": "Mở khóa quá nhanh (hết cỡ) → cờ vàng Y16.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T17",
      "phase": "P4",
      "order": 17,
      "text": "Cố định đốc kim, che thân kim bằng gạc vô khuẩn, cố định dây truyền an toàn",
      "kind": "step",
      "template": "procedure-order",
      "sourceRef": "BK-2 bước 17",
      "points": 1,
      "critical": false,
      "aseptic": "critical",
      "dependsOn": [
        "T16"
      ],
      "requiresTools": [
        "D01",
        "D14"
      ],
      "feedbackDone": "Đã cố định đốc kim, che thân kim bằng gạc vô khuẩn và cố định dây truyền bằng băng keo ✓",
      "feedbackWrong": "Che hở kim/gạc không vô khuẩn → cờ đỏ R18 (vi phạm vô khuẩn).",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T18",
      "phase": "P4",
      "order": 18,
      "text": "Tháo găng tay",
      "kind": "step",
      "template": "glove-remove",
      "sourceRef": "BK-2 bước 18",
      "points": 1,
      "critical": false,
      "aseptic": "minor",
      "dependsOn": [
        "T17"
      ],
      "requiresTools": [],
      "feedbackDone": "Đã tháo găng tay đúng kỹ thuật ✓",
      "feedbackWrong": "Quên tháo găng hoặc tháo sai kỹ thuật → cờ vàng Y17.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T19",
      "phase": "P4",
      "order": 19,
      "text": "Làm phản ứng sinh vật (Oehlecker) hoặc theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu",
      "kind": "step",
      "template": "timed-monitor",
      "sourceRef": "BK-2 bước 19",
      "points": 1,
      "critical": true,
      "aseptic": "none",
      "dependsOn": [
        "T18"
      ],
      "requiresTools": [
        "D07",
        "D08"
      ],
      "feedbackDone": "Đã hoàn tất theo dõi 15 phút đầu / phản ứng sinh vật và so với baseline – chưa phát hiện bất thường [ĐX].",
      "feedbackWrong": "Bỏ qua theo dõi 15 phút đầu → cờ đỏ R17 (lỗi điểm liệt an toàn).",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T20",
      "phase": "P4",
      "order": 20,
      "text": "Điều chỉnh giọt theo y lệnh",
      "kind": "step",
      "template": "adjust-rate",
      "sourceRef": "BK-2 bước 20",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T19"
      ],
      "requiresTools": [
        "D04"
      ],
      "feedbackDone": "Đã điều chỉnh tốc độ giọt 20 giọt/phút khớp y lệnh ✓ [ĐX]",
      "feedbackWrong": "Tốc độ giọt sai y lệnh → cờ vàng Y18.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T21",
      "phase": "P4",
      "order": 21,
      "text": "Dặn dò người bệnh những điều cần thiết (nếu được)",
      "kind": "step",
      "template": "advice-multi",
      "sourceRef": "BK-2 bước 21",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T20"
      ],
      "requiresTools": [],
      "feedbackDone": "Đã dặn dò đầy đủ những điều cần thiết cho người bệnh ✓",
      "feedbackWrong": "Dặn dò thiếu hoặc bỏ qua → cờ vàng Y19.",
      "status": "[ĐX] mặc định v0.4",
      "optional": true
    },
    {
      "id": "T22",
      "phase": "P4",
      "order": 22,
      "text": "Báo cho người bệnh biết việc đã xong, giúp người bệnh tiện nghi",
      "kind": "step",
      "template": "dialogue-comfort",
      "sourceRef": "BK-2 bước 22",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T21"
      ],
      "requiresTools": [],
      "feedbackDone": "Đã báo cho người bệnh biết việc đã xong và giúp người bệnh được thoải mái, tiện nghi ✓",
      "feedbackWrong": "Không báo việc đã xong hoặc không hỗ trợ tiện nghi → cờ vàng Y20.",
      "status": "[ĐX] mặc định v0.4"
    },
    {
      "id": "T23",
      "phase": "P4",
      "order": 23,
      "text": "Thu dọn dụng cụ, rửa tay, ghi hồ sơ",
      "kind": "step",
      "template": "cleanup-sequence",
      "sourceRef": "BK-2 bước 23",
      "points": 1,
      "critical": false,
      "aseptic": "minor",
      "dependsOn": [
        "T22"
      ],
      "requiresTools": [
        "D17",
        "D18",
        "D16"
      ],
      "feedbackDone": "Đã thu dọn, phân loại rác đúng nơi, rửa tay và ghi phiếu theo dõi đầy đủ ✓",
      "feedbackWrong": "Bỏ kim sai hộp/ghi hồ sơ thiếu-sai/không rửa tay → cờ đỏ R19.",
      "status": "[ĐX] mặc định v0.4"
    }
  ],
  "challenge1": {
    "phaseId": "P1",
    "title": "Chặng 1 · Nhận định & xác định đúng người bệnh",
    "subtitle": "Vòng ADPIE thu nhỏ – bước Nhận định: định danh, đối chiếu, kiểm tra túi máu, đọc kết quả test & Phiếu “5 đúng”.",
    "briefing": {
      "heading": "Chặng 1 – Xác định đúng người bệnh",
      "intro": "Bạn là điều dưỡng thực hiện truyền máu cho ông Trịnh Văn B (nam, 1984, phòng D.401). Người bệnh tỉnh táo, có con là Trịnh Thị C đi cùng. Hãy làm đủ 8 bước của Chặng 1 — mọi lỗi được ghi bằng cờ vàng hoặc cờ đỏ, cuối màn mới tính điểm.",
      "facts": [
        {
          "label": "Người bệnh",
          "value": "Trịnh Văn B · Nam · 1984"
        },
        {
          "label": "Phòng / giường",
          "value": "D.401 / giường 3 · BN-0003"
        },
        {
          "label": "Lí do vào viện",
          "value": "Nôn ra máu → xuất huyết tiêu hóa"
        },
        {
          "label": "Y lệnh",
          "value": "Hồng cầu khối nhóm A · 250 ml · 09:00 · 20 giọt/phút"
        },
        {
          "label": "Điều dưỡng thực hiện",
          "value": "Ngô Thị D (hư cấu)"
        }
      ],
      "flagsIntro": "🟡 Cờ vàng: lỗi trừ điểm – được sửa 1 lần; mỗi cờ = −1 điểm. 🔴 Cờ đỏ: lỗi điểm liệt – không trừ điểm nhưng cuối màn RỚT.",
      "startCta": "Bắt đầu Chặng 1"
    },
    "steps": [
      {
        "id": "P1-01",
        "order": 1,
        "template": "hand-hygiene",
        "title": "Vệ sinh tay trước khi giao tiếp",
        "text": "Vệ sinh tay trước khi giao tiếp với người bệnh",
        "sourceRef": "Q1 (P1) · R9",
        "goal": "Trước khi chào hỏi, giao tiếp với người bệnh.",
        "labels": {
          "correct": "Rửa tay tại bồn rửa (hoặc dùng dung dịch sát khuẩn tay nhanh)",
          "trap": "Bắt đầu chào hỏi & AIDET ngay"
        },
        "hint": "Tay chưa sạch thì chưa giao tiếp với người bệnh.",
        "yellowRule": {
          "flagId": "Y01",
          "triggerOn": "trap",
          "message": "Bạn bắt đầu giao tiếp khi chưa vệ sinh tay trước khi giao tiếp với người bệnh.",
          "fixLabel": "Đi rửa tay ngay",
          "fixHint": "Rửa tay xong mới quay lại giao tiếp.",
          "skipLabel": "Tiếp tục không rửa tay",
          "resolvedText": "Đã sửa: rửa tay trước khi giao tiếp.",
          "keptText": "Chưa rửa tay trước khi giao tiếp – giữ cờ vàng tới cuối màn."
        }
      },
      {
        "id": "P1-02",
        "order": 2,
        "template": "aidet",
        "title": "AIDET – thông báo và giải thích việc sắp làm",
        "text": "AIDET: chào hỏi, giới thiệu, thông báo thời gian, giải thích, cảm ơn (đủ 5 thành tố, thứ tự linh hoạt)",
        "sourceRef": "C4 · R4 · R5",
        "goal": "Chọn đủ 5 thành tố A–I–D–E–T theo thứ tự tùy ý. Thiếu thông báo/giải thích (D/E) → cờ vàng; thiếu A/I/T → chưa qua bước.",
        "instruction": "Bấm từng thẻ lời nói để thực hiện AIDET. Thứ tự tùy ý — miễn đủ 5 thành tố.",
        "components": [
          {
            "id": "A",
            "code": "A – Acknowledge",
            "label": "Chào hỏi",
            "text": "Chào ông."
          },
          {
            "id": "I",
            "code": "I – Introduce",
            "label": "Giới thiệu bản thân, nhiệm vụ",
            "text": "Con là điều dưỡng Ngô Thị D, con đến để truyền máu cho ông."
          },
          {
            "id": "D",
            "code": "D – Duration",
            "label": "Thông báo thời gian",
            "text": "Trong vòng 5–10 phút tới là con sẽ thực hiện truyền máu cho ông nha. Thời gian dự kiến khoảng 2–4 tiếng truyền. 15 phút đầu con sẽ ở lại để quan sát theo dõi."
          },
          {
            "id": "E",
            "code": "E – Explanation",
            "label": "Giải thích",
            "text": "Trong kĩ thuật này con sẽ truyền máu cho ông: lí do truyền, chế phẩm truyền (khối hồng cầu, huyết tương, tiểu cầu…) để cải thiện tình trạng thiếu máu hoặc rối loạn đông máu. Cảm giác bình thường: thường sẽ không đau, mát dọc cánh tay, hoặc hơi khó chịu nhẹ tại vị trí kim. Dấu hiệu cần kêu nhân viên y tế: ớn lạnh, rét run, sốt, nổi mề đay, đỏ bừng mặt, khó thở, chóng váng, tim đập nhanh, đau lưng, đau mạn sườn.",
            "sourceNote": "Nguồn tham khảo: Vinmec – tai-bien-thuong-gap-khi-truyen-mau-va-cach-xu-tri (link chủ dự án gửi)."
          },
          {
            "id": "T",
            "code": "T – Thank you",
            "label": "Cảm ơn",
            "text": "Cảm ơn vì ông đã hợp tác."
          }
        ],
        "rules": {
          "requiredForPass": [
            "A",
            "I",
            "D",
            "E",
            "T"
          ],
          "requiredForFlag": [
            "D",
            "E"
          ]
        },
        "messages": {
          "missingSoft": "Còn thiếu lời chào (A), giới thiệu (I) hoặc cảm ơn (T) — hãy nói đủ 5 phần trước khi hoàn tất AIDET.",
          "flag": "Bạn chưa thông báo thời gian và/hoặc giải thích việc sắp làm (thiếu D/E trong AIDET)."
        },
        "hint": "AIDET không bắt buộc đúng thứ tự A→I→D→E→T, nhưng phải nói đủ cả 5 phần — đặc biệt là D (thời gian) và E (giải thích).",
        "yellowRule": {
          "flagId": "Y02",
          "fixLabel": "Nói bổ sung phần còn thiếu",
          "skipLabel": "Tiếp tục khi thiếu D/E",
          "resolvedText": "Đã nói bổ sung D/E.",
          "keptText": "Thiếu thông báo/giải thích – giữ cờ vàng tới cuối màn."
        }
      },
      {
        "id": "P1-03",
        "order": 3,
        "template": "identify",
        "title": "Định danh trực tiếp người bệnh",
        "text": "Hỏi trực tiếp người bệnh họ tên, năm sinh, địa chỉ, nghề nghiệp; đối chiếu vòng đeo tay; tránh câu dẫn dắt & tuổi âm",
        "sourceRef": "Q1a · C1 · C3 · R1–R3",
        "goal": "Hỏi trực tiếp người bệnh (tỉnh táo) 4 thông tin bắt buộc; đối chiếu vòng đeo tay (họ tên, ngày tháng năm sinh, giới tính, số ID).",
        "hint": "Người bệnh tỉnh táo → phải hỏi trực tiếp. Hỏi năm sinh thay vì chỉ hỏi tuổi (tuổi âm 44 ≠ tuổi dương 42). Cẩn thận câu dẫn dắt tên gần giống.",
        "prompt": "Bạn sẽ bắt đầu định danh người bệnh như thế nào?",
        "methods": [
          {
            "id": "ask-patient",
            "label": "Hỏi trực tiếp người bệnh",
            "role": "correct"
          },
          {
            "id": "wristband-only",
            "label": "Chỉ xem vòng đeo tay (không hỏi người bệnh)",
            "role": "red",
            "flagId": "R02"
          },
          {
            "id": "ask-relative",
            "label": "Hỏi người nhà (Trịnh Thị C) thay người bệnh",
            "role": "red",
            "flagId": "R02"
          }
        ],
        "redMessages": {
          "R02": "Bạn xác định sai thông tin người bệnh: không hỏi trực tiếp người bệnh (chỉ xem vòng đeo tay / hỏi người nhà) dù người bệnh tỉnh táo.",
          "R01": "Bạn xác định sai người bệnh: chọn “Trịnh Văn C” theo câu dẫn dắt, trong khi vòng đeo tay và hồ sơ ghi Trịnh Văn B – 1984."
        },
        "questions": [
          {
            "id": "q-name",
            "label": "“Ông tên gì ạ?”",
            "answer": "Trịnh Văn B",
            "infoKey": "name",
            "required": true
          },
          {
            "id": "q-year",
            "label": "“Ông sinh năm bao nhiêu ạ?”",
            "answer": "Năm 1984",
            "infoKey": "birthYear",
            "required": true
          },
          {
            "id": "q-age",
            "label": "“Năm nay ông bao nhiêu tuổi ạ?”",
            "answer": "44 tuổi (tuổi âm)",
            "infoKey": "ageAm",
            "required": false,
            "note": "Tuổi âm = 2026 − 1984 + 2 = 44, khác tuổi dương 42."
          },
          {
            "id": "q-address",
            "label": "“Ông ở đâu ạ?”",
            "answer": "Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An",
            "infoKey": "address",
            "required": true
          },
          {
            "id": "q-job",
            "label": "“Ông làm nghề gì ạ?”",
            "answer": "Làm ruộng",
            "infoKey": "job",
            "required": true
          },
          {
            "id": "q-decoy",
            "label": "“Ông có phải ông Trịnh Văn C không ạ?”",
            "answer": "Ờ… chắc vậy?",
            "infoKey": "decoy",
            "role": "decoy",
            "required": false
          }
        ],
        "ageTrap": {
          "prompt": "Ông B vừa trả lời 44 tuổi (tuổi âm). Bạn ghi nhận thế nào?",
          "wrongChoice": {
            "id": "accept-44",
            "label": "Ghi nhận 44 tuổi – đúng"
          },
          "fixChoices": [
            {
              "id": "ask-year-again",
              "label": "Hỏi lại năm sinh",
              "answer": "Năm 1984"
            },
            {
              "id": "ask-solar-age",
              "label": "Hỏi lại tuổi dương lịch",
              "answer": "42 tuổi"
            }
          ],
          "yellowRule": {
            "flagId": "Y03",
            "message": "Bạn chỉ hỏi tuổi và chấp nhận tuổi âm (44) làm thông tin xác định — dễ nhầm năm sinh âm/dương lịch. Hãy hỏi lại năm sinh hoặc tuổi dương lịch.",
            "fixLabel": "Hỏi lại năm sinh / tuổi dương lịch",
            "skipLabel": "Giữ nguyên 44 tuổi – tiếp tục",
            "resolvedText": "Đã hỏi lại năm sinh/tuổi dương lịch.",
            "keptText": "Vẫn ghi nhận tuổi âm 44 – giữ cờ vàng tới cuối màn."
          }
        },
        "wristband": {
          "label": "Đối chiếu vòng đeo tay định danh",
          "text": "Trịnh Văn B · 12/03/1984 · Nam · BN-0003",
          "fields": {
            "hoTen": "Trịnh Văn B",
            "ngaySinh": "12/03/1984",
            "gioiTinh": "Nam",
            "soID": "BN-0003"
          },
          "matchNote": "Khớp hồ sơ bệnh án: Trịnh Văn B · Nam · 1984 · BN-0003 · phòng D.401 giường 3."
        },
        "confirmPrompt": "Bạn xác nhận người bệnh là ai?",
        "confirmOptions": [
          {
            "id": "Trịnh Văn B",
            "label": "Trịnh Văn B · 1984 · BN-0003 (khớp vòng tay & hồ sơ)",
            "correct": true
          },
          {
            "id": "Trịnh Văn C",
            "label": "Trịnh Văn C",
            "correct": false,
            "flagId": "R01",
            "onlyIfDecoy": true
          }
        ],
        "messages": {
          "needMethod": "Hãy chọn cách định danh người bệnh trước.",
          "needQuestions": "Còn thiếu thông tin bắt buộc phải hỏi trực tiếp người bệnh:",
          "needWristband": "Hãy đối chiếu vòng đeo tay trước khi xác nhận người bệnh.",
          "needAgeChoice": "Hãy xử lý thông tin tuổi vừa hỏi (ghi nhận 44 tuổi hoặc hỏi lại năm sinh/tuổi dương lịch)."
        }
      },
      {
        "id": "P1-04",
        "order": 4,
        "template": "documents",
        "title": "Đối chiếu hồ sơ – phiếu truyền máu – y lệnh",
        "text": "Đối chiếu hồ sơ, phiếu truyền máu, y lệnh (họ tên, mã BN, buồng/giường, nhóm máu ABO/Rh, số lượng) và kiểm tra tính đúng sai của y lệnh",
        "sourceRef": "Q1b · C6–C7",
        "goal": "Khớp 6 trường giữa hồ sơ và phiếu truyền máu; kiểm tra tính đúng sai của y lệnh.",
        "hint": "Đừng bỏ qua phiếu truyền máu hay y lệnh: cả hai đều là điểm liệt (cờ đỏ) nếu không kiểm tra.",
        "sheetCheck": {
          "title": "A. Đối chiếu phiếu truyền máu với hồ sơ",
          "actionLabel": "Đối chiếu",
          "matchedLabel": "Khớp",
          "fields": [
            {
              "id": "hoTen",
              "label": "Họ tên",
              "chart": "Trịnh Văn B",
              "sheet": "Trịnh Văn B"
            },
            {
              "id": "maBN",
              "label": "Mã số người bệnh",
              "chart": "BN-0003",
              "sheet": "BN-0003"
            },
            {
              "id": "buongGiuong",
              "label": "Buồng / giường",
              "chart": "D.401 / giường 3",
              "sheet": "D.401 / giường 3"
            },
            {
              "id": "nhomMau",
              "label": "Nhóm máu ABO / Rh",
              "chart": "A / Rh D+",
              "sheet": "A / Rh D+"
            },
            {
              "id": "soLuong",
              "label": "Số lượng",
              "chart": "250 ml hồng cầu khối",
              "sheet": "250 ml hồng cầu khối"
            },
            {
              "id": "yLenh",
              "label": "Y lệnh truyền",
              "chart": "TM · 09:00 · 20 giọt/phút · theo dõi 15 phút đầu",
              "sheet": "TM · 09:00 · 20 giọt/phút · 15 phút đầu"
            }
          ]
        },
        "orderCheck": {
          "title": "B. Kiểm tra tính đúng sai của y lệnh",
          "prompt": "Mỗi nội dung dưới đây của y lệnh đúng hay sai?",
          "verdicts": [
            "Đúng",
            "Sai"
          ],
          "items": [
            {
              "id": "ord-product",
              "label": "Chế phẩm & nhóm máu",
              "value": "Hồng cầu khối nhóm A (Rh D+)",
              "correctVerdict": "Đúng"
            },
            {
              "id": "ord-volume",
              "label": "Thể tích",
              "value": "250 ml",
              "correctVerdict": "Đúng"
            },
            {
              "id": "ord-route",
              "label": "Đường truyền",
              "value": "Tĩnh mạch",
              "correctVerdict": "Đúng"
            },
            {
              "id": "ord-rate",
              "label": "Tốc độ & theo dõi",
              "value": "20 giọt/phút · theo dõi 15 phút đầu",
              "correctVerdict": "Đúng"
            }
          ],
          "doctorLine": "BS. Lê Minh K (hư cấu) – 25/12/2026"
        },
        "redRules": {
          "R03": "Bạn chưa kiểm tra phiếu truyền máu: còn thiếu trường chưa đối chiếu với hồ sơ.",
          "R04": "Bạn chưa kiểm tra tính đúng sai của y lệnh: còn nội dung chưa đối chiếu hoặc kết luận sai."
        },
        "labels": {
          "submit": "Hoàn tất đối chiếu",
          "sheetDone": "Đã đối chiếu phiếu truyền máu.",
          "orderDone": "Đã kiểm tra tính đúng sai của y lệnh."
        }
      },
      {
        "id": "P1-05",
        "order": 5,
        "template": "bag-check",
        "title": "Kiểm tra túi máu và nhãn hòa hợp",
        "text": "Khớp mã đơn vị máu, nhóm máu, hạn dùng; kiểm tra túi không thủng, không vón cục, không đổi màu bất thường trước khi nối dây",
        "sourceRef": "Q1c · C5 · C7",
        "goal": "Kiểm tra nhãn hòa hợp (mã đơn vị, nhóm máu, hạn dùng) và chất lượng túi máu.",
        "hint": "Nhìn kỹ túi trước khi nối dây: thủng, vón cục hay đổi màu bất thường đều phải loại.",
        "labelChecks": [
          {
            "id": "maDonVi",
            "label": "Mã đơn vị máu",
            "bag": "HC-0001",
            "chart": "HC-0001"
          },
          {
            "id": "nhomMau",
            "label": "Nhóm máu",
            "bag": "A · Rh D+",
            "chart": "A · Rh D+"
          },
          {
            "id": "hanDung",
            "label": "Hạn dùng",
            "bag": "31/12/2026",
            "chart": "31/12/2026"
          }
        ],
        "qualityChecks": [
          {
            "id": "khongThung",
            "label": "Không thủng, không rò rỉ"
          },
          {
            "id": "khongVonCuc",
            "label": "Không vón cục"
          },
          {
            "id": "khongDoiMau",
            "label": "Không đổi màu bất thường"
          }
        ],
        "redRules": {
          "R05": "Bạn chưa kiểm tra lại thông tin túi máu (mã đơn vị, nhóm máu, hạn dùng).",
          "R06": "Bạn chưa kiểm tra chất lượng túi máu (không thủng, không vón cục, không đổi màu bất thường)."
        },
        "labels": {
          "labelTitle": "A. Nhãn hòa hợp",
          "qualityTitle": "B. Chất lượng túi máu",
          "labelAction": "Đối chiếu nhãn",
          "qualityAction": "Kiểm tra",
          "submit": "Hoàn tất kiểm tra túi"
        }
      },
      {
        "id": "P1-06",
        "order": 6,
        "template": "label-form",
        "title": "Ghi thông tin lên túi máu",
        "text": "Ghi lên túi máu: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện (tự nhập)",
        "sourceRef": "Q1b · C5–C6",
        "goal": "Ghi đủ 4 thông tin bắt buộc lên túi máu.",
        "hint": "Nhãn túi máu cần đủ: họ tên và năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện (nhập tự do, bắt buộc, tối đa 60 ký tự).",
        "fields": [
          {
            "id": "nameBirth",
            "label": "Họ tên và năm sinh",
            "type": "text",
            "placeholder": "VD: Nguyễn Văn A – 1970",
            "expectedLabel": "Trịnh Văn B – 1984",
            "validate": {
              "kind": "tokens",
              "tokens": [
                "trinh",
                "van",
                "b",
                "1984"
              ]
            }
          },
          {
            "id": "time",
            "label": "Giờ truyền máu",
            "type": "select",
            "options": [
              "08:00",
              "09:00",
              "10:00"
            ],
            "expected": "09:00"
          },
          {
            "id": "rate",
            "label": "Số giọt",
            "type": "select",
            "options": [
              "10 giọt/phút",
              "20 giọt/phút",
              "40 giọt/phút"
            ],
            "expected": "20 giọt/phút"
          },
          {
            "id": "nurse",
            "label": "Tên điều dưỡng thực hiện",
            "type": "text",
            "placeholder": "VD: Ngô Thị D",
            "maxLength": 60,
            "validate": {
              "kind": "required",
              "message": "Vui lòng nhập tên điều dưỡng thực hiện."
            }
          }
        ],
        "preview": "Trịnh Văn B – 1984 · 09:00 · 20 giọt/phút · [tên điều dưỡng]",
        "yellowRule": {
          "flagId": "Y04",
          "message": "Thông tin ghi lên túi máu còn thiếu hoặc chưa đúng. Cần đủ: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện (không để trống).",
          "fixLabel": "Sửa lại thông tin trên túi",
          "skipLabel": "Giữ nguyên – tiếp tục",
          "resolvedText": "Đã ghi đủ thông tin lên túi máu.",
          "keptText": "Thông tin trên túi máu chưa đủ – giữ cờ vàng tới cuối màn."
        },
        "labels": {
          "submit": "Ghi lên túi máu"
        }
      },
      {
        "id": "P1-07",
        "order": 7,
        "template": "lab-mcq",
        "title": "Đọc kết quả test nhóm máu ABO & Rh",
        "text": "Đọc kết quả test nhóm máu trên card hư cấu 4 giếng (Anti-A, Anti-B, Anti-D, Control): đọc kết hợp ABO + Rh — đúng pass, sai cờ đỏ",
        "sourceRef": "C9 · R8a–R8c, R8e",
        "goal": "Quan sát card test 4 giếng (Anti-A +, Anti-B −, Anti-D +, Control −), chọn nhóm máu ABO và kết luận Rh.",
        "hint": "Ngưng kết ở Anti-A (+) và Anti-D (+), không ngưng kết ở Anti-B (−) và Control (−) → nhóm máu nào, Rh gì?",
        "image": "assets/lab/dinh-nhom-mau-card.svg",
        "question": "Kết quả test nhóm máu của người bệnh là nhóm nào?",
        "options": [
          {
            "id": "A",
            "text": "Nhóm A"
          },
          {
            "id": "B",
            "text": "Nhóm B"
          },
          {
            "id": "AB",
            "text": "Nhóm AB"
          },
          {
            "id": "O",
            "text": "Nhóm O"
          }
        ],
        "correctOptionId": "A",
        "explanation": "Anti-A có ngưng kết (+), Anti-B không ngưng kết (−), Control (−) → nhóm A. Anti-D có ngưng kết (+) → Rh D+.",
        "labels": {
          "submit": "Xác nhận kết quả",
          "needChoice": "Hãy chọn 1 trong 4 đáp án nhóm máu.",
          "needRh": "Hãy chọn kết quả Rh (Anti-D)."
        },
        "redRules": {
          "R07": "Bạn chọn sai kết quả test nhóm máu ({chosen}). Card test cho thấy Anti-A (+ ngưng kết), Anti-B (−), Anti-D (+ ngưng kết), Control (−) → kết quả đúng là Nhóm A, Rh D+."
        },
        "imageAlt": "Card test nhóm máu hư cấu của Trịnh Văn B – 1984 gồm 4 giếng: Anti-A có ngưng kết, Anti-B không ngưng kết, Anti-D có ngưng kết, Control không ngưng kết",
        "rhQuestion": "Kết quả Rh từ giếng Anti-D là gì?",
        "rhOptions": [
          {
            "id": "D+",
            "text": "Rh D+"
          },
          {
            "id": "D-",
            "text": "Rh D−"
          }
        ],
        "correctRhId": "D+",
        "rhNote": "Đọc kết hợp ABO + Rh: Anti-D (+) → Rh D+; Anti-D (−) → Rh D−. Kết quả card: Nhóm A, Rh D+."
      },
      {
        "id": "P1-08",
        "order": 8,
        "template": "five-rights",
        "title": "Phiếu “5 đúng”",
        "text": "Điền Phiếu “5 đúng”: dòng 1 “Đúng người bệnh” (rubric Q1) + 4 dòng [ĐX]; gộp phản ứng chéo tại giường vào thẻ bằng chứng của bước 8",
        "sourceRef": "Q1 · R7 · R8d",
        "goal": "Mỗi dòng cần ≥ 2 nguồn bằng chứng khác nhau + xác nhận dòng.",
        "hint": "Mỗi dòng chỉ sáng khi có ít nhất 2 nguồn bằng chứng khác nhau và bạn tự xác nhận. Dòng 2–5 vẫn là đề xuất [ĐX] (chip CHỜ DUYỆT).",
        "safetyGate": {
          "title": "Cổng an toàn",
          "active": false,
          "text": "Ca chuẩn [ĐX]: các đối chiếu đều khớp — không kích hoạt “Dừng lại – báo bác sĩ”.",
          "cta": "Chốt phiếu & xem kết quả Chặng 1"
        }
      }
    ],
    "evidence": [
      {
        "id": "ev-patient",
        "source": "Lời bệnh nhân",
        "sourceKey": "patient",
        "tab": "--ev-patient",
        "title": "Hỏi trực tiếp ông Trịnh Văn B",
        "lines": [
          "Họ tên: Trịnh Văn B",
          "Sinh năm 1984",
          "Địa chỉ: Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An",
          "Nghề nghiệp: Làm ruộng"
        ],
        "fromStep": "P1-03",
        "pending": false
      },
      {
        "id": "ev-wristband",
        "source": "Vòng đeo tay",
        "sourceKey": "wristband",
        "tab": "--ev-chart",
        "title": "Vòng đeo tay định danh",
        "lines": [
          "Trịnh Văn B · 12/03/1984",
          "Nam · BN-0003"
        ],
        "fromStep": "P1-03",
        "pending": false
      },
      {
        "id": "ev-chart",
        "source": "Hồ sơ bệnh án",
        "sourceKey": "chart",
        "tab": "--ev-chart",
        "title": "Hồ sơ bệnh án",
        "lines": [
          "Trịnh Văn B · Nam · 1984 · BN-0003",
          "Phòng D.401 – giường 3",
          "Nôn ra máu / xuất huyết tiêu hóa",
          "Tiền sử tăng huyết áp · 50 kg · 1m70"
        ],
        "fromStep": "P1-03",
        "pending": false
      },
      {
        "id": "ev-sheet",
        "source": "Phiếu truyền máu",
        "sourceKey": "sheet",
        "tab": "--ev-sheet",
        "title": "Phiếu truyền máu",
        "lines": [
          "Trịnh Văn B · BN-0003 · D.401/3",
          "Nhóm A · Rh D+ · HC-0001",
          "Hồng cầu khối 250 ml",
          "09:00 · 20 giọt/phút"
        ],
        "fromStep": "P1-04",
        "pending": false
      },
      {
        "id": "ev-order",
        "source": "Y lệnh",
        "sourceKey": "order",
        "tab": "--ev-order",
        "title": "Y lệnh truyền máu – BS. Lê Minh K",
        "lines": [
          "Truyền 250 ml hồng cầu khối nhóm A (Rh D+)",
          "Đường tĩnh mạch · bắt đầu 09:00",
          "20 giọt/phút · theo dõi 15 phút đầu"
        ],
        "fromStep": "P1-04",
        "pending": false
      },
      {
        "id": "ev-bag",
        "source": "Nhãn túi máu",
        "sourceKey": "bag",
        "tab": "--ev-bag",
        "title": "Nhãn túi máu HC-0001",
        "lines": [
          "Hồng cầu khối · Nhóm A · Rh D+",
          "250 ml · Lô L-2612A · HSD 31/12/2026",
          "Bảo quản 2–6 °C"
        ],
        "fromStep": "P1-05",
        "pending": false
      },
      {
        "id": "ev-lab",
        "source": "Kết quả xét nghiệm",
        "sourceKey": "lab",
        "tab": "--ev-lab",
        "title": "Test nhóm máu tại giường",
        "lines": [
          "Anti-A (+ ngưng kết) · Anti-B (−)",
          "Anti-D (+ ngưng kết) · Control (−)",
          "Kết luận: nhóm A · Rh D+"
        ],
        "fromStep": "P1-07",
        "pending": false
      },
      {
        "id": "ev-crossmatch",
        "source": "Kết quả xét nghiệm",
        "sourceKey": "lab",
        "tab": "--ev-lab",
        "title": "Phản ứng chéo tại giường",
        "lines": [
          "Hòa hợp",
          "Giả định [ĐX] – chưa có ảnh; gộp vào bước 8 theo R8d"
        ],
        "fromStep": "P1-08",
        "pending": true,
        "pendingLabel": "CHỜ DUYỆT – [ĐX]"
      }
    ],
    "fiveRights": {
      "title": "Phiếu đối chiếu “5 đúng”",
      "note": "Dòng 1 “Đúng người bệnh” theo rubric Q1 (25/12/2026). 4 dòng còn lại giữ đề xuất QuyTrinh v0.3 §2.6 [ĐX] – R7 chốt giữ giả định; vẫn gắn chip [CHỜ DUYỆT] tới khi chuyên gia duyệt.",
      "minEvidencePerRow": 2,
      "minDistinctSources": 2,
      "crossMatchNote": "Phản ứng chéo tại giường: hòa hợp (giả định [ĐX]) — gộp vào bước 8 theo R8d, không còn nhánh/bước riêng. Chưa có ảnh → chip CHỜ DUYỆT.",
      "rows": [
        {
          "id": "FR1",
          "order": 1,
          "label": "Đúng người bệnh",
          "approved": true,
          "pendingApproval": false,
          "meaning": "Hỏi trực tiếp người bệnh họ tên, năm sinh, địa chỉ, nghề nghiệp [bắt buộc]; đối chiếu vòng đeo tay (họ tên, ngày tháng năm sinh, giới tính, số ID); khớp hồ sơ & phiếu truyền máu.",
          "evidenceIds": [
            "ev-patient",
            "ev-wristband",
            "ev-chart",
            "ev-sheet"
          ]
        },
        {
          "id": "FR2",
          "order": 2,
          "label": "Đúng chế phẩm máu",
          "approved": false,
          "pendingApproval": true,
          "meaning": "Đúng loại chế phẩm, đúng túi máu theo y lệnh và phiếu truyền máu: mã túi, loại chế phẩm, nhóm máu ABO/Rh, hạn dùng.",
          "evidenceIds": [
            "ev-sheet",
            "ev-order",
            "ev-bag",
            "ev-lab",
            "ev-crossmatch"
          ]
        },
        {
          "id": "FR3",
          "order": 3,
          "label": "Đúng thể tích / đơn vị",
          "approved": false,
          "pendingApproval": true,
          "meaning": "Đúng số đơn vị/thể tích máu theo y lệnh (250 ml).",
          "evidenceIds": [
            "ev-order",
            "ev-bag",
            "ev-sheet"
          ]
        },
        {
          "id": "FR4",
          "order": 4,
          "label": "Đúng đường truyền",
          "approved": false,
          "pendingApproval": true,
          "meaning": "Truyền qua đường tĩnh mạch theo y lệnh.",
          "evidenceIds": [
            "ev-order",
            "ev-sheet"
          ]
        },
        {
          "id": "FR5",
          "order": 5,
          "label": "Đúng thời gian & theo dõi",
          "approved": false,
          "pendingApproval": true,
          "meaning": "Đúng thời điểm bắt đầu (09:00); đủ thời gian theo dõi 15 phút đầu; tốc độ 20 giọt/phút theo y lệnh.",
          "evidenceIds": [
            "ev-order",
            "ev-sheet",
            "ev-bag"
          ]
        }
      ]
    },
    "summary": {
      "title": "Kết quả tạm tính – Chặng 1",
      "provisionalNote": "Điểm và xếp loại dưới đây là TẠM TÍNH cho riêng Chặng 1 (8 điểm) theo tham số [ĐX]; kết quả chính thức tính ở Chặng 5 sau khi chơi đủ 4 chặng.",
      "passLabel": "ĐẠT (tạm tính)",
      "failLabel": "RỚT (tạm tính)",
      "nextNote": "Chặng 2 – Sinh hiệu, Chặng 3 – Soạn mâm, Chặng 4 – Kỹ thuật & Chặng 5 – Kết quả sẽ mở ở M2–M3."
    }
  },
  "challenge2": {
    "phaseId": "P2",
    "title": "Sinh hiệu",
    "subtitle": "Đo huyết áp · đếm mạch · đo nhiệt độ · ghi sinh hiệu & so ngưỡng",
    "briefing": {
      "heading": "Chặng 2 – Lấy sinh hiệu",
      "intro": "Bạn đo huyết áp, đếm mạch và đo nhiệt độ cho ông Trịnh Văn B, ghi các giá trị vào bảng sinh hiệu, so với ngưỡng bình thường [ĐX] rồi lưu làm baseline cho theo dõi ở Chặng 4. Mục hỏi và hỗ trợ tiểu tiện (nếu được) là tùy chọn, không trừ điểm [ĐX].",
      "facts": [
        {
          "label": "Người bệnh",
          "value": "Trịnh Văn B · Nam · 12/03/1984 · BN-0003"
        },
        {
          "label": "Dụng cụ tại khoa",
          "value": "Máy đo huyết áp, cây đo nhiệt độ (D07) · Đồng hồ kim giây (D08)"
        },
        {
          "label": "Cần lấy",
          "value": "Huyết áp · Mạch · Nhiệt độ · Hỏi tiểu tiện (nếu được)"
        },
        {
          "label": "Phân bổ điểm [ĐX]",
          "value": "4 điểm: P2-01, P2-02, P2-03, P2-05 × 1 điểm · P2-04 tùy chọn 0 điểm"
        }
      ],
      "note": "Giá trị, ngưỡng bình thường và cách tính điểm là [ĐX], chờ Gói 2 (C8, K1–K8) xác nhận."
    },
    "steps": [
      {
        "id": "P2-01",
        "order": 1,
        "phase": "P2",
        "sourceRef": "BK-2 bước 2; KS 2",
        "template": "measure-bp",
        "title": "Đo huyết áp",
        "goal": "Thực hiện đúng kỹ thuật đo huyết áp và đọc đúng trị số huyết áp của ông B.",
        "hint": "Nhớ 5 bước kỹ thuật: tư thế → quấn băng → vị trí ống nghe → bơm/xả → đọc số. Sai kỹ thuật → cờ vàng Y05, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [],
        "yellowId": "Y05",
        "wardTools": [
          "D07"
        ],
        "stages": [
          {
            "id": "posture",
            "label": "Tư thế",
            "prompt": "Chuẩn bị tư thế người bệnh trước khi đo huyết áp:",
            "options": [
              {
                "id": "rest",
                "text": "Ngồi nghỉ 5 phút, lưng tựa ghế, tay đặt ngang tim, lòng bàn tay ngửa",
                "correct": true
              },
              {
                "id": "stand",
                "text": "Đứng ngay sau khi đi bộ, tay buông thấp dọc thân",
                "correct": false
              },
              {
                "id": "lie",
                "text": "Nằm sấp, tay co lên trên đầu",
                "correct": false
              }
            ]
          },
          {
            "id": "cuff",
            "label": "Quấn băng",
            "prompt": "Quấn băng đo huyết áp như thế nào?",
            "options": [
              {
                "id": "upper-arm",
                "text": "Quấn vừa sát cánh tay trên, mép dưới cách nếp khuỷu 2–3 cm, ống dẫn ngang động mạch cánh tay",
                "correct": true
              },
              {
                "id": "loose",
                "text": "Quấn lỏng quanh cẳng tay, cách khuỷu 10 cm",
                "correct": false
              },
              {
                "id": "tight",
                "text": "Quấn thật chặt đến mức người bệnh thấy đau",
                "correct": false
              }
            ]
          },
          {
            "id": "stethoscope",
            "label": "Ống nghe",
            "prompt": "Đặt màng ống nghe ở vị trí nào?",
            "options": [
              {
                "id": "brachial",
                "text": "Trên động mạch cánh tay, ngay dưới mép băng (không nhét màng vào trong băng)",
                "correct": true
              },
              {
                "id": "inside",
                "text": "Nhét màng ống nghe vào dưới băng cho chắc",
                "correct": false
              },
              {
                "id": "wrist",
                "text": "Đặt trên mạch quay ở cổ tay",
                "correct": false
              }
            ]
          },
          {
            "id": "pump",
            "label": "Bơm & xả",
            "prompt": "Cách bơm và xả bóng đo huyết áp:",
            "options": [
              {
                "id": "slow",
                "text": "Bơm cao hơn mức mất mạch khoảng 20–30 mmHg rồi xả chậm 2–3 mmHg/giây",
                "correct": true
              },
              {
                "id": "fast",
                "text": "Bơm thật cao rồi xả hết thật nhanh để đỡ mệt",
                "correct": false
              },
              {
                "id": "noPump",
                "text": "Bơm nhẹ đến khi nghe tiếng đập đầu tiên rồi xả ngay",
                "correct": false
              }
            ]
          },
          {
            "id": "reading",
            "label": "Đọc số",
            "prompt": "Áp kế dừng ở 110 khi nghe tiếng Korotkoff đầu tiên và 70 khi tiếng cuối mất. Trị số huyết áp là:",
            "options": [
              {
                "id": "110/70",
                "text": "110/70 mmHg",
                "correct": true
              },
              {
                "id": "70/110",
                "text": "70/110 mmHg",
                "correct": false
              },
              {
                "id": "110/90",
                "text": "110/90 mmHg",
                "correct": false
              },
              {
                "id": "120/70",
                "text": "120/70 mmHg",
                "correct": false
              }
            ]
          }
        ],
        "reading": {
          "systolic": 110,
          "diastolic": 70,
          "display": "110/70",
          "unit": "mmHg"
        },
        "feedbackDone": "Đã đo huyết áp: 110/70 mmHg [ĐX] – lưu vào baseline Chặng 2.",
        "feedbackWrong": "Sai kỹ thuật đo huyết áp → nhắc kỹ thuật, cho sửa 1 lần (cờ vàng Y05)."
      },
      {
        "id": "P2-02",
        "order": 2,
        "phase": "P2",
        "sourceRef": "BK-2 bước 2; KS 2",
        "template": "count-pulse",
        "title": "Đếm mạch",
        "goal": "Chọn đúng vị trí đếm mạch, đếm trong 30 giây và tính mạch theo lần/phút.",
        "hint": "Đếm mạch tại động mạch quay trong 30 giây rồi nhân 2. Ghi kết quả vào ô và bấm “Ghi kết quả”.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [],
        "yellowId": "Y06",
        "wardTools": [
          "D08"
        ],
        "sites": [
          {
            "id": "radial",
            "label": "Động mạch quay (cổ tay)",
            "correct": true,
            "note": "Dễ sờ, an toàn – vị trí chuẩn để đếm mạch."
          },
          {
            "id": "carotid",
            "label": "Động mạch cảnh (cổ)",
            "correct": false,
            "note": "Không dùng đếm mạch thường quy; dễ gây khó chịu."
          },
          {
            "id": "popliteal",
            "label": "Động mạch khoeo (sau khoeo)",
            "correct": false,
            "note": "Khó sờ, không phải vị trí đếm mạch chuẩn."
          }
        ],
        "count": {
          "seconds": 30,
          "beats": 43,
          "expected": 86,
          "unit": "lần/phút",
          "prompt": "Đồng hồ kim giây (D08): đếm được 43 nhịp trong 30 giây. Mạch trong 1 phút là bao nhiêu?"
        },
        "feedbackDone": "Đã đếm mạch: 86 lần/phút [ĐX] – lưu vào baseline Chặng 2.",
        "feedbackWrong": "Sai vị trí hoặc kết quả đếm mạch → cờ vàng Y06, cho sửa 1 lần."
      },
      {
        "id": "P2-03",
        "order": 3,
        "phase": "P2",
        "sourceRef": "BK-2 bước 2; KS 2",
        "template": "measure-temp",
        "title": "Đo nhiệt độ",
        "goal": "Đặt nhiệt kế đúng vị trí, chờ đủ thời gian và đọc đúng kết quả nhiệt độ.",
        "hint": "Đo nhiệt độ ở hõm nách: kẹp sát cánh tay, giữ đủ 2 phút rồi đọc số. Sai → cờ vàng Y07, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [],
        "yellowId": "Y07",
        "wardTools": [
          "D07"
        ],
        "stages": [
          {
            "id": "site",
            "label": "Đặt nhiệt kế",
            "prompt": "Chọn cách đặt nhiệt kế đúng khi đo nhiệt độ cho ông B:",
            "options": [
              {
                "id": "axilla",
                "text": "Đặt nhiệt kế ở hõm nách, kẹp sát cánh tay, giữ đủ 2 phút",
                "correct": true
              },
              {
                "id": "quick",
                "text": "Đặt nhiệt kế vào hõm nách rồi rút ra đọc ngay",
                "correct": false
              },
              {
                "id": "forehead-sweat",
                "text": "Đặt nhiệt kế lên trán người bệnh đang đổ mồ hôi",
                "correct": false
              }
            ]
          },
          {
            "id": "read",
            "label": "Đọc kết quả",
            "prompt": "Nhiệt kế điện tử hiển thị sau khi đo ở hõm nách. Chọn kết quả đúng:",
            "options": [
              {
                "id": "37.0",
                "text": "37,0 °C",
                "correct": true
              },
              {
                "id": "36.0",
                "text": "36,0 °C",
                "correct": false
              },
              {
                "id": "37.8",
                "text": "37,8 °C",
                "correct": false
              },
              {
                "id": "38.5",
                "text": "38,5 °C",
                "correct": false
              }
            ]
          }
        ],
        "reading": {
          "value": 37,
          "display": "37,0",
          "unit": "°C"
        },
        "feedbackDone": "Đã đo nhiệt độ: 37,0 °C [ĐX] – lưu vào baseline Chặng 2.",
        "feedbackWrong": "Đặt nhiệt kế sai vị trí hoặc đọc sai số → cờ vàng Y07, cho sửa 1 lần."
      },
      {
        "id": "P2-04",
        "order": 4,
        "phase": "P2",
        "sourceRef": "BK-2 bước 2; [ĐX]",
        "template": "void-dialogue",
        "title": "Hỏi và hỗ trợ người bệnh tiêu tiểu (nếu được)",
        "goal": "Hỏi nhu cầu tiêu tiểu và hỗ trợ ông B đi tiểu trước khi truyền máu (mục tùy chọn “nếu được”).",
        "hint": "Mục tùy chọn [ĐX]: không trừ điểm nếu bỏ qua; nên hỏi và hỗ trợ để ông B thoải mái khi truyền máu.",
        "points": 0,
        "optional": true,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [],
        "prompt": "Trước khi bắt đầu truyền máu, bạn hỏi ông B: “Bác có muốn đi tiểu trước khi truyền máu không ạ?”",
        "choices": [
          {
            "id": "assist",
            "label": "Hỗ trợ ông B đi tiểu (hoặc dùng bô) trước khi truyền máu",
            "correct": true,
            "response": "Ông B: “Cảm ơn điều dưỡng, cho tôi đi trước một chút.”"
          },
          {
            "id": "lie",
            "label": "Bảo ông B: “Bác cứ nằm yên, không cần đi tiểu đâu.”",
            "correct": false,
            "response": "Ông B: “Nhưng tôi hơi mắc tiểu…”"
          }
        ],
        "skipLabel": "Bỏ qua mục tùy chọn (nếu được) – không trừ điểm [ĐX]"
      },
      {
        "id": "P2-05",
        "order": 5,
        "phase": "P2",
        "sourceRef": "KS 2; [ĐX]",
        "template": "vitals-form",
        "title": "Ghi sinh hiệu & so ngưỡng → lưu baseline",
        "goal": "Ghi đủ 3 giá trị sinh hiệu đã đo vào bảng, so ngưỡng bình thường [ĐX] và lưu baseline cho Chặng 4.",
        "hint": "Ghi đúng giá trị đã đo ở P2-01..P2-03 (HA 110/70 mmHg · mạch 86 lần/phút · nhiệt độ 37,0 °C) rồi bấm “So ngưỡng & lưu baseline”. Thiếu/sai → cờ vàng Y08, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [
          "P2-01",
          "P2-02",
          "P2-03"
        ],
        "yellowId": "Y08",
        "fields": [
          {
            "id": "bp",
            "label": "Huyết áp",
            "unit": "mmHg",
            "placeholder": "VD: 110/70",
            "kind": "bp"
          },
          {
            "id": "pulse",
            "label": "Mạch",
            "unit": "lần/phút",
            "placeholder": "VD: 86",
            "kind": "pulse"
          },
          {
            "id": "temp",
            "label": "Nhiệt độ",
            "unit": "°C",
            "placeholder": "VD: 37,0",
            "kind": "temp"
          }
        ],
        "thresholds": [
          {
            "label": "Huyết áp",
            "range": "90/60 – 140/90",
            "unit": "mmHg",
            "measured": "110/70",
            "normal": true
          },
          {
            "label": "Mạch",
            "range": "60 – 100",
            "unit": "lần/phút",
            "measured": "86",
            "normal": true
          },
          {
            "label": "Nhiệt độ",
            "range": "36,5 – 37,5",
            "unit": "°C",
            "measured": "37,0",
            "normal": true
          }
        ],
        "feedbackDone": "Đã ghi sinh hiệu, so ngưỡng bình thường [ĐX] và lưu baseline cho Chặng 4.",
        "feedbackWrong": "Ghi sinh hiệu thiếu/sai so với giá trị đã đo → cờ vàng Y08, cho sửa 1 lần."
      }
    ]
  },
  "challenge3": {
    "phaseId": "P3",
    "title": "Soạn mâm dụng cụ",
    "subtitle": "Mang khẩu trang, rửa tay · trải khăn · xếp dụng cụ vào 4 vùng",
    "briefing": {
      "heading": "Chặng 3 – Soạn mâm dụng cụ",
      "intro": "Bạn mang khẩu trang, rửa tay rồi trải khăn sạch và xếp 17 dụng cụ thật vào đúng vùng: 4 dụng cụ vô khuẩn trong mâm (D01–D04), 8 dụng cụ trên xe ngoài mâm (D05, D06, D09–D11, D13, D14, D16), 4 dụng cụ/máy ngoài xe (D07, D15, D17, D18); D08 đồng hồ kim giây đeo sẵn trên tay điều dưỡng. Có 6 món đồ nhiễu (X01–X06) phải kéo vào vùng “Đồ nhiễu (không lấy)”. Thiếu dụng cụ sẽ chặn bước tương ứng ở Chặng 4 và bạn có thể quay lại lấy bổ sung.",
      "facts": [
        {
          "label": "Vùng 1",
          "value": "Trong mâm (vô khuẩn): D01–D04 (4 dụng cụ)"
        },
        {
          "label": "Vùng 2",
          "value": "Ngoài mâm (trên xe): D05, D06, D09–D11, D13, D14, D16 (8 dụng cụ; D14 cần đủ 3 miếng)"
        },
        {
          "label": "Vùng 3",
          "value": "Ngoài xe: D07, D15, D17, D18 (4 dụng cụ/máy)"
        },
        {
          "label": "Vùng 4",
          "value": "Đồ nhiễu (không lấy): X01–X06 (6 món)"
        },
        {
          "label": "Trên tay",
          "value": "D08 đồng hồ kim giây đeo sẵn trên tay điều dưỡng (auto, vẫn tính 1 điểm)"
        },
        {
          "label": "Phân bổ điểm [ĐX]",
          "value": "17 dụng cụ × 1 điểm + 1 điểm vệ sinh = 18 điểm; đặt nhầm vùng chỉ nhắc nhở, không trừ điểm [ĐX]"
        }
      ],
      "note": "Đặt dụng cụ nhầm vùng hoặc thả đồ nhiễu sai vùng: chỉ nhắc nhở, trả thẻ về kệ, không trừ điểm [ĐX]. Bỏ khẩu trang/rửa tay → cờ đỏ R08."
    },
    "steps": [
      {
        "id": "P3-01",
        "order": 1,
        "phase": "P3",
        "sourceRef": "BK-1 bước 3",
        "template": "hygiene-step",
        "title": "Mang khẩu trang, rửa tay",
        "goal": "Mang khẩu trang và rửa/sát khuẩn tay trước khi soạn mâm dụng cụ vô khuẩn.",
        "hint": "Bấm lần lượt “Mang khẩu trang” và “Rửa tay/sát khuẩn tay”, sau đó bấm “Vào soạn mâm”. Bỏ qua → cờ đỏ R08 (vi phạm vô khuẩn).",
        "points": 1,
        "critical": true,
        "aseptic": "critical",
        "redId": "R08",
        "requiresToolIds": [],
        "dependsOn": [],
        "actions": [
          {
            "id": "mask",
            "label": "Mang khẩu trang che mũi – miệng",
            "doneLabel": "Đã mang khẩu trang"
          },
          {
            "id": "handwash",
            "label": "Rửa tay / sát khuẩn tay nhanh",
            "doneLabel": "Đã rửa / sát khuẩn tay"
          }
        ],
        "cta": "Vào soạn mâm",
        "feedbackDone": "Đã mang khẩu trang và rửa tay trước khi soạn mâm ✓",
        "feedbackWrong": "Bỏ qua mang khẩu trang/rửa tay trước khi soạn dụng cụ → cờ đỏ R08 (vi phạm vô khuẩn)."
      },
      {
        "id": "P3-02",
        "order": 2,
        "phase": "P3",
        "sourceRef": "BK-1 bước 4",
        "template": "tray-sort",
        "stage": "P3-02",
        "title": "Trải khăn sạch, soạn dụng cụ vô khuẩn trong mâm",
        "goal": "Trải khăn sạch, xếp 4 dụng cụ vô khuẩn (D01–D04) vào vùng “Trong mâm (vô khuẩn)” và D05 bình kềm vào vùng “Ngoài mâm (trên xe)”.",
        "hint": "Kéo thẻ từ kệ vào vùng (hoặc chọn thẻ rồi bấm vùng). Đặt nhầm vùng chỉ bị nhắc nhở, không trừ điểm [ĐX]. Đủ D01–D04 trong mâm + D05 ngoài mâm mới sang bước 3.",
        "points": 0,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [
          "P3-01"
        ],
        "requiredIds": [
          "D01",
          "D02",
          "D03",
          "D04",
          "D05"
        ],
        "cta": "Tiếp: Soạn dụng cụ còn lại →",
        "feedbackDone": "Đã trải khăn sạch, xếp D01–D04 vào trong mâm và D05 ra ngoài mâm ✓"
      },
      {
        "id": "P3-03",
        "order": 3,
        "phase": "P3",
        "sourceRef": "BK-1 bước 5",
        "template": "tray-sort",
        "stage": "P3-03",
        "title": "Soạn dụng cụ sạch còn lại & loại đồ nhiễu",
        "goal": "Xếp 7 dụng cụ còn lại vào “Ngoài mâm (trên xe)”, 4 dụng cụ/máy vào “Ngoài xe” và 6 đồ nhiễu vào “Đồ nhiễu (không lấy)”.",
        "hint": "Kéo thẻ vào vùng hoặc chọn thẻ rồi bấm vùng. D14 băng keo cần kéo 3 lần. D10 gối kê tay là mục “nếu cần” nhưng vẫn tính điểm [ĐX]. Đồ nhiễu chỉ xếp vào vùng “Đồ nhiễu (không lấy)”. Đủ dụng cụ rồi bấm “Hoàn tất soạn mâm”.",
        "points": 0,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [
          "P3-01"
        ],
        "cta": "Hoàn tất soạn mâm",
        "returnCta": "Hoàn tất & quay lại Chặng 4",
        "feedbackDone": "Đã soạn mâm dụng cụ và chốt danh sách dụng cụ lấy được ✓",
        "requiredIds": [
          "D06",
          "D07",
          "D09",
          "D10",
          "D11",
          "D13",
          "D14",
          "D15",
          "D16",
          "D17",
          "D18"
        ]
      }
    ]
  },
  "challenge4": {
    "phaseId": "P4",
    "title": "Kỹ thuật truyền máu",
    "subtitle": "23 bước theo bảng kiểm BK-2 · cờ đỏ cho lỗi vô khuẩn/an toàn",
    "briefing": {
      "heading": "Chặng 4 – Kỹ thuật truyền máu",
      "intro": "Bạn thực hiện 23 bước truyền máu cho ông Trịnh Văn B theo bảng kiểm BK-2. Mỗi bước phải làm đúng thứ tự; lỗi vô khuẩn/an toàn ghi cờ đỏ (không trừ điểm nhưng cuối màn RỚT), lỗi khác ghi cờ vàng (−1 điểm, được sửa 1 lần). Nếu thiếu dụng cụ trong mâm, bước cần dụng cụ đó sẽ bị chặn và bạn quay lại Chặng 3 để lấy bổ sung.",
      "facts": [
        {
          "label": "Số bước",
          "value": "23 bước (T01–T23) · 23 điểm [ĐX]"
        },
        {
          "label": "Cờ đỏ Chặng 4",
          "value": "R09–R19 (11 lỗi điểm liệt: định danh, vô khuẩn, theo dõi, ghi hồ sơ)"
        },
        {
          "label": "Cờ vàng Chặng 4",
          "value": "Y09–Y20 (12 lỗi trừ điểm, mỗi lỗi 1 cơ hội sửa)"
        },
        {
          "label": "Y lệnh",
          "value": "Hồng cầu khối nhóm A · 250 ml · 09:00 · 20 giọt/phút · theo dõi 15 phút đầu [ĐX]"
        },
        {
          "label": "Theo dõi bước 19",
          "value": "Chọn 1 trong 2 nhánh [ĐX]: Oehlecker (20 ml, 8–10 giọt/phút, 5 phút) HOẶC theo dõi 15 phút đầu"
        }
      ],
      "note": "Các bước, ngưỡng, y lệnh và mức cờ là [ĐX] – chờ Gói 3 (T1–T7, Q6, Q8–Q10) xác nhận."
    },
    "steps": [
      {
        "id": "T01",
        "order": 1,
        "phase": "P4",
        "sourceRef": "BK-2 bước 1",
        "template": "identify-check",
        "title": "Chào hỏi, xác định đúng người bệnh, báo và giải thích việc sắp làm",
        "goal": "Kiểm tra lần 3 tại giường: hỏi đủ 4 thông tin định danh bằng câu hỏi mở, đối chiếu vòng đeo tay và giải thích việc sắp làm.",
        "hint": "Bấm vào từng việc bạn thực hiện. Cần đủ: 4 câu hỏi mở (họ tên, năm sinh, địa chỉ, nghề nghiệp) + đối chiếu vòng đeo tay + giải thích việc sắp làm. Tránh câu hỏi dẫn dắt. Thiếu → cờ đỏ R09.",
        "points": 1,
        "critical": true,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [],
        "redId": "R09",
        "prompt": "Trước khi bắt đầu truyền máu, bạn kiểm tra lần 3 tại giường. Bấm vào từng việc bạn thực hiện:",
        "actions": [
          {
            "id": "greet",
            "label": "Chào hỏi, giới thiệu bản thân (A – Acknowledge)",
            "required": false
          },
          {
            "id": "q-name",
            "label": "Hỏi họ tên bằng câu hỏi mở",
            "required": true,
            "answer": "Trịnh Văn B"
          },
          {
            "id": "q-birth",
            "label": "Hỏi năm sinh",
            "required": true,
            "answer": "Năm 1984 (tuổi dương 42)"
          },
          {
            "id": "q-address",
            "label": "Hỏi địa chỉ",
            "required": true,
            "answer": "Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An"
          },
          {
            "id": "q-job",
            "label": "Hỏi nghề nghiệp",
            "required": true,
            "answer": "Làm ruộng"
          },
          {
            "id": "wristband",
            "label": "Đối chiếu vòng đeo tay: Trịnh Văn B · 12/03/1984 · Nam · BN-0003",
            "required": true
          },
          {
            "id": "explain",
            "label": "Thông báo & giải thích việc sắp làm: truyền 250 ml hồng cầu khối nhóm A khoảng 4 giờ (~20 giọt/phút), ở lại theo dõi 15 phút đầu",
            "required": true
          }
        ],
        "decoys": [
          {
            "id": "leading",
            "label": "Hỏi dẫn dắt: “Bác là ông Trịnh Văn B phải không ạ?”",
            "warn": "Câu hỏi dẫn dắt dễ làm bạn xác nhận sai người bệnh – hãy hỏi câu hỏi mở (họ tên, năm sinh, địa chỉ, nghề nghiệp)."
          }
        ],
        "submitLabel": "Xác nhận kiểm tra lần 3",
        "feedbackDone": "Đã chào hỏi, xác định đúng người bệnh và giải thích việc sắp làm (kiểm tra lần 3) ✓",
        "feedbackWrong": "Kiểm tra lần 3 thiếu thông tin định danh hoặc không giải thích việc sắp làm → cờ đỏ R09."
      },
      {
        "id": "T02",
        "order": 2,
        "phase": "P4",
        "sourceRef": "BK-2 bước 2",
        "template": "confirm-baseline",
        "title": "Đo huyết áp, đếm mạch, đo nhiệt độ, cho người bệnh tiểu tiểu (nếu được)",
        "goal": "Xác nhận lại sinh hiệu baseline từ Chặng 2 (không đo lại 3 lần [ĐX]) và hỏi nhu cầu tiểu tiện (nếu được).",
        "hint": "Đối chiếu bảng sinh hiệu Chặng 2 rồi bấm “Xác nhận baseline”, sau đó bấm “Ghi nhận bước 2”. Bỏ xác nhận → cờ vàng Y09, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [
          "D07",
          "D08"
        ],
        "dependsOn": [
          "T01"
        ],
        "yellowId": "Y09",
        "confirmLabel": "Xác nhận lại sinh hiệu baseline từ Chặng 2",
        "optionalLabel": "Hỏi và hỗ trợ người bệnh tiêu tiểu (nếu được)",
        "decoyLabel": "Đo lại huyết áp, mạch, nhiệt độ từ đầu (3 lần)",
        "decoyNote": "[ĐX] Q7: đã có baseline từ Chặng 2 – chỉ cần xác nhận lại, không đo lại 3 lần.",
        "submitLabel": "Ghi nhận bước 2",
        "skipLabel": "Bỏ qua – giữ cờ",
        "feedbackDone": "Đã xác nhận sinh hiệu baseline từ Chặng 2 và ghi nhận vào bước 2 ✓",
        "feedbackWrong": "Bỏ xác nhận sinh hiệu baseline trước khi truyền → cờ vàng Y09."
      },
      {
        "id": "T03",
        "order": 3,
        "phase": "P4",
        "sourceRef": "BK-2 bước 3",
        "template": "vein-select",
        "title": "Để lộ vùng tiêm, xác định vị trí tiêm truyền (tĩnh mạch to, rõ, ít di động)",
        "goal": "Để lộ vùng tiêm và chọn tĩnh mạch to, rõ, ít di động làm vị trí tiêm truyền.",
        "hint": "Bấm vào vị trí tĩnh mạch trên hình cánh tay để xem đặc điểm, rồi bấm “Chọn vị trí này”. Chọn mạch nhỏ/gần khớp/ngoằn ngoèo → cờ vàng Y10, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [
          "T02"
        ],
        "yellowId": "Y10",
        "spots": [
          {
            "id": "hand",
            "label": "Mạch mu tay",
            "desc": "Mạch nhỏ, dễ lăn khi cố định.",
            "correct": false
          },
          {
            "id": "wrist",
            "label": "Mạch cổ tay",
            "desc": "Mạch nhỏ, sát khớp – dễ đau, khó cố định.",
            "correct": false
          },
          {
            "id": "forearm",
            "label": "Tĩnh mạch cẳng tay (đầu xương quay)",
            "desc": "Tĩnh mạch to, rõ, ít di động – vị trí thuận lợi.",
            "correct": true
          },
          {
            "id": "elbow",
            "label": "Mạch khuỷu tay",
            "desc": "Gần khớp – dễ gấp, dễ di lệch kim.",
            "correct": false
          }
        ],
        "submitLabel": "Chọn vị trí này",
        "feedbackDone": "Đã chọn tĩnh mạch cẳng tay to, rõ, ít di động làm vị trí tiêm ✓",
        "feedbackWrong": "Chọn mạch nhỏ/gần khớp/ngoằn ngoèo → cờ vàng Y10."
      },
      {
        "id": "T04",
        "order": 4,
        "phase": "P4",
        "sourceRef": "BK-2 bước 4",
        "template": "shake",
        "title": "Lắc đều túi máu nhẹ nhàng",
        "goal": "Lắc nhẹ nhàng túi máu 3 lần để hòa đều hồng cầu khối trước khi cắm dây.",
        "hint": "Bấm “Lắc nhẹ nhàng” 3 lần. Lắc quá mạnh hoặc không lắc → cờ vàng Y11, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [
          "T03"
        ],
        "yellowId": "Y11",
        "gentleNeeded": 3,
        "gentleLabel": "Lắc nhẹ nhàng túi máu",
        "hardLabel": "Lắc thật mạnh túi máu",
        "noneLabel": "Không lắc – treo túi luôn",
        "feedbackDone": "Đã lắc đều túi máu nhẹ nhàng 3 lần ✓",
        "feedbackWrong": "Không lắc hoặc lắc quá mạnh túi máu → cờ vàng Y11."
      },
      {
        "id": "T05",
        "order": 5,
        "phase": "P4",
        "sourceRef": "BK-2 bước 5",
        "template": "aseptic-choice",
        "title": "Cắm dây truyền máu vào túi máu",
        "goal": "Cắm bộ dây truyền máu (D04) vào cổng túi máu đúng kỹ thuật, giữ vô khuẩn đầu nối.",
        "hint": "Chọn thao tác đúng. Chạm tay vào đầu nối hoặc thổi vào đầu dây → cờ đỏ R10 (vi phạm vô khuẩn).",
        "points": 1,
        "critical": false,
        "aseptic": "critical",
        "requiresToolIds": [
          "D04"
        ],
        "dependsOn": [
          "T04"
        ],
        "redId": "R10",
        "prompt": "Cắm dây truyền máu vào túi máu – chọn thao tác đúng:",
        "options": [
          {
            "id": "aseptic",
            "label": "Cắm đầu dây truyền vào cổng túi, giữ vô khuẩn – không chạm tay vào đầu nối",
            "correct": true
          },
          {
            "id": "touch",
            "label": "Chạm tay vào đầu nối dây truyền để cắm cho chắc",
            "correct": false,
            "extra": "Bạn đã chạm tay vào đầu nối khi cắm dây vào túi máu."
          },
          {
            "id": "blow",
            "label": "Thổi vào đầu dây cho thông trước khi cắm",
            "correct": false,
            "extra": "Thổi vào đầu dây làm nhiễm khuẩn đầu nối."
          }
        ],
        "feedbackDone": "Đã cắm dây truyền máu vào túi máu đúng cổng, giữ vô khuẩn đầu nối ✓",
        "feedbackWrong": "Chạm đầu nối khi cắm dây vào túi → cờ đỏ R10 (vi phạm vô khuẩn)."
      },
      {
        "id": "T06",
        "order": 6,
        "phase": "P4",
        "sourceRef": "BK-2 bước 6",
        "template": "drip-chamber",
        "title": "Treo túi máu lên trụ, cho máu vào ½ hoặc 2/3 bầu đếm giọt",
        "goal": "Treo túi máu lên trụ (D15) và điều chỉnh mức máu trong bầu đếm giọt từ ½ đến ⅔ bằng thanh trượt dọc ngay cạnh bầu đếm giọt.",
        "hint": "Kéo thanh trượt dọc ngay cạnh bầu đếm giọt (hoặc dùng phím mũi tên) cho mức máu vào vùng ½–⅔ (50%–67%) rồi bấm “Treo túi & kiểm tra bầu đếm giọt”. Quá ít hoặc quá đầy → cờ vàng Y12, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [
          "D15",
          "D04"
        ],
        "dependsOn": [
          "T05"
        ],
        "yellowId": "Y12",
        "minPct": 50,
        "maxPct": 67,
        "defaultPct": 0,
        "submitLabel": "Treo túi & kiểm tra bầu đếm giọt",
        "feedbackDone": "Đã treo túi máu lên trụ và cho máu vào bầu đếm giọt trong khoảng ½–⅔ ✓",
        "feedbackWrong": "Bóp quá đầy (> ⅔) hoặc quá ít (< ½) bầu đếm giọt → cờ vàng Y12."
      },
      {
        "id": "T07",
        "order": 7,
        "phase": "P4",
        "sourceRef": "BK-2 bước 7",
        "template": "procedure-order",
        "flagKind": "red",
        "flagId": "R11",
        "title": "Đuổi khí vào bồn hạt đậu có chứa dung dịch khử khuẩn, khóa lại, che chở đầu dây truyền an toàn",
        "goal": "Thực hiện đúng thứ tự: mở khóa → đuổi khí vào bồn hạt đậu → khóa lại → che đầu dây an toàn.",
        "hint": "Bấm các thao tác theo đúng thứ tự. Sai thứ tự hoặc để đầu dây hở/chạm bề mặt ngoài → cờ đỏ R11 (vi phạm vô khuẩn).",
        "trayNote": "Bồn hạt đậu có dung dịch khử khuẩn là thiết bị có sẵn tại khu vực thực hành, không thuộc mâm dụng cụ (Chặng 3).",
        "points": 1,
        "critical": true,
        "aseptic": "critical",
        "requiresToolIds": [
          "D04"
        ],
        "dependsOn": [
          "T05",
          "T06"
        ],
        "redId": "R11",
        "prompt": "Đuổi khí dây truyền – chọn thao tác kế tiếp đúng thứ tự:",
        "sequence": [
          {
            "id": "open",
            "label": "Mở khóa dây truyền"
          },
          {
            "id": "flush",
            "label": "Cho khí/dịch chảy vào bồn hạt đậu có dung dịch khử khuẩn đến khi hết bọt khí"
          },
          {
            "id": "close",
            "label": "Khóa dây truyền lại"
          },
          {
            "id": "cover",
            "label": "Che/chụp đầu dây truyền an toàn, không để hở"
          }
        ],
        "display": [
          "flush",
          "cover",
          "open",
          "close"
        ],
        "wrongExtra": "Thao tác sai thứ tự hoặc để đầu dây hở/chạm bề mặt ngoài (vi phạm vô khuẩn).",
        "feedbackDone": "Đã đuổi khí vào bồn hạt đậu, khóa lại và che đầu dây truyền an toàn ✓",
        "feedbackWrong": "Đuổi khí sai thứ tự/để đầu dây hở → cờ đỏ R11 (vi phạm vô khuẩn)."
      },
      {
        "id": "T08",
        "order": 8,
        "phase": "P4",
        "sourceRef": "BK-2 bước 8",
        "template": "pad-step",
        "title": "Lót giấy và đặt gối kê tay dưới vùng tiêm (nếu cần)",
        "goal": "Lót giấy lót tay (D11) dưới vùng tiêm; đặt gối kê tay (D10) nếu cần.",
        "hint": "Bấm “Lót giấy lót tay”, đặt gối kê tay nếu có (tùy chọn), rồi bấm “Hoàn tất bước 8”. Không lót giấy → cờ vàng Y13, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [
          "D11"
        ],
        "dependsOn": [
          "T07"
        ],
        "yellowId": "Y13",
        "paperLabel": "Lót giấy lót tay (D11) dưới vùng tiêm",
        "pillowLabel": "Đặt gối kê tay (D10 – nếu cần)",
        "submitLabel": "Hoàn tất bước 8",
        "skipLabel": "Bỏ qua – giữ cờ",
        "feedbackDone": "Đã lót giấy dưới vùng tiêm (và đặt gối kê tay nếu cần) ✓",
        "feedbackWrong": "Bỏ qua lót giấy tay dưới vùng tiêm → cờ vàng Y13."
      },
      {
        "id": "T09",
        "order": 9,
        "phase": "P4",
        "sourceRef": "BK-2 bước 9",
        "template": "hygiene-ordered",
        "flagKind": "red",
        "flagId": "R12",
        "title": "Sát khuẩn tay. Mang găng sạch",
        "goal": "Thực hiện đúng thứ tự: sát khuẩn tay nhanh (D16) rồi mang găng tay sạch (D13).",
        "hint": "Bấm “Sát khuẩn tay nhanh” trước rồi mới “Mang găng tay sạch”. Mang găng trước rồi sát khuẩn tay → cờ đỏ R12 (vi phạm vô khuẩn).",
        "points": 1,
        "critical": true,
        "aseptic": "critical",
        "requiresToolIds": [
          "D13",
          "D16"
        ],
        "dependsOn": [
          "T08"
        ],
        "redId": "R12",
        "steps": [
          {
            "id": "scrub",
            "label": "Sát khuẩn tay nhanh (D16)"
          },
          {
            "id": "gloves",
            "label": "Mang găng tay sạch (D13)"
          }
        ],
        "wrongExtra": "Bạn mang găng tay trước rồi mới sát khuẩn tay (vi phạm vô khuẩn).",
        "feedbackDone": "Đã sát khuẩn tay rồi mang găng sạch đúng thứ tự ✓",
        "feedbackWrong": "Mang găng trước rồi mới sát khuẩn tay → cờ đỏ R12 (vi phạm vô khuẩn)."
      },
      {
        "id": "T10",
        "order": 10,
        "phase": "P4",
        "sourceRef": "BK-2 bước 10",
        "template": "garrot-distance",
        "title": "Buộc garrot cách nơi tiêm 10–15 cm",
        "goal": "Buộc garrot (D09) cách nơi tiêm 10–15 cm để làm nổi tĩnh mạch.",
        "hint": "Kéo thanh khoảng cách đến 10–15 cm rồi bấm “Buộc garrot”. Quá gần (<10 cm) hoặc quá xa (>15 cm) → cờ vàng Y14, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [
          "D09"
        ],
        "dependsOn": [
          "T09"
        ],
        "yellowId": "Y14",
        "minCm": 10,
        "maxCm": 15,
        "defaultCm": 0,
        "submitLabel": "Buộc garrot",
        "feedbackDone": "Đã buộc garrot cách nơi tiêm trong khoảng 10–15 cm ✓",
        "feedbackWrong": "Garrot quá gần (<10 cm) hoặc quá xa (>15 cm) → cờ vàng Y14."
      },
      {
        "id": "T11",
        "order": 11,
        "phase": "P4",
        "sourceRef": "BK-2 bước 11",
        "template": "aseptic-choice",
        "title": "Sát khuẩn vùng tiêm rộng 5 cm",
        "goal": "Chọn kỹ thuật sát khuẩn vùng tiêm đúng: rộng ≥ 5 cm, xoáy ốc/vuốt từ trong ra ngoài, không chạm lại.",
        "hint": "Chọn 1 đáp án đúng. Sát khuẩn < 5 cm, xoay ngược hoặc chạm lại vùng đã sát khuẩn → cờ đỏ R13 (vi phạm vô khuẩn).",
        "points": 1,
        "critical": true,
        "aseptic": "critical",
        "requiresToolIds": [
          "D03",
          "D05"
        ],
        "dependsOn": [
          "T10"
        ],
        "redId": "R13",
        "prompt": "Chọn kỹ thuật sát khuẩn vùng tiêm đúng:",
        "options": [
          {
            "id": "correct",
            "label": "Sát khuẩn vùng rộng ≥ 5 cm quanh điểm tiêm, xoáy ốc hoặc vuốt từ trong ra ngoài, để khô tự nhiên",
            "correct": true
          },
          {
            "id": "small",
            "label": "Sát khuẩn vùng nhỏ 2–3 cm quanh điểm tiêm cho tiết kiệm bông",
            "correct": false,
            "extra": "Vùng sát khuẩn < 5 cm."
          },
          {
            "id": "reverse",
            "label": "Sát khuẩn từ ngoài vào trong rồi chạm lại vùng vừa sát khuẩn",
            "correct": false,
            "extra": "Xoay ngược chiều và chạm lại vùng đã sát khuẩn."
          },
          {
            "id": "blow",
            "label": "Sát khuẩn xong thổi cho khô thật nhanh",
            "correct": false,
            "extra": "Thổi làm nhiễm khuẩn vùng đã sát khuẩn."
          }
        ],
        "feedbackDone": "Đã sát khuẩn vùng tiêm rộng ≥ 5 cm theo vòng xoắn ốc từ trong ra ngoài ✓",
        "feedbackWrong": "Sát khuẩn vùng tiêm < 5 cm/sai kỹ thuật → cờ đỏ R13 (vi phạm vô khuẩn)."
      },
      {
        "id": "T12",
        "order": 12,
        "phase": "P4",
        "sourceRef": "BK-2 bước 12",
        "template": "aseptic-choice",
        "title": "Dùng bơm tiêm gắn kim truyền máu vào",
        "goal": "Gắn kim truyền máu (cỡ 18–21 G) vào bơm tiêm (D02) mà không chạm thân kim.",
        "hint": "Chọn thao tác đúng. Chạm thân kim hoặc đặt thân kim lên bề mặt không vô khuẩn → cờ đỏ R14 (vi phạm vô khuẩn).",
        "points": 1,
        "critical": false,
        "aseptic": "critical",
        "requiresToolIds": [
          "D02"
        ],
        "dependsOn": [
          "T11"
        ],
        "redId": "R14",
        "prompt": "Gắn kim truyền máu vào bơm tiêm – chọn thao tác đúng:",
        "options": [
          {
            "id": "correct",
            "label": "Gắn kim vào đốc bơm tiêm, chỉ cầm phần đốc/nắp chụp kim – không chạm thân kim",
            "correct": true
          },
          {
            "id": "touch",
            "label": "Cầm thân kim bằng tay đã mang găng để xoay vào bơm tiêm",
            "correct": false,
            "extra": "Bạn đã chạm thân kim khi gắn vào bơm tiêm."
          },
          {
            "id": "tray",
            "label": "Đặt thân kim lên khay sạch (không vô khuẩn) rồi mới gắn vào bơm tiêm",
            "correct": false,
            "extra": "Thân kim chạm bề mặt không vô khuẩn."
          }
        ],
        "feedbackDone": "Đã gắn kim truyền máu vào bơm tiêm mà không chạm thân kim ✓",
        "feedbackWrong": "Chạm thân kim khi gắn bơm tiêm → cờ đỏ R14 (vi phạm vô khuẩn)."
      },
      {
        "id": "T13",
        "order": 13,
        "phase": "P4",
        "sourceRef": "BK-2 bước 13",
        "template": "angle-game",
        "title": "Căng da, để mặt vát kim lên trên, đâm kim qua da góc 30–40°, hạ góc tiêm xuống, luồn kim vào tĩnh mạch 2/3 chiều dài kim",
        "goal": "Thực hiện đúng kỹ thuật đâm kim: căng da, mặt vát kim hướng lên, góc 30–40°, luồn kim 2/3 chiều dài.",
        "hint": "Bật “Căng da”, chọn “Mặt vát hướng lên”, đặt góc kim trong khoảng 30–40° và chọn độ sâu 2/3 chiều dài kim, rồi bấm “Đâm kim & luồn kim”. Sai → cờ đỏ R15.",
        "points": 1,
        "critical": true,
        "aseptic": "none",
        "requiresToolIds": [
          "D02"
        ],
        "dependsOn": [
          "T12"
        ],
        "redId": "R15",
        "angleMin": 30,
        "angleMax": 40,
        "cangLabel": "Căng da vùng tiêm",
        "bevelUpLabel": "Mặt vát kim hướng lên",
        "bevelDownLabel": "Mặt vát kim hướng xuống",
        "depths": [
          {
            "id": "1/3",
            "label": "Luồn kim 1/3 chiều dài"
          },
          {
            "id": "2/3",
            "label": "Luồn kim 2/3 chiều dài"
          },
          {
            "id": "full",
            "label": "Luồn hết chiều dài kim"
          }
        ],
        "submitLabel": "Đâm kim & luồn kim",
        "feedbackDone": "Đã thực hiện đúng mô phỏng: căng da → mặt vát kim hướng lên → góc 30–40° → luồn kim 2/3 chiều dài ✓",
        "feedbackWrong": "Đâm kim sai kỹ thuật (góc ngoài 30–40°, không căng da, mặt vát sai hướng hoặc không luồn 2/3 chiều dài kim) → cờ đỏ R15."
      },
      {
        "id": "T14",
        "order": 14,
        "phase": "P4",
        "sourceRef": "BK-2 bước 14",
        "template": "procedure-order",
        "flagKind": "yellow",
        "flagId": "Y15",
        "title": "Lùi nòng, kiểm tra có máu, tháo garrot",
        "goal": "Lùi nòng bơm tiêm, quan sát máu trở về trong bơm tiêm rồi mới tháo garrot.",
        "hint": "Bấm thao tác theo đúng thứ tự: lùi nòng → thấy máu về → tháo garrot. Tháo garrot trước khi kiểm tra máu về → cờ vàng Y15, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [
          "D09",
          "D02"
        ],
        "dependsOn": [
          "T13"
        ],
        "yellowId": "Y15",
        "prompt": "Kiểm tra máu về và tháo garrot – chọn thao tác kế tiếp đúng thứ tự:",
        "sequence": [
          {
            "id": "retract",
            "label": "Lùi nòng bơm tiêm"
          },
          {
            "id": "flash",
            "label": "Quan sát máu trở về trong bơm tiêm"
          },
          {
            "id": "garrot",
            "label": "Tháo garrot"
          }
        ],
        "display": [
          "garrot",
          "retract",
          "flash"
        ],
        "wrongExtra": "Tháo garrot trước khi lùi nòng/kiểm tra máu trở về.",
        "skipLabel": "Bỏ qua – giữ cờ",
        "feedbackDone": "Đã lùi nòng, thấy máu trở về trong bơm tiêm rồi tháo garrot đúng thứ tự ✓",
        "feedbackWrong": "Tháo garrot trước khi kiểm tra máu về → cờ vàng Y15."
      },
      {
        "id": "T15",
        "order": 15,
        "phase": "P4",
        "sourceRef": "BK-2 bước 15",
        "template": "procedure-order",
        "flagKind": "red",
        "flagId": "R16",
        "title": "Tháo bơm tiêm, lắp dây truyền máu vào kim an toàn",
        "goal": "Tháo bơm tiêm (giữ kim cố định), lắp dây truyền máu vào kim an toàn và thải bỏ đúng nơi.",
        "hint": "Bấm thao tác theo đúng thứ tự: tháo bơm tiêm → lắp dây truyền máu → thải bỏ an toàn. Chạm đầu nối/thân kim hoặc sai thứ tự → cờ đỏ R16.",
        "points": 1,
        "critical": true,
        "aseptic": "critical",
        "requiresToolIds": [
          "D04",
          "D02"
        ],
        "dependsOn": [
          "T14"
        ],
        "redId": "R16",
        "prompt": "Lắp dây truyền máu vào kim – chọn thao tác kế tiếp đúng thứ tự:",
        "sequence": [
          {
            "id": "remove-syringe",
            "label": "Tháo bơm tiêm (giữ kim cố định)"
          },
          {
            "id": "connect",
            "label": "Lắp dây truyền máu vào đuôi kim, giữ vô khuẩn đầu nối"
          },
          {
            "id": "dispose",
            "label": "Thải bỏ bơm tiêm, kim đúng nơi an toàn"
          }
        ],
        "display": [
          "connect",
          "dispose",
          "remove-syringe"
        ],
        "wrongExtra": "Chạm đầu nối/thân kim hoặc thải bỏ sai thứ tự (vi phạm vô khuẩn).",
        "feedbackDone": "Đã tháo bơm tiêm, lắp dây truyền máu vào kim an toàn và thải bỏ đúng nơi ✓",
        "feedbackWrong": "Chạm đầu nối/thân kim khi lắp dây → cờ đỏ R16 (vi phạm vô khuẩn)."
      },
      {
        "id": "T16",
        "order": 16,
        "phase": "P4",
        "sourceRef": "BK-2 bước 16",
        "template": "toggle-rate",
        "title": "Mở khóa cho máu chảy vào với tốc độ chậm",
        "goal": "Mở khóa dây truyền từ từ cho máu chảy vào chậm và quan sát giọt.",
        "hint": "Chọn “Mở khóa từ từ…”. Mở hết cỡ ngay → cờ vàng Y16, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [
          "D04"
        ],
        "dependsOn": [
          "T15"
        ],
        "yellowId": "Y16",
        "prompt": "Mở khóa dây truyền máu – chọn cách làm đúng:",
        "choices": [
          {
            "id": "slow",
            "label": "Mở khóa từ từ, cho máu chảy chậm và quan sát giọt",
            "correct": true
          },
          {
            "id": "full",
            "label": "Mở khóa hết cỡ cho máu chảy nhanh",
            "correct": false
          }
        ],
        "skipLabel": "Bỏ qua – giữ cờ",
        "feedbackDone": "Đã mở khóa từ từ cho máu chảy chậm và quan sát giọt ✓",
        "feedbackWrong": "Mở khóa quá nhanh (hết cỡ) → cờ vàng Y16."
      },
      {
        "id": "T17",
        "order": 17,
        "phase": "P4",
        "sourceRef": "BK-2 bước 17",
        "template": "procedure-order",
        "flagKind": "red",
        "flagId": "R18",
        "title": "Cố định đốc kim, che thân kim bằng gạc vô khuẩn, cố định dây truyền an toàn",
        "goal": "Cố định đốc kim, che thân kim bằng gạc vô khuẩn (D01) và cố định dây truyền bằng băng keo (D14, đủ 3 miếng).",
        "hint": "Bấm thao tác theo đúng thứ tự: cố định đốc kim → che thân kim bằng gạc vô khuẩn → cố định dây truyền bằng băng keo. Chọn gạc không vô khuẩn/che hở kim → cờ đỏ R18.",
        "points": 1,
        "critical": false,
        "aseptic": "critical",
        "requiresToolIds": [
          "D01",
          "D14"
        ],
        "dependsOn": [
          "T16"
        ],
        "redId": "R18",
        "prompt": "Cố định kim và dây truyền – chọn thao tác kế tiếp đúng thứ tự:",
        "sequence": [
          {
            "id": "fix-hub",
            "label": "Cố định đốc kim"
          },
          {
            "id": "gauze",
            "label": "Che thân kim bằng gạc vô khuẩn (D01)"
          },
          {
            "id": "tape",
            "label": "Cố định dây truyền bằng băng keo (D14 – đủ 3 miếng)"
          }
        ],
        "display": [
          "gauze",
          "fix-hub",
          "tape"
        ],
        "decoys": [
          {
            "id": "nonsterile",
            "label": "Dùng gạc thường (không vô khuẩn) che thân kim cho nhanh"
          }
        ],
        "wrongExtra": "Che hở kim, dùng gạc không vô khuẩn hoặc cố định sai thứ tự (vi phạm vô khuẩn).",
        "feedbackDone": "Đã cố định đốc kim, che thân kim bằng gạc vô khuẩn và cố định dây truyền bằng băng keo ✓",
        "feedbackWrong": "Che hở kim/gạc không vô khuẩn → cờ đỏ R18 (vi phạm vô khuẩn)."
      },
      {
        "id": "T18",
        "order": 18,
        "phase": "P4",
        "sourceRef": "BK-2 bước 18",
        "template": "glove-remove",
        "title": "Tháo găng tay",
        "goal": "Tháo găng tay đúng kỹ thuật sau khi hoàn tất thao tác cố định kim.",
        "hint": "Chọn cách tháo găng đúng. Quên tháo găng hoặc tháo sai kỹ thuật → cờ vàng Y17, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "minor",
        "requiresToolIds": [],
        "dependsOn": [
          "T17"
        ],
        "yellowId": "Y17",
        "prompt": "Chọn cách tháo găng tay đúng:",
        "options": [
          {
            "id": "correct",
            "label": "Mặt ngoài găng này chạm mặt ngoài găng kia, lộn trong ra ngoài, bỏ vào túi rác y tế",
            "correct": true
          },
          {
            "id": "forget",
            "label": "Quên tháo găng – giữ nguyên găng để làm tiếp việc khác",
            "correct": false
          },
          {
            "id": "bare",
            "label": "Kéo găng bằng tay trần, chạm mặt ngoài rồi bỏ vào túi rác sinh hoạt",
            "correct": false
          }
        ],
        "skipLabel": "Bỏ qua – giữ cờ",
        "feedbackDone": "Đã tháo găng tay đúng kỹ thuật ✓",
        "feedbackWrong": "Quên tháo găng hoặc tháo sai kỹ thuật → cờ vàng Y17."
      },
      {
        "id": "T19",
        "order": 19,
        "phase": "P4",
        "sourceRef": "BK-2 bước 19",
        "template": "timed-monitor",
        "title": "Làm phản ứng sinh vật (Oehlecker) hoặc theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu",
        "goal": "Chọn 1 trong 2 nhánh hợp lệ [ĐX] và hoàn tất theo dõi 15 phút đầu; tuyệt đối không bỏ qua theo dõi.",
        "hint": "Chọn nhánh theo dõi 15 phút (bật đồng hồ mô phỏng + làm đủ 3 việc so baseline) hoặc nhánh Oehlecker (20 ml, 8–10 giọt/phút trong 5 phút). Bỏ qua theo dõi → cờ đỏ R17.",
        "points": 1,
        "critical": true,
        "aseptic": "none",
        "requiresToolIds": [
          "D07",
          "D08"
        ],
        "dependsOn": [
          "T18"
        ],
        "redId": "R17",
        "branches": [
          {
            "id": "monitor",
            "label": "Nhánh 1 – Theo dõi 15 phút đầu",
            "desc": "Theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu (tính từ khi bắt đầu truyền máu) và so với baseline Chặng 2.",
            "minutes": 15,
            "startLabel": "Bắt đầu theo dõi (đồng hồ mô phỏng)",
            "finishLabel": "Hoàn tất theo dõi 15 phút",
            "tasks": [
              {
                "id": "consciousness",
                "label": "Theo dõi tri giác người bệnh"
              },
              {
                "id": "vitals",
                "label": "Theo dõi dấu sinh hiệu (huyết áp, mạch, nhiệt độ)"
              },
              {
                "id": "compare",
                "label": "So sánh với baseline Chặng 2 – phát hiện dấu hiệu bất thường"
              }
            ]
          },
          {
            "id": "oehlecker",
            "label": "Nhánh 2 – Phản ứng sinh vật (Oehlecker)",
            "desc": "Chảy theo y lệnh khoảng 20 ml máu; chảy chậm 8–10 giọt/phút trong 5 phút.",
            "minutes": 5,
            "volumeMl": 20,
            "rateMin": 8,
            "rateMax": 10,
            "startLabel": "Bắt đầu chảy 5 phút (mô phỏng)"
          }
        ],
        "trapLabel": "Bỏ qua theo dõi – chuyển sang bước 20",
        "feedbackDone": "Đã hoàn tất theo dõi 15 phút đầu / phản ứng sinh vật và so với baseline – chưa phát hiện bất thường [ĐX].",
        "feedbackWrong": "Bỏ qua theo dõi 15 phút đầu → cờ đỏ R17 (lỗi điểm liệt an toàn)."
      },
      {
        "id": "T20",
        "order": 20,
        "phase": "P4",
        "sourceRef": "BK-2 bước 20",
        "template": "adjust-rate",
        "title": "Điều chỉnh giọt theo y lệnh",
        "goal": "Điều chỉnh tốc độ truyền máu khớp y lệnh: 20 giọt/phút [ĐX].",
        "hint": "Kéo thanh tốc độ giọt về đúng y lệnh 20 giọt/phút rồi bấm “Áp dụng tốc độ”. Sai → cờ vàng Y18, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [
          "D04"
        ],
        "dependsOn": [
          "T19"
        ],
        "yellowId": "Y18",
        "orderRate": 20,
        "min": 0,
        "max": 60,
        "step": 5,
        "defaultRate": 40,
        "unit": "giọt/phút",
        "submitLabel": "Áp dụng tốc độ",
        "skipLabel": "Bỏ qua – giữ cờ",
        "feedbackDone": "Đã điều chỉnh tốc độ giọt 20 giọt/phút khớp y lệnh ✓ [ĐX]",
        "feedbackWrong": "Tốc độ giọt sai y lệnh → cờ vàng Y18."
      },
      {
        "id": "T21",
        "order": 21,
        "phase": "P4",
        "sourceRef": "BK-2 bước 21",
        "template": "advice-multi",
        "title": "Dặn dò người bệnh những điều cần thiết (nếu được)",
        "goal": "Chọn đủ những điều cần dặn ông B trong lúc truyền máu (nội dung [ĐX], chờ duyệt).",
        "hint": "Chọn đúng 3 điều cần dặn dò rồi bấm “Hoàn tất dặn dò”. Chọn thiếu/sai hoặc bỏ qua → cờ vàng Y19, được sửa 1 lần.",
        "points": 1,
        "optional": true,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [
          "T20"
        ],
        "yellowId": "Y19",
        "prompt": "Chọn những điều cần dặn dò ông B (chọn 3 ý đúng):",
        "options": [
          {
            "id": "report",
            "text": "Báo điều dưỡng ngay khi thấy ớn lạnh, sốt, khó thở, đau ngực, ngứa, nổi mẩn",
            "correct": true
          },
          {
            "id": "no-adjust",
            "text": "Không tự ý chỉnh tốc độ truyền hoặc khóa dây",
            "correct": true
          },
          {
            "id": "protect",
            "text": "Giữ tay nơi truyền, tránh gập/đè dây, gọi nhân viên khi cần đi vệ sinh",
            "correct": true
          },
          {
            "id": "ignore-mild",
            "text": "Không cần báo nếu chỉ thấy hơi mệt nhẹ",
            "correct": false
          }
        ],
        "submitLabel": "Hoàn tất dặn dò",
        "skipLabel": "Bỏ qua – giữ cờ",
        "feedbackDone": "Đã dặn dò đầy đủ những điều cần thiết cho người bệnh ✓",
        "feedbackWrong": "Dặn dò thiếu hoặc bỏ qua → cờ vàng Y19."
      },
      {
        "id": "T22",
        "order": 22,
        "phase": "P4",
        "sourceRef": "BK-2 bước 22",
        "template": "dialogue-comfort",
        "title": "Báo cho người bệnh biết việc đã xong, giúp người bệnh tiện nghi",
        "goal": "Báo cho ông B biết việc truyền máu đã xong và hỗ trợ ông được thoải mái, tiện nghi.",
        "hint": "Bấm đủ 2 việc: báo việc đã xong + hỗ trợ tư thế thoải mái, rồi bấm “Hoàn tất bước 22”. Thiếu → cờ vàng Y20, được sửa 1 lần.",
        "points": 1,
        "critical": false,
        "aseptic": "none",
        "requiresToolIds": [],
        "dependsOn": [
          "T21"
        ],
        "yellowId": "Y20",
        "prompt": "Sau khi truyền máu xong, bạn làm gì cho ông B?",
        "actions": [
          {
            "id": "report",
            "label": "Báo cho ông B biết việc truyền máu đã xong"
          },
          {
            "id": "comfort",
            "label": "Hỏi và giúp ông B nằm thoải mái (kê gối, đắp chăn, để chuông gọi trong tầm tay)"
          }
        ],
        "submitLabel": "Hoàn tất bước 22",
        "skipLabel": "Bỏ qua – giữ cờ",
        "feedbackDone": "Đã báo cho người bệnh biết việc đã xong và giúp người bệnh được thoải mái, tiện nghi ✓",
        "feedbackWrong": "Không báo việc đã xong hoặc không hỗ trợ tiện nghi → cờ vàng Y20."
      },
      {
        "id": "T23",
        "order": 23,
        "phase": "P4",
        "sourceRef": "BK-2 bước 23",
        "template": "cleanup-sequence",
        "title": "Thu dọn dụng cụ, rửa tay, ghi hồ sơ",
        "goal": "Phân loại rác đúng nơi, rửa tay và ghi phiếu theo dõi bằng số liệu đã đo.",
        "hint": "Chọn đúng nơi cho từng loại rác (kim → hộp vật sắc nhọn; bơm tiêm/gạc/vỏ chai → túi rác [ĐX]), bấm rửa tay và ghi đủ 3 giá trị phiếu theo dõi (HA 110/70, mạch 86, nhiệt 37,0 °C). Sai/thiếu → cờ đỏ R19.",
        "points": 1,
        "critical": false,
        "aseptic": "minor",
        "requiresToolIds": [
          "D17",
          "D18",
          "D16"
        ],
        "dependsOn": [
          "T22"
        ],
        "redId": "R19",
        "wasteItems": [
          {
            "id": "w-needle",
            "label": "Kim truyền máu đã tháo",
            "correct": "sharps"
          },
          {
            "id": "w-syringe",
            "label": "Bơm tiêm đã qua sử dụng",
            "correct": "bag"
          },
          {
            "id": "w-gauze",
            "label": "Gạc/bông đã dùng",
            "correct": "bag"
          },
          {
            "id": "w-vial",
            "label": "Vỏ chai/ống dung dịch",
            "correct": "bag"
          }
        ],
        "bins": [
          {
            "id": "sharps",
            "label": "Hộp đựng vật sắc nhọn (D17)"
          },
          {
            "id": "bag",
            "label": "Túi rác thải y tế/sinh hoạt (D18) [ĐX]"
          }
        ],
        "handwashLabel": "Rửa tay / sát khuẩn tay sau khi tháo găng (D16)",
        "chartFields": [
          {
            "id": "chartBp",
            "label": "Huyết áp sau truyền (mmHg)",
            "placeholder": "VD: 110/70"
          },
          {
            "id": "chartPulse",
            "label": "Mạch (lần/phút)",
            "placeholder": "VD: 86"
          },
          {
            "id": "chartTemp",
            "label": "Nhiệt độ (°C)",
            "placeholder": "VD: 37,0"
          }
        ],
        "submitLabel": "Hoàn tất bước 23",
        "feedbackDone": "Đã thu dọn, phân loại rác đúng nơi, rửa tay và ghi phiếu theo dõi đầy đủ ✓",
        "feedbackWrong": "Bỏ kim sai hộp/ghi hồ sơ thiếu-sai/không rửa tay → cờ đỏ R19."
      }
    ]
  },
  "tray": {
    "zones": [
      {
        "id": "trong-mam",
        "label": "Trong mâm (vô khuẩn)",
        "hint": "4 dụng cụ vô khuẩn (D01–D04)"
      },
      {
        "id": "ngoai-mam",
        "label": "Ngoài mâm (trên xe)",
        "hint": "8 dụng cụ sạch (D05, D06, D09–D11, D13, D14, D16)"
      },
      {
        "id": "ngoai-xe",
        "label": "Ngoài xe",
        "hint": "D07 máy đo HA + cây đo nhiệt độ · D15 trụ treo · D17 hộp vật sắc nhọn · D18 túi rác"
      },
      {
        "id": "do-nhieu",
        "label": "Đồ nhiễu (không lấy)",
        "hint": "6 món không thuộc bảng kiểm (X01–X06)"
      }
    ],
    "misplacePolicy": "[ĐX] Đặt sai vùng: cảnh báo, không trừ điểm, không ghi cờ – trả thẻ về kệ để xếp lại. Đồ nhiễu phải được kéo/chọn vào vùng “Đồ nhiễu (không lấy)” – không tự động loại khi thả vùng khác.",
    "items": [
      {
        "id": "D01",
        "text": "Gạc che kim (băng keo cá nhân)",
        "zone": "trong-mam",
        "minQty": 1,
        "usedAtSteps": [
          17
        ],
        "points": 1,
        "icon": "gauze",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-02"
      },
      {
        "id": "D02",
        "text": "Bơm tiêm, kim (cỡ 18–21 G)",
        "zone": "trong-mam",
        "minQty": 1,
        "usedAtSteps": [
          12,
          13,
          14,
          15
        ],
        "points": 1,
        "icon": "syringe",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-02"
      },
      {
        "id": "D03",
        "text": "Hộp gòn vô khuẩn, chai dung dịch sát khuẩn (cồn 70°) hoặc alcohol pads",
        "zone": "trong-mam",
        "minQty": 1,
        "usedAtSteps": [
          11
        ],
        "points": 1,
        "icon": "cotton",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-02"
      },
      {
        "id": "D04",
        "text": "Bộ dây truyền máu",
        "zone": "trong-mam",
        "minQty": 1,
        "usedAtSteps": [
          5,
          6,
          7,
          15,
          16,
          20
        ],
        "points": 1,
        "icon": "tubing",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-02"
      },
      {
        "id": "D05",
        "text": "Bình kềm sát trùng da",
        "zone": "ngoai-mam",
        "minQty": 1,
        "usedAtSteps": [
          11
        ],
        "points": 1,
        "icon": "forceps",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-02"
      },
      {
        "id": "D06",
        "text": "Hộp thuốc chống sốc",
        "zone": "ngoai-mam",
        "minQty": 1,
        "usedAtSteps": [],
        "usedFor": "xử trí phản ứng (tình huống bất thường, bổ sung sau)",
        "points": 1,
        "icon": "kit",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-03"
      },
      {
        "id": "D07",
        "text": "Máy đo huyết áp, cây đo nhiệt độ",
        "zone": "ngoai-xe",
        "minQty": 1,
        "usedAtSteps": [
          2,
          19
        ],
        "usedAtPhases": [
          "P2"
        ],
        "points": 1,
        "icon": "bp",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-03"
      },
      {
        "id": "D08",
        "text": "Đồng hồ có kim giây",
        "zone": "tren-tay",
        "minQty": 1,
        "usedAtSteps": [
          2,
          19
        ],
        "usedAtPhases": [
          "P2"
        ],
        "points": 1,
        "icon": "clock",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "carried": true,
        "auto": true,
        "note": "Đeo sẵn trên tay điều dưỡng – không cần lấy trong mâm/xe; vẫn tính 1 điểm dụng cụ. Vùng “tren-tay” là vùng ảo ngoài tray.zones (carried/auto)."
      },
      {
        "id": "D09",
        "text": "Dây garrot",
        "zone": "ngoai-mam",
        "minQty": 1,
        "usedAtSteps": [
          10,
          14
        ],
        "points": 1,
        "icon": "tourniquet",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-03"
      },
      {
        "id": "D10",
        "text": "Gối kê tay (nếu cần)",
        "zone": "ngoai-mam",
        "minQty": 1,
        "usedAtSteps": [
          8
        ],
        "optional": true,
        "note": "Mục tùy chọn “nếu cần”: vẫn tính 1 điểm dụng cụ nhưng không chặn T08 [ĐX] – chờ Gói 3 (Q8/T3).",
        "points": 1,
        "icon": "pillow",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-03"
      },
      {
        "id": "D11",
        "text": "Giấy lót tay",
        "zone": "ngoai-mam",
        "minQty": 1,
        "usedAtSteps": [
          8
        ],
        "points": 1,
        "icon": "paper",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-03"
      },
      {
        "id": "D13",
        "text": "Găng tay sạch",
        "zone": "ngoai-mam",
        "minQty": 1,
        "unit": "đôi",
        "usedAtSteps": [
          9,
          18
        ],
        "points": 1,
        "icon": "glove",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-03"
      },
      {
        "id": "D14",
        "text": "Băng keo (ít nhất 3 miếng)",
        "zone": "ngoai-mam",
        "minQty": 3,
        "usedAtSteps": [
          17
        ],
        "points": 1,
        "icon": "tape",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-03",
        "note": "Cần kéo/chọn 3 lần (đủ 3 miếng) mới tính là đã lấy (minQty = 3)."
      },
      {
        "id": "D15",
        "text": "Trụ treo",
        "zone": "ngoai-xe",
        "minQty": 1,
        "usedAtSteps": [
          6
        ],
        "points": 1,
        "icon": "pole",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-03"
      },
      {
        "id": "D16",
        "text": "Chai dung dịch sát khuẩn tay nhanh",
        "zone": "ngoai-mam",
        "minQty": 1,
        "usedAtSteps": [
          9,
          23
        ],
        "points": 1,
        "icon": "handrub",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-03"
      },
      {
        "id": "D17",
        "text": "Hộp đựng vật sắc nhọn",
        "zone": "ngoai-xe",
        "minQty": 1,
        "usedAtSteps": [
          23
        ],
        "usedFor": "thải bỏ kim/vật sắc nhọn",
        "points": 1,
        "icon": "sharps",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-03"
      },
      {
        "id": "D18",
        "text": "Túi đựng rác thải y tế, sinh hoạt",
        "zone": "ngoai-xe",
        "minQty": 1,
        "usedAtSteps": [
          23
        ],
        "note": "[ĐX] Q8: dùng 1 túi gộp rác y tế/sinh hoạt; chờ chủ dự án chốt 1 hay 2 túi.",
        "points": 1,
        "icon": "trash",
        "sourceStatus": "PDF BK-1 bước 4–5",
        "pickStep": "P3-03"
      },
      {
        "id": "X01",
        "text": "Túi chườm nóng",
        "zone": "do-nhieu",
        "minQty": 1,
        "points": 0,
        "distractor": true,
        "icon": "heat",
        "note": "Đồ nhiễu hư cấu – không thuộc danh mục soạn mâm truyền máu [ĐX].",
        "sourceStatus": "[ĐX] đồ nhiễu M2",
        "pickStep": "P3-03"
      },
      {
        "id": "X02",
        "text": "Khăn mặt của người bệnh",
        "zone": "do-nhieu",
        "minQty": 1,
        "points": 0,
        "distractor": true,
        "icon": "towel",
        "note": "Đồ nhiễu hư cấu – không thuộc danh mục soạn mâm truyền máu [ĐX].",
        "sourceStatus": "[ĐX] đồ nhiễu M2",
        "pickStep": "P3-03"
      },
      {
        "id": "X03",
        "text": "Chai Glucose 5% 500 ml",
        "zone": "do-nhieu",
        "minQty": 1,
        "points": 0,
        "distractor": true,
        "icon": "bottle",
        "note": "Đồ nhiễu hư cấu – không thuộc y lệnh truyền máu [ĐX].",
        "sourceStatus": "[ĐX] đồ nhiễu M2",
        "pickStep": "P3-03"
      },
      {
        "id": "X04",
        "text": "Ống hút đờm",
        "zone": "do-nhieu",
        "minQty": 1,
        "points": 0,
        "distractor": true,
        "icon": "suction",
        "note": "Đồ nhiễu hư cấu – không thuộc danh mục soạn mâm truyền máu [ĐX].",
        "sourceStatus": "[ĐX] đồ nhiễu M2",
        "pickStep": "P3-03"
      },
      {
        "id": "X05",
        "text": "Bộ dây truyền dịch thường",
        "zone": "do-nhieu",
        "minQty": 1,
        "points": 0,
        "distractor": true,
        "icon": "tubingAlt",
        "note": "Đồ nhiễu hư cấu – không phải bộ dây truyền máu có bầu lọc [ĐX].",
        "sourceStatus": "[ĐX] đồ nhiễu M2",
        "pickStep": "P3-03"
      },
      {
        "id": "X06",
        "text": "Băng cuộn vải",
        "zone": "do-nhieu",
        "minQty": 1,
        "points": 0,
        "distractor": true,
        "icon": "bandage",
        "note": "Đồ nhiễu hư cấu – không thuộc danh mục soạn mâm truyền máu [ĐX].",
        "sourceStatus": "[ĐX] đồ nhiễu M2",
        "pickStep": "P3-03"
      }
    ],
    "status": "[ĐX] – danh mục PDF đã bỏ D12 bồn hạt đậu theo xác nhận 29/12/2026; phân 4 vùng Chặng 3 + D08 đeo sẵn trên tay, vẫn tính 1 điểm.",
    "scoringPolicy": "[ĐX] Đúng dụng cụ, đúng vùng, đủ số lượng → +1 điểm/dụng cụ; D08 đồng hồ kim giây đeo sẵn trên tay điều dưỡng (auto, +1 điểm); thiếu dụng cụ → 0 điểm dụng cụ đó + chặn bước dùng dụng cụ; đồ nhiễu vào vùng “Đồ nhiễu” → 0 điểm; D14 băng keo cần đủ 3 miếng.",
    "distractorPolicy": "[ĐX] Đồ nhiễu (X01–X06) chỉ được xếp vào vùng “Đồ nhiễu (không lấy)”: thả/chọn sai vùng sẽ bị cảnh báo và trả về kệ, không tự động loại.",
    "counts": {
      "real": 17,
      "aseptic": 4,
      "clean": 8,
      "outsideCart": 4,
      "carried": 1,
      "distractors": 6,
      "total": 23,
      "minQtyNotes": "D14 cần 3 miếng; D10 tùy chọn [ĐX]; D08 đeo sẵn (auto)"
    }
  },
  "vitals": {
    "status": "[ĐX] mặc định M2 – chờ Gói 2 (C8, K1–K8) xác nhận",
    "baseline": {
      "bloodPressure": "110/70",
      "systolic": 110,
      "diastolic": 70,
      "pulse": 86,
      "temperature": 37,
      "temperatureText": "37,0",
      "note": "[ĐX] Baseline cố định cho ca hư cấu Trịnh Văn B – đo 1 lần ở Chặng 2 và dùng lại để so sánh ở T02/T19 (chờ Q7)."
    },
    "thresholds": {
      "bloodPressure": {
        "label": "Huyết áp",
        "unit": "mmHg",
        "minSys": 90,
        "maxSys": 140,
        "minDia": 60,
        "maxDia": 90,
        "normalText": "90/60 – 140/90 mmHg"
      },
      "pulse": {
        "label": "Mạch",
        "unit": "lần/phút",
        "min": 60,
        "max": 100,
        "normalText": "60–100 lần/phút"
      },
      "temperature": {
        "label": "Nhiệt độ",
        "unit": "°C",
        "min": 36.5,
        "max": 37.5,
        "normalText": "36,5–37,5 °C"
      }
    },
    "compareNote": "[ĐX] Ngưỡng bình thường tham khảo, chờ Gói 2 (K1–K8) chốt. Giá trị bất thường sẽ kích hoạt tình huống bất thường (chưa bổ sung).",
    "measureOnce": "[ĐX] Q7: đo 1 lần ở Chặng 2; T02 xác nhận lại baseline thay vì đo lại 3 lần."
  },
  "events": [],
  "eventsNote": "Chưa bổ sung tình huống bất thường (sinh hiệu bất thường, phản ứng truyền máu) – chờ Gói 2/3; nhánh T19 hiện ghi nhận “chưa phát hiện bất thường” [ĐX].",
  "scoring": {
    "mode": "flags",
    "pointModel": "max-minus-flags",
    "pointPerItemDefault": 1,
    "passThreshold": 0.8,
    "maxPointsP1": 8,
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
    "statuses": [
      "DAT",
      "ROT"
    ],
    "statusRules": {
      "ROT": "Có ≥ 1 cờ đỏ HOẶC tỉ lệ điểm < 0.8",
      "DAT": "Không có cờ đỏ VÀ tỉ lệ điểm ≥ 0.8"
    },
    "scoreFormula": "score = max(0, maxPoints − Σ cờ vàng − số dụng cụ thiếu trong mâm); ratio = score / maxPoints. P3 chỉ trừ dụng cụ thiếu sau khi đã chốt mâm (P3-03).",
    "notes": [
      "Cờ vàng: đã sửa → bỏ cờ, ghi −1 điểm; chưa sửa → giữ cờ, cuối màn vẫn −1 điểm/cờ.",
      "Cờ đỏ: cảnh báo nêu lỗi cụ thể, không trừ điểm, không có cơ hội sửa, cuối màn có ≥1 cờ đỏ → RỚT.",
      "Thiếu dụng cụ trong mâm: 0 điểm cho dụng cụ đó (trừ động khi chốt mâm) + chặn bước Chặng 4 cần dụng cụ; quay lại Chặng 3 lấy bổ sung.",
      "[ĐX] Tổng điểm tối đa 53 (8+4+18+23) → ngưỡng 80% = 42,4 điểm: 10 cờ vàng còn 43/53 (81,1%) ĐẠT; 11 cờ vàng còn 42/53 (79,2%) RỚT. Chờ chủ dự án cân chỉnh khi chơi thử (TUNE-1, C1–C5).",
      "Mục tùy chọn: P2-04 không tính điểm/không trừ điểm [ĐX]; T21 vẫn tính 1 điểm trong 23 bước, bỏ qua → cờ vàng Y19 [ĐX]; D10 gối kê tay vẫn tính 1 điểm dụng cụ nhưng không chặn bước T08 [ĐX].",
      "Số liệu (1 điểm/mục, −1/cờ vàng, 80%, tổng 53 điểm) là [ĐX] tạm tính – xem NPSim_QuyTac_CoVaChamDiem_v0.1.md §7."
    ],
    "modes": {
      "luyen-tap": "Hiện cờ + giải thích lỗi cụ thể; có gợi ý; được làm lại Chặng 1.",
      "kiem-tra": "Sau MVP – ẩn gợi ý, không quay lại checkpoint."
    },
    "placeholder": false,
    "tuningPending": true,
    "maxPointsP2": 4,
    "maxPointsP3": 18,
    "maxPointsP4": 23,
    "maxPointsTotal": 53,
    "breakdown": [
      {
        "id": "P1",
        "label": "Chặng 1 – Nhận định & 5 đúng",
        "maxPoints": 8,
        "rule": "8 bước × 1 điểm [ĐX]; trừ 1 điểm/cờ vàng."
      },
      {
        "id": "P2",
        "label": "Chặng 2 – Sinh hiệu",
        "maxPoints": 4,
        "rule": "P2-01, P2-02, P2-03, P2-05 × 1 điểm; P2-04 tùy chọn 0 điểm [ĐX]."
      },
      {
        "id": "P3",
        "label": "Chặng 3 – Soạn mâm dụng cụ",
        "maxPoints": 18,
        "rule": "17 dụng cụ thật × 1 điểm + 1 điểm vệ sinh (khẩu trang, rửa tay) [ĐX]; thiếu dụng cụ → 0 điểm dụng cụ đó (trừ động)."
      },
      {
        "id": "P4",
        "label": "Chặng 4 – Kỹ thuật truyền máu",
        "maxPoints": 23,
        "rule": "23 bước × 1 điểm [ĐX]; cờ đỏ không trừ điểm nhưng cuối màn RỚT."
      }
    ],
    "status": "[ĐX] mặc định M2/M3 – chờ chủ dự án cân chỉnh khi chơi thử"
  },
  "flagCatalog": [
    {
      "id": "Y01",
      "kind": "yellow",
      "stepId": "P1-01",
      "short": "Chưa vệ sinh tay trước khi giao tiếp",
      "message": "Không rửa tay trước khi giao tiếp với bệnh nhân.",
      "fixHint": "Rửa tay rồi mới giao tiếp với người bệnh."
    },
    {
      "id": "Y02",
      "kind": "yellow",
      "stepId": "P1-02",
      "short": "Thiếu thông báo/giải thích (AIDET D/E)",
      "message": "Không thông báo việc sắp làm, giải thích (thiếu D và/hoặc E trong AIDET).",
      "fixHint": "Nói bổ sung phần thời gian (D) và giải thích (E)."
    },
    {
      "id": "Y03",
      "kind": "yellow",
      "stepId": "P1-03",
      "short": "Chỉ hỏi tuổi, chấp nhận tuổi âm 44",
      "message": "Chỉ hỏi tuổi và chấp nhận tuổi âm (44) làm thông tin xác định — dễ nhầm năm sinh âm/dương lịch.",
      "fixHint": "Hỏi lại năm sinh (1984) hoặc tuổi dương lịch (42)."
    },
    {
      "id": "Y04",
      "kind": "yellow",
      "stepId": "P1-06",
      "short": "Thiếu thông tin ghi lên túi máu",
      "message": "Không ghi đủ thông tin lên túi máu (họ tên + năm sinh, giờ truyền, số giọt, tên điều dưỡng).",
      "fixHint": "Ghi đủ 4 trường lên nhãn túi máu."
    },
    {
      "id": "R01",
      "kind": "red",
      "stepId": "P1-03",
      "short": "Xác định sai người bệnh",
      "message": "Xác định sai người bệnh (chọn Trịnh Văn C theo câu dẫn dắt thay vì Trịnh Văn B – 1984)."
    },
    {
      "id": "R02",
      "kind": "red",
      "stepId": "P1-03",
      "short": "Không hỏi trực tiếp người bệnh",
      "message": "Xác định sai thông tin người bệnh: không hỏi người bệnh mà chỉ xem vòng đeo tay / hỏi người nhà."
    },
    {
      "id": "R03",
      "kind": "red",
      "stepId": "P1-04",
      "short": "Không kiểm tra phiếu truyền máu",
      "message": "Không kiểm tra phiếu truyền máu."
    },
    {
      "id": "R04",
      "kind": "red",
      "stepId": "P1-04",
      "short": "Không kiểm tra tính đúng sai của y lệnh",
      "message": "Không kiểm tra tính đúng sai của y lệnh."
    },
    {
      "id": "R05",
      "kind": "red",
      "stepId": "P1-05",
      "short": "Không kiểm tra lại thông tin túi máu",
      "message": "Không kiểm tra lại thông tin túi máu (mã đơn vị, nhóm máu, hạn dùng)."
    },
    {
      "id": "R06",
      "kind": "red",
      "stepId": "P1-05",
      "short": "Không kiểm tra chất lượng túi máu",
      "message": "Không kiểm tra chất lượng túi máu (thủng, vón cục, đổi màu bất thường)."
    },
    {
      "id": "R07",
      "kind": "red",
      "stepId": "P1-07",
      "short": "Chọn sai kết quả test nhóm máu",
      "message": "Chọn sai kết quả test nhóm máu ABO hoặc Rh (card 4 giếng: Anti-A +, Anti-B −, Anti-D +, Control − → Nhóm A, Rh D+)."
    },
    {
      "id": "Y05",
      "kind": "yellow",
      "stepId": "P2-01",
      "short": "Đo huyết áp sai kỹ thuật",
      "message": "Đo huyết áp sai kỹ thuật (tư thế, quấn băng, vị trí ống nghe, bơm/xả hoặc đọc số).",
      "fixHint": "Thực hiện lại kỹ thuật đo huyết áp đúng: tư thế, băng quấn, vị trí ống nghe, bơm/xả chậm, đọc số."
    },
    {
      "id": "Y06",
      "kind": "yellow",
      "stepId": "P2-02",
      "short": "Đếm mạch sai",
      "message": "Đếm mạch sai vị trí hoặc ghi kết quả không đúng (đếm 30 giây × 2).",
      "fixHint": "Đếm lại mạch tại động mạch quay trong 30 giây rồi nhân 2: 43 nhịp → 86 lần/phút."
    },
    {
      "id": "Y07",
      "kind": "yellow",
      "stepId": "P2-03",
      "short": "Đo nhiệt độ sai",
      "message": "Đo nhiệt độ sai kỹ thuật hoặc đọc/ghi sai kết quả.",
      "fixHint": "Đặt nhiệt kế đúng vị trí, giữ đủ 2 phút và đọc 37,0 °C."
    },
    {
      "id": "Y08",
      "kind": "yellow",
      "stepId": "P2-05",
      "short": "Ghi sinh hiệu thiếu/sai",
      "message": "Ghi sinh hiệu thiếu hoặc sai so với giá trị đã đo (HA 110/70 mmHg, mạch 86 lần/phút, nhiệt độ 37,0 °C).",
      "fixHint": "Ghi đủ 3 giá trị đã đo và so với ngưỡng bình thường [ĐX] trước khi lưu baseline."
    },
    {
      "id": "R08",
      "kind": "red",
      "stepId": "P3-01",
      "short": "Bỏ khẩu trang/rửa tay khi soạn mâm",
      "message": "Bỏ qua mang khẩu trang, rửa tay trước khi soạn mâm dụng cụ vô khuẩn (vi phạm vô khuẩn)."
    },
    {
      "id": "Y09",
      "kind": "yellow",
      "stepId": "T02",
      "short": "Bỏ xác nhận sinh hiệu baseline",
      "message": "Không xác nhận lại sinh hiệu baseline từ Chặng 2 trước khi tiếp tục truyền máu.",
      "fixHint": "Đối chiếu và xác nhận baseline Chặng 2 (HA 110/70, mạch 86, nhiệt 37,0 °C)."
    },
    {
      "id": "Y10",
      "kind": "yellow",
      "stepId": "T03",
      "short": "Chọn vị trí tiêm sai",
      "message": "Chọn vị trí tiêm không phù hợp (mạch nhỏ, gần khớp hoặc ngoằn ngoèo) thay vì tĩnh mạch to, rõ, ít di động.",
      "fixHint": "Chọn tĩnh mạch to, rõ, ít di động ở cẳng tay."
    },
    {
      "id": "Y11",
      "kind": "yellow",
      "stepId": "T04",
      "short": "Không lắc/lắc quá mạnh túi máu",
      "message": "Không lắc đều hoặc lắc quá mạnh túi máu (nguy cơ vỡ hồng cầu).",
      "fixHint": "Lắc nhẹ nhàng túi máu 3 lần trước khi cắm dây."
    },
    {
      "id": "Y12",
      "kind": "yellow",
      "stepId": "T06",
      "short": "Bầu đếm giọt ngoài ½–2/3",
      "message": "Cho máu vào bầu đếm giọt quá ít (< ½) hoặc quá đầy (> ⅔).",
      "fixHint": "Điều chỉnh mức máu trong bầu đếm giọt trong khoảng ½ đến ⅔."
    },
    {
      "id": "Y13",
      "kind": "yellow",
      "stepId": "T08",
      "short": "Không lót giấy tay",
      "message": "Không lót giấy tay dưới vùng tiêm trước khi sát khuẩn/đâm kim.",
      "fixHint": "Lót giấy lót tay dưới vùng tiêm (gối kê tay nếu cần)."
    },
    {
      "id": "Y14",
      "kind": "yellow",
      "stepId": "T10",
      "short": "Garrot ngoài 10–15 cm",
      "message": "Buộc garrot quá gần (< 10 cm) hoặc quá xa (> 15 cm) so với nơi tiêm.",
      "fixHint": "Điều chỉnh garrot cách nơi tiêm 10–15 cm."
    },
    {
      "id": "Y15",
      "kind": "yellow",
      "stepId": "T14",
      "short": "Tháo garrot trước khi kiểm tra máu về",
      "message": "Tháo garrot trước khi lùi nòng và kiểm tra máu trở về trong bơm tiêm.",
      "fixHint": "Lùi nòng → quan sát máu trở về → rồi mới tháo garrot."
    },
    {
      "id": "Y16",
      "kind": "yellow",
      "stepId": "T16",
      "short": "Mở khóa quá nhanh",
      "message": "Mở khóa dây truyền quá nhanh thay vì mở từ từ cho máu chảy chậm và quan sát.",
      "fixHint": "Mở khóa từ từ, cho máu chảy chậm và quan sát giọt."
    },
    {
      "id": "Y17",
      "kind": "yellow",
      "stepId": "T18",
      "short": "Quên/sai tháo găng",
      "message": "Quên tháo găng hoặc tháo găng sai kỹ thuật sau khi hoàn tất thủ thuật.",
      "fixHint": "Tháo găng đúng kỹ thuật (mặt ngoài chạm mặt ngoài, lộn trong ra ngoài) và bỏ vào túi rác y tế."
    },
    {
      "id": "Y18",
      "kind": "yellow",
      "stepId": "T20",
      "short": "Tốc độ giọt sai y lệnh",
      "message": "Điều chỉnh tốc độ giọt không khớp y lệnh (20 giọt/phút [ĐX]).",
      "fixHint": "Đặt tốc độ 20 giọt/phút theo y lệnh."
    },
    {
      "id": "Y19",
      "kind": "yellow",
      "stepId": "T21",
      "short": "Dặn dò thiếu/bỏ qua",
      "message": "Không dặn dò hoặc dặn dò thiếu những điều cần thiết cho người bệnh.",
      "fixHint": "Dặn đủ: báo nhân viên khi có dấu hiệu bất thường, không tự chỉnh tốc độ/dây, giữ tay nơi truyền."
    },
    {
      "id": "Y20",
      "kind": "yellow",
      "stepId": "T22",
      "short": "Không báo xong/hỗ trợ tiện nghi",
      "message": "Không báo cho người bệnh biết việc đã xong hoặc không hỗ trợ người bệnh được thoải mái.",
      "fixHint": "Báo việc đã xong và hỗ trợ tư thế thoải mái cho người bệnh."
    },
    {
      "id": "R09",
      "kind": "red",
      "stepId": "T01",
      "short": "Kiểm tra lần 3 thiếu thông tin/không giải thích",
      "message": "Kiểm tra lần 3 tại giường chưa đủ: thiếu thông tin định danh hoặc không giải thích việc sắp làm (nguy cơ sai người bệnh)."
    },
    {
      "id": "R10",
      "kind": "red",
      "stepId": "T05",
      "short": "Chạm đầu nối khi cắm dây vào túi",
      "message": "Chạm tay vào đầu nối dây truyền khi cắm vào túi máu (vi phạm vô khuẩn)."
    },
    {
      "id": "R11",
      "kind": "red",
      "stepId": "T07",
      "short": "Đuổi khí sai thứ tự/để đầu dây hở",
      "message": "Đuổi khí sai thứ tự, để đầu dây hở hoặc chạm bề mặt ngoài (vi phạm vô khuẩn)."
    },
    {
      "id": "R12",
      "kind": "red",
      "stepId": "T09",
      "short": "Mang găng trước khi sát khuẩn tay",
      "message": "Mang găng tay trước rồi mới sát khuẩn tay (vi phạm vô khuẩn)."
    },
    {
      "id": "R13",
      "kind": "red",
      "stepId": "T11",
      "short": "Sát khuẩn vùng tiêm < 5 cm/sai kỹ thuật",
      "message": "Sát khuẩn vùng tiêm < 5 cm, xoay ngược hoặc chạm lại vùng đã sát khuẩn (vi phạm vô khuẩn)."
    },
    {
      "id": "R14",
      "kind": "red",
      "stepId": "T12",
      "short": "Chạm thân kim khi gắn bơm tiêm",
      "message": "Chạm vào thân kim khi gắn kim truyền máu vào bơm tiêm (vi phạm vô khuẩn)."
    },
    {
      "id": "R15",
      "kind": "red",
      "stepId": "T13",
      "short": "Đâm kim sai góc/độ sâu/kỹ thuật",
      "message": "Đâm kim sai kỹ thuật: góc ngoài 30–40°, không căng da, mặt vát sai hướng hoặc không luồn kim 2/3 chiều dài."
    },
    {
      "id": "R16",
      "kind": "red",
      "stepId": "T15",
      "short": "Chạm đầu nối/thân kim khi lắp dây",
      "message": "Chạm đầu nối hoặc thân kim khi tháo bơm tiêm, lắp dây truyền máu (vi phạm vô khuẩn)."
    },
    {
      "id": "R17",
      "kind": "red",
      "stepId": "T19",
      "short": "Bỏ qua theo dõi 15 phút đầu",
      "message": "Bỏ qua theo dõi người bệnh trong 15 phút đầu (hoặc không làm phản ứng sinh vật Oehlecker) – nguy cơ bỏ sót phản ứng truyền máu."
    },
    {
      "id": "R18",
      "kind": "red",
      "stepId": "T17",
      "short": "Che hở kim/gạc không vô khuẩn",
      "message": "Cố định kim sai: che hở kim, dùng gạc không vô khuẩn hoặc không cố định dây truyền an toàn (vi phạm vô khuẩn)."
    },
    {
      "id": "R19",
      "kind": "red",
      "stepId": "T23",
      "short": "Bỏ kim sai hộp/ghi hồ sơ thiếu-sai",
      "message": "Thu dọn, phân loại rác sai (kim không vào hộp vật sắc nhọn), không rửa tay hoặc ghi phiếu theo dõi thiếu/sai."
    }
  ],
  "interactions": [],
  "interactionsNote": "P1 giữ từ v0.3; P2–P4 dựng trực tiếp trong app/steps-m2.js & app/steps-m3.js (cấu hình nằm trong challenge2–4).",
  "openItems": [
    {
      "id": "TUNE-1",
      "topic": "Cân chỉnh điểm (R6)",
      "question": "Điểm mỗi mục (đang 1), cờ vàng chưa sửa có nặng hơn đã sửa không (đang bằng −1), mốc 80%, tổng điểm Chặng 1 = 8 tạm tính",
      "status": "cho-ban-khi-choi-thu-M1",
      "ref": "NPSim_QuyTac_CoVaChamDiem_v0.1.md §7"
    },
    {
      "id": "TUNE-2",
      "topic": "Nghĩa “gộp chung phản ứng chéo vô 8” (R8d)",
      "question": "Hiểu [ĐX] là gộp vào bước 8 – Phiếu “5 đúng” (thẻ bằng chứng). Nếu ý là gộp vào bước 7 – Đọc kết quả test thì chuyển thẻ.",
      "status": "xac-nhan-nhanh"
    },
    {
      "id": "TUNE-3",
      "topic": "Bỏ trạng thái CHƯA ĐẠT?",
      "question": "Luật mới: <80% = RỚT; chỉ còn ĐẠT / RỚT",
      "status": "xac-nhan-nhanh"
    },
    {
      "id": "GÓI-2-C8",
      "topic": "Sinh hiệu baseline + ngưỡng (C8)",
      "question": "Chặng 2 cần sinh hiệu baseline + ngưỡng bình thường/bất thường",
      "status": "cho-goi-2"
    },
    {
      "id": "GÓI-3-Q2",
      "topic": "Danh mục điểm liệt cuối cùng (Q2)",
      "question": "Chốt cùng 4 dòng “5 đúng” còn lại (R7)",
      "status": "cho-goi-3"
    },
    {
      "id": "TUNE-4",
      "topic": "Chốt tổng điểm & ngưỡng v0.4",
      "question": "Tổng 53 điểm [ĐX] (P1 8 + P2 4 + P3 18 + P4 23), ngưỡng 80% = 42,4 → 43/53 ĐẠT; 10 cờ vàng còn 43/53 (ĐẠT), 11 cờ vàng còn 42/53 (RỚT). Có giữ không?",
      "status": "cho-ban-khi-choi-thu-M2-M3",
      "ref": "NPSim_QuyTac_CoVaChamDiem_v0.1.md §7"
    },
    {
      "id": "GOI-2",
      "topic": "Gói 2 – sinh hiệu & ngưỡng (C8, K1–K8, Q3, Q7)",
      "question": "Bảng kiểm kỹ thuật đo huyết áp, cách đếm mạch/đo nhiệt độ, ngưỡng bình thường, baseline 110/70 · 86 · 37,0 °C, đo 1 lần rồi xác nhận ở T02.",
      "status": "cho-goi-2"
    },
    {
      "id": "GOI-3",
      "topic": "Gói 3 – Chặng 4 (T1–T7, Q6, Q8–Q10)",
      "question": "Nội dung dặn dò T21, nhánh T19 (Oehlecker/theo dõi 15 phút), rác 1 hay 2 túi, tốc độ y lệnh 20 giọt/phút, danh mục điểm liệt & mức cờ R09–R19/Y09–Y20.",
      "status": "cho-goi-3"
    },
    {
      "id": "DX-M2-M3",
      "topic": "Xác nhận mặc định [ĐX] của M2–M3",
      "question": "P2-04 0 điểm không trừ; T21 vẫn 1 điểm trong 23 bước (bỏ qua → Y19); D10 gối kê tay vẫn tính 1 điểm dụng cụ nhưng không chặn T08; đặt nhầm dụng cụ chỉ nhắc nhở, không trừ điểm; 6 món đồ nhiễu; D18 dùng 1 túi gộp; T19 chấp nhận cả 2 nhánh; T20 y lệnh 20 giọt/phút; R08 cho bỏ khẩu trang/rửa tay.",
      "status": "cho-chu-du-an-xac-nhan"
    }
  ]
};
