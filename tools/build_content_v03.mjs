// Build NPSim_Content_TruyenMau_v0.3.json từ v0.2 + nội dung Gói 1 / vòng 2 (25/12/2026)
// Chạy: node tools/build_content_v03.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const v02 = JSON.parse(fs.readFileSync(path.join(root, 'data', 'NPSim_Content_TruyenMau_v0.2.json'), 'utf8'));

// ---------------------------------------------------------------------------
// 1. Hồ sơ ca bệnh hư cấu (C1–C7, Q1, R1–R9)
// ---------------------------------------------------------------------------
const caseData = {
  fictional: true,
  fictionalNote:
    'Toàn bộ tên người, địa danh, mã túi, mã BN, bác sĩ đều là hư cấu. Ảnh card test nhóm máu là hình vẽ lại (không dùng ảnh chụp thật có tên NG. V. HƯNG – 1942).',
  patient: {
    name: 'Trịnh Văn B',
    sex: 'Nam',
    birthYear: 1984,
    dob: '12/03/1984',
    ageDuong: 42,
    ageAm: 44,
    ageNote: '2026 − 1984 = 42 (dương lịch); tuổi âm theo công thức chủ dự án: 2026 − 1984 + 2 = 44 (R3: chỉ cần tạo sai lệch thông tin).',
    job: 'Làm ruộng',
    address: 'Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An',
    addressNote: 'Địa danh hư cấu [ĐX] – R1.',
    room: 'D.401',
    bed: '3',
    idCode: 'BN-0003',
    wristband: 'Trịnh Văn B · 12/03/1984 · Nam · BN-0003',
    wristbandFields: ['Họ tên', 'Ngày tháng năm sinh', 'Giới tính', 'Số ID người bệnh'],
    relative: 'Trịnh Thị C (con)',
    weightKg: 50,
    heightCm: 170
  },
  history: {
    reason: 'Nôn ra máu',
    diagnosis: 'Xuất huyết tiêu hóa',
    course: 'Cách nhập viện 1 ngày bệnh nhân có triệu chứng đau bụng và nôn ra máu → nhập viện.',
    personalHistory: 'Tăng huyết áp',
    familyHistory: 'Chưa phát hiện triệu chứng bất thường',
    allergy: 'Chưa ghi nhận bất thường'
  },
  bloodBag: {
    id: 'HC-0001',
    lot: 'L-2612A',
    type: 'Hồng cầu khối',
    abo: 'A',
    rh: 'D+',
    rhAssumed: true,
    volumeMl: 250,
    expiry: '31/12/2026',
    storage: '2–6 °C',
    qualityExpected: ['Không thủng', 'Không vón cục', 'Không đổi màu bất thường'],
    note: 'Nhóm A khớp card test hư cấu (Anti-A +, Anti-B −, Control −). Rh D+ là giả định [ĐX] – ảnh test chỉ đọc ABO (R8e).'
  },
  order: {
    text: 'Truyền 250 ml hồng cầu khối nhóm A (Rh D+) đường tĩnh mạch.',
    product: 'Hồng cầu khối',
    abo: 'A',
    rh: 'D+',
    volumeMl: 250,
    route: 'Đường tĩnh mạch',
    date: '25/12/2026',
    startTime: '09:00',
    rateDropsPerMin: 20,
    rateMlPerHour: 60,
    estimatedDuration: '≈ 4 giờ (khớp AIDET “2–4 tiếng”)',
    monitoring: 'Ở lại quan sát 15 phút đầu, sau đó theo dõi định kỳ',
    doctor: 'BS. Lê Minh K (hư cấu)',
    assumed: true,
    note: '[ĐX] – C5–C7 được chấp nhận theo R7/đợt 1.'
  },
  transfusionSheet: {
    patientName: 'Trịnh Văn B',
    idCode: 'BN-0003',
    roomBed: 'D.401 / giường 3',
    aboRh: 'A · Rh D+',
    product: 'Hồng cầu khối',
    volumeMl: 250,
    bagId: 'HC-0001',
    expiry: '31/12/2026',
    route: 'Tĩnh mạch',
    startTime: '09:00',
    rate: '20 giọt/phút',
    monitoring: '15 phút đầu',
    doctor: 'BS. Lê Minh K (hư cấu)'
  },
  nurse: {
    name: 'Điều dưỡng Ngô Thị D',
    shortName: 'Ngô Thị D',
    assumed: true
  },
  labTest: {
    type: 'Định nhóm máu ABO tại giường',
    image: 'assets/lab/dinh-nhom-mau-card.svg',
    imageAlt:
      'Card test nhóm máu hư cấu của Trịnh Văn B – 1984: giếng Anti-A có ngưng kết, Anti-B không ngưng kết, Control không ngưng kết',
    methodNote: 'Anti-A (+ ngưng kết), Anti-B (−), Control (−)',
    question: 'Kết quả test nhóm máu của người bệnh là nhóm nào?',
    options: [
      { id: 'A', text: 'Nhóm A' },
      { id: 'B', text: 'Nhóm B' },
      { id: 'AB', text: 'Nhóm AB' },
      { id: 'O', text: 'Nhóm O' }
    ],
    correctOptionId: 'A',
    explanation: 'Anti-A có ngưng kết (+), Anti-B không ngưng kết (−), Control (−) → nhóm A.',
    rhNote: 'Chỉ đọc ABO từ card; Rh D+ là giả định [ĐX] trên nhãn túi/hồ sơ.',
    sourceImages: ['assets/lab/reference/kiem-tra-nhom-mau-tham-khao-1.png', 'assets/lab/reference/kiem-tra-nhom-mau-tham-khao-2.png'],
    redrawDecision: 'R8a – vẽ card hư cấu; không dùng ảnh gốc có chữ “NG. V. HƯNG – 1942”.'
  },
  crossMatch: {
    mergedIntoStep: 'P1-08',
    status: 'merged-no-separate-branch',
    result: 'Hòa hợp (giả định [ĐX])',
    image: null,
    note: 'R8d – tạm thời không giữ nhánh riêng; gộp phản ứng chéo vào bước 8 – Phiếu “5 đúng” dưới dạng thẻ bằng chứng. Cách hiểu [ĐX] từ chữ “vô 8”.',
    pendingApproval: true
  },
  baselineVitals: {
    placeholder: true,
    bloodPressure: '110/70 mmHg',
    pulse: '86 lần/phút',
    temperature: '37,0 °C',
    respiratoryRate: '18 lần/phút',
    spo2: '98%',
    note: 'Giữ nguyên placeholder v0.2 – chờ Gói 2 (C8).'
  }
};

// ---------------------------------------------------------------------------
// 2. Chặng 1 – 8 bước (luồng chốt vòng 2)
// ---------------------------------------------------------------------------
const steps = [
  {
    id: 'P1-01',
    order: 1,
    template: 'hand-hygiene',
    title: 'Vệ sinh tay trước khi giao tiếp',
    text: 'Vệ sinh tay trước khi giao tiếp với người bệnh',
    sourceRef: 'Q1 (P1) · R9',
    goal: 'Trước khi chào hỏi, giao tiếp với người bệnh.',
    labels: {
      correct: 'Rửa tay tại bồn rửa (hoặc dùng dung dịch sát khuẩn tay nhanh)',
      trap: 'Bắt đầu chào hỏi & AIDET ngay'
    },
    hint: 'Tay chưa sạch thì chưa giao tiếp với người bệnh.',
    yellowRule: {
      flagId: 'Y01',
      triggerOn: 'trap',
      message: 'Bạn bắt đầu giao tiếp khi chưa vệ sinh tay trước khi giao tiếp với người bệnh.',
      fixLabel: 'Đi rửa tay ngay',
      fixHint: 'Rửa tay xong mới quay lại giao tiếp.',
      skipLabel: 'Tiếp tục không rửa tay',
      resolvedText: 'Đã sửa: rửa tay trước khi giao tiếp.',
      keptText: 'Chưa rửa tay trước khi giao tiếp – giữ cờ vàng tới cuối màn.'
    }
  },
  {
    id: 'P1-02',
    order: 2,
    template: 'aidet',
    title: 'AIDET – thông báo và giải thích việc sắp làm',
    text: 'AIDET: chào hỏi, giới thiệu, thông báo thời gian, giải thích, cảm ơn (đủ 5 thành tố, thứ tự linh hoạt)',
    sourceRef: 'C4 · R4 · R5',
    goal: 'Chọn đủ 5 thành tố A–I–D–E–T theo thứ tự tùy ý. Thiếu thông báo/giải thích (D/E) → cờ vàng; thiếu A/I/T → chưa qua bước.',
    instruction: 'Bấm từng thẻ lời nói để thực hiện AIDET. Thứ tự tùy ý — miễn đủ 5 thành tố.',
    components: [
      { id: 'A', code: 'A – Acknowledge', label: 'Chào hỏi', text: 'Chào ông.' },
      {
        id: 'I',
        code: 'I – Introduce',
        label: 'Giới thiệu bản thân, nhiệm vụ',
        text: 'Con là điều dưỡng Ngô Thị D, con đến để truyền máu cho ông.'
      },
      {
        id: 'D',
        code: 'D – Duration',
        label: 'Thông báo thời gian',
        text: 'Trong vòng 5–10 phút tới là con sẽ thực hiện truyền máu cho ông nha. Thời gian dự kiến khoảng 2–4 tiếng truyền. 15 phút đầu con sẽ ở lại để quan sát theo dõi.'
      },
      {
        id: 'E',
        code: 'E – Explanation',
        label: 'Giải thích',
        text: 'Trong kĩ thuật này con sẽ truyền máu cho ông: lí do truyền, chế phẩm truyền (khối hồng cầu, huyết tương, tiểu cầu…) để cải thiện tình trạng thiếu máu hoặc rối loạn đông máu. Cảm giác bình thường: thường sẽ không đau, mát dọc cánh tay, hoặc hơi khó chịu nhẹ tại vị trí kim. Dấu hiệu cần kêu nhân viên y tế: ớn lạnh, rét run, sốt, nổi mề đay, đỏ bừng mặt, khó thở, chóng váng, tim đập nhanh, đau lưng, đau mạn sườn.',
        sourceNote: 'Nguồn tham khảo: Vinmec – tai-bien-thuong-gap-khi-truyen-mau-va-cach-xu-tri (link chủ dự án gửi).'
      },
      { id: 'T', code: 'T – Thank you', label: 'Cảm ơn', text: 'Cảm ơn vì ông đã hợp tác.' }
    ],
    rules: {
      requiredForPass: ['A', 'I', 'D', 'E', 'T'],
      requiredForFlag: ['D', 'E']
    },
    messages: {
      missingSoft: 'Còn thiếu lời chào (A), giới thiệu (I) hoặc cảm ơn (T) — hãy nói đủ 5 phần trước khi hoàn tất AIDET.',
      flag: 'Bạn chưa thông báo thời gian và/hoặc giải thích việc sắp làm (thiếu D/E trong AIDET).'
    },
    hint: 'AIDET không bắt buộc đúng thứ tự A→I→D→E→T, nhưng phải nói đủ cả 5 phần — đặc biệt là D (thời gian) và E (giải thích).',
    yellowRule: {
      flagId: 'Y02',
      fixLabel: 'Nói bổ sung phần còn thiếu',
      skipLabel: 'Tiếp tục khi thiếu D/E',
      resolvedText: 'Đã nói bổ sung D/E.',
      keptText: 'Thiếu thông báo/giải thích – giữ cờ vàng tới cuối màn.'
    }
  },
  {
    id: 'P1-03',
    order: 3,
    template: 'identify',
    title: 'Định danh trực tiếp người bệnh',
    text: 'Hỏi trực tiếp người bệnh họ tên, năm sinh, địa chỉ, nghề nghiệp; đối chiếu vòng đeo tay; tránh câu dẫn dắt & tuổi âm',
    sourceRef: 'Q1a · C1 · C3 · R1–R3',
    goal: 'Hỏi trực tiếp người bệnh (tỉnh táo) 4 thông tin bắt buộc; đối chiếu vòng đeo tay (họ tên, ngày tháng năm sinh, giới tính, số ID).',
    hint: 'Người bệnh tỉnh táo → phải hỏi trực tiếp. Hỏi năm sinh thay vì chỉ hỏi tuổi (tuổi âm 44 ≠ tuổi dương 42). Cẩn thận câu dẫn dắt tên gần giống.',
    prompt: 'Bạn sẽ bắt đầu định danh người bệnh như thế nào?',
    methods: [
      { id: 'ask-patient', label: 'Hỏi trực tiếp người bệnh', role: 'correct' },
      { id: 'wristband-only', label: 'Chỉ xem vòng đeo tay (không hỏi người bệnh)', role: 'red', flagId: 'R02' },
      { id: 'ask-relative', label: 'Hỏi người nhà (Trịnh Thị C) thay người bệnh', role: 'red', flagId: 'R02' }
    ],
    redMessages: {
      R02: 'Bạn xác định sai thông tin người bệnh: không hỏi trực tiếp người bệnh (chỉ xem vòng đeo tay / hỏi người nhà) dù người bệnh tỉnh táo.',
      R01: 'Bạn xác định sai người bệnh: chọn “Trịnh Văn C” theo câu dẫn dắt, trong khi vòng đeo tay và hồ sơ ghi Trịnh Văn B – 1984.'
    },
    questions: [
      { id: 'q-name', label: '“Ông tên gì ạ?”', answer: 'Trịnh Văn B', infoKey: 'name', required: true },
      { id: 'q-year', label: '“Ông sinh năm bao nhiêu ạ?”', answer: 'Năm 1984', infoKey: 'birthYear', required: true },
      {
        id: 'q-age',
        label: '“Năm nay ông bao nhiêu tuổi ạ?”',
        answer: '44 tuổi (tuổi âm)',
        infoKey: 'ageAm',
        required: false,
        note: 'Tuổi âm = 2026 − 1984 + 2 = 44, khác tuổi dương 42.'
      },
      {
        id: 'q-address',
        label: '“Ông ở đâu ạ?”',
        answer: 'Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An',
        infoKey: 'address',
        required: true
      },
      { id: 'q-job', label: '“Ông làm nghề gì ạ?”', answer: 'Làm ruộng', infoKey: 'job', required: true },
      {
        id: 'q-decoy',
        label: '“Ông có phải ông Trịnh Văn C không ạ?” (câu dẫn dắt)',
        answer: 'Ờ… chắc vậy?',
        infoKey: 'decoy',
        role: 'decoy',
        required: false
      }
    ],
    ageTrap: {
      prompt: 'Ông B vừa trả lời 44 tuổi (tuổi âm). Bạn ghi nhận thế nào?',
      wrongChoice: { id: 'accept-44', label: 'Ghi nhận 44 tuổi – đúng' },
      fixChoices: [
        { id: 'ask-year-again', label: 'Hỏi lại năm sinh', answer: 'Năm 1984' },
        { id: 'ask-solar-age', label: 'Hỏi lại tuổi dương lịch', answer: '42 tuổi' }
      ],
      yellowRule: {
        flagId: 'Y03',
        message:
          'Bạn chỉ hỏi tuổi và chấp nhận tuổi âm (44) làm thông tin xác định — dễ nhầm năm sinh âm/dương lịch. Hãy hỏi lại năm sinh hoặc tuổi dương lịch.',
        fixLabel: 'Hỏi lại năm sinh / tuổi dương lịch',
        skipLabel: 'Giữ nguyên 44 tuổi – tiếp tục',
        resolvedText: 'Đã hỏi lại năm sinh/tuổi dương lịch.',
        keptText: 'Vẫn ghi nhận tuổi âm 44 – giữ cờ vàng tới cuối màn.'
      }
    },
    wristband: {
      label: 'Đối chiếu vòng đeo tay định danh',
      text: 'Trịnh Văn B · 12/03/1984 · Nam · BN-0003',
      fields: { hoTen: 'Trịnh Văn B', ngaySinh: '12/03/1984', gioiTinh: 'Nam', soID: 'BN-0003' },
      matchNote: 'Khớp hồ sơ bệnh án: Trịnh Văn B · Nam · 1984 · BN-0003 · phòng D.401 giường 3.'
    },
    confirmPrompt: 'Bạn xác nhận người bệnh là ai?',
    confirmOptions: [
      { id: 'Trịnh Văn B', label: 'Trịnh Văn B · 1984 · BN-0003 (khớp vòng tay & hồ sơ)', correct: true },
      { id: 'Trịnh Văn C', label: 'Trịnh Văn C (theo câu dẫn dắt)', correct: false, flagId: 'R01', onlyIfDecoy: true }
    ],
    messages: {
      needMethod: 'Hãy chọn cách định danh người bệnh trước.',
      needQuestions: 'Còn thiếu thông tin bắt buộc phải hỏi trực tiếp người bệnh:',
      needWristband: 'Hãy đối chiếu vòng đeo tay trước khi xác nhận người bệnh.',
      needAgeChoice: 'Hãy xử lý thông tin tuổi vừa hỏi (ghi nhận 44 tuổi hoặc hỏi lại năm sinh/tuổi dương lịch).'
    }
  },
  {
    id: 'P1-04',
    order: 4,
    template: 'documents',
    title: 'Đối chiếu hồ sơ – phiếu truyền máu – y lệnh',
    text: 'Đối chiếu hồ sơ, phiếu truyền máu, y lệnh (họ tên, mã BN, buồng/giường, nhóm máu ABO/Rh, số lượng) và kiểm tra tính đúng sai của y lệnh',
    sourceRef: 'Q1b · C6–C7',
    goal: 'Khớp 6 trường giữa hồ sơ và phiếu truyền máu; kiểm tra tính đúng sai của y lệnh.',
    hint: 'Đừng bỏ qua phiếu truyền máu hay y lệnh: cả hai đều là điểm liệt (cờ đỏ) nếu không kiểm tra.',
    sheetCheck: {
      title: 'A. Đối chiếu phiếu truyền máu với hồ sơ',
      actionLabel: 'Đối chiếu',
      matchedLabel: 'Khớp',
      fields: [
        { id: 'hoTen', label: 'Họ tên', chart: 'Trịnh Văn B', sheet: 'Trịnh Văn B' },
        { id: 'maBN', label: 'Mã số người bệnh', chart: 'BN-0003', sheet: 'BN-0003' },
        { id: 'buongGiuong', label: 'Buồng / giường', chart: 'D.401 / giường 3', sheet: 'D.401 / giường 3' },
        { id: 'nhomMau', label: 'Nhóm máu ABO / Rh', chart: 'A / Rh D+', sheet: 'A / Rh D+' },
        { id: 'soLuong', label: 'Số lượng', chart: '250 ml hồng cầu khối', sheet: '250 ml hồng cầu khối' },
        {
          id: 'yLenh',
          label: 'Y lệnh truyền',
          chart: 'TM · 09:00 · 20 giọt/phút · theo dõi 15 phút đầu',
          sheet: 'TM · 09:00 · 20 giọt/phút · 15 phút đầu'
        }
      ]
    },
    orderCheck: {
      title: 'B. Kiểm tra tính đúng sai của y lệnh',
      prompt: 'Mỗi nội dung dưới đây của y lệnh đúng hay sai?',
      verdicts: ['Đúng', 'Sai'],
      items: [
        { id: 'ord-product', label: 'Chế phẩm & nhóm máu', value: 'Hồng cầu khối nhóm A (Rh D+)', correctVerdict: 'Đúng' },
        { id: 'ord-volume', label: 'Thể tích', value: '250 ml', correctVerdict: 'Đúng' },
        { id: 'ord-route', label: 'Đường truyền', value: 'Tĩnh mạch', correctVerdict: 'Đúng' },
        { id: 'ord-rate', label: 'Tốc độ & theo dõi', value: '20 giọt/phút · theo dõi 15 phút đầu', correctVerdict: 'Đúng' }
      ],
      doctorLine: 'BS. Lê Minh K (hư cấu) – 25/12/2026'
    },
    redRules: {
      R03: 'Bạn chưa kiểm tra phiếu truyền máu: còn thiếu trường chưa đối chiếu với hồ sơ.',
      R04: 'Bạn chưa kiểm tra tính đúng sai của y lệnh: còn nội dung chưa đối chiếu hoặc kết luận sai.'
    },
    labels: {
      submit: 'Hoàn tất đối chiếu',
      sheetDone: 'Đã đối chiếu phiếu truyền máu.',
      orderDone: 'Đã kiểm tra tính đúng sai của y lệnh.'
    }
  },
  {
    id: 'P1-05',
    order: 5,
    template: 'bag-check',
    title: 'Kiểm tra túi máu và nhãn hòa hợp',
    text: 'Khớp mã đơn vị máu, nhóm máu, hạn dùng; kiểm tra túi không thủng, không vón cục, không đổi màu bất thường trước khi nối dây',
    sourceRef: 'Q1c · C5 · C7',
    goal: 'Kiểm tra nhãn hòa hợp (mã đơn vị, nhóm máu, hạn dùng) và chất lượng túi máu.',
    hint: 'Nhìn kỹ túi trước khi nối dây: thủng, vón cục hay đổi màu bất thường đều phải loại.',
    labelChecks: [
      { id: 'maDonVi', label: 'Mã đơn vị máu', bag: 'HC-0001', chart: 'HC-0001' },
      { id: 'nhomMau', label: 'Nhóm máu', bag: 'A · Rh D+', chart: 'A · Rh D+' },
      { id: 'hanDung', label: 'Hạn dùng', bag: '31/12/2026', chart: '31/12/2026' }
    ],
    qualityChecks: [
      { id: 'khongThung', label: 'Không thủng, không rò rỉ' },
      { id: 'khongVonCuc', label: 'Không vón cục' },
      { id: 'khongDoiMau', label: 'Không đổi màu bất thường' }
    ],
    redRules: {
      R05: 'Bạn chưa kiểm tra lại thông tin túi máu (mã đơn vị, nhóm máu, hạn dùng).',
      R06: 'Bạn chưa kiểm tra chất lượng túi máu (không thủng, không vón cục, không đổi màu bất thường).'
    },
    labels: {
      labelTitle: 'A. Nhãn hòa hợp',
      qualityTitle: 'B. Chất lượng túi máu',
      labelAction: 'Đối chiếu nhãn',
      qualityAction: 'Kiểm tra',
      submit: 'Hoàn tất kiểm tra túi'
    }
  },
  {
    id: 'P1-06',
    order: 6,
    template: 'label-form',
    title: 'Ghi thông tin lên túi máu',
    text: 'Ghi lên túi máu: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện',
    sourceRef: 'Q1b · C5–C6',
    goal: 'Ghi đủ 4 thông tin bắt buộc lên túi máu.',
    hint: 'Nhãn túi máu cần đủ: họ tên và năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện.',
    fields: [
      {
        id: 'nameBirth',
        label: 'Họ tên và năm sinh',
        type: 'text',
        placeholder: 'VD: Nguyễn Văn A – 1970',
        expectedLabel: 'Trịnh Văn B – 1984',
        validate: { kind: 'tokens', tokens: ['trinh', 'van', 'b', '1984'] }
      },
      {
        id: 'time',
        label: 'Giờ truyền máu',
        type: 'select',
        options: ['08:00', '09:00', '10:00'],
        expected: '09:00'
      },
      {
        id: 'rate',
        label: 'Số giọt',
        type: 'select',
        options: ['10 giọt/phút', '20 giọt/phút', '40 giọt/phút'],
        expected: '20 giọt/phút'
      },
      {
        id: 'nurse',
        label: 'Tên điều dưỡng thực hiện',
        type: 'select',
        options: ['Ngô Thị D', 'Trịnh Văn B', 'Lê Minh K'],
        expected: 'Ngô Thị D'
      }
    ],
    preview: 'Trịnh Văn B – 1984 · 09:00 · 20 giọt/phút · Ngô Thị D',
    yellowRule: {
      flagId: 'Y04',
      message: 'Thông tin ghi lên túi máu còn thiếu hoặc chưa đúng. Cần đủ: họ tên + năm sinh, giờ truyền máu, số giọt, tên điều dưỡng thực hiện.',
      fixLabel: 'Sửa lại thông tin trên túi',
      skipLabel: 'Giữ nguyên – tiếp tục',
      resolvedText: 'Đã ghi đủ thông tin lên túi máu.',
      keptText: 'Thông tin trên túi máu chưa đủ – giữ cờ vàng tới cuối màn.'
    },
    labels: { submit: 'Ghi lên túi máu' }
  },
  {
    id: 'P1-07',
    order: 7,
    template: 'lab-mcq',
    title: 'Đọc kết quả test nhóm máu',
    text: 'Đọc kết quả test nhóm máu trên card hư cấu (trắc nghiệm 4 đáp án: A / B / AB / O) — đúng pass, sai cờ đỏ',
    sourceRef: 'C9 · R8a–R8c, R8e',
    goal: 'Quan sát card test (Anti-A +, Anti-B −, Control −) và chọn kết quả nhóm máu ABO.',
    hint: 'Ngưng kết ở giếng Anti-A (+), không ngưng kết ở Anti-B (−) và Control (−) → nhóm nào?',
    image: 'assets/lab/dinh-nhom-mau-card.svg',
    question: 'Kết quả test nhóm máu của người bệnh là nhóm nào?',
    options: [
      { id: 'A', text: 'Nhóm A' },
      { id: 'B', text: 'Nhóm B' },
      { id: 'AB', text: 'Nhóm AB' },
      { id: 'O', text: 'Nhóm O' }
    ],
    correctOptionId: 'A',
    explanation: 'Anti-A có ngưng kết (+), Anti-B không ngưng kết (−), Control (−) → người bệnh thuộc nhóm A.',
    labels: { submit: 'Xác nhận kết quả', needChoice: 'Hãy chọn 1 trong 4 đáp án.' },
    redRules: {
      R07: 'Bạn chọn sai kết quả test nhóm máu ({chosen}). Card test cho thấy Anti-A (+ ngưng kết), Anti-B (−), Control (−) → kết quả đúng là Nhóm A.'
    }
  },
  {
    id: 'P1-08',
    order: 8,
    template: 'five-rights',
    title: 'Phiếu “5 đúng”',
    text: 'Điền Phiếu “5 đúng”: dòng 1 “Đúng người bệnh” (rubric Q1) + 4 dòng [ĐX]; gộp phản ứng chéo tại giường vào thẻ bằng chứng của bước 8',
    sourceRef: 'Q1 · R7 · R8d',
    goal: 'Mỗi dòng cần ≥ 2 nguồn bằng chứng khác nhau + xác nhận dòng.',
    hint: 'Mỗi dòng chỉ sáng khi có ít nhất 2 nguồn bằng chứng khác nhau và bạn tự xác nhận. Dòng 2–5 vẫn là đề xuất [ĐX] (chip CHỜ DUYỆT).',
    safetyGate: {
      title: 'Cổng an toàn',
      active: false,
      text: 'Ca chuẩn [ĐX]: các đối chiếu đều khớp — không kích hoạt “Dừng lại – báo bác sĩ”.',
      cta: 'Chốt phiếu & xem kết quả Chặng 1'
    }
  }
];

// items P1 sinh từ steps (một nguồn dữ liệu)
const p1Items = steps.map((s) => {
  const flags = { yellow: [], red: [] };
  if (s.yellowRule) flags.yellow.push(s.yellowRule.flagId);
  if (s.ageTrap?.yellowRule) flags.yellow.push(s.ageTrap.yellowRule.flagId);
  if (Array.isArray(s.methods)) s.methods.filter((m) => m.flagId).forEach((m) => flags.red.push(m.flagId));
  if (Array.isArray(s.confirmOptions)) s.confirmOptions.filter((m) => m.flagId).forEach((m) => flags.red.push(m.flagId));
  if (s.redRules) flags.red.push(...Object.keys(s.redRules));
  return {
    id: s.id,
    sourceRef: s.sourceRef,
    phase: 'P1',
    order: s.order,
    kind: 'step',
    title: s.title,
    text: s.text,
    points: 1,
    template: s.template,
    interactionId: 'int-c1-' + String(s.order).padStart(2, '0'),
    flags: { yellow: [...new Set(flags.yellow)], red: [...new Set(flags.red)] }
  };
});

// ---------------------------------------------------------------------------
// 3. Danh sách bằng chứng + Phiếu 5 đúng
// ---------------------------------------------------------------------------
const evidence = [
  {
    id: 'ev-patient',
    source: 'Lời bệnh nhân',
    sourceKey: 'patient',
    tab: '--ev-patient',
    title: 'Hỏi trực tiếp ông Trịnh Văn B',
    lines: ['Họ tên: Trịnh Văn B', 'Sinh năm 1984', 'Địa chỉ: Thôn 2, xã Bình An, huyện Sơn Hà, tỉnh Hưng An', 'Nghề nghiệp: Làm ruộng'],
    fromStep: 'P1-03',
    pending: false
  },
  {
    id: 'ev-wristband',
    source: 'Vòng đeo tay',
    sourceKey: 'wristband',
    tab: '--ev-chart',
    title: 'Vòng đeo tay định danh',
    lines: ['Trịnh Văn B · 12/03/1984', 'Nam · BN-0003'],
    fromStep: 'P1-03',
    pending: false
  },
  {
    id: 'ev-chart',
    source: 'Hồ sơ bệnh án',
    sourceKey: 'chart',
    tab: '--ev-chart',
    title: 'Hồ sơ bệnh án',
    lines: ['Trịnh Văn B · Nam · 1984 · BN-0003', 'Phòng D.401 – giường 3', 'Nôn ra máu / xuất huyết tiêu hóa', 'Tiền sử tăng huyết áp · 50 kg · 1m70'],
    fromStep: 'P1-03',
    pending: false
  },
  {
    id: 'ev-sheet',
    source: 'Phiếu truyền máu',
    sourceKey: 'sheet',
    tab: '--ev-sheet',
    title: 'Phiếu truyền máu',
    lines: ['Trịnh Văn B · BN-0003 · D.401/3', 'Nhóm A · Rh D+ · HC-0001', 'Hồng cầu khối 250 ml', '09:00 · 20 giọt/phút'],
    fromStep: 'P1-04',
    pending: false
  },
  {
    id: 'ev-order',
    source: 'Y lệnh',
    sourceKey: 'order',
    tab: '--ev-order',
    title: 'Y lệnh truyền máu – BS. Lê Minh K',
    lines: ['Truyền 250 ml hồng cầu khối nhóm A (Rh D+)', 'Đường tĩnh mạch · bắt đầu 09:00', '20 giọt/phút · theo dõi 15 phút đầu'],
    fromStep: 'P1-04',
    pending: false
  },
  {
    id: 'ev-bag',
    source: 'Nhãn túi máu',
    sourceKey: 'bag',
    tab: '--ev-bag',
    title: 'Nhãn túi máu HC-0001',
    lines: ['Hồng cầu khối · Nhóm A · Rh D+', '250 ml · Lô L-2612A · HSD 31/12/2026', 'Bảo quản 2–6 °C'],
    fromStep: 'P1-05',
    pending: false
  },
  {
    id: 'ev-lab',
    source: 'Kết quả xét nghiệm',
    sourceKey: 'lab',
    tab: '--ev-lab',
    title: 'Test nhóm máu tại giường',
    lines: ['Anti-A (+ ngưng kết)', 'Anti-B (−) · Control (−)', 'Kết luận: nhóm A'],
    fromStep: 'P1-07',
    pending: false
  },
  {
    id: 'ev-crossmatch',
    source: 'Kết quả xét nghiệm',
    sourceKey: 'lab',
    tab: '--ev-lab',
    title: 'Phản ứng chéo tại giường',
    lines: ['Hòa hợp', 'Giả định [ĐX] – chưa có ảnh; gộp vào bước 8 theo R8d'],
    fromStep: 'P1-08',
    pending: true,
    pendingLabel: 'CHỜ DUYỆT – [ĐX]'
  }
];

const fiveRights = {
  title: 'Phiếu đối chiếu “5 đúng”',
  note: 'Dòng 1 “Đúng người bệnh” theo rubric Q1 (25/12/2026). 4 dòng còn lại giữ đề xuất QuyTrinh v0.3 §2.6 [ĐX] – R7 chốt giữ giả định; vẫn gắn chip [CHỜ DUYỆT] tới khi chuyên gia duyệt.',
  minEvidencePerRow: 2,
  minDistinctSources: 2,
  crossMatchNote: 'Phản ứng chéo tại giường: hòa hợp (giả định [ĐX]) — gộp vào bước 8 theo R8d, không còn nhánh/bước riêng. Chưa có ảnh → chip CHỜ DUYỆT.',
  rows: [
    {
      id: 'FR1',
      order: 1,
      label: 'Đúng người bệnh',
      approved: true,
      pendingApproval: false,
      meaning:
        'Hỏi trực tiếp người bệnh họ tên, năm sinh, địa chỉ, nghề nghiệp [bắt buộc]; đối chiếu vòng đeo tay (họ tên, ngày tháng năm sinh, giới tính, số ID); khớp hồ sơ & phiếu truyền máu.',
      evidenceIds: ['ev-patient', 'ev-wristband', 'ev-chart', 'ev-sheet']
    },
    {
      id: 'FR2',
      order: 2,
      label: 'Đúng chế phẩm máu',
      approved: false,
      pendingApproval: true,
      meaning: 'Đúng loại chế phẩm, đúng túi máu theo y lệnh và phiếu truyền máu: mã túi, loại chế phẩm, nhóm máu ABO/Rh, hạn dùng.',
      evidenceIds: ['ev-sheet', 'ev-order', 'ev-bag', 'ev-lab', 'ev-crossmatch']
    },
    {
      id: 'FR3',
      order: 3,
      label: 'Đúng thể tích / đơn vị',
      approved: false,
      pendingApproval: true,
      meaning: 'Đúng số đơn vị/thể tích máu theo y lệnh (250 ml).',
      evidenceIds: ['ev-order', 'ev-bag', 'ev-sheet']
    },
    {
      id: 'FR4',
      order: 4,
      label: 'Đúng đường truyền',
      approved: false,
      pendingApproval: true,
      meaning: 'Truyền qua đường tĩnh mạch theo y lệnh.',
      evidenceIds: ['ev-order', 'ev-sheet']
    },
    {
      id: 'FR5',
      order: 5,
      label: 'Đúng thời gian & theo dõi',
      approved: false,
      pendingApproval: true,
      meaning: 'Đúng thời điểm bắt đầu (09:00); đủ thời gian theo dõi 15 phút đầu; tốc độ 20 giọt/phút theo y lệnh.',
      evidenceIds: ['ev-order', 'ev-sheet', 'ev-bag']
    }
  ]
};

// ---------------------------------------------------------------------------
// 4. Danh mục cờ (Y = vàng, R = đỏ)
// ---------------------------------------------------------------------------
const flagCatalog = [
  {
    id: 'Y01',
    kind: 'yellow',
    stepId: 'P1-01',
    short: 'Chưa vệ sinh tay trước khi giao tiếp',
    message: 'Không rửa tay trước khi giao tiếp với bệnh nhân.',
    fixHint: 'Rửa tay rồi mới giao tiếp với người bệnh.'
  },
  {
    id: 'Y02',
    kind: 'yellow',
    stepId: 'P1-02',
    short: 'Thiếu thông báo/giải thích (AIDET D/E)',
    message: 'Không thông báo việc sắp làm, giải thích (thiếu D và/hoặc E trong AIDET).',
    fixHint: 'Nói bổ sung phần thời gian (D) và giải thích (E).'
  },
  {
    id: 'Y03',
    kind: 'yellow',
    stepId: 'P1-03',
    short: 'Chỉ hỏi tuổi, chấp nhận tuổi âm 44',
    message: 'Chỉ hỏi tuổi và chấp nhận tuổi âm (44) làm thông tin xác định — dễ nhầm năm sinh âm/dương lịch.',
    fixHint: 'Hỏi lại năm sinh (1984) hoặc tuổi dương lịch (42).'
  },
  {
    id: 'Y04',
    kind: 'yellow',
    stepId: 'P1-06',
    short: 'Thiếu thông tin ghi lên túi máu',
    message: 'Không ghi đủ thông tin lên túi máu (họ tên + năm sinh, giờ truyền, số giọt, tên điều dưỡng).',
    fixHint: 'Ghi đủ 4 trường lên nhãn túi máu.'
  },
  {
    id: 'R01',
    kind: 'red',
    stepId: 'P1-03',
    short: 'Xác định sai người bệnh',
    message: 'Xác định sai người bệnh (chọn Trịnh Văn C theo câu dẫn dắt thay vì Trịnh Văn B – 1984).'
  },
  {
    id: 'R02',
    kind: 'red',
    stepId: 'P1-03',
    short: 'Không hỏi trực tiếp người bệnh',
    message: 'Xác định sai thông tin người bệnh: không hỏi người bệnh mà chỉ xem vòng đeo tay / hỏi người nhà.'
  },
  {
    id: 'R03',
    kind: 'red',
    stepId: 'P1-04',
    short: 'Không kiểm tra phiếu truyền máu',
    message: 'Không kiểm tra phiếu truyền máu.'
  },
  {
    id: 'R04',
    kind: 'red',
    stepId: 'P1-04',
    short: 'Không kiểm tra tính đúng sai của y lệnh',
    message: 'Không kiểm tra tính đúng sai của y lệnh.'
  },
  {
    id: 'R05',
    kind: 'red',
    stepId: 'P1-05',
    short: 'Không kiểm tra lại thông tin túi máu',
    message: 'Không kiểm tra lại thông tin túi máu (mã đơn vị, nhóm máu, hạn dùng).'
  },
  {
    id: 'R06',
    kind: 'red',
    stepId: 'P1-05',
    short: 'Không kiểm tra chất lượng túi máu',
    message: 'Không kiểm tra chất lượng túi máu (thủng, vón cục, đổi màu bất thường).'
  },
  {
    id: 'R07',
    kind: 'red',
    stepId: 'P1-07',
    short: 'Chọn sai kết quả test nhóm máu',
    message: 'Chọn sai kết quả test nhóm máu (trắc nghiệm 4 đáp án A/B/AB/O).'
  }
];

// ---------------------------------------------------------------------------
// 5. Scoring – cơ chế cờ (R6)
// ---------------------------------------------------------------------------
const scoring = {
  mode: 'flags',
  pointModel: 'max-minus-flags',
  pointPerItemDefault: 1,
  passThreshold: 0.8,
  maxPointsP1: p1Items.reduce((sum, it) => sum + it.points, 0),
  yellowFlag: {
    deduction: 1,
    unfixedDeduction: 1,
    retryChances: 1,
    ifFixed: 'convert-to-deduction-and-remove-flag',
    ifNotFixed: 'keep-until-end-and-deduct'
  },
  redFlag: {
    deduction: 0,
    retryChances: 0,
    warning: 'specific-error-before-continue',
    endRule: 'any-red-flag => ROT'
  },
  statuses: ['DAT', 'ROT'],
  statusRules: {
    ROT: 'Có ≥ 1 cờ đỏ HOẶC tỉ lệ điểm < 0.8',
    DAT: 'Không có cờ đỏ VÀ tỉ lệ điểm ≥ 0.8'
  },
  scoreFormula: 'score = max(0, maxPoints − Σ cờ vàng − khoản trừ khác); ratio = score / maxPoints',
  notes: [
    'Cờ vàng: đã sửa → bỏ cờ, ghi −1 điểm; chưa sửa → giữ cờ, cuối màn vẫn −1 điểm/cờ.',
    'Cờ đỏ: cảnh báo nêu lỗi cụ thể, không trừ điểm, không có cơ hội sửa, cuối màn có ≥1 cờ đỏ → RỚT.',
    'Thời điểm chốt điểm & xếp loại: cuối màn (Chặng 5 – Kết quả). Trong lượt chỉ hiện điểm tạm + bộ đếm cờ.',
    'Số liệu (1 điểm/mục, −1/cờ vàng, 80%, Chặng 1 = 8 điểm tạm tính) sẽ cân chỉnh khi chơi M1 — xem NPSim_QuyTac_CoVaChamDiem_v0.1.md §7.'
  ],
  modes: {
    'luyen-tap': 'Hiện cờ + giải thích lỗi cụ thể; có gợi ý; được làm lại Chặng 1.',
    'kiem-tra': 'Sau MVP – ẩn gợi ý, không quay lại checkpoint.'
  },
  placeholder: false,
  tuningPending: true
};

// ---------------------------------------------------------------------------
// 6. Ghép thành v0.3
// ---------------------------------------------------------------------------
const nonP1Items = v02.items.filter((it) => it.phase !== 'P1');
const legacyInteractions = v02.interactions.filter((int) => !String(int.id).startsWith('int-p1'));

const phaseResult = { id: 'P5', name: 'Kết quả', order: 5, kind: 'result' };

const content = {
  schemaVersion: '0.3',
  version: '0.3',
  updatedAt: '2026-12-25',
  status: 'vong-2-da-chot-cho-can-chinh-diem',
  procedureId: v02.procedureId,
  title: v02.title,
  sourceDoc: v02.sourceDoc,
  sourceSpec: [
    'NPSim_NoiDung_ChuDuAn_BoSung_v0.1.md §11–§12 (Gói 1 + vòng 2 R1–R9, 25/12/2026)',
    'NPSim_QuyTac_CoVaChamDiem_v0.1.md (cờ vàng / cờ đỏ)',
    'NPSim_QuyTrinh_TruyenMau_Game_v0.3.md',
    'NPSim_Detail_Content_v0.2.json (nền cho P2–P4)'
  ],
  supersedes: 'NPSim_Content_TruyenMau_v0.2.json',
  disclaimer: 'Nội dung mô phỏng phục vụ học tập · Ca bệnh, tên người, địa danh, túi máu đều hư cấu · Không thay thế thực hành có giám sát.',
  changelog: [
    'Ca bệnh: Lê Thị M. → Trịnh Văn B (nam, 1984, làm ruộng, phòng D.401 giường 3, BN-0003, địa chỉ hư cấu) theo C1–C2 + R1–R4.',
    'Chặng 1: 9 bước nháp → 8 bước chốt (vệ sinh tay, AIDET, định danh, đối chiếu, kiểm tra túi, ghi túi, test nhóm máu, phiếu 5 đúng).',
    'Nhánh B phản ứng chéo: bỏ bước riêng, gộp vào bước 8 (Phiếu 5 đúng) dưới dạng thẻ bằng chứng [ĐX] (R8d).',
    'Test nhóm máu: ảnh thật → card hư cấu assets/lab/dinh-nhom-mau-card.svg; câu hỏi trắc nghiệm 4 đáp án (đúng = Nhóm A; sai → cờ đỏ R07).',
    'Chấm điểm: bỏ critical/penalty trực tiếp → cờ vàng (Y01–Y04) / cờ đỏ (R01–R07), tính điểm cuối màn (R6).',
    'Túi máu: nhóm O → nhóm A (khớp card test); Rh D+ giả định [ĐX]; y lệnh 09:00 · 20 giọt/phút · 250 ml · BS. Lê Minh K; ĐD Ngô Thị D.',
    'P2–P4, tray, vitals, scene, events: giữ nguyên từ v0.2 (chưa đồng bộ ca mới & cờ — làm ở M2–M3).'
  ],
  assumptions: [
    'Chặng 1 đã đủ nội dung theo Gói 1 + vòng 2 (25/12/2026); các giá trị [ĐX] được chủ dự án chấp nhận hoặc mặc định theo R1–R9.',
    '4 dòng 2–5 của “5 đúng” vẫn là đề xuất [ĐX] (chip CHỜ DUYỆT) — R7 giữ giả định, chờ chuyên gia duyệt (Q1/Q2 Gói 3).',
    'Phản ứng chéo tại giường: chưa có ảnh/kết quả thật; dùng kết quả hòa hợp giả định [ĐX], gộp vào bước 8 (cách hiểu “vô 8” – cần xác nhận nhanh).',
    'Nhóm máu Rh D+ là giả định [ĐX] (card chỉ đọc ABO).',
    'Điểm/mục, −1/cờ vàng, ngưỡng 80% và tổng điểm Chặng 1 (8) là tạm tính [ĐX] — cân chỉnh khi chơi thử M1.',
    'P2–P4 (items, interactions, tray, vitals) giữ nguyên từ v0.2, còn dùng placeholder & “bà” cũ — sẽ đồng bộ ở M2–M3.'
  ],
  caseData: caseData,
  phases: [...v02.phases.map((p) => ({ ...p })), phaseResult],
  flow: {
    mode: 'mot-luot',
    description: 'Một lượt gồm 4 chặng chơi (P1 → P2 → P3 → P4) rồi Chặng 5 – Kết quả (tính điểm theo cờ vàng, cờ đỏ; xếp loại ĐẠT / RỚT).',
    scope: 'MVP: 4 chặng + Kết quả (khối Truyền máu). M1 hiện thực P1; P2–P4 làm ở M2–M3.',
    scoringRule: 'Cờ vàng = −1 điểm/cờ (sửa được 1 lần; đã sửa → bỏ cờ + ghi −1; chưa sửa → giữ cờ + cuối màn −1). Cờ đỏ = 0 điểm trừ, cảnh báo lỗi cụ thể, cuối màn ≥1 cờ đỏ → RỚT. Tỉ lệ < 80% → RỚT.',
    endOfLevel: 'Chặng 5 – Kết quả',
    reuseBaselineAtStep: { step: 'T02', from: 'P2', mode: 'confirm-baseline' },
    trayConsequence: 'Thiếu dụng cụ trong mâm → bước tương ứng bị chặn và báo “Thiếu dụng cụ: …”; người chơi quay lại Chặng 3 để lấy.'
  },
  scene: v02.scene,
  items: [...p1Items, ...nonP1Items],
  challenge1: {
    phaseId: 'P1',
    title: 'Chặng 1 · Nhận định & xác định đúng người bệnh',
    subtitle: 'Vòng ADPIE thu nhỏ – bước Nhận định: định danh, đối chiếu, kiểm tra túi máu, đọc kết quả test & Phiếu “5 đúng”.',
    briefing: {
      heading: 'Chặng 1 – Xác định đúng người bệnh',
      intro:
        'Bạn là điều dưỡng thực hiện truyền máu cho ông Trịnh Văn B (nam, 1984, phòng D.401). Người bệnh tỉnh táo, có con là Trịnh Thị C đi cùng. Hãy làm đủ 8 bước của Chặng 1 — mọi lỗi được ghi bằng cờ vàng hoặc cờ đỏ, cuối màn mới tính điểm.',
      facts: [
        { label: 'Người bệnh', value: 'Trịnh Văn B · Nam · 1984' },
        { label: 'Phòng / giường', value: 'D.401 / giường 3 · BN-0003' },
        { label: 'Lí do vào viện', value: 'Nôn ra máu → xuất huyết tiêu hóa' },
        { label: 'Y lệnh', value: 'Hồng cầu khối nhóm A · 250 ml · 09:00 · 20 giọt/phút' },
        { label: 'Điều dưỡng thực hiện', value: 'Ngô Thị D (hư cấu)' }
      ],
      flagsIntro: '🟡 Cờ vàng: lỗi trừ điểm – được sửa 1 lần; mỗi cờ = −1 điểm. 🔴 Cờ đỏ: lỗi điểm liệt – không trừ điểm nhưng cuối màn RỚT.',
      startCta: 'Bắt đầu Chặng 1'
    },
    steps: steps,
    evidence: evidence,
    fiveRights: fiveRights,
    summary: {
      title: 'Kết quả tạm tính – Chặng 1',
      provisionalNote: 'Điểm và xếp loại dưới đây là TẠM TÍNH cho riêng Chặng 1 (8 điểm) theo tham số [ĐX]; kết quả chính thức tính ở Chặng 5 sau khi chơi đủ 4 chặng.',
      passLabel: 'ĐẠT (tạm tính)',
      failLabel: 'RỚT (tạm tính)',
      nextNote: 'Chặng 2 – Sinh hiệu, Chặng 3 – Soạn mâm, Chặng 4 – Kỹ thuật & Chặng 5 – Kết quả sẽ mở ở M2–M3.'
    }
  },
  tray: v02.tray,
  vitals: v02.vitals,
  events: v02.events,
  eventsNote: v02.eventsNote,
  scoring: scoring,
  flagCatalog: flagCatalog,
  interactions: legacyInteractions,
  legacyNote: {
    interactions: 'Chỉ còn interactions của P2–P4 (v0.2). P1 dùng challenge1.steps; P2–P4 sẽ được viết lại khi làm M2–M3.',
    p2p4Items: 'Items P2–P4 còn trường critical/points theo mô hình cũ; sẽ chuyển sang cờ (đỏ/vàng) ở phiên bản sau.'
  },
  openItems: [
    {
      id: 'TUNE-1',
      topic: 'Cân chỉnh điểm (R6)',
      question: 'Điểm mỗi mục (đang 1), cờ vàng chưa sửa có nặng hơn đã sửa không (đang bằng −1), mốc 80%, tổng điểm Chặng 1 = 8 tạm tính',
      status: 'cho-ban-khi-choi-thu-M1',
      ref: 'NPSim_QuyTac_CoVaChamDiem_v0.1.md §7'
    },
    {
      id: 'TUNE-2',
      topic: 'Nghĩa “gộp chung phản ứng chéo vô 8” (R8d)',
      question: 'Hiểu [ĐX] là gộp vào bước 8 – Phiếu “5 đúng” (thẻ bằng chứng). Nếu ý là gộp vào bước 7 – Đọc kết quả test thì chuyển thẻ.',
      status: 'xac-nhan-nhanh'
    },
    {
      id: 'TUNE-3',
      topic: 'Bỏ trạng thái CHƯA ĐẠT?',
      question: 'Luật mới: <80% = RỚT; chỉ còn ĐẠT / RỚT',
      status: 'xac-nhan-nhanh'
    },
    {
      id: 'GÓI-2-C8',
      topic: 'Sinh hiệu baseline + ngưỡng (C8)',
      question: 'Chặng 2 cần sinh hiệu baseline + ngưỡng bình thường/bất thường',
      status: 'cho-goi-2'
    },
    {
      id: 'GÓI-3-Q2',
      topic: 'Danh mục điểm liệt cuối cùng (Q2)',
      question: 'Chốt cùng 4 dòng “5 đúng” còn lại (R7)',
      status: 'cho-goi-3'
    }
  ]
};

const outPath = path.join(root, 'data', 'NPSim_Content_TruyenMau_v0.3.json');
fs.writeFileSync(outPath, JSON.stringify(content, null, 2) + '\n', 'utf8');
console.log('Wrote', outPath);
console.log('items:', content.items.length, '(P1:', p1Items.length + ')');
console.log('interactions:', content.interactions.length);
console.log('flagCatalog:', flagCatalog.length, '| maxPointsP1:', scoring.maxPointsP1);
