/**
 * DỮ LIỆU BÀI GIẢNG ÔN TẬP HỌC KÌ I (UNIT 3 – UNIT 4 – UNIT 5) — 10/12/2026
 * Tiếng Anh 11 Global Success — Minh Anh & Thái
 * Hướng dẫn: Thầy Thức
 */

const LECTURE_DATA = {
  title: "Ôn Tập HKI Tiếng Anh 11: Unit 3, 4 & 5 (24 Từ Vựng & 3 Chuyên Đề Ngữ Pháp)",
  subject: "Tiếng Anh 11 (Global Success - HKI Review)",
  teacher: "Thầy Thức",

  vocabList: [
    // UNIT 1: UNIT 3 — CITIES OF THE FUTURE (8 từ)
    { id: 1, unit: 1, unitName: "Unit 3: Cities of the Future", word: "sustainable", ipa: "/səˈsteɪnəbl/", pos: "adjective", meaning: "bền vững, thân thiện môi trường", collocation: "sustainable city / sustainable energy", example: "Future cities will use clean energy to stay sustainable.", exampleVi: "Các thành phố tương lai sẽ dùng năng lượng sạch để phát triển bền vững." },
    { id: 2, unit: 1, unitName: "Unit 3: Cities of the Future", word: "affordable", ipa: "/əˈfɔːdəbl/", pos: "adjective", meaning: "giá cả phải chăng, vừa túi tiền", collocation: "affordable housing / affordable price", example: "Young families need affordable houses near the city centre.", exampleVi: "Các gia đình trẻ cần những ngôi nhà giá cả phải chăng gần trung tâm." },
    { id: 3, unit: 1, unitName: "Unit 3: Cities of the Future", word: "public transport", ipa: "/ˌpʌblɪk ˈtrænspɔːt/", pos: "n. phr.", meaning: "giao thông công cộng", collocation: "use public transport / public transport system", example: "Taking public transport helps reduce traffic jams every morning.", exampleVi: "Đi giao thông công cộng giúp giảm tắc đường mỗi buổi sáng." },
    { id: 4, unit: 1, unitName: "Unit 3: Cities of the Future", word: "smart sensor", ipa: "/smɑːt ˈsensə/", pos: "n. phr.", meaning: "cảm biến thông minh", collocation: "install smart sensors / street smart sensor", example: "The street lights have smart sensors that turn on at night.", exampleVi: "Đèn đường có cảm biến thông minh tự bật vào ban đêm." },
    { id: 5, unit: 1, unitName: "Unit 3: Cities of the Future", word: "urbanisation", ipa: "/ˌɜːbənaɪˈzeɪʃn/", pos: "noun", meaning: "sự đô thị hóa", collocation: "rapid urbanisation / urbanisation process", example: "Fast urbanisation brings more people to big cities for work.", exampleVi: "Đô thị hóa nhanh đưa nhiều người đến các thành phố lớn làm việc." },
    { id: 6, unit: 1, unitName: "Unit 3: Cities of the Future", word: "infrastructure", ipa: "/ˈɪnfrəstrʌktʃə/", pos: "noun", meaning: "cơ sở hạ tầng", collocation: "modern infrastructure / improve infrastructure", example: "The city is building better roads and modern infrastructure.", exampleVi: "Thành phố đang xây dựng đường sá tốt hơn và cơ sở hạ tầng hiện đại." },
    { id: 7, unit: 1, unitName: "Unit 3: Cities of the Future", word: "roof garden", ipa: "/ruːf ˈɡɑːdn/", pos: "n. phr.", meaning: "vườn trên mái nhà", collocation: "create a roof garden / green roof garden", example: "Our apartment building has a nice roof garden with fresh vegetables.", exampleVi: "Tòa chung cư của chúng tôi có một khu vườn trên mái trồng rau sạch." },
    { id: 8, unit: 1, unitName: "Unit 3: Cities of the Future", word: "equipped with", ipa: "/ɪˈkwɪpt wɪð/", pos: "adj. phr.", meaning: "được trang bị với", collocation: "be equipped with modern devices", example: "Every classroom in my school is equipped with a smart board.", exampleVi: "Mỗi phòng học ở trường tôi đều được trang bị bảng thông minh." },

    // UNIT 2: UNIT 4 — ASEAN & VIET NAM (8 từ)
    { id: 9, unit: 2, unitName: "Unit 4: ASEAN & Viet Nam", word: "cooperation", ipa: "/kəʊˌɒpəˈreɪʃn/", pos: "noun", meaning: "sự hợp tác", collocation: "regional cooperation / close cooperation", example: "Good cooperation between ASEAN countries helps everyone grow.", exampleVi: "Sự hợp tác tốt đẹp giữa các nước ASEAN giúp mọi người cùng phát triển." },
    { id: 10, unit: 2, unitName: "Unit 4: ASEAN & Viet Nam", word: "cultural exchange", ipa: "/ˈkʌltʃərəl ɪksˈtʃeɪndʒ/", pos: "n. phr.", meaning: "giao lưu văn hóa", collocation: "cultural exchange programme / promote cultural exchange", example: "Students learn about food and music through cultural exchange.", exampleVi: "Học sinh tìm hiểu về ẩm thực và âm nhạc thông qua giao lưu văn hóa." },
    { id: 11, unit: 2, unitName: "Unit 4: ASEAN & Viet Nam", word: "representative", ipa: "/ˌreprɪˈzentətɪv/", pos: "noun", meaning: "người đại diện", collocation: "youth representative / student representative", example: "Nam was chosen as the class representative for the meeting.", exampleVi: "Nam được chọn làm người đại diện lớp tham dự cuộc họp." },
    { id: 12, unit: 2, unitName: "Unit 4: ASEAN & Viet Nam", word: "contribution", ipa: "/ˌkɒntrɪˈbjuːʃn/", pos: "noun", meaning: "sự đóng góp", collocation: "make a contribution to sth", example: "Viet Nam has made a big contribution to peace in the region.", exampleVi: "Việt Nam đã có một đóng góp lớn cho hòa bình trong khu vực." },
    { id: 13, unit: 2, unitName: "Unit 4: ASEAN & Viet Nam", word: "volunteer", ipa: "/ˌvɒlənˈtɪə/", pos: "v / n", meaning: "tình nguyện; tình nguyện viên", collocation: "work as a volunteer / volunteer to help", example: "Many students volunteer to clean the local park on Sundays.", exampleVi: "Nhiều học sinh tình nguyện dọn dẹp công viên địa phương vào Chủ nhật." },
    { id: 14, unit: 2, unitName: "Unit 4: ASEAN & Viet Nam", word: "community", ipa: "/kəˈmjuːnəti/", pos: "noun", meaning: "cộng đồng", collocation: "ASEAN community / local community", example: "We should work together to build a friendly community.", exampleVi: "Chúng ta nên chung tay xây dựng một cộng đồng thân thiện." },
    { id: 15, unit: 2, unitName: "Unit 4: ASEAN & Viet Nam", word: "strengthen", ipa: "/ˈstreŋkθn/", pos: "verb", meaning: "tăng cường, củng cố", collocation: "strengthen relations / strengthen friendship", example: "Sports games help strengthen friendship among young people.", exampleVi: "Các giải thể thao giúp củng cố tình hữu nghị giữa các bạn trẻ." },
    { id: 16, unit: 2, unitName: "Unit 4: ASEAN & Viet Nam", word: "set up", ipa: "/set ʌp/", pos: "phr. v.", meaning: "thành lập, thiết lập", collocation: "set up a club / set up a programme", example: "Our school decided to set up an English club for Grade 11.", exampleVi: "Trường chúng tôi quyết định thành lập câu lạc bộ tiếng Anh cho khối 11." },

    // UNIT 3: UNIT 5 — GLOBAL WARMING (8 từ)
    { id: 17, unit: 3, unitName: "Unit 5: Global Warming", word: "global warming", ipa: "/ˌɡləʊbl ˈwɔːmɪŋ/", pos: "n. phr.", meaning: "sự nóng lên toàn cầu", collocation: "slow down global warming / cause of global warming", example: "Planting more trees is a simple way to fight global warming.", exampleVi: "Trồng thêm nhiều cây xanh là cách đơn giản để chống nóng lên toàn cầu." },
    { id: 18, unit: 3, unitName: "Unit 5: Global Warming", word: "carbon emissions", ipa: "/ˈkɑːbən ɪˈmɪʃnz/", pos: "n. phr.", meaning: "khí thải carbon", collocation: "reduce carbon emissions / cut carbon emissions", example: "Electric buses help cities lower their carbon emissions.", exampleVi: "Xe buýt điện giúp các thành phố giảm lượng khí thải carbon." },
    { id: 19, unit: 3, unitName: "Unit 5: Global Warming", word: "renewable energy", ipa: "/rɪˈnjuːəbl ˈenədʒi/", pos: "n. phr.", meaning: "năng lượng tái tạo", collocation: "use renewable energy / switch to renewable energy", example: "Solar power and wind power are types of renewable energy.", exampleVi: "Năng lượng mặt trời và năng lượng gió là các loại năng lượng tái tạo." },
    { id: 20, unit: 3, unitName: "Unit 5: Global Warming", word: "cut down on", ipa: "/kʌt daʊn ɒn/", pos: "phr. v.", meaning: "cắt giảm", collocation: "cut down on plastic / cut down on energy use", example: "My family tries to cut down on electricity during the summer.", exampleVi: "Gia đình tôi cố gắng cắt giảm lượng điện tiêu thụ vào mùa hè." },
    { id: 21, unit: 3, unitName: "Unit 5: Global Warming", word: "give off", ipa: "/ɡɪv ɒf/", pos: "phr. v.", meaning: "thải ra, tỏa ra (khí, nhiệt)", collocation: "give off heat / give off greenhouse gases", example: "Old cars and factories give off a lot of dirty smoke.", exampleVi: "Xe cũ và nhà máy thải ra rất nhiều khói bụi bẩn." },
    { id: 22, unit: 3, unitName: "Unit 5: Global Warming", word: "heatwave", ipa: "/ˈhiːtweɪv/", pos: "noun", meaning: "đợt nắng nóng gay gắt", collocation: "severe heatwave / suffer from a heatwave", example: "A strong heatwave made the weather very dry last July.", exampleVi: "Một đợt nắng nóng mạnh đã làm thời tiết rất khô hạn vào tháng 7 năm ngoái." },
    { id: 23, unit: 3, unitName: "Unit 5: Global Warming", word: "sea level", ipa: "/ˈsiː levl/", pos: "n. phr.", meaning: "mực nước biển", collocation: "rising sea level / above sea level", example: "Melting ice causes the sea level to rise every year.", exampleVi: "Băng tan khiến mực nước biển dâng cao mỗi năm." },
    { id: 24, unit: 3, unitName: "Unit 5: Global Warming", word: "consequence", ipa: "/ˈkɒnsɪkwəns/", pos: "noun", meaning: "hậu quả, kết quả", collocation: "serious consequence / face the consequences", example: "Floods are a serious consequence of climate change.", exampleVi: "Lũ lụt là một hậu quả nghiêm trọng của biến đổi khí hậu." }
  ],

  grammarModules: [
    {
      id: "gram1",
      title: "1. UNIT 3 — Stative & Linking Verbs + Trật Tự Cụm Danh Từ (Noun Phrases)",
      focus: "look, appear, seem, feel, sound + Adj | Không chia V-ing với nghĩa trạng thái | Adv + Adj + N",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#1d4ed8;">📌 1. LINKING VERBS (Động từ nối) — Theo sau là TÍNH TỪ (Adj), KHÔNG phải Trạng từ (Adv):</strong><br>
            • Công thức: <code>S + look / appear / seem / feel / sound / taste / smell / become / remain + ADJ</code><br>
            • <em>VD1:</em> <strong>The smart city (S)</strong> <strong>looks (V-link)</strong> <strong>very modern (Adj)</strong>. <em>(Thành phố thông minh trông rất hiện đại.)</em><br>
            • <em>VD2:</em> <strong>The idea of a roof garden (S)</strong> <strong>sounds (V-link)</strong> <strong>great (Adj)</strong>. <em>(Ý tưởng làm vườn trên mái nghe thật tuyệt.)</em>
          </div>
          <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong>📌 2. STATIVE VERBS (Động từ trạng thái) — KHÔNG chia thì tiếp diễn (am/is/are + V-ing):</strong><br>
            • Nhóm động từ chỉ suy nghĩ, cảm xúc, sở hữu, giác quan: <code>believe, know, understand, want, need, own, belong, seem, appear, think (= believe), have (= own)</code>.<br>
            • <em>VD:</em> <strong>I (S)</strong> <strong>think (V-stative)</strong> <strong>public transport is useful (O)</strong>. (❌ <s>am thinking</s> khi nêu quan điểm).<br>
            • <em>Phân biệt nghĩa hành động:</em> <code>I am thinking about my holiday.</code> (đang suy nghĩ/cân nhắc ➔ chia tiếp diễn được).
          </div>
          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#15803d;">📌 3. TRẬT TỰ CỤM DANH TỪ (Noun Phrase Order) trong bài đọc &amp; Cloze Test:</strong><br>
            • Quy tắc ngược tiếng Việt: <code>(Mạo từ/Từ hạn định) + (Trạng từ) + Tính từ + Danh từ phụ + DANH TỪ CHÍNH</code><br>
            • <em>VD1:</em> <strong>relatively (Adv) + affordable (Adj) + housing (N)</strong> <em>(nhà ở có giá tương đối phải chăng)</em>.<br>
            • <em>VD2:</em> <strong>modern (Adj) + public (Adj) + transport (N-phụ) + systems (N-chính)</strong> <em>(các hệ thống giao thông công cộng hiện đại)</em>.
          </div>
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:12px;">
            <strong style="color:#b91c1c;">🚨 BẪY THI HKI:</strong> Thấy <code>look, feel, seem, appear, sound</code> ➔ chọn ngay <strong>TÍNH TỪ (Adj)</strong>, tuyệt đối không chọn đuôi <code>-ly</code>! Khi điền cụm danh từ, tìm <strong>Danh từ chính đứng cuối cùng</strong>.
          </div>
        </div>
      `,
      drills: [
        { id: "g1_1", question: "The new roof garden on top of the building looks very ______.", options: ["A. beauty", "B. beautifully", "C. beautiful", "D. beautify"], correct: 2, explanation: "'looks' là Linking Verb (trông có vẻ) ➔ theo sau bắt buộc là Tính từ (Adj) 'beautiful'." },
        { id: "g1_2", question: "Most citizens ______ that smart sensors will make the city safer.", options: ["A. believe", "B. are believing", "C. were believing", "D. have been believing"], correct: 0, explanation: "'believe' là Stative Verb (động từ trạng thái chỉ niềm tin) ➔ không chia ở các thì tiếp diễn ➔ chọn 'believe'." },
        { id: "g1_3", question: "The city government is trying to build ______ for young workers.", options: ["A. housing relatively affordable", "B. affordable relatively housing", "C. housing affordable relatively", "D. relatively affordable housing"], correct: 3, explanation: "Trật tự cụm danh từ chuẩn: Adv (relatively) + Adj (affordable) + Main Noun (housing)." }
      ]
    },
    {
      id: "gram2",
      title: "2. UNIT 4 — Danh Động Từ (Gerunds: V-ing) & Các Cụm 'TO + V-ing'",
      focus: "V-ing làm Chủ ngữ (V số ít) | sau practise/enjoy/involve/avoid | sau giới từ & look forward to / contribute to",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#1d4ed8;">📌 4 VỊ TRÍ CỐT LÕI CỦA GERUND (V-ing đóng vai trò như DANH TỪ):</strong><br>
            • <strong>1. Làm Chủ ngữ (Subject) + Động từ SỐ ÍT:</strong> <code>V-ing (+ O) + V (số ít: is / helps / makes...)</code><br>
            <em>VD:</em> <strong>[Joining a volunteer club] (S)</strong> <strong>helps (V-số ít)</strong> <strong>students (O)</strong> make new friends.<br>
            • <strong>2. Sau nhóm động từ phổ biến:</strong> <code>enjoy, practise, involve, avoid, suggest, mind, finish, keep + V-ing</code>.<br>
            <em>VD:</em> <strong>Her role as a representative (S)</strong> <strong>involves (V)</strong> <strong>organising community events (O)</strong>.<br>
            • <strong>3. Sau TẤT CẢ các giới từ:</strong> <code>in, on, at, for, of, about, without, by, before, after + V-ing</code>.<br>
            <em>VD:</em> <strong>They (S)</strong> <strong>succeeded in (V+prep)</strong> <strong>setting up a youth group (O)</strong>.
          </div>
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#b91c1c;">🚨 BẪY KINH ĐIỂN UNIT 4: Những cụm có chữ 'TO' là GIỚI TỪ ➔ Bắt buộc + V-ing!</strong><br>
            • <code>look forward to + V-ing</code> (mong đợi làm gì) — <em>We look forward to <strong>welcoming</strong> ASEAN guests.</em><br>
            • <code>contribute to + V-ing</code> (đóng góp vào việc gì) — <em>Cultural exchange contributes to <strong>strengthening</strong> ties.</em><br>
            • <code>be used to / get used to + V-ing</code> (quen với) &nbsp;|&nbsp; <code>object to + V-ing</code> (phản đối).
          </div>
          <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:12px;">
            <strong>💡 Mẹo chia động từ khi thấy V-ing đầu câu:</strong> Dù tân ngữ phía sau là số nhiều (VD: <em>Meeting ASEAN <u>friends</u></em>), động từ chính vẫn chia <strong>SỐ ÍT</strong> (<code>is / brings / makes</code>) vì Chủ ngữ thật sự là việc <em>Meeting</em>!
          </div>
        </div>
      `,
      drills: [
        { id: "g2_1", question: "______ as a volunteer in the local community gives students useful skills.", options: ["A. Work", "B. Working", "C. Worked", "D. Works"], correct: 1, explanation: "Cần Danh động từ (Gerund) làm Chủ ngữ đứng trước động từ chia số ít 'gives' ➔ chọn 'Working'." },
        { id: "g2_2", question: "You should practise ______ English every day before the cultural exchange trip.", options: ["A. speak", "B. to speak", "C. spoken", "D. speaking"], correct: 3, explanation: "Cấu trúc chuẩn: practise + V-ing (luyện tập làm gì) ➔ chọn 'speaking'." },
        { id: "g2_3", question: "Every member country contributes to ______ cooperation in the ASEAN region.", options: ["A. strengthening", "B. strengthen", "C. strengthened", "D. strengthens"], correct: 0, explanation: "Bẫy giới từ 'to': contribute to + V-ing (đóng góp vào việc gì) ➔ chọn 'strengthening'." }
      ]
    },
    {
      id: "gram3",
      title: "3. UNIT 5 — Mệnh Đề Phân Từ Hiện Tại (V-ing) & Quá Khứ (V3/ed)",
      focus: "Quy tắc CÙNG CHỦ NGỮ | V-ing (Chủ động: Using...) | V3/ed (Bị động: Installed... / Powered by...)",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#1d4ed8;">📌 1. PRESENT PARTICIPLE CLAUSE (V-ing — Nghĩa CHỦ ĐỘNG):</strong><br>
            Dùng khi Chủ ngữ (S) sau dấu phẩy <strong>TỰ THỰC HIỆN</strong> hành động (chỉ lý do hoặc 2 việc làm đồng thời):<br>
            • Công thức: <code>V-ing (+ O), S + V</code><br>
            • <em>VD:</em> <strong>Using</strong> renewable energy, <strong>the town (S)</strong> <strong>cuts down on (V)</strong> <strong>carbon emissions (O)</strong>.<br>
            <em>(= Because the town uses renewable energy, it cuts down on carbon emissions.)</em>
          </div>
          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#15803d;">📌 2. PAST PARTICIPLE CLAUSE (V3/ed — Nghĩa BỊ ĐỘNG):</strong><br>
            Dùng khi Chủ ngữ (S) sau dấu phẩy <strong>BỊ / ĐƯỢC TÁC ĐỘNG</strong> (chỉ lý do hoặc điều kiện <em>If + S + be + V3/ed</em>):<br>
            • Công thức: <code>V3/ed (+ by ...), S + V</code><br>
            • <em>VD1:</em> <strong>Powered by</strong> solar panels, <strong>the school (S)</strong> <strong>saves (V)</strong> a lot of money. <em>(Được cấp điện bởi pin mặt trời...)</em><br>
            • <em>VD2:</em> <strong>Installed</strong> on city streets, <strong>smart sensors (S)</strong> <strong>help (V)</strong> control traffic. <em>(Được lắp đặt trên phố...)</em>
          </div>
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:12px;">
            <strong style="color:#b91c1c;">🚨 QUY TẮC VÀNG CÙNG CHỦ NGỮ (Tránh bẫy lệch chủ ngữ):</strong><br>
            • Bước 1: Nhìn ngay <strong>Chủ ngữ (S) đứng sau dấu phẩy</strong>.<br>
            • Bước 2: Hỏi "S này <em>TỰ LÀM</em> ➔ chọn <strong>V-ing</strong>" hay "S này <em>BỊ/ĐƯỢC LÀM</em> (thường có <code>by / in / on</code>) ➔ chọn <strong>V3/ed</strong>".<br>
            • Tuyệt đối KHÔNG giữ <code>is/are/was/were</code> hoặc dùng V2 quá khứ đơn ở đầu mệnh đề phân từ!
          </div>
        </div>
      `,
      drills: [
        { id: "g3_1", question: "______ renewable energy, many factories can reduce their carbon emissions.", options: ["A. Used", "B. Using", "C. Use", "D. Are using"], correct: 1, explanation: "Chủ ngữ sau dấu phẩy là 'many factories' — tự sử dụng năng lượng tái tạo (Chủ động) ➔ chọn Present Participle 'Using'." },
        { id: "g3_2", question: "______ by solar panels, this smart house uses very little electricity from the grid.", options: ["A. Powering", "B. Power", "C. Powered", "D. Is powered"], correct: 2, explanation: "Chủ ngữ 'this smart house' ĐƯỢC cấp điện bởi pin mặt trời (có 'by solar panels' ➔ Bị động) ➔ chọn Past Participle 'Powered'." },
        { id: "g3_3", question: "______ on every street corner, smart sensors help the city check air quality easily.", options: ["A. Installed", "B. Installing", "C. Install", "D. Were installed"], correct: 0, explanation: "Chủ ngữ 'smart sensors' ĐƯỢC lắp đặt ở các góc phố (Bị động, không giữ 'Were') ➔ chọn Past Participle 'Installed'." }
      ]
    }
  ]
};
