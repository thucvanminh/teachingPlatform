/**
 * DỮ LIỆU BÀI GIẢNG TỔNG HỢP NGỮ PHÁP UNIT 4–5 & TỪ VỰNG UNIT 4 (08/12/2026)
 * Tiếng Anh 11 Global Success — Bạn Thái (Mục tiêu 8.5+)
 * Hướng dẫn: Thầy Thức
 * Nguồn chuẩn: SGK Tiếng Anh 11 Global Success (Trang 44–45, 54–55, Glossary 126–127)
 */

const LECTURE_DATA = {
  title: "Tổng Hợp Ngữ Pháp Unit 4–5 & 30 Từ Vựng Cốt Lõi Unit 4",
  subject: "Tiếng Anh 11 (Global Success - Unit 4 & Unit 5 Review)",
  teacher: "Thầy Thức",

  vocabList: [
    // NHÓM 1: HỢP TÁC KHU VỰC & CỘNG ĐỒNG ASEAN (10 từ)
    { id: 1, unit: 1, unitName: "Nhóm 1: Cộng Đồng & Quan Hệ ASEAN", word: "community", ipa: "/kəˈmjuːnəti/", pos: "noun", meaning: "cộng đồng", collocation: "ASEAN community / local community", example: "Young people want to build a strong ASEAN community.", exampleVi: "Giới trẻ muốn xây dựng một cộng đồng ASEAN vững mạnh." },
    { id: 2, unit: 1, unitName: "Nhóm 1: Cộng Đồng & Quan Hệ ASEAN", word: "region", ipa: "/ˈriːdʒən/", pos: "noun", meaning: "vùng, khu vực", collocation: "in the region / Southeast Asian region", example: "Viet Nam plays an active role in the region.", exampleVi: "Việt Nam đóng vai trò tích cực trong khu vực." },
    { id: 3, unit: 1, unitName: "Nhóm 1: Cộng Đồng & Quan Hệ ASEAN", word: "relation", ipa: "/rɪˈleɪʃn/", pos: "noun", meaning: "mối quan hệ", collocation: "strengthen relations / friendly relations", example: "The two countries want to build good relations.", exampleVi: "Hai quốc gia muốn xây dựng mối quan hệ tốt đẹp." },
    { id: 4, unit: 1, unitName: "Nhóm 1: Cộng Đồng & Quan Hệ ASEAN", word: "development", ipa: "/dɪˈveləpmənt/", pos: "noun", meaning: "sự phát triển", collocation: "economic development / rapid development", example: "Education is very important for the development of a country.", exampleVi: "Giáo dục rất quan trọng cho sự phát triển của một đất nước." },
    { id: 5, unit: 1, unitName: "Nhóm 1: Cộng Đồng & Quan Hệ ASEAN", word: "politics", ipa: "/ˈpɒlətɪks/", pos: "noun", meaning: "chính trị", collocation: "international politics / discuss politics", example: "My brother likes reading news about world politics.", exampleVi: "Anh trai tôi thích đọc tin tức về chính trị thế giới." },
    { id: 6, unit: 1, unitName: "Nhóm 1: Cộng Đồng & Quan Hệ ASEAN", word: "issue", ipa: "/ˈɪʃuː/", pos: "noun", meaning: "vấn đề", collocation: "current issues / social issues", example: "The students talked about environmental issues in class.", exampleVi: "Các học sinh đã thảo luận về các vấn đề môi trường trong lớp." },
    { id: 7, unit: 1, unitName: "Nhóm 1: Cộng Đồng & Quan Hệ ASEAN", word: "current", ipa: "/ˈkʌrənt/", pos: "adjective", meaning: "hiện tại, đương đại", collocation: "current issues / current situation", example: "We need to know about current events in the world.", exampleVi: "Chúng ta cần biết về các sự kiện hiện tại trên thế giới." },
    { id: 8, unit: 1, unitName: "Nhóm 1: Cộng Đồng & Quan Hệ ASEAN", word: "promote", ipa: "/prəˈməʊt/", pos: "verb", meaning: "thúc đẩy, quảng bá", collocation: "promote peace / promote cultural exchange", example: "This festival helps promote peace and friendship.", exampleVi: "Lễ hội này giúp thúc đẩy hòa bình và tình hữu nghị." },
    { id: 9, unit: 1, unitName: "Nhóm 1: Cộng Đồng & Quan Hệ ASEAN", word: "strengthen", ipa: "/ˈstreŋkθn/", pos: "verb", meaning: "tăng cường, củng cố", collocation: "strengthen relations / strengthen ties", example: "Sports events help strengthen friendship between countries.", exampleVi: "Các sự kiện thể thao giúp củng cố tình hữu nghị giữa các nước." },
    { id: 10, unit: 1, unitName: "Nhóm 1: Cộng Đồng & Quan Hệ ASEAN", word: "support", ipa: "/səˈpɔːt/", pos: "verb", meaning: "hỗ trợ, ủng hộ", collocation: "support a programme / support each other", example: "My parents always support my decision to study abroad.", exampleVi: "Bố mẹ luôn ủng hộ quyết định đi du học của tôi." },

    // NHÓM 2: HOẠT ĐỘNG THANH NIÊN & ĐẠI DIỆN (10 từ)
    { id: 11, unit: 2, unitName: "Nhóm 2: Thanh Niên & Chương Trình ASEAN", word: "youth", ipa: "/juːθ/", pos: "noun", meaning: "tuổi trẻ, thanh niên", collocation: "youth programme / ASEAN youth", example: "Many young people joined the ASEAN youth camp this summer.", exampleVi: "Nhiều bạn trẻ đã tham gia trại thanh niên ASEAN mùa hè này." },
    { id: 12, unit: 2, unitName: "Nhóm 2: Thanh Niên & Chương Trình ASEAN", word: "apply (for)", ipa: "/əˈplaɪ fɔː/", pos: "verb", meaning: "nộp đơn xin, ứng cử", collocation: "apply for a scholarship / apply for a job", example: "She plans to apply for an ASEAN scholarship next year.", exampleVi: "Cô ấy dự định nộp đơn xin học bổng ASEAN vào năm tới." },
    { id: 13, unit: 2, unitName: "Nhóm 2: Thanh Niên & Chương Trình ASEAN", word: "qualify", ipa: "/ˈkwɒlɪfaɪ/", pos: "verb", meaning: "đủ tiêu chuẩn, đủ khả năng", collocation: "qualify for a programme", example: "You need good English skills to qualify for this trip.", exampleVi: "Bạn cần kỹ năng tiếng Anh tốt để đủ tiêu chuẩn cho chuyến đi này." },
    { id: 14, unit: 2, unitName: "Nhóm 2: Thanh Niên & Chương Trình ASEAN", word: "take part (in)", ipa: "/ˌteɪk ˈpɑːt ɪn/", pos: "phr. v.", meaning: "tham gia vào", collocation: "take part in activities / discussions", example: "All students can take part in the school music club.", exampleVi: "Mọi học sinh đều có thể tham gia câu lạc bộ âm nhạc của trường." },
    { id: 15, unit: 2, unitName: "Nhóm 2: Thanh Niên & Chương Trình ASEAN", word: "participant", ipa: "/pɑːˈtɪsɪpənt/", pos: "noun", meaning: "người tham gia", collocation: "active participant / workshop participants", example: "Every participant received a nice certificate after the camp.", exampleVi: "Mỗi người tham gia đều nhận được giấy chứng nhận đẹp sau trại hè." },
    { id: 16, unit: 2, unitName: "Nhóm 2: Thanh Niên & Chương Trình ASEAN", word: "volunteer", ipa: "/ˌvɒlənˈtɪə/", pos: "v / n", meaning: "tình nguyện; tình nguyện viên", collocation: "volunteer to help / young volunteer", example: "He works as a volunteer at the local library every Sunday.", exampleVi: "Anh ấy làm tình nguyện viên tại thư viện địa phương mỗi Chủ nhật." },
    { id: 17, unit: 2, unitName: "Nhóm 2: Thanh Niên & Chương Trình ASEAN", word: "represent", ipa: "/ˌreprɪˈzent/", pos: "verb", meaning: "đại diện, tượng trưng", collocation: "represent a country / represent youth", example: "Lan was chosen to represent her school in the English contest.", exampleVi: "Lan được chọn đại diện cho trường mình trong cuộc thi tiếng Anh." },
    { id: 18, unit: 2, unitName: "Nhóm 2: Thanh Niên & Chương Trình ASEAN", word: "representative", ipa: "/ˌreprɪˈzentətɪv/", pos: "noun", meaning: "người đại diện", collocation: "student representative / female representative", example: "Each class sends one representative to the school meeting.", exampleVi: "Mỗi lớp cử một người đại diện đến cuộc họp của trường." },
    { id: 19, unit: 2, unitName: "Nhóm 2: Thanh Niên & Chương Trình ASEAN", word: "leadership skills", ipa: "/ˈliːdəʃɪp skɪlz/", pos: "n. phr.", meaning: "kĩ năng lãnh đạo", collocation: "develop leadership skills", example: "Group projects help students develop good leadership skills.", exampleVi: "Các dự án nhóm giúp học sinh phát triển kỹ năng lãnh đạo tốt." },
    { id: 20, unit: 2, unitName: "Nhóm 2: Thanh Niên & Chương Trình ASEAN", word: "scholarship", ipa: "/ˈskɒləʃɪp/", pos: "noun", meaning: "học bổng", collocation: "win a scholarship / ASEAN scholarship", example: "Nam studied very hard and won a scholarship to Singapore.", exampleVi: "Nam học rất chăm chỉ và giành được học bổng đi Singapore." },

    // NHÓM 3: GIAO LƯU VĂN HOÁ & ĐỀ XUẤT (10 từ)
    { id: 21, unit: 3, unitName: "Nhóm 3: Văn Hoá, Đóng Góp & Đề Xuất", word: "cultural exchange", ipa: "/ˈkʌltʃərəl ɪksˈtʃeɪndʒ/", pos: "n. phr.", meaning: "sự trao đổi / giao lưu văn hoá", collocation: "cultural exchange programme", example: "A cultural exchange helps us learn about other traditions.", exampleVi: "Giao lưu văn hóa giúp chúng ta tìm hiểu về các truyền thống khác." },
    { id: 22, unit: 3, unitName: "Nhóm 3: Văn Hoá, Đóng Góp & Đề Xuất", word: "eye-opening", ipa: "/ˈaɪ əʊpənɪŋ/", pos: "adjective", meaning: "mở mang tầm mắt", collocation: "eye-opening experience", example: "Visiting Thailand for the first time was an eye-opening trip.", exampleVi: "Lần đầu đến thăm Thái Lan là một chuyến đi mở mang tầm mắt." },
    { id: 23, unit: 3, unitName: "Nhóm 3: Văn Hoá, Đóng Góp & Đề Xuất", word: "celebration", ipa: "/ˌselɪˈbreɪʃn/", pos: "noun", meaning: "lễ kỉ niệm, sự tổ chức ăn mừng", collocation: "New Year celebration / hold a celebration", example: "There will be a big celebration for ASEAN Day at our school.", exampleVi: "Sẽ có một lễ kỷ niệm lớn cho Ngày ASEAN tại trường chúng tôi." },
    { id: 24, unit: 3, unitName: "Nhóm 3: Văn Hoá, Đóng Góp & Đề Xuất", word: "honour", ipa: "/ˈɒnə/", pos: "verb", meaning: "thể hiện sự kính trọng, tôn vinh", collocation: "honour ancestors / honour heroes", example: "People hold this festival to honour their ancestors.", exampleVi: "Người dân tổ chức lễ hội này để tôn vinh tổ tiên của họ." },
    { id: 25, unit: 3, unitName: "Nhóm 3: Văn Hoá, Đóng Góp & Đề Xuất", word: "compliment", ipa: "/ˈkɒmplɪmənt/", pos: "noun", meaning: "lời khen", collocation: "pay a compliment / give a compliment", example: "The teacher gave Mai a nice compliment on her speech.", exampleVi: "Cô giáo đã dành cho Mai một lời khen hay về bài phát biểu." },
    { id: 26, unit: 3, unitName: "Nhóm 3: Văn Hoá, Đóng Góp & Đề Xuất", word: "contribution", ipa: "/ˌkɒntrɪˈbjuːʃn/", pos: "noun", meaning: "sự đóng góp, cống hiến", collocation: "make a contribution to sth", example: "Viet Nam has made a major contribution to regional peace.", exampleVi: "Việt Nam đã có đóng góp to lớn cho hòa bình khu vực." },
    { id: 27, unit: 3, unitName: "Nhóm 3: Văn Hoá, Đóng Góp & Đề Xuất", word: "propose", ipa: "/prəˈpəʊz/", pos: "verb", meaning: "đề xuất", collocation: "propose a plan / propose an idea", example: "We want to propose a new idea for the school festival.", exampleVi: "Chúng tôi muốn đề xuất một ý tưởng mới cho lễ hội trường." },
    { id: 28, unit: 3, unitName: "Nhóm 3: Văn Hoá, Đóng Góp & Đề Xuất", word: "proposal", ipa: "/prəˈpəʊzl/", pos: "noun", meaning: "lời / bản đề xuất", collocation: "write a proposal / accept a proposal", example: "The principal liked our proposal for an ASEAN Culture Day.", exampleVi: "Thầy hiệu trưởng thích bản đề xuất Ngày Văn hóa ASEAN của chúng tôi." },
    { id: 29, unit: 3, unitName: "Nhóm 3: Văn Hoá, Đóng Góp & Đề Xuất", word: "live-stream", ipa: "/ˈlaɪv striːm/", pos: "verb", meaning: "phát sóng trực tuyến", collocation: "live-stream an event / talk show", example: "The school will live-stream the final match on its webpage.", exampleVi: "Nhà trường sẽ phát sóng trực tuyến trận chung kết trên trang web." },
    { id: 30, unit: 3, unitName: "Nhóm 3: Văn Hoá, Đóng Góp & Đề Xuất", word: "awareness", ipa: "/əˈweənəs/", pos: "noun", meaning: "nhận thức, sự hiểu biết", collocation: "raise awareness of sth", example: "The poster aims to raise awareness of ASEAN cultures.", exampleVi: "Tấm áp phích nhằm nâng cao nhận thức về các nền văn hóa ASEAN." }
  ],

  grammarModules: [
    {
      id: "gram1",
      title: "1. UNIT 4 — Danh Động Từ (Gerunds: Chủ Ngữ, Bổ Ngữ & Tân Ngữ)",
      focus: "V-ing làm S (chia số ít) | sau BE | sau Động từ (enjoy, mind, suggest, involve) | sau Giới từ",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#1d4ed8;">📌 BẢN CHẤT CỦA GERUND (V-ing):</strong><br>
            Danh động từ có hình thức là <code>V-ing</code> nhưng đóng vai trò như một <strong>DANH TỪ</strong> trong câu. Có 4 vị trí chuẩn SGK Unit 4:
          </div>
          <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong>1. Làm Chủ ngữ (Subject) — Động từ chính LUÔN chia SỐ ÍT:</strong><br>
            • <code>V-ing (+ O) + V (số ít)</code><br>
            • <em>VD1:</em> <strong>[Travelling around ASEAN] (S)</strong> <strong>helps (V)</strong> <strong>us (O)</strong> learn new cultures.<br>
            • <em>VD2 (Chuyển đổi SGK):</em> It is convenient to apply online. ➔ <strong>Applying online (S)</strong> <strong>is (V)</strong> convenient.<br><br>
            <strong>2. Làm Bổ ngữ sau động từ BE (Complement):</strong><br>
            • <code>S + be + V-ing</code><br>
            • <em>VD:</em> <strong>Her dream job (S)</strong> <strong>is (V)</strong> <strong>teaching English (C)</strong>. <em>(Công việc mơ ước của cô ấy là dạy tiếng Anh.)</em><br><br>
            <strong>3. Làm Tân ngữ sau nhóm động từ đặc biệt:</strong><br>
            • <code>enjoy, like, love, hate, mind, involve, suggest, avoid, finish, practise, keep, consider, admit, deny, recommend + V-ing</code><br>
            • <em>VD:</em> <strong>My father's work (S)</strong> <strong>involves (V)</strong> <strong>travelling around the region (O)</strong>.<br><br>
            <strong>4. Làm Tân ngữ sau TẤT CẢ các giới từ (in, on, at, for, of, about, without, by, before, after...):</strong><br>
            • <em>VD:</em> <strong>They (S)</strong> <strong>succeeded in (V+prep)</strong> <strong>starting a youth programme (O)</strong>.
          </div>
          <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:12px; padding:12px;">
            <strong>💡 Mẹo nhớ nhanh:</strong> Sau giới từ luôn là <code>V-ing</code>! Dạng phủ định đặt <strong>not</strong> ngay trước V-ing: <code>He apologised for <strong>not attending</strong> the meeting.</code>
          </div>
        </div>
      `,
      drills: [
        { id: "g1_1", question: "______ for an ASEAN scholarship online is very convenient for students.", options: ["A. Apply", "B. Applying", "C. Applied", "D. Applies"], correct: 1, explanation: "Cần một Danh động từ (Gerund) làm Chủ ngữ của câu (trước động từ số ít 'is') ➔ chọn 'Applying'." },
        { id: "g1_2", question: "My uncle's new job involves ______ to different countries in the region.", options: ["A. travel", "B. to travel", "C. travelling", "D. travelled"], correct: 2, explanation: "Cấu trúc chuẩn SGK Unit 4: involve + V-ing (bao gồm việc làm gì) ➔ chọn 'travelling'." },
        { id: "g1_3", question: "Our class succeeded in ______ a great cultural exchange event last month.", options: ["A. organise", "B. to organise", "C. organised", "D. organising"], correct: 3, explanation: "Sau giới từ 'in' (succeed in) bắt buộc dùng Danh động từ V-ing ➔ chọn 'organising'." }
      ]
    },
    {
      id: "gram2",
      title: "2. UNIT 4 (8.5+) — Bẫy Thi Gerund: Cụm 'TO + V-ing' & Gerund vs To-V",
      focus: "look forward to V-ing | contribute to V-ing | remember/forget/stop/try + V-ing vs to-V",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#b91c1c;">🚨 BẪY #1: Những cụm có chữ "TO" nhưng "TO" là GIỚI TỪ ➔ Bắt buộc + V-ing!</strong><br>
            • <code>look forward to + V-ing</code> (mong đợi) — <em>I look forward to <strong>meeting</strong> the youth representatives.</em><br>
            • <code>contribute to + V-ing</code> (đóng góp vào) — <em>This club contributes to <strong>strengthening</strong> relations.</em><br>
            • <code>be used to / get used to + V-ing</code> (quen với việc gì)<br>
            • <code>object to + V-ing</code> (phản đối) &nbsp;|&nbsp; <code>be committed / dedicated to + V-ing</code> (tận tâm với)
          </div>
          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:14px;">
            <strong style="color:#15803d;">⚖️ BẪY #2: Động từ đổi nghĩa giữa V-ing và To-V:</strong><br>
            • <strong>remember / forget + V-ing:</strong> nhớ/quên việc <em>ĐÃ làm</em> (quá khứ) &nbsp;↔&nbsp; <strong>+ to-V:</strong> nhớ/quên <em>PHẢI làm</em> (nhiệm vụ).<br>
            • <strong>stop + V-ing:</strong> dừng hẳn việc đang làm &nbsp;↔&nbsp; <strong>+ to-V:</strong> dừng lại <em>để</em> làm việc khác.<br>
            • <strong>try + V-ing:</strong> thử làm gì xem kết quả &nbsp;↔&nbsp; <strong>+ to-V:</strong> cố gắng, nỗ lực làm gì.<br>
            • <em>VD:</em> Maria will never forget <strong>joining</strong> the ASEAN camp last year. <em>(Nhớ mãi việc ĐÃ tham gia).</em>
          </div>
        </div>
      `,
      drills: [
        { id: "g2_1", question: "All participants are looking forward to ______ traditional food at the festival.", options: ["A. try", "B. trying", "C. tried", "D. tries"], correct: 1, explanation: "Cấu trúc bẫy kinh điển: 'look forward to' + V-ing ('to' là giới từ) ➔ chọn 'trying'." },
        { id: "g2_2", question: "She will never forget ______ her country at the ASEAN Youth Summit in 2024.", options: ["A. represent", "B. to represent", "C. representing", "D. represented"], correct: 2, explanation: "Việc đại diện đã xảy ra trong quá khứ (in 2024) ➔ forget + V-ing (quên việc đã làm) ➔ 'representing'." },
        { id: "g2_3", question: "He apologised for ______ the proposal before the deadline.", options: ["A. not sending", "B. not to send", "C. don't send", "D. didn't send"], correct: 0, explanation: "Dạng phủ định của Gerund sau giới từ 'for' là: not + V-ing ➔ 'not sending'." }
      ]
    },
    {
      id: "gram3",
      title: "3. UNIT 5 — Mệnh Đề Phân Từ Hiện Tại (V-ing) & Quá Khứ (V3/ed)",
      focus: "Quy tắc CÙNG CHỦ NGỮ | V-ing (Chủ động: lý do, đồng thời) | V3/ed (Bị động: lý do, điều kiện)",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#1d4ed8;">📌 1. PRESENT PARTICIPLE CLAUSE (Mệnh đề phân từ hiện tại — V-ing — CHỦ ĐỘNG):</strong><br>
            Dùng khi chủ ngữ mệnh đề chính <strong>TỰ THỰC HIỆN</strong> hành động:<br>
            • <strong>Chỉ nguyên nhân (Reason):</strong> <code>V-ing ..., S + V</code><br>
            <em>VD:</em> <strong>Trapping</strong> too much heat, <strong>greenhouse gases (S)</strong> stop it from escaping. <em>(= Because greenhouse gases trap...)</em><br>
            • <strong>Chỉ 2 hành động đồng thời (Simultaneous actions):</strong><br>
            <em>VD:</em> <strong>Walking</strong> on the beach, <strong>they (S)</strong> picked up plastic waste. <em>(= While they were walking...)</em>
          </div>
          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#15803d;">📌 2. PAST PARTICIPLE CLAUSE (Mệnh đề phân từ quá khứ — V3/ed — BỊ ĐỘNG):</strong><br>
            Dùng khi chủ ngữ mệnh đề chính <strong>BỊ TÁC ĐỘNG</strong> (hoặc mang nghĩa tính từ bị động):<br>
            • <strong>Chỉ nguyên nhân (Reason — bị động):</strong> <code>V3/ed ..., S + V</code><br>
            <em>VD:</em> <strong>Worried</strong> about climate change, <strong>many young people (S)</strong> joined the green club.<br>
            • <strong>Chỉ điều kiện (Condition — thay cho If + S + be + V3/ed):</strong><br>
            <em>VD:</em> <strong>Burnt</strong> for energy, <strong>fossil fuels (S)</strong> release carbon dioxide. <em>(= If fossil fuels are burnt...)</em>
          </div>
          <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:12px;">
            <strong>💡 Phủ định mệnh đề phân từ:</strong> Đặt <strong>Not</strong> lên đầu: <code><strong>Not kept</strong> cool in hot weather, farm animals can suffer from heat stress.</code>
          </div>
        </div>
      `,
      drills: [
        { id: "g3_1", question: "______ for energy, fossil fuels like coal and oil release a lot of CO2.", options: ["A. Burning", "B. Burnt", "C. Burn", "D. To burn"], correct: 1, explanation: "Chủ ngữ 'fossil fuels' (nhiên liệu hóa thạch) BỊ đốt để tạo năng lượng (bị động + điều kiện: If they are burnt) ➔ chọn 'Burnt'." },
        { id: "g3_2", question: "______ along the river bank, the volunteers collected many plastic bottles.", options: ["A. Walked", "B. Walk", "C. Walking", "D. Were walking"], correct: 2, explanation: "'the volunteers' TỰ đi bộ dọc bờ sông (chủ động, 2 hành động đồng thời) ➔ chọn Present Participle 'Walking'." },
        { id: "g3_3", question: "______ by our teacher, we started a recycling project at school.", options: ["A. Encouraging", "B. Encourage", "C. Encouraged", "D. Having encourage"], correct: 2, explanation: "Có 'by our teacher' (được thầy cô khích lệ ➔ nghĩa bị động) ➔ chọn Past Participle 'Encouraged'." }
      ]
    },
    {
      id: "gram4",
      title: "4. ĐỐI CHIẾU UNIT 4 vs UNIT 5 & Bẫy Dangling Participle (8.5+)",
      focus: "Phân biệt Gerund (V-ing) vs Present Participle (V-ing) | Sửa lỗi sai SGK Unit 5",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong>📊 BẢNG ĐỐI CHIẾU NHANH GERUND (UNIT 4) vs PARTICIPLE CLAUSE (UNIT 5):</strong><br>
            <table style="width:100%; border-collapse:collapse; margin-top:8px; font-size:13px;">
              <thead>
                <tr style="background:#eff6ff; text-align:left;">
                  <th style="padding:8px; border:1px solid #cbd5e1;">Tiêu chí</th>
                  <th style="padding:8px; border:1px solid #cbd5e1;">Gerund (Unit 4)</th>
                  <th style="padding:8px; border:1px solid #cbd5e1;">Participle Clause (Unit 5)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding:8px; border:1px solid #cbd5e1;"><strong>Chức năng</strong></td>
                  <td style="padding:8px; border:1px solid #cbd5e1;">Đóng vai trò <strong>Danh từ</strong> (S, O, C)</td>
                  <td style="padding:8px; border:1px solid #cbd5e1;">Rút gọn <strong>Mệnh đề trạng ngữ</strong> (Lý do, đồng thời, điều kiện)</td>
                </tr>
                <tr>
                  <td style="padding:8px; border:1px solid #cbd5e1;"><strong>Dấu phẩy (,)</strong></td>
                  <td style="padding:8px; border:1px solid #cbd5e1;"><strong>KHÔNG</strong> có dấu phẩy ngăn cách với động từ chính</td>
                  <td style="padding:8px; border:1px solid #cbd5e1;"><strong>CÓ dấu phẩy (,)</strong> ngăn cách với mệnh đề chính</td>
                </tr>
                <tr>
                  <td style="padding:8px; border:1px solid #cbd5e1;"><strong>Ví dụ đối chiếu</strong></td>
                  <td style="padding:8px; border:1px solid #cbd5e1;"><strong>Planting trees</strong> helps cool the city.</td>
                  <td style="padding:8px; border:1px solid #cbd5e1;"><strong>Planting trees</strong>, the students felt very proud.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:14px;">
            <strong style="color:#b91c1c;">🚨 3 LỖI SAI KINH ĐIỂN TRONG ĐỀ THI UNIT 5 (SGK trang 54):</strong><br>
            1. <strong>Giữ lại to-be (was/were):</strong> <em>~~Was waiting~~ for the train, I read an article.</em> ➔ <strong>Waiting</strong> for the train, I read...<br>
            2. <strong>Dùng V2 quá khứ đơn thay cho V-ing:</strong> <em>~~Saw~~ the forest fire, the children called the police.</em> ➔ <strong>Seeing</strong> the forest fire...<br>
            3. <strong>Lỗi Dangling Participle (Lệch chủ ngữ):</strong> <em>~~Walking in the park, a tree fell on him.~~</em> (Cái cây không biết đi bộ!) ➔ <em>Walking in the park, <strong>he</strong> saw a tree fall.</em>
          </div>
        </div>
      `,
      drills: [
        { id: "g4_1", question: "______ the forest fire, the children immediately called the police.", options: ["A. Saw", "B. Seeing", "C. Seen", "D. Were seeing"], correct: 1, explanation: "Lỗi kinh điển SGK trang 54: Không dùng V2 ('Saw') hay 'Were seeing'. Chủ ngữ 'the children' chủ động nhìn thấy ➔ 'Seeing'." },
        { id: "g4_2", question: "______ more trees in the city helps reduce air pollution.", options: ["A. Plant", "B. Planted", "C. Planting", "D. Having planted"], correct: 2, explanation: "Không có dấu phẩy, cụm đứng trước động từ chính 'helps' đóng vai trò Chủ ngữ (Gerund Unit 4) ➔ chọn 'Planting'." },
        { id: "g4_3", question: "Written in simple English, ______.", options: ["A. the students understood the proposal easily", "B. the proposal was easy for students to understand", "C. we read the proposal in five minutes", "D. the teacher gave the proposal to us"], correct: 1, explanation: "Quy tắc Đồng Chủ Ngữ (tránh Dangling Participle): Cái gì 'được viết bằng tiếng Anh đơn giản'? ➔ 'the proposal' phải làm chủ ngữ ngay sau dấu phẩy!" }
      ]
    }
  ]
};
