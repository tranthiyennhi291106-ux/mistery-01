/* TỰ SINH từ data/NPSim_Content_TruyenMau_v0.3.json – đừng sửa tay.
   Chạy lại: node tools/build_content_v03.mjs && node tools/build_content_js.mjs */
window.NPSIM_CONTENT = {
  "schemaVersion": "0.3",
  "version": "0.3",
  "updatedAt": "2026-12-25",
  "status": "vong-2-da-chot-cho-can-chinh-diem",
  "procedureId": "truyen-mau",
  "title": "Quy trình truyền máu – Dữ liệu nội dung nháp (theo cơ chế v0.2)",
  "sourceDoc": "docs/references/BK TRUYỀN MÁU -2026.pdf",
  "sourceSpec": [
    "NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md §11–§12 (Gói 1 + vòng 2 R1–R9, 25/12/2026)",
    "NPSim_QuyTac_CoVaChamDiem_v0.1.md (cờ vàng / cờ đỏ)",
    "NPSim_QuyTrinh_TruyenMau_Game_v0.3.md",
    "NPSim_Detail_Content_v0.2.json (nền cho P2–P4)"
  ],
  "supersedes": "NPSim_Content_TruyenMau_v0.2.json",
  "disclaimer": "Nội dung mô phỏng phục vụ học tập · Ca bệnh, tên người, địa danh, túi máu đều hư cấu · Không thay thế thực hành có giám sát.",
  "changelog": [
    "Ca bệnh: Lê Thị M. → Trịnh Văn B (nam, 1984, làm ruộng, phòng D.401 giường 3, BN-0003, địa chỉ hư cấu) theo C1–C2 + R1–R4.",
    "Chặng 1: 9 bước nháp → 8 bước chốt (vệ sinh tay, AIDET, định danh, đối chiếu, kiểm tra túi, ghi túi, test nhóm máu, phiếu 5 đúng).",
    "Nhánh B phản ứng chéo: bỏ bước riêng, gộp vào bước 8 (Phiếu 5 đúng) dưới dạng thẻ bằng chứng [ĐX] (R8d).",
    "Test nhóm máu: ảnh thật → card hư cấu assets/lab/dinh-nhom-mau-card.svg; câu hỏi trắc nghiệm 4 đáp án (đúng = Nhóm A; sai → cờ đỏ R07).",
    "Chấm điểm: bỏ critical/penalty trực tiếp → cờ vàng (Y01–Y04) / cờ đỏ (R01–R07), tính điểm cuối màn (R6).",
    "Túi máu: nhóm O → nhóm A (khớp card test); Rh D+ giả định [ĐX]; y lệnh 09:00 · 20 giọt/phút · 250 ml · BS. Lê Minh K; ĐD Ngô Thị D.",
    "P2–P4, tray, vitals, scene, events: giữ nguyên từ v0.2 (chưa đồng bộ ca mới & cờ — làm ở M2–M3)."
  ],
  "assumptions": [
    "Chặng 1 đã đủ nội dung theo Gói 1 + vòng 2 (25/12/2026); các giá trị [ĐX] được chủ dự án chấp nhận hoặc mặc định theo R1–R9.",
    "4 dòng 2–5 của “5 đúng” vẫn là đề xuất [ĐX] (chip CHỜ DUYỆT) — R7 giữ giả định, chờ chuyên gia duyệt (Q1/Q2 Gói 3).",
    "Phản ứng chéo tại giường: chưa có ảnh/kết quả thật; dùng kết quả hòa hợp giả định [ĐX], gộp vào bước 8 (cách hiểu “vô 8” – cần xác nhận nhanh).",
    "Nhóm máu Rh D+ là giả định [ĐX] (card chỉ đọc ABO).",
    "Điểm/mục, −1/cờ vàng, ngưỡng 80% và tổng điểm Chặng 1 (8) là tạm tính [ĐX] — cân chỉnh khi chơi thử M1.",
    "P2–P4 (items, interactions, tray, vitals) giữ nguyên từ v0.2, còn dùng placeholder & “bà” cũ — sẽ đồng bộ ở M2–M3."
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
      "rhAssumed": true,
      "volumeMl": 250,
      "expiry": "31/12/2026",
      "storage": "2–6 °C",
      "qualityExpected": [
        "Không thủng",
        "Không vón cục",
        "Không đổi màu bất thường"
      ],
      "note": "Nhóm A khớp card test hư cấu (Anti-A +, Anti-B −, Control −). Rh D+ là giả định [ĐX] – ảnh test chỉ đọc ABO (R8e)."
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
      "assumed": true
    },
    "labTest": {
      "type": "Định nhóm máu ABO tại giường",
      "image": "assets/lab/dinh-nhom-mau-card.svg",
      "imageAlt": "Card test nhóm máu hư cấu của Trịnh Văn B – 1984: giếng Anti-A có ngưng kết, Anti-B không ngưng kết, Control không ngưng kết",
      "methodNote": "Anti-A (+ ngưng kết), Anti-B (−), Control (−)",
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
      "explanation": "Anti-A có ngưng kết (+), Anti-B không ngưng kết (−), Control (−) → nhóm A.",
      "rhNote": "Chỉ đọc ABO từ card; Rh D+ là giả định [ĐX] trên nhãn túi/hồ sơ.",
      "sourceImages": [
        "assets/lab/reference/kiem-tra-nhom-mau-tham-khao-1.png",
        "assets/lab/reference/kiem-tra-nhom-mau-tham-khao-2.png"
      ],
      "redrawDecision": "R8a – vẽ card hư cấu; không dùng ảnh gốc có chữ “NG. V. HƯNG – 1942”."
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
      "placeholder": true,
      "bloodPressure": "110/70 mmHg",
      "pulse": "86 lần/phút",
      "temperature": "37,0 °C",
      "respiratoryRate": "18 lần/phút",
      "spo2": "98%",
      "note": "Giữ nguyên placeholder v0.2 – chờ Gói 2 (C8)."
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
    "scope": "MVP: 4 chặng + Kết quả (khối Truyền máu). M1 hiện thực P1; P2–P4 làm ở M2–M3.",
    "scoringRule": "Cờ vàng = −1 điểm/cờ (sửa được 1 lần; đã sửa → bỏ cờ + ghi −1; chưa sửa → giữ cờ + cuối màn −1). Cờ đỏ = 0 điểm trừ, cảnh báo lỗi cụ thể, cuối màn ≥1 cờ đỏ → RỚT. Tỉ lệ < 80% → RỚT.",
    "endOfLevel": "Chặng 5 – Kết quả",
    "reuseBaselineAtStep": {
      "step": "T02",
      "from": "P2",
      "mode": "confirm-baseline"
    },
    "trayConsequence": "Thiếu dụng cụ trong mâm → bước tương ứng bị chặn và báo “Thiếu dụng cụ: …”; người chơi quay lại Chặng 3 để lấy."
  },
  "scene": {
    "description": "Phòng bệnh nội trú 2D nhìn ngang: giường số 3 cạnh cửa sổ; xe dụng cụ 2 tầng bên phải; trụ treo bên trái giường; bồn rửa tay ở góc phòng; bồn hạt đậu trên xe dụng cụ; hộp vật sắc nhọn và túi rác gần cửa. Hình ảnh minh họa, không mô tả người bệnh thật.",
    "targets": [
      {
        "id": "patient",
        "label": "Người bệnh",
        "actions": [
          "ask",
          "observe",
          "measure",
          "examine",
          "perform"
        ]
      },
      {
        "id": "patient_arm",
        "label": "Cánh tay / vùng tiêm",
        "actions": [
          "observe",
          "examine",
          "perform"
        ]
      },
      {
        "id": "chart",
        "label": "Hồ sơ bệnh án & y lệnh",
        "actions": [
          "chart",
          "perform"
        ]
      },
      {
        "id": "blood_bag",
        "label": "Túi máu (nhãn hư cấu)",
        "actions": [
          "observe",
          "perform"
        ]
      },
      {
        "id": "iv_pole",
        "label": "Trụ treo",
        "actions": [
          "perform"
        ]
      },
      {
        "id": "drip_chamber",
        "label": "Bầu đếm giọt",
        "actions": [
          "observe",
          "perform"
        ]
      },
      {
        "id": "tubing",
        "label": "Bộ dây truyền máu",
        "actions": [
          "perform"
        ]
      },
      {
        "id": "tray",
        "label": "Xe dụng cụ / khay soạn mâm",
        "actions": [
          "perform"
        ]
      },
      {
        "id": "pea_basin",
        "label": "Bồn hạt đậu có dung dịch khử khuẩn",
        "actions": [
          "perform"
        ]
      },
      {
        "id": "sink",
        "label": "Bồn rửa tay",
        "actions": [
          "perform"
        ]
      },
      {
        "id": "waste_station",
        "label": "Hộp vật sắc nhọn + túi rác y tế/sinh hoạt",
        "actions": [
          "perform"
        ]
      },
      {
        "id": "lab_result",
        "label": "Ảnh kết quả xét nghiệm tại giường",
        "actions": [
          "chart",
          "observe"
        ]
      }
    ]
  },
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
      "text": "Ghi lên túi máu: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện",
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
      "title": "Đọc kết quả test nhóm máu",
      "text": "Đọc kết quả test nhóm máu trên card hư cấu (trắc nghiệm 4 đáp án: A / B / AB / O) — đúng pass, sai cờ đỏ",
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
      "sourceRef": "BK-2 bước 2; KS 2",
      "phase": "P2",
      "order": 1,
      "text": "Đo huyết áp (mini-game kỹ thuật đo huyết áp)",
      "kind": "step",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [],
      "requiresTools": [
        "D07"
      ],
      "interactionId": "int-p2-bp",
      "template": "measure-bp",
      "feedbackWrong": "Sai kỹ thuật đo (tư thế, quấn băng, vị trí, bơm/xả, đọc số…) → nhắc kỹ thuật, cho làm lại; bảng kiểm kỹ thuật đo HA đang chờ cung cấp.",
      "feedbackDone": "Đã đo huyết áp: 110/70 mmHg (placeholder) và lưu vào baseline.",
      "flags": [
        "placeholder",
        "blockedUntilAnswered"
      ]
    },
    {
      "id": "P2-02",
      "sourceRef": "BK-2 bước 2; KS 2",
      "phase": "P2",
      "order": 2,
      "text": "Đếm mạch",
      "kind": "step",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [],
      "requiresTools": [
        "D08"
      ],
      "interactionId": "int-p2-pulse",
      "template": "count-pulse",
      "feedbackWrong": "Đếm lệch nhịp hoặc nhập sai kết quả → cho đếm lại.",
      "feedbackDone": "Đã đếm mạch: 86 lần/phút (placeholder) và lưu vào baseline.",
      "flags": [
        "placeholder"
      ]
    },
    {
      "id": "P2-03",
      "sourceRef": "BK-2 bước 2; KS 2",
      "phase": "P2",
      "order": 3,
      "text": "Đo nhiệt độ",
      "kind": "step",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [],
      "requiresTools": [
        "D07"
      ],
      "interactionId": "int-p2-temp",
      "template": "measure-temp",
      "feedbackWrong": "Đặt nhiệt kế sai vị trí hoặc đọc/ghi sai số → nhắc và cho làm lại.",
      "feedbackDone": "Đã đo nhiệt độ: 37,0 °C (placeholder) và lưu vào baseline.",
      "flags": [
        "placeholder"
      ]
    },
    {
      "id": "P2-04",
      "sourceRef": "BK-2 bước 2",
      "phase": "P2",
      "order": 4,
      "text": "Hỏi và hỗ trợ người bệnh tiêu tiểu (nếu được)",
      "kind": "step",
      "optional": true,
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [],
      "requiresTools": [],
      "interactionId": "int-p2-void",
      "template": "dialogue-action",
      "feedbackWrong": "Bỏ qua hoàn toàn hoặc chỉ nói 'nằm yên' mà không hỏi nhu cầu tiểu tiện.",
      "feedbackDone": "Đã hỏi và hỗ trợ người bệnh tiêu tiện trước khi truyền máu (mục tùy chọn 'nếu được').",
      "flags": [
        "optional"
      ]
    },
    {
      "id": "P2-05",
      "sourceRef": "KS 2; [ĐX]",
      "phase": "P2",
      "order": 5,
      "text": "Ghi sinh hiệu & so ngưỡng → lưu baseline cho bước 19",
      "kind": "step",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "P2-01",
        "P2-02",
        "P2-03"
      ],
      "requiresTools": [],
      "interactionId": "int-p2-record",
      "template": "vitals-form",
      "feedbackWrong": "Chưa ghi giá trị đã đo hoặc ghi sai; giá trị bất thường phải hiện cờ và kích hoạt tình huống bất thường (nội dung chờ bổ sung).",
      "feedbackDone": "Đã ghi sinh hiệu vào bảng và so ngưỡng; giá trị được lưu làm mốc so sánh ở bước 19.",
      "flags": [
        "placeholder",
        "blockedUntilAnswered"
      ]
    },
    {
      "id": "P3-01",
      "sourceRef": "BK-1 bước 3",
      "phase": "P3",
      "order": 1,
      "text": "Mang khẩu trang, rửa tay",
      "kind": "step",
      "points": 1,
      "critical": false,
      "criticalNote": "Đề xuất RỚT hoặc trừ điểm – [HỎI]",
      "aseptic": "critical",
      "dependsOn": [],
      "requiresTools": [],
      "interactionId": "int-p3-hygiene",
      "template": "hygiene-step",
      "feedbackWrong": "Bỏ qua bước mang khẩu trang/rửa tay trước khi soạn dụng cụ → ghi nhận vi phạm vô khuẩn (mức RỚT hoặc trừ điểm – chờ chốt).",
      "feedbackDone": "Đã mang khẩu trang và rửa tay trước khi soạn dụng cụ vô khuẩn."
    },
    {
      "id": "P3-02",
      "sourceRef": "BK-1 bước 4",
      "phase": "P3",
      "order": 2,
      "text": "Trải khăn sạch, soạn dụng cụ vô khuẩn trong khăn (5 dòng dụng cụ)",
      "kind": "tray-summary",
      "trayZone": "trong-khan-vo-khuan",
      "points": 0,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "P3-01"
      ],
      "requiresTools": [],
      "interactionId": null,
      "feedbackWrong": "Còn thiếu dụng cụ vô khuẩn trong khăn; đặt nhầm dụng cụ vô khuẩn sang vùng sạch → [HỎI] RỚT hay trừ điểm.",
      "feedbackDone": "Đã trải khăn sạch và soạn đủ 5 dòng dụng cụ vô khuẩn trong khăn."
    },
    {
      "id": "P3-03",
      "sourceRef": "BK-1 bước 5",
      "phase": "P3",
      "order": 3,
      "text": "Soạn dụng cụ sạch ngoài khăn (13 dòng dụng cụ)",
      "kind": "tray-summary",
      "trayZone": "ngoai-khan-sach",
      "points": 0,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "P3-01"
      ],
      "requiresTools": [],
      "interactionId": null,
      "feedbackWrong": "Còn thiếu dụng cụ sạch ngoài khăn; dụng cụ thiếu sẽ chặn bước sử dụng về sau.",
      "feedbackDone": "Đã soạn đủ dụng cụ sạch ngoài khăn (trừ mục tùy chọn 'nếu cần' nếu chưa lấy)."
    },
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
      "template": "dialogue",
      "feedbackWrong": "Hỏi dẫn dắt; không giải thích; không đối chiếu vòng tay; chỉ hỏi 1 thông tin định danh.",
      "feedbackDone": "Đã chào hỏi, xác định đúng người bệnh và giải thích việc sắp làm (củng cố lại bước nhận định)."
    },
    {
      "id": "T02",
      "sourceRef": "BK-2 bước 2",
      "phase": "P4",
      "order": 2,
      "text": "Đo huyết áp, đếm mạch, đo nhiệt độ, cho người bệnh tiêu tiểu (nếu được)",
      "kind": "step",
      "reuseBaselineFrom": "P2",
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
      "interactionId": "int-step-02",
      "template": "confirm-baseline",
      "feedbackWrong": "Bỏ qua bước kiểm tra sinh hiệu trước khi truyền hoặc không ghi nhận baseline đã có.",
      "feedbackDone": "Đã xác nhận sinh hiệu baseline từ Chặng 2 (không bắt đo lại 3 lần) và ghi nhận vào bước 2.",
      "note": "Mặc định dùng lại baseline Chặng 2; nếu chủ dự án muốn đo 2 lần thì đổi template thành 3 mini-game đo như P2 – chờ chốt (openQuestions #10)."
    },
    {
      "id": "T03",
      "sourceRef": "BK-2 bước 3",
      "phase": "P4",
      "order": 3,
      "text": "Để lộ vùng tiêm, xác định vị trí tiêm truyền (lưu ý chọn tĩnh mạch to, rõ, ít di động)",
      "kind": "step",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T02"
      ],
      "requiresTools": [],
      "interactionId": "int-step-03",
      "template": "select-spot",
      "feedbackWrong": "Chọn mạch nhỏ/gần khớp/ngoằn ngoèo – cần tĩnh mạch to, rõ, ít di động.",
      "feedbackDone": "Đã để lộ vùng tiêm và chọn vị trí tĩnh mạch to, rõ, ít di động."
    },
    {
      "id": "T04",
      "sourceRef": "BK-2 bước 4",
      "phase": "P4",
      "order": 4,
      "text": "Lắc đều túi máu nhẹ nhàng",
      "kind": "step",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T03"
      ],
      "requiresTools": [],
      "interactionId": "int-step-04",
      "template": "shake",
      "feedbackWrong": "Không lắc hoặc lắc quá mạnh (nguy cơ vỡ hồng cầu) – chỉ lắc nhẹ nhàng.",
      "feedbackDone": "Đã lắc đều túi máu nhẹ nhàng."
    },
    {
      "id": "T05",
      "sourceRef": "BK-2 bước 5",
      "phase": "P4",
      "order": 5,
      "text": "Cắm dây truyền máu vào túi máu",
      "kind": "step",
      "points": 1,
      "critical": false,
      "criticalNote": "Có thể (vô khuẩn) – [HỎI]",
      "aseptic": "critical",
      "dependsOn": [
        "T04"
      ],
      "requiresTools": [
        "D04"
      ],
      "interactionId": "int-step-05",
      "template": "connect",
      "feedbackWrong": "Chạm tay vào đầu nối/để đầu nối chạm bề mặt ngoài → vi phạm vô khuẩn (mức RỚT theo §7.1).",
      "feedbackDone": "Đã cắm dây truyền máu vào túi máu đúng cổng, giữ vô khuẩn đầu nối."
    },
    {
      "id": "T06",
      "sourceRef": "BK-2 bước 6",
      "phase": "P4",
      "order": 6,
      "text": "Treo túi máu lên trụ, cho máu vào ½ hoặc 2/3 bầu đếm giọt",
      "kind": "step",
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
      "interactionId": "int-step-06",
      "template": "hang-gauge",
      "feedbackWrong": "Bóp quá đầy (>2/3) hoặc quá ít (<1/2) – cần trong khoảng ½ đến 2/3 bầu đếm giọt.",
      "feedbackDone": "Đã treo túi máu lên trụ và cho máu vào 2/3 bầu đếm giọt (trong khoảng ½–2/3)."
    },
    {
      "id": "T07",
      "sourceRef": "BK-2 bước 7",
      "phase": "P4",
      "order": 7,
      "text": "Đuổi khí vào bồn hạt đậu có chứa dung dịch khử khuẩn, khóa lại, che chở đầu dây truyền an toàn",
      "kind": "step",
      "points": 1,
      "critical": true,
      "aseptic": "critical",
      "dependsOn": [
        "T05",
        "T06"
      ],
      "requiresTools": [
        "D12",
        "D04"
      ],
      "interactionId": "int-step-07",
      "template": "procedure-order",
      "feedbackWrong": "Để đầu dây hở/chạm bề mặt ngoài hoặc sai thứ tự xả khí → khóa → che đầu dây → vi phạm vô khuẩn.",
      "feedbackDone": "Đã đuổi khí vào bồn hạt đậu, khóa lại và che đầu dây truyền an toàn."
    },
    {
      "id": "T08",
      "sourceRef": "BK-2 bước 8",
      "phase": "P4",
      "order": 8,
      "text": "Lót giấy và đặt gối kê tay dưới vùng tiêm (nếu cần)",
      "kind": "step",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T07"
      ],
      "requiresTools": [
        "D11"
      ],
      "interactionId": "int-step-08",
      "template": "drag-drop",
      "feedbackWrong": "Bỏ qua lót giấy/đặt gối kê tay khi cần.",
      "feedbackDone": "Đã lót giấy và đặt gối kê tay dưới vùng tiêm."
    },
    {
      "id": "T09",
      "sourceRef": "BK-2 bước 9",
      "phase": "P4",
      "order": 9,
      "text": "Sát khuẩn tay. Mang găng sạch",
      "kind": "step",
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
      "interactionId": "int-step-09",
      "template": "hygiene-step",
      "feedbackWrong": "Mang găng trước rồi mới sát khuẩn tay → vi phạm vô khuẩn (RỚT).",
      "feedbackDone": "Đã sát khuẩn tay rồi mang găng sạch đúng thứ tự."
    },
    {
      "id": "T10",
      "sourceRef": "BK-2 bước 10",
      "phase": "P4",
      "order": 10,
      "text": "Buộc garrot cách nơi tiêm 10–15 cm",
      "kind": "step",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T09"
      ],
      "requiresTools": [
        "D09"
      ],
      "interactionId": "int-step-10",
      "template": "select-spot",
      "feedbackWrong": "Đặt garrot quá gần (<10 cm) hoặc quá xa (>15 cm).",
      "feedbackDone": "Đã buộc garrot cách nơi tiêm 12 cm (trong khoảng 10–15 cm)."
    },
    {
      "id": "T11",
      "sourceRef": "BK-2 bước 11",
      "phase": "P4",
      "order": 11,
      "text": "Sát khuẩn vùng tiêm rộng 5 cm",
      "kind": "step",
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
      "interactionId": "int-step-11",
      "template": "swipe-circle",
      "feedbackWrong": "Vùng sát khuẩn <5 cm; xoay ngược; chạm lại vùng đã sát khuẩn → vi phạm vô khuẩn (RỚT).",
      "feedbackDone": "Đã sát khuẩn vùng tiêm rộng 5 cm theo vòng xoắn ốc từ trong ra ngoài."
    },
    {
      "id": "T12",
      "sourceRef": "BK-2 bước 12",
      "phase": "P4",
      "order": 12,
      "text": "Dùng bơm tiêm gắn kim truyền máu vào",
      "kind": "step",
      "points": 1,
      "critical": false,
      "criticalNote": "Có thể (vô khuẩn) – [HỎI]",
      "aseptic": "critical",
      "dependsOn": [
        "T11"
      ],
      "requiresTools": [
        "D02"
      ],
      "interactionId": "int-step-12",
      "template": "connect",
      "feedbackWrong": "Chạm thân kim khi gắn vào bơm tiêm → vi phạm vô khuẩn (RỚT).",
      "feedbackDone": "Đã gắn kim truyền máu (18–21 G) vào bơm tiêm mà không chạm thân kim."
    },
    {
      "id": "T13",
      "sourceRef": "BK-2 bước 13",
      "phase": "P4",
      "order": 13,
      "text": "Căng da, để mặt vát kim lên trên, đâm kim qua da góc 30–40°, hạ góc tiêm xuống, luồn kim vào tĩnh mạch 2/3 chiều dài kim",
      "kind": "step",
      "points": 1,
      "critical": true,
      "criticalNote": "Có (đề xuất) – [HỎI]",
      "aseptic": "none",
      "dependsOn": [
        "T12"
      ],
      "requiresTools": [
        "D02"
      ],
      "interactionId": "int-step-13",
      "template": "angle-mini-game",
      "feedbackWrong": "Góc sai ngoài 30–40°; luồn nông/quá sâu (không đạt 2/3 chiều dài kim); quên căng da; để mặt vát sai hướng.",
      "feedbackDone": "Đã thực hiện đúng trình tự mô phỏng: căng da → mặt vát kim lên trên → góc 35° (30–40°) → hạ góc → luồn kim 2/3 chiều dài.",
      "note": "Chỉ mô phỏng nhận biết thao tác trên 2D, không thay thế thực hành lâm sàng; cần chuyên gia duyệt mô tả."
    },
    {
      "id": "T14",
      "sourceRef": "BK-2 bước 14",
      "phase": "P4",
      "order": 14,
      "text": "Lùi nòng, kiểm tra có máu, tháo garrot",
      "kind": "step",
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
      "interactionId": "int-step-14",
      "template": "procedure-order",
      "feedbackWrong": "Tháo garrot trước khi kiểm tra máu trở về.",
      "feedbackDone": "Đã lùi nòng, thấy máu báo về trong bơm tiêm rồi tháo garrot đúng thứ tự."
    },
    {
      "id": "T15",
      "sourceRef": "BK-2 bước 15",
      "phase": "P4",
      "order": 15,
      "text": "Tháo bơm tiêm, lắp dây truyền máu vào kim an toàn",
      "kind": "step",
      "points": 1,
      "critical": true,
      "criticalNote": "Có (vô khuẩn) – [HỎI]",
      "aseptic": "critical",
      "dependsOn": [
        "T14"
      ],
      "requiresTools": [
        "D04",
        "D02"
      ],
      "interactionId": "int-step-15",
      "template": "connect",
      "feedbackWrong": "Chạm đầu nối/thân kim khi tháo bơm tiêm, lắp dây truyền → vi phạm vô khuẩn (RỚT).",
      "feedbackDone": "Đã tháo bơm tiêm (giữ kim cố định), lắp dây truyền máu vào kim an toàn và thải bỏ bơm tiêm, kim đúng nơi."
    },
    {
      "id": "T16",
      "sourceRef": "BK-2 bước 16",
      "phase": "P4",
      "order": 16,
      "text": "Mở khóa cho máu chảy vào với tốc độ chậm",
      "kind": "step",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T15"
      ],
      "requiresTools": [
        "D04"
      ],
      "interactionId": "int-step-16",
      "template": "toggle-rate",
      "feedbackWrong": "Mở hết cỡ (nhanh) thay vì mở khóa ở mức chậm.",
      "feedbackDone": "Đã mở khóa cho máu chảy vào chậm và quan sát giọt."
    },
    {
      "id": "T17",
      "sourceRef": "BK-2 bước 17",
      "phase": "P4",
      "order": 17,
      "text": "Cố định đốc kim, che thân kim bằng gạc vô khuẩn (băng keo cá nhân), cố định dây truyền an toàn",
      "kind": "step",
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
      "interactionId": "int-step-17",
      "template": "drag-drop",
      "feedbackWrong": "Che hở kim; dùng gạc không vô khuẩn; băng keo <3 miếng; không cố định dây truyền → vi phạm vô khuẩn (RỚT) nếu gạc không vô khuẩn.",
      "feedbackDone": "Đã cố định đốc kim, che thân kim bằng gạc vô khuẩn (băng keo cá nhân) và cố định dây truyền an toàn."
    },
    {
      "id": "T18",
      "sourceRef": "BK-2 bước 18",
      "phase": "P4",
      "order": 18,
      "text": "Tháo găng tay",
      "kind": "step",
      "points": 1,
      "critical": false,
      "aseptic": "minor",
      "asepticNote": "Không tháo găng đúng lúc/chạm vật không sạch khi mang găng: Trừ điểm hoặc RỚT – [HỎI]",
      "dependsOn": [
        "T17"
      ],
      "requiresTools": [],
      "interactionId": "int-step-18",
      "template": "hygiene-step",
      "feedbackWrong": "Quên tháo găng hoặc tháo sai cách.",
      "feedbackDone": "Đã tháo găng tay đúng cách."
    },
    {
      "id": "T19",
      "sourceRef": "BK-2 bước 19",
      "phase": "P4",
      "order": 19,
      "text": "Làm phản ứng sinh vật (Oehlecker) hoặc theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu",
      "sourceTextOriginal": "Làm phản ứng sinh vật ( Ochlecber): Chảy theo y lệnh khoảng 20ml máu; Chảy chậm lại 8-10 giọt/phút trong 5 phút; Chảy theo y lệnh khoảng 20ml máu; Chảy chậm lại 8-10 giọt/phút trong 5 phút; Hoặc theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường ở người bệnh trong 15 phút đầu (tính từ bắt đầu truyền máu vào đến 15 phút)",
      "kind": "step",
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
      "interactionId": "int-step-19",
      "template": "timed-monitor",
      "feedbackWrong": "Bỏ qua theo dõi; bỏ lỡ dấu hiệu bất thường; không so với baseline → điểm liệt (an toàn).",
      "feedbackDone": "Đã theo dõi phản ứng trong 15 phút đầu (hoặc nhánh Oehlecker), so sánh với baseline và ghi nhận không có bất thường (placeholder).",
      "flags": [
        "placeholder",
        "needsExpertReview",
        "blockedUntilAnswered"
      ]
    },
    {
      "id": "T20",
      "sourceRef": "BK-2 bước 20",
      "phase": "P4",
      "order": 20,
      "text": "Điều chỉnh giọt theo y lệnh",
      "kind": "step",
      "points": 1,
      "critical": false,
      "criticalNote": "§6.2 liệt kê 'Điều chỉnh tốc độ giọt theo y lệnh' là ứng viên điểm liệt nhưng §5.2 ghi 'Không' – [HỎI]",
      "aseptic": "none",
      "dependsOn": [
        "T19"
      ],
      "requiresTools": [
        "D04"
      ],
      "interactionId": "int-step-20",
      "template": "adjust-rate",
      "feedbackWrong": "Đặt tốc độ giọt sai so với y lệnh (giá trị y lệnh đang là placeholder).",
      "feedbackDone": "Đã điều chỉnh tốc độ giọt khớp y lệnh {{order_drip_rate}} (placeholder).",
      "flags": [
        "placeholder",
        "blockedUntilAnswered"
      ]
    },
    {
      "id": "T21",
      "sourceRef": "BK-2 bước 21",
      "phase": "P4",
      "order": 21,
      "text": "Dặn dò người bệnh những điều cần thiết (nếu được)",
      "kind": "step",
      "optional": true,
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T20"
      ],
      "requiresTools": [],
      "interactionId": "int-step-21",
      "template": "dialogue",
      "feedbackWrong": "Bỏ qua hoặc dặn dò thiếu dấu hiệu cần báo (mục tùy chọn 'nếu được' – không chặn bước 22).",
      "feedbackDone": "Đã dặn dò người bệnh những điều cần thiết (báo dấu hiệu bất thường, không tự chỉnh tốc độ, gọi nhân viên khi cần).",
      "flags": [
        "optional"
      ]
    },
    {
      "id": "T22",
      "sourceRef": "BK-2 bước 22",
      "phase": "P4",
      "order": 22,
      "text": "Báo cho người bệnh biết việc đã xong, giúp người bệnh tiện nghi",
      "kind": "step",
      "points": 1,
      "critical": false,
      "aseptic": "none",
      "dependsOn": [
        "T20"
      ],
      "requiresTools": [],
      "interactionId": "int-step-22",
      "template": "dialogue-action",
      "feedbackWrong": "Bỏ qua việc thông báo/hỗ trợ người bệnh tiện nghi.",
      "feedbackDone": "Đã báo cho người bệnh biết việc đã xong và giúp người bệnh được thoải mái, tiện nghi."
    },
    {
      "id": "T23",
      "sourceRef": "BK-2 bước 23",
      "phase": "P4",
      "order": 23,
      "text": "Thu dọn dụng cụ, rửa tay, ghi hồ sơ",
      "kind": "step",
      "points": 1,
      "critical": false,
      "criticalNote": "Có thể (đề xuất: ghi hồ sơ + vật sắc nhọn) – [HỎI]",
      "aseptic": "minor",
      "dependsOn": [
        "T22"
      ],
      "requiresTools": [
        "D17",
        "D18",
        "D16"
      ],
      "interactionId": "int-step-23",
      "template": "cleanup-sequence",
      "feedbackWrong": "Bỏ kim sai hộp; rửa tay không đúng; ghi sai/không ghi hồ sơ; không đối chiếu số liệu với baseline.",
      "feedbackDone": "Đã phân loại rác đúng nơi (vật sắc nhọn → hộp đựng vật sắc nhọn; rác y tế/sinh hoạt đúng túi), rửa tay và ghi phiếu theo dõi từ số liệu đã đo.",
      "flags": [
        "placeholder",
        "blockedUntilAnswered"
      ]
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
            "label": "“Ông có phải ông Trịnh Văn C không ạ?” (câu dẫn dắt)",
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
            "label": "Trịnh Văn C (theo câu dẫn dắt)",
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
        "text": "Ghi lên túi máu: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện",
        "sourceRef": "Q1b · C5–C6",
        "goal": "Ghi đủ 4 thông tin bắt buộc lên túi máu.",
        "hint": "Nhãn túi máu cần đủ: họ tên và năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện.",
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
            "type": "select",
            "options": [
              "Ngô Thị D",
              "Trịnh Văn B",
              "Lê Minh K"
            ],
            "expected": "Ngô Thị D"
          }
        ],
        "preview": "Trịnh Văn B – 1984 · 09:00 · 20 giọt/phút · Ngô Thị D",
        "yellowRule": {
          "flagId": "Y04",
          "message": "Thông tin ghi lên túi máu còn thiếu hoặc chưa đúng. Cần đủ: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện.",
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
        "title": "Đọc kết quả test nhóm máu",
        "text": "Đọc kết quả test nhóm máu trên card hư cấu (trắc nghiệm 4 đáp án: A / B / AB / O) — đúng pass, sai cờ đỏ",
        "sourceRef": "C9 · R8a–R8c, R8e",
        "goal": "Quan sát card test (Anti-A +, Anti-B −, Control −) và chọn kết quả nhóm máu ABO.",
        "hint": "Ngưng kết ở giếng Anti-A (+), không ngưng kết ở Anti-B (−) và Control (−) → nhóm nào?",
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
        "explanation": "Anti-A có ngưng kết (+), Anti-B không ngưng kết (−), Control (−) → người bệnh thuộc nhóm A.",
        "labels": {
          "submit": "Xác nhận kết quả",
          "needChoice": "Hãy chọn 1 trong 4 đáp án."
        },
        "redRules": {
          "R07": "Bạn chọn sai kết quả test nhóm máu ({chosen}). Card test cho thấy Anti-A (+ ngưng kết), Anti-B (−), Control (−) → kết quả đúng là Nhóm A."
        }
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
          "Anti-A (+ ngưng kết)",
          "Anti-B (−) · Control (−)",
          "Kết luận: nhóm A"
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
  "tray": {
    "zones": [
      {
        "id": "trong-khan-vo-khuan",
        "label": "Trong khăn – vô khuẩn"
      },
      {
        "id": "ngoai-khan-sach",
        "label": "Ngoài khăn – sạch"
      },
      {
        "id": "khong-lay",
        "label": "Không lấy (dụng cụ không thuộc bảng kiểm / đồ nhiễu)"
      }
    ],
    "misplacePolicy": "Đặt dụng cụ vô khuẩn sang vùng sạch hoặc ngược lại: [HỎI] RỚT hay chỉ trừ điểm.",
    "items": [
      {
        "id": "D01",
        "text": "Gạc che kim (băng keo cá nhân)",
        "zone": "trong-khan-vo-khuan",
        "minQty": 1,
        "usedAtSteps": [
          17
        ],
        "points": 1,
        "image": "assets/tools/gac-che-kim.png"
      },
      {
        "id": "D02",
        "text": "Bơm tiêm, kim (cỡ 18–21 G)",
        "zone": "trong-khan-vo-khuan",
        "minQty": 1,
        "usedAtSteps": [
          12,
          13,
          14,
          15
        ],
        "points": 1,
        "image": "assets/tools/bom-tiem-kim.png"
      },
      {
        "id": "D03",
        "text": "Hộp gòn vô khuẩn, chai dung dịch sát khuẩn (cồn 70°) hoặc alcohol pads",
        "zone": "trong-khan-vo-khuan",
        "minQty": 1,
        "usedAtSteps": [
          11
        ],
        "points": 1,
        "image": "assets/tools/hop-gon-con70.png"
      },
      {
        "id": "D04",
        "text": "Bộ dây truyền máu",
        "zone": "trong-khan-vo-khuan",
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
        "image": "assets/tools/bo-day-truyen-mau.png"
      },
      {
        "id": "D05",
        "text": "Bình kềm sát trùng da",
        "zone": "trong-khan-vo-khuan",
        "minQty": 1,
        "usedAtSteps": [
          11
        ],
        "points": 1,
        "image": "assets/tools/binh-kem-sat-trung.png"
      },
      {
        "id": "D06",
        "text": "Hộp thuốc chống sốc",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "usedAtSteps": [],
        "usedFor": "xử trí phản ứng (tình huống bất thường, bổ sung sau)",
        "points": 1,
        "image": "assets/tools/hop-thuoc-chong-soc.png"
      },
      {
        "id": "D07",
        "text": "Máy đo huyết áp, cây đo nhiệt độ",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "usedAtSteps": [
          2,
          19
        ],
        "usedAtPhases": [
          "P2"
        ],
        "points": 1,
        "image": "assets/tools/may-do-ha-nhiet-do.png"
      },
      {
        "id": "D08",
        "text": "Đồng hồ có kim giây",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "usedAtSteps": [
          2,
          19
        ],
        "usedAtPhases": [
          "P2"
        ],
        "points": 1,
        "image": "assets/tools/dong-ho-kim-giay.png"
      },
      {
        "id": "D09",
        "text": "Dây garrot",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "usedAtSteps": [
          10,
          14
        ],
        "points": 1,
        "image": "assets/tools/day-garrot.png"
      },
      {
        "id": "D10",
        "text": "Gối kê tay (nếu cần)",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "usedAtSteps": [
          8
        ],
        "optional": true,
        "note": "Nguồn ghi 'nếu cần' – [HỎI] có tính điểm không?",
        "points": 1,
        "image": "assets/tools/goi-ke-tay.png"
      },
      {
        "id": "D11",
        "text": "Giấy lót tay",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "usedAtSteps": [
          8
        ],
        "points": 1,
        "image": "assets/tools/giay-lot-tay.png"
      },
      {
        "id": "D12",
        "text": "Bồn hạt đậu có chứa dung dịch khử khuẩn",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "usedAtSteps": [
          7
        ],
        "points": 1,
        "image": "assets/tools/bon-hat-dau.png"
      },
      {
        "id": "D13",
        "text": "Găng tay sạch",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "unit": "đôi",
        "usedAtSteps": [
          9,
          18
        ],
        "points": 1,
        "image": "assets/tools/gang-tay-sach.png"
      },
      {
        "id": "D14",
        "text": "Băng keo (ít nhất 3 miếng)",
        "zone": "ngoai-khan-sach",
        "minQty": 3,
        "usedAtSteps": [
          17
        ],
        "points": 1,
        "image": "assets/tools/bang-keo.png"
      },
      {
        "id": "D15",
        "text": "Trụ treo",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "usedAtSteps": [
          6
        ],
        "points": 1,
        "image": "assets/tools/tru-treo.png"
      },
      {
        "id": "D16",
        "text": "Chai dung dịch sát khuẩn tay nhanh",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "usedAtSteps": [
          9,
          23
        ],
        "points": 1,
        "image": "assets/tools/chai-sat-khuan-tay.png"
      },
      {
        "id": "D17",
        "text": "Hộp đựng vật sắc nhọn",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "usedAtSteps": [
          23
        ],
        "usedFor": "thải bỏ kim/vật sắc nhọn",
        "points": 1,
        "image": "assets/tools/hop-vat-sac-nhon.png"
      },
      {
        "id": "D18",
        "text": "Túi đựng rác thải y tế, sinh hoạt",
        "zone": "ngoai-khan-sach",
        "minQty": 1,
        "usedAtSteps": [
          23
        ],
        "note": "[HỎI] 1 hay 2 túi?",
        "points": 1,
        "image": "assets/tools/tui-rac-y-te-sinh-hoat.png"
      }
    ]
  },
  "vitals": {
    "baseline": [
      "bloodPressure",
      "pulse",
      "temperature"
    ],
    "compareAtStep": 19,
    "thresholds": {
      "placeholder": true,
      "bloodPressure": "chờ chuyên gia cung cấp ngưỡng",
      "pulse": "chờ chuyên gia cung cấp ngưỡng",
      "temperature": "chờ chuyên gia cung cấp ngưỡng"
    },
    "valuesPlaceholder": {
      "bloodPressure": "110/70 mmHg",
      "pulse": "86 lần/phút",
      "temperature": "37,0 °C"
    },
    "note": "Sinh hiệu nền lưu từ Chặng 2 và hiển thị lại khi theo dõi ở bước 19; giá trị/ngưỡng đều là placeholder."
  },
  "events": [],
  "eventsNote": "Chỗ cắm tình huống bất thường (sốt, ớn lạnh, khó thở, ngứa, đau ngực…, hành động xử trí đúng) – chờ chủ dự án/chuyên gia bổ sung; chỉ cần thêm bản ghi vào mảng này, không sửa engine.",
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
    "scoreFormula": "score = max(0, maxPoints − Σ cờ vàng − khoản trừ khác); ratio = score / maxPoints",
    "notes": [
      "Cờ vàng: đã sửa → bỏ cờ, ghi −1 điểm; chưa sửa → giữ cờ, cuối màn vẫn −1 điểm/cờ.",
      "Cờ đỏ: cảnh báo nêu lỗi cụ thể, không trừ điểm, không có cơ hội sửa, cuối màn có ≥1 cờ đỏ → RỚT.",
      "Thời điểm chốt điểm & xếp loại: cuối màn (Chặng 5 – Kết quả). Trong lượt chỉ hiện điểm tạm + bộ đếm cờ.",
      "Số liệu (1 điểm/mục, −1/cờ vàng, 80%, Chặng 1 = 8 điểm tạm tính) sẽ cân chỉnh khi chơi M1 — xem NPSim_QuyTac_CoVaChamDiem_v0.1.md §7."
    ],
    "modes": {
      "luyen-tap": "Hiện cờ + giải thích lỗi cụ thể; có gợi ý; được làm lại Chặng 1.",
      "kiem-tra": "Sau MVP – ẩn gợi ý, không quay lại checkpoint."
    },
    "placeholder": false,
    "tuningPending": true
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
      "message": "Chọn sai kết quả test nhóm máu (trắc nghiệm 4 đáp án A/B/AB/O)."
    }
  ],
  "interactions": [
    {
      "id": "int-p2-bp",
      "action": "measure",
      "target": "patient",
      "template": "measure-bp",
      "label": "Đo huyết áp (mini-game kỹ thuật)",
      "response": "Huyết áp: 110/70 mmHg (placeholder).",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Đo",
        "value": "Huyết áp 110/70 mmHg (placeholder)"
      },
      "placeholder": true,
      "blockedUntilAnswered": true,
      "details": {
        "steps": [
          "Chọn tư thế người bệnh",
          "Quấn băng đo đúng vị trí",
          "Xác định vị trí nghe/đặt màng",
          "Bơm và xả hơi",
          "Đọc số và ghi giá trị"
        ],
        "note": "Cần bảng kiểm kỹ thuật đo huyết áp của chủ dự án để chấm mini-game."
      }
    },
    {
      "id": "int-p2-pulse",
      "action": "measure",
      "target": "patient",
      "template": "count-pulse",
      "label": "Đếm mạch (bấm đếm theo nhịp trong thời gian hiển thị)",
      "response": "Mạch: 86 lần/phút (placeholder).",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Đo",
        "value": "Mạch 86 lần/phút (placeholder)"
      },
      "placeholder": true,
      "details": {
        "countDurationSeconds": 30,
        "displaySeconds": "chờ chốt",
        "device": "Đồng hồ có kim giây/D08"
      }
    },
    {
      "id": "int-p2-temp",
      "action": "measure",
      "target": "patient",
      "template": "measure-temp",
      "label": "Đo nhiệt độ",
      "response": "Nhiệt độ: 37,0 °C (placeholder).",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Đo",
        "value": "Nhiệt độ 37,0 °C (placeholder)"
      },
      "placeholder": true,
      "details": {
        "steps": [
          "Đặt nhiệt kế đúng vị trí",
          "Chờ (tua nhanh)",
          "Đọc số",
          "Ghi giá trị"
        ],
        "device": "Cây đo nhiệt độ/D07"
      }
    },
    {
      "id": "int-p2-void",
      "action": "ask",
      "target": "patient",
      "template": "dialogue-action",
      "label": "Hỏi và hỗ trợ người bệnh tiêu tiểu (nếu được)",
      "response": "Người bệnh được hỏi và hỗ trợ đi tiểu trước khi truyền máu.",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Hỏi",
        "value": "Đã hỏi/hỗ trợ tiêu tiểu trước truyền máu (tùy chọn 'nếu được')"
      },
      "optional": true,
      "details": {
        "options": [
          {
            "id": "void-ask",
            "text": "Bà có muốn đi tiểu trước khi bắt đầu truyền máu không ạ?",
            "correct": true,
            "feedback": "Hỏi nhu cầu tiêu tiểu giúp người bệnh thoải mái."
          },
          {
            "id": "void-wrong",
            "text": "Bà cứ nằm yên, không cần đi đâu cả.",
            "correct": false,
            "feedback": "Chưa hỏi nhu cầu tiêu tiểu."
          }
        ],
        "supportActions": [
          "Dìu/hỗ trợ người bệnh đi tiểu",
          "Chỉ chỗ/nhờ hỗ trợ phù hợp"
        ]
      }
    },
    {
      "id": "int-p2-record",
      "action": "measure",
      "target": "patient",
      "template": "vitals-form",
      "label": "Ghi sinh hiệu & so ngưỡng → lưu baseline",
      "response": "Sinh hiệu đã ghi vào bảng, so ngưỡng và lưu làm baseline cho bước 19.",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Đo + Ghi hồ sơ",
        "value": "HA 110/70; mạch 86; nhiệt độ 37,0 °C (placeholder) – không có cờ bất thường"
      },
      "placeholder": true,
      "blockedUntilAnswered": true,
      "details": {
        "fields": [
          "bloodPressure",
          "pulse",
          "temperature"
        ],
        "savesAs": "baseline",
        "thresholds": "chờ chuyên gia cung cấp",
        "abnormalTriggersEvent": true
      }
    },
    {
      "id": "int-p3-hygiene",
      "action": "perform",
      "target": "sink",
      "template": "hygiene-step",
      "label": "Mang khẩu trang, rửa tay",
      "response": "Đã mang khẩu trang và rửa tay trước khi soạn dụng cụ.",
      "dataCard": {
        "source": "Khu vực chuẩn bị",
        "method": "Thực hiện thao tác",
        "value": "Đã mang khẩu trang + rửa tay"
      },
      "details": {
        "aseptic": "critical",
        "steps": [
          {
            "id": "mask",
            "label": "Mang khẩu trang"
          },
          {
            "id": "handwash",
            "label": "Rửa tay (hoặc nút rửa tay nhanh)"
          }
        ]
      }
    },
    {
      "id": "int-step-01",
      "action": "ask",
      "target": "patient",
      "template": "dialogue",
      "label": "Chào hỏi, xác định đúng người bệnh, báo và giải thích việc sắp làm",
      "response": "Người bệnh xác nhận đúng họ tên + năm sinh; vòng tay/hồ sơ khớp; nghe giải thích.",
      "dataCard": {
        "source": "Bệnh nhân / Vòng tay / Hồ sơ",
        "method": "Hỏi",
        "value": "Đã xác định đúng người bệnh và giải thích việc sắp làm"
      },
      "details": {
        "requireOpenQuestion": true,
        "options": [
          {
            "id": "s1-greet",
            "text": "Chào bà, tôi là điều dưỡng đang chăm sóc bà hôm nay ạ.",
            "correct": true,
            "feedback": "Lời chào phù hợp."
          },
          {
            "id": "s1-open",
            "text": "Bà cho tôi xin họ tên và năm sinh ạ?",
            "correct": true,
            "feedback": "Hỏi mở, đủ 2 thông tin định danh."
          },
          {
            "id": "s1-leading",
            "text": "Bà là bà Lê Thị M. phải không ạ?",
            "correct": false,
            "feedback": "Hỏi dẫn dắt dễ gật đầu sai."
          },
          {
            "id": "s1-explain",
            "text": "Tôi sẽ truyền máu theo y lệnh và theo dõi bà trong suốt quá trình ạ.",
            "correct": true,
            "feedback": "Giải thích việc sắp làm."
          }
        ]
      }
    },
    {
      "id": "int-step-02",
      "action": "measure",
      "target": "patient",
      "template": "confirm-baseline",
      "label": "Xác nhận sinh hiệu baseline từ Chặng 2 (đo HA, đếm mạch, đo nhiệt độ, hỏi tiêu tiểu)",
      "response": "Sinh hiệu baseline từ Chặng 2: HA 110/70; mạch 86; nhiệt độ 37,0 °C (placeholder) – đã ghi nhận cho bước 2.",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Đo (dùng lại baseline)",
        "value": "Baseline Chặng 2: HA 110/70; mạch 86; nhiệt độ 37,0 °C (placeholder)"
      },
      "placeholder": true,
      "details": {
        "reuseFrom": "P2",
        "showBaseline": [
          "bloodPressure",
          "pulse",
          "temperature"
        ],
        "offerRemeasureIfAbnormal": true,
        "note": "Tránh cảm giác đo 2 lần; nếu chủ dự án chốt đo lại thì đổi template thành 3 mini-game như P2."
      }
    },
    {
      "id": "int-step-03",
      "action": "perform",
      "target": "patient_arm",
      "template": "select-spot",
      "label": "Để lộ vùng tiêm, chọn vị trí tĩnh mạch to, rõ, ít di động",
      "response": "Đã chọn vị trí tĩnh mạch to, rõ, ít di động ở cẳng tay.",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Quan sát + Thao tác",
        "value": "Vị trí tiêm: tĩnh mạch to, rõ, ít di động (placeholder)"
      },
      "details": {
        "options": [
          {
            "id": "vein-good",
            "label": "Tĩnh mạch to, rõ, ít di động (cẳng tay)",
            "correct": true,
            "feedback": "Phù hợp."
          },
          {
            "id": "vein-small",
            "label": "Tĩnh mạch nhỏ, ngoằn ngoèo",
            "correct": false,
            "feedback": "Chưa phù hợp: cần tĩnh mạch to, rõ, ít di động."
          },
          {
            "id": "vein-joint",
            "label": "Vùng gấp khớp (khuỷu tay)",
            "correct": false,
            "feedback": "Chưa ưu tiên: vùng gấp khớp dễ di chuyển kim."
          }
        ]
      }
    },
    {
      "id": "int-step-04",
      "action": "perform",
      "target": "blood_bag",
      "template": "shake",
      "label": "Lắc đều túi máu nhẹ nhàng",
      "response": "Túi máu được lắc nhẹ nhàng, huyết tương và hồng cầu hòa trộn đều.",
      "dataCard": {
        "source": "Túi máu",
        "method": "Thực hiện thao tác",
        "value": "Đã lắc đều túi máu nhẹ nhàng"
      },
      "details": {
        "gesture": "drag-shake",
        "mustShakeBeforeUse": true,
        "tooStrongFeedback": "Lắc quá mạnh có thể làm vỡ hồng cầu – chỉ lắc nhẹ nhàng."
      }
    },
    {
      "id": "int-step-05",
      "action": "perform",
      "target": "blood_bag",
      "template": "connect",
      "label": "Cắm dây truyền máu vào túi máu",
      "response": "Đầu gai của bộ dây truyền máu đã cắm vào cổng túi máu, giữ vô khuẩn.",
      "dataCard": {
        "source": "Túi máu / Bộ dây truyền",
        "method": "Thực hiện thao tác",
        "value": "Đã cắm dây truyền máu vào túi máu"
      },
      "details": {
        "from": "spike_D04",
        "to": "blood_bag_port",
        "aseptic": "critical",
        "violation": "Chạm tay vào đầu nối hoặc để đầu nối chạm bề mặt ngoài → RỚT"
      }
    },
    {
      "id": "int-step-06",
      "action": "perform",
      "target": "iv_pole",
      "template": "hang-gauge",
      "label": "Treo túi máu lên trụ, cho máu vào ½ hoặc 2/3 bầu đếm giọt",
      "response": "Túi máu đã treo lên trụ; máu dâng đến 2/3 bầu đếm giọt.",
      "dataCard": {
        "source": "Trụ treo / Bầu đếm giọt",
        "method": "Thực hiện thao tác",
        "value": "Túi máu treo trên trụ; mức máu trong bầu đếm giọt đạt ½–2/3"
      },
      "details": {
        "steps": [
          "Kéo túi máu lên móc trụ",
          "Bóp/giữ cho máu dâng đến vạch ½–2/3 bầu đếm giọt"
        ],
        "acceptRange": [
          "1/2",
          "2/3"
        ]
      }
    },
    {
      "id": "int-step-07",
      "action": "perform",
      "target": "pea_basin",
      "template": "procedure-order",
      "label": "Đuổi khí vào bồn hạt đậu, khóa lại, che chở đầu dây truyền an toàn",
      "response": "Đã đuổi khí vào bồn hạt đậu, khóa dây và che đầu dây truyền an toàn.",
      "dataCard": {
        "source": "Bồn hạt đậu / Bộ dây truyền",
        "method": "Thực hiện thao tác",
        "value": "Đã đuổi khí vào bồn hạt đậu, khóa lại, che đầu dây an toàn"
      },
      "details": {
        "steps": [
          "Mở khóa dây truyền",
          "Đuổi khí vào bồn hạt đậu có dung dịch khử khuẩn đến hết bọt khí",
          "Khóa lại",
          "Che chở đầu dây truyền an toàn"
        ],
        "aseptic": "critical",
        "violation": "Để đầu dây hở/chạm bề mặt ngoài → RỚT"
      }
    },
    {
      "id": "int-step-08",
      "action": "perform",
      "target": "patient_arm",
      "template": "drag-drop",
      "label": "Lót giấy và đặt gối kê tay dưới vùng tiêm (nếu cần)",
      "response": "Đã lót giấy và đặt gối kê tay dưới vùng tiêm.",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Thực hiện thao tác",
        "value": "Đã lót giấy và đặt gối kê tay dưới vùng tiêm (gối: nếu cần)"
      },
      "details": {
        "items": [
          {
            "id": "D11",
            "label": "Giấy lót tay",
            "required": true
          },
          {
            "id": "D10",
            "label": "Gối kê tay (nếu cần)",
            "required": false
          }
        ]
      }
    },
    {
      "id": "int-step-09",
      "action": "perform",
      "target": "sink",
      "template": "hygiene-step",
      "label": "Sát khuẩn tay. Mang găng sạch",
      "response": "Đã sát khuẩn tay nhanh rồi mang găng tay sạch.",
      "dataCard": {
        "source": "Khu vực chuẩn bị",
        "method": "Thực hiện thao tác",
        "value": "Đã sát khuẩn tay rồi mang găng sạch"
      },
      "details": {
        "ordered": true,
        "steps": [
          {
            "id": "rub",
            "label": "Sát khuẩn tay nhanh (D16)"
          },
          {
            "id": "gloves",
            "label": "Mang găng tay sạch (D13)"
          }
        ],
        "violation": "Mang găng trước rồi mới sát khuẩn tay → RỚT"
      }
    },
    {
      "id": "int-step-10",
      "action": "perform",
      "target": "patient_arm",
      "template": "select-spot",
      "label": "Buộc garrot cách nơi tiêm 10–15 cm",
      "response": "Garrot được buộc cách nơi tiêm 12 cm (trong khoảng 10–15 cm).",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Thực hiện thao tác",
        "value": "Vị trí garrot: cách nơi tiêm 10–15 cm"
      },
      "details": {
        "rangeCm": [
          10,
          15
        ],
        "options": [
          {
            "id": "garrot-12",
            "label": "Cách nơi tiêm 12 cm",
            "correct": true,
            "feedback": "Đúng: trong khoảng 10–15 cm."
          },
          {
            "id": "garrot-5",
            "label": "Cách nơi tiêm 5 cm",
            "correct": false,
            "feedback": "Quá gần (<10 cm)."
          },
          {
            "id": "garrot-20",
            "label": "Cách nơi tiêm 20 cm",
            "correct": false,
            "feedback": "Quá xa (>15 cm)."
          }
        ]
      }
    },
    {
      "id": "int-step-11",
      "action": "perform",
      "target": "patient_arm",
      "template": "swipe-circle",
      "label": "Sát khuẩn vùng tiêm rộng 5 cm",
      "response": "Đã sát khuẩn vùng tiêm theo vòng xoắn ốc từ trong ra ngoài, bán kính 5 cm.",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Thực hiện thao tác",
        "value": "Đã sát khuẩn vùng tiêm rộng 5 cm"
      },
      "details": {
        "minRadiusCm": 5,
        "pattern": "xoắn ốc từ trong ra ngoài",
        "violations": [
          "Vùng <5 cm",
          "Xoay ngược",
          "Chạm lại vùng đã sát khuẩn"
        ],
        "aseptic": "critical"
      }
    },
    {
      "id": "int-step-12",
      "action": "perform",
      "target": "tray",
      "template": "connect",
      "label": "Dùng bơm tiêm gắn kim truyền máu vào",
      "response": "Kim truyền máu (18–21 G) đã gắn vào bơm tiêm, không chạm thân kim.",
      "dataCard": {
        "source": "Khay dụng cụ",
        "method": "Thực hiện thao tác",
        "value": "Đã gắn kim truyền máu (18–21 G) vào bơm tiêm"
      },
      "details": {
        "from": "needle_D02",
        "to": "syringe_D02",
        "aseptic": "critical",
        "violation": "Chạm thân kim → RỚT"
      }
    },
    {
      "id": "int-step-13",
      "action": "perform",
      "target": "patient_arm",
      "template": "angle-mini-game",
      "label": "Căng da, mặt vát kim lên trên, đâm kim góc 30–40°, hạ góc, luồn kim 2/3 chiều dài",
      "response": "Đã thực hiện đúng trình tự mô phỏng: căng da → mặt vát kim lên trên → góc 35° → hạ góc → luồn kim 2/3 chiều dài.",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Thực hiện thao tác",
        "value": "Đã đâm kim góc 30–40°, hạ góc, luồn kim vào tĩnh mạch 2/3 chiều dài kim (mô phỏng)"
      },
      "needsExpertReview": true,
      "details": {
        "steps": [
          "Căng da vùng tiêm",
          "Để mặt vát kim hướng lên trên",
          "Chọn góc đâm kim 30–40°",
          "Hạ góc tiêm xuống",
          "Luồn kim vào tĩnh mạch 2/3 chiều dài kim"
        ],
        "angleRangeDeg": [
          30,
          40
        ],
        "bevelDirection": "up",
        "insertDepthFraction": "2/3",
        "safetyNote": "Chỉ mô phỏng nhận biết thao tác trên 2D; không thay thế thực hành lâm sàng."
      }
    },
    {
      "id": "int-step-14",
      "action": "perform",
      "target": "patient_arm",
      "template": "procedure-order",
      "label": "Lùi nòng, kiểm tra có máu, tháo garrot",
      "response": "Lùi nòng thấy máu báo về trong bơm tiêm; sau đó tháo garrot.",
      "dataCard": {
        "source": "Bệnh nhân / Bơm tiêm",
        "method": "Thực hiện thao tác",
        "value": "Đã lùi nòng, kiểm tra máu trở về, tháo garrot"
      },
      "details": {
        "steps": [
          "Lùi nòng bơm tiêm",
          "Kiểm tra có máu báo về trong bơm tiêm",
          "Tháo garrot"
        ]
      }
    },
    {
      "id": "int-step-15",
      "action": "perform",
      "target": "patient_arm",
      "template": "connect",
      "label": "Tháo bơm tiêm, lắp dây truyền máu vào kim an toàn",
      "response": "Đã tháo bơm tiêm (giữ kim cố định), lắp dây truyền máu vào kim an toàn.",
      "dataCard": {
        "source": "Bệnh nhân / Bộ dây truyền",
        "method": "Thực hiện thao tác",
        "value": "Đã tháo bơm tiêm, lắp dây truyền máu vào kim an toàn"
      },
      "details": {
        "steps": [
          "Tháo bơm tiêm (giữ kim cố định)",
          "Lắp dây truyền máu vào kim an toàn",
          "Thải bỏ bơm tiêm, kim an toàn"
        ],
        "from": "tubing_D04",
        "to": "needle",
        "aseptic": "critical",
        "violation": "Chạm đầu nối/thân kim → RỚT"
      }
    },
    {
      "id": "int-step-16",
      "action": "perform",
      "target": "drip_chamber",
      "template": "toggle-rate",
      "label": "Mở khóa cho máu chảy vào với tốc độ chậm",
      "response": "Đã mở khóa dây truyền cho máu chảy vào chậm.",
      "dataCard": {
        "source": "Bộ dây truyền / Bầu đếm giọt",
        "method": "Thực hiện thao tác",
        "value": "Đã mở khóa cho máu chảy vào với tốc độ chậm"
      },
      "details": {
        "targetRate": "slow",
        "tooFastFeedback": "Máu chảy quá nhanh – cần mở khóa ở mức chậm."
      }
    },
    {
      "id": "int-step-17",
      "action": "perform",
      "target": "patient_arm",
      "template": "drag-drop",
      "label": "Cố định đốc kim, che thân kim bằng gạc vô khuẩn (băng keo cá nhân), cố định dây truyền an toàn",
      "response": "Đã cố định đốc kim, che thân kim bằng gạc vô khuẩn và cố định dây truyền an toàn.",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Thực hiện thao tác",
        "value": "Đã cố định đốc kim, che thân kim bằng gạc vô khuẩn, cố định dây truyền an toàn"
      },
      "details": {
        "ordered": true,
        "items": [
          {
            "id": "fix-hub",
            "label": "Cố định đốc kim",
            "required": true
          },
          {
            "id": "cover-needle",
            "label": "Che thân kim bằng gạc vô khuẩn (băng keo cá nhân) – D01",
            "required": true
          },
          {
            "id": "fix-tubing",
            "label": "Cố định dây truyền an toàn – D14",
            "required": true
          }
        ],
        "aseptic": "critical",
        "violation": "Dùng gạc không vô khuẩn/che hở kim → RỚT"
      }
    },
    {
      "id": "int-step-18",
      "action": "perform",
      "target": "sink",
      "template": "hygiene-step",
      "label": "Tháo găng tay",
      "response": "Đã tháo găng tay đúng cách.",
      "dataCard": {
        "source": "Khu vực chuẩn bị",
        "method": "Thực hiện thao tác",
        "value": "Đã tháo găng tay đúng cách"
      },
      "details": {
        "steps": [
          {
            "id": "remove-gloves",
            "label": "Tháo găng tay đúng cách"
          }
        ],
        "pendingPolicy": "Vi phạm: trừ điểm hoặc RỚT – [HỎI]"
      }
    },
    {
      "id": "int-step-19",
      "action": "perform",
      "target": "patient",
      "template": "timed-monitor",
      "label": "Theo dõi phản ứng sinh vật (Oehlecker) / theo dõi 15 phút đầu (mô phỏng)",
      "response": "Trong 15 phút đầu: người bệnh tỉnh táo, dấu sinh hiệu ổn định so với baseline (placeholder), không ghi nhận dấu hiệu bất thường.",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Quan sát + Đo",
        "value": "Đã theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường trong 15 phút đầu (placeholder)"
      },
      "placeholder": true,
      "needsExpertReview": true,
      "blockedUntilAnswered": true,
      "details": {
        "branches": [
          {
            "id": "oehlecker",
            "label": "Nhánh 1 – Phản ứng sinh vật (Oehlecker)",
            "steps": [
              "Chảy theo y lệnh khoảng 20 mL máu",
              "Chảy chậm lại 8–10 giọt/phút trong 5 phút"
            ],
            "note": "PDF có thể lặp lại 2 ý này – chờ chốt"
          },
          {
            "id": "monitor-15",
            "label": "Nhánh 2 – Theo dõi 15 phút đầu",
            "steps": [
              "Theo dõi tri giác",
              "Theo dõi dấu sinh hiệu (so với baseline)",
              "Phát hiện dấu hiệu bất thường"
            ],
            "note": "Tính từ bắt đầu truyền máu vào đến 15 phút"
          }
        ],
        "simulatedMinutes": 15,
        "fastForward": true,
        "compareWithBaseline": true,
        "eventHook": "events[]",
        "sourceText": "Làm phản ứng sinh vật ( Ochlecber): Chảy theo y lệnh khoảng 20ml máu; Chảy chậm lại 8-10 giọt/phút trong 5 phút; Chảy theo y lệnh khoảng 20ml máu; Chảy chậm lại 8-10 giọt/phút trong 5 phút; Hoặc theo dõi tri giác, dấu sinh hiệu, dấu hiệu bất thường ở người bệnh trong 15 phút đầu (tính từ bắt đầu truyền máu vào đến 15 phút)"
      }
    },
    {
      "id": "int-step-20",
      "action": "perform",
      "target": "drip_chamber",
      "template": "adjust-rate",
      "label": "Điều chỉnh giọt theo y lệnh",
      "response": "Đã chỉnh tốc độ giọt theo y lệnh (giá trị minh họa – placeholder).",
      "dataCard": {
        "source": "Y lệnh / Bầu đếm giọt",
        "method": "Thực hiện thao tác",
        "value": "Đã điều chỉnh tốc độ giọt theo y lệnh {{order_drip_rate}}"
      },
      "placeholder": true,
      "blockedUntilAnswered": true,
      "details": {
        "orderRate": "{{order_drip_rate}}",
        "unit": "giọt/phút",
        "note": "Giá trị y lệnh thật chờ chủ dự án/chuyên gia cung cấp."
      }
    },
    {
      "id": "int-step-21",
      "action": "ask",
      "target": "patient",
      "template": "dialogue",
      "label": "Dặn dò người bệnh những điều cần thiết",
      "response": "Người bệnh đã nghe và xác nhận các lời dặn.",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Hỏi",
        "value": "Đã dặn dò người bệnh những điều cần thiết"
      },
      "optional": true,
      "details": {
        "options": [
          {
            "id": "s21-report",
            "text": "Bà báo ngay cho nhân viên y tế nếu thấy khó chịu, sốt, rét run, khó thở…",
            "correct": true,
            "feedback": "Dặn báo dấu hiệu bất thường."
          },
          {
            "id": "s21-no-adjust",
            "text": "Bà không tự ý chỉnh tốc độ truyền hoặc tháo dây ạ.",
            "correct": true,
            "feedback": "Dặn không tự chỉnh tốc độ/tháo dây."
          },
          {
            "id": "s21-call",
            "text": "Khi cần, bà bấm chuông gọi nhân viên giúp đỡ.",
            "correct": true,
            "feedback": "Hướng dẫn gọi hỗ trợ."
          },
          {
            "id": "s21-wrong",
            "text": "Bà cứ ngủ đi, không cần để ý gì đâu.",
            "correct": false,
            "feedback": "Chưa phù hợp: cần dặn theo dõi và báo dấu hiệu bất thường."
          }
        ]
      }
    },
    {
      "id": "int-step-22",
      "action": "ask",
      "target": "patient",
      "template": "dialogue-action",
      "label": "Báo cho người bệnh biết việc đã xong, giúp người bệnh tiện nghi",
      "response": "Người bệnh được thông báo việc truyền máu đã xong và được hỗ trợ tư thế thoải mái.",
      "dataCard": {
        "source": "Bệnh nhân",
        "method": "Hỏi + Thao tác",
        "value": "Đã báo việc đã xong và giúp người bệnh tiện nghi"
      },
      "details": {
        "dialogueOptions": [
          {
            "id": "s22-done",
            "text": "Bà ơi, việc truyền máu đã xong rồi ạ. Bà có thấy khó chịu gì không?",
            "correct": true,
            "feedback": "Thông báo việc đã xong và hỏi thăm."
          },
          {
            "id": "s22-wrong",
            "text": "Xong rồi, bà nằm đó nhé.",
            "correct": false,
            "feedback": "Chưa thể hiện sự quan tâm, hỗ trợ."
          }
        ],
        "comfortActions": [
          "Sắp xếp tư thế thoải mái",
          "Đắp chăn/giúp người bệnh tiện nghi",
          "Để chuông gọi trong tầm tay"
        ]
      }
    },
    {
      "id": "int-step-23",
      "action": "perform",
      "target": "waste_station",
      "template": "cleanup-sequence",
      "label": "Thu dọn dụng cụ, rửa tay, ghi hồ sơ",
      "response": "Đã thu dọn dụng cụ đúng nơi, rửa tay và ghi hồ sơ theo số liệu đã đo.",
      "dataCard": {
        "source": "Khu vực thu dọn / Hồ sơ",
        "method": "Thực hiện thao tác",
        "value": "Đã thu dọn dụng cụ, rửa tay, ghi hồ sơ"
      },
      "placeholder": true,
      "blockedUntilAnswered": true,
      "details": {
        "steps": [
          {
            "id": "sharps",
            "label": "Bỏ kim/vật sắc nhọn vào hộp đựng vật sắc nhọn (D17)",
            "bin": "sharps"
          },
          {
            "id": "medical-waste",
            "label": "Bỏ rác thải y tế vào túi rác y tế (D18)",
            "bin": "medical"
          },
          {
            "id": "household-waste",
            "label": "Bỏ rác sinh hoạt vào túi rác sinh hoạt (D18)",
            "bin": "household"
          },
          {
            "id": "handwash",
            "label": "Rửa tay (D16 / bồn rửa)",
            "bin": "sink"
          },
          {
            "id": "document",
            "label": "Ghi hồ sơ theo số liệu đã đo (đối chiếu baseline)",
            "bin": "chart"
          }
        ],
        "chartForm": "chờ chủ dự án cung cấp mẫu ghi hồ sơ",
        "criticalNote": "Đề xuất ghi hồ sơ + vật sắc nhọn là điểm liệt – [HỎI]"
      }
    }
  ],
  "legacyNote": {
    "interactions": "Chỉ còn interactions của P2–P4 (v0.2). P1 dùng challenge1.steps; P2–P4 sẽ được viết lại khi làm M2–M3.",
    "p2p4Items": "Items P2–P4 còn trường critical/points theo mô hình cũ; sẽ chuyển sang cờ (đỏ/vàng) ở phiên bản sau."
  },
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
    }
  ]
};
