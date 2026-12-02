/**
 * DỮ LIỆU BÀI GIẢNG ÔN TẬP HKI: UNIT 6 & UNIT 7 (02/12/2026)
 * Tiếng Anh 12 Global Success — Bạn Nam Việt (Lớp 12 - Mục tiêu 7+)
 * Hướng dẫn: Thầy Thức
 */

const LECTURE_DATA = {
  title: "Ôn Tập HKI: Tổng Hợp Từ Vựng & Ngữ Pháp Unit 6 – Unit 7",
  subject: "Tiếng Anh 12 (Global Success - HKI Review)",
  teacher: "Thầy Thức",

  vocabList: [
    // NHÓM 1: UNIT 6 - ARTIFICIAL INTELLIGENCE (20 từ)
    { id: 1, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "artificial intelligence", ipa: "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", pos: "n. phr.", meaning: "trí tuệ nhân tạo", collocation: "application of AI / develop AI", example: "Many apps use artificial intelligence to help students learn faster.", exampleVi: "Nhiều ứng dụng dùng trí tuệ nhân tạo để giúp học sinh học nhanh hơn." },
    { id: 2, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "chatbot", ipa: "/ˈtʃætbɒt/", pos: "noun", meaning: "chương trình trò chuyện tự động", collocation: "educational chatbot / AI chatbot", example: "I often ask an educational chatbot when I need help with homework.", exampleVi: "Tôi thường hỏi chatbot giáo dục khi cần giúp làm bài tập." },
    { id: 3, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "advanced", ipa: "/ədˈvɑːnst/", pos: "adjective", meaning: "tiên tiến, hiện đại", collocation: "advanced technology / advanced robot", example: "This school uses advanced technology in every classroom.", exampleVi: "Ngôi trường này sử dụng công nghệ tiên tiến trong mọi lớp học." },
    { id: 4, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "programme", ipa: "/ˈprəʊɡræm/", pos: "verb", meaning: "lập trình (máy móc, robot)", collocation: "be programmed to do sth", example: "The robot is programmed to answer simple questions from visitors.", exampleVi: "Robot được lập trình để trả lời các câu hỏi đơn giản từ khách tham quan." },
    { id: 5, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "analyse", ipa: "/ˈænəlaɪz/", pos: "verb", meaning: "phân tích (dữ liệu, kết quả)", collocation: "analyse data / analyse performance", example: "The software can analyse test scores in a few seconds.", exampleVi: "Phần mềm có thể phân tích điểm kiểm tra chỉ trong vài giây." },
    { id: 6, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "facial recognition", ipa: "/ˌfeɪʃl rekəɡˈnɪʃn/", pos: "n. phr.", meaning: "nhận diện khuôn mặt", collocation: "facial recognition system", example: "My phone uses facial recognition to unlock the screen quickly.", exampleVi: "Điện thoại của tôi dùng nhận diện khuôn mặt để mở khóa màn hình nhanh." },
    { id: 7, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "speech recognition", ipa: "/ˈspiːtʃ rekəɡˈnɪʃn/", pos: "n. phr.", meaning: "nhận dạng giọng nói", collocation: "speech recognition software", example: "Speech recognition helps you type messages by talking.", exampleVi: "Nhận dạng giọng nói giúp bạn gõ tin nhắn bằng cách nói." },
    { id: 8, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "digital portfolio", ipa: "/ˌdɪdʒɪtl pɔːtˈfəʊliəʊ/", pos: "n. phr.", meaning: "hồ sơ năng lực số", collocation: "upload a digital portfolio", example: "Students can save their best projects in a digital portfolio.", exampleVi: "Học sinh có thể lưu các dự án tốt nhất vào hồ sơ năng lực số." },
    { id: 9, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "virtual tutor", ipa: "/ˌvɜːtʃuəl ˈtjuːtə/", pos: "n. phr.", meaning: "gia sư ảo, trợ giảng trực tuyến", collocation: "learn with a virtual tutor", example: "A virtual tutor can check your grammar at any time of the day.", exampleVi: "Một gia sư ảo có thể kiểm tra ngữ pháp của bạn bất cứ lúc nào." },
    { id: 10, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "hands-on", ipa: "/ˌhændz ˈɒn/", pos: "adjective", meaning: "thực tế, thực hành trực tiếp", collocation: "hands-on experience / hands-on learning", example: "Students need hands-on experience to remember science lessons well.", exampleVi: "Học sinh cần trải nghiệm thực tế để nhớ kỹ các bài khoa học." },
    { id: 11, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "platform", ipa: "/ˈplætfɔːm/", pos: "noun", meaning: "nền tảng công nghệ, phần mềm", collocation: "online learning platform", example: "Our class uses an online platform to submit homework.", exampleVi: "Lớp chúng tôi dùng một nền tảng trực tuyến để nộp bài tập." },
    { id: 12, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "personalised learning", ipa: "/ˌpɜːsənəlaɪzd ˈlɜːnɪŋ/", pos: "n. phr.", meaning: "học tập cá nhân hóa", collocation: "support personalised learning", example: "AI apps support personalised learning for each student's level.", exampleVi: "Ứng dụng AI hỗ trợ học tập cá nhân hóa theo trình độ từng học sinh." },
    { id: 13, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "autonomous", ipa: "/ɔːˈtɒnəməs/", pos: "adjective", meaning: "tự hành, tự chủ", collocation: "autonomous vehicle / autonomous car", example: "An autonomous car can drive safely without a human driver.", exampleVi: "Xe tự hành có thể chạy an toàn mà không cần tài xế." },
    { id: 14, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "repetitive", ipa: "/rɪˈpetətɪv/", pos: "adjective", meaning: "lặp đi lặp lại", collocation: "repetitive tasks / repetitive jobs", example: "Robots are very useful for doing boring, repetitive tasks.", exampleVi: "Robot rất hữu ích để làm các công việc nhàm chán, lặp đi lặp lại." },
    { id: 15, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "dependent", ipa: "/dɪˈpendənt/", pos: "adjective", meaning: "lệ thuộc, phụ thuộc (vào)", collocation: "be dependent on sth", example: "Young people should not become too dependent on their phones.", exampleVi: "Người trẻ không nên trở nên quá phụ thuộc vào điện thoại." },
    { id: 16, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "maintenance", ipa: "/ˈmeɪntənəns/", pos: "noun", meaning: "sự bảo trì, bảo dưỡng", collocation: "regular maintenance / cost of maintenance", example: "Robots need regular maintenance to work well for a long time.", exampleVi: "Robot cần được bảo trì thường xuyên để hoạt động tốt lâu dài." },
    { id: 17, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "standby mode", ipa: "/ˈstændbaɪ məʊd/", pos: "n. phr.", meaning: "chế độ chờ", collocation: "switch to standby mode", example: "The computer switches to standby mode when nobody uses it.", exampleVi: "Máy tính chuyển sang chế độ chờ khi không ai dùng đến." },
    { id: 18, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "imitate", ipa: "/ˈɪmɪteɪt/", pos: "verb", meaning: "bắt chước, mô phỏng", collocation: "imitate human voices", example: "Some smart robots can imitate human voices and gestures.", exampleVi: "Một số robot thông minh có thể bắt chước giọng nói và cử chỉ con người." },
    { id: 19, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "milestone", ipa: "/ˈmaɪlstəʊn/", pos: "noun", meaning: "cột mốc lịch sử", collocation: "mark a milestone in history", example: "The first thinking machine marked a major milestone in science.", exampleVi: "Chiếc máy biết suy nghĩ đầu tiên đã đánh dấu cột mốc lớn trong khoa học." },
    { id: 20, unit: 1, unitName: "Unit 6: Trí Tuệ Nhân Tạo (AI)", word: "conversational AI", ipa: "/ˌkɒnvəˈseɪʃənl eɪ ˈaɪ/", pos: "n. phr.", meaning: "AI hội thoại", collocation: "use conversational AI", example: "Conversational AI can chat with customers in natural English.", exampleVi: "AI hội thoại có thể trò chuyện với khách hàng bằng tiếng Anh tự nhiên." },

    // NHÓM 2: UNIT 7 - THE WORLD OF MASS MEDIA (20 từ)
    { id: 21, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "mass media", ipa: "/ˌmæs ˈmiːdiə/", pos: "n. phr.", meaning: "truyền thông đại chúng", collocation: "traditional mass media", example: "Television and the Internet are popular forms of mass media.", exampleVi: "Truyền hình và Internet là các hình thức truyền thông đại chúng phổ biến." },
    { id: 22, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "broadcast", ipa: "/ˈbrɔːdkɑːst/", pos: "verb", meaning: "phát sóng", collocation: "broadcast live on TV", example: "The football match will be broadcast live on national TV tonight.", exampleVi: "Trận bóng đá sẽ được phát sóng trực tiếp trên truyền hình quốc gia tối nay." },
    { id: 23, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "commercial", ipa: "/kəˈmɜːʃl/", pos: "noun", meaning: "mẩu quảng cáo (trên TV/radio)", collocation: "TV commercial / commercial break", example: "I saw a funny TV commercial about a new drink yesterday.", exampleVi: "Tôi đã xem một quảng cáo TV rất vui về loại đồ uống mới hôm qua." },
    { id: 24, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "publicity", ipa: "/pʌbˈlɪsəti/", pos: "noun", meaning: "sự chú ý của công chúng", collocation: "gain publicity / bad publicity", example: "The charity concert gained a lot of publicity on social media.", exampleVi: "Buổi hòa nhạc từ thiện nhận được nhiều sự chú ý trên mạng xã hội." },
    { id: 25, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "promote", ipa: "/prəˈməʊt/", pos: "verb", meaning: "quảng bá, xúc tiến", collocation: "promote a product / promote an event", example: "They made short videos to promote their new school club.", exampleVi: "Họ làm các video ngắn để quảng bá câu lạc bộ mới của trường." },
    { id: 26, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "reliable", ipa: "/rɪˈlaɪəbl/", pos: "adjective", meaning: "đáng tin cậy", collocation: "reliable source of news", example: "Always read news from a reliable website before sharing it.", exampleVi: "Luôn đọc tin từ trang web đáng tin cậy trước khi chia sẻ." },
    { id: 27, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "bias", ipa: "/ˈbaɪəs/", pos: "noun", meaning: "sự thiên vị, thành kiến", collocation: "media bias / show bias", example: "Good reporters try to write news without personal bias.", exampleVi: "Các phóng viên giỏi cố gắng viết tin mà không có sự thiên vị cá nhân." },
    { id: 28, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "viral", ipa: "/ˈvaɪrəl/", pos: "adjective", meaning: "lan truyền nhanh trên mạng", collocation: "go viral / viral video", example: "The cute cat video went viral and got one million views.", exampleVi: "Video chú mèo dễ thương đã lan truyền nhanh và đạt một triệu lượt xem." },
    { id: 29, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "leaflet", ipa: "/ˈliːflət/", pos: "noun", meaning: "tờ rơi quảng cáo", collocation: "hand out leaflets / distribute leaflets", example: "Volunteers handed out leaflets about the green event at the gate.", exampleVi: "Tình nguyện viên phát tờ rơi về sự kiện xanh ở cổng trường." },
    { id: 30, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "billboard", ipa: "/ˈbɪlbɔːd/", pos: "noun", meaning: "biển quảng cáo ngoài trời", collocation: "digital billboard / huge billboard", example: "There is a huge billboard beside the main road.", exampleVi: "Có một biển quảng cáo lớn nằm cạnh con đường chính." },
    { id: 31, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "advert", ipa: "/ˈædvɜːt/", pos: "noun", meaning: "mẩu quảng cáo", collocation: "place an advert / online advert", example: "The company placed an advert in the local newspaper.", exampleVi: "Công ty đã đăng một mẩu quảng cáo trên tờ báo địa phương." },
    { id: 32, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "presence", ipa: "/ˈprezns/", pos: "noun", meaning: "sự hiện diện, độ nhận diện", collocation: "social media presence", example: "Small shops need a strong online presence to reach young buyers.", exampleVi: "Cửa hàng nhỏ cần sự hiện diện trực tuyến mạnh để tiếp cận người mua trẻ." },
    { id: 33, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "interactive", ipa: "/ˌɪntərˈæktɪv/", pos: "adjective", meaning: "có tính tương tác", collocation: "interactive media / interactive game", example: "Online classes are more interactive when students can ask questions live.", exampleVi: "Lớp học trực tuyến có tính tương tác hơn khi học sinh hỏi đáp trực tiếp." },
    { id: 34, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "accessible", ipa: "/əkˈsesəbl/", pos: "adjective", meaning: "dễ tiếp cận", collocation: "accessible to everyone", example: "Free online lessons make knowledge accessible to everyone.", exampleVi: "Bài học trực tuyến miễn phí giúp mọi người đều dễ tiếp cận kiến thức." },
    { id: 35, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "distribute", ipa: "/dɪˈstrɪbjuːt/", pos: "verb", meaning: "phân phát, phân phối", collocation: "distribute leaflets / distribute news", example: "Students helped distribute free books to children in the village.", exampleVi: "Học sinh giúp phân phát sách miễn phí cho trẻ em trong làng." },
    { id: 36, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "instant", ipa: "/ˈɪnstənt/", pos: "adjective", meaning: "tức thì, ngay lập tức", collocation: "instant access / instant reply", example: "Social media gives us instant updates on world news.", exampleVi: "Mạng xã hội mang lại cho chúng ta cập nhật tức thì về tin tức thế giới." },
    { id: 37, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "fake news", ipa: "/ˌfeɪk ˈnjuːz/", pos: "n. phr.", meaning: "tin giả", collocation: "spread fake news / stop fake news", example: "We should never share fake news on the Internet.", exampleVi: "Chúng ta không bao giờ nên chia sẻ tin giả trên Internet." },
    { id: 38, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "fact-check", ipa: "/ˈfækt tʃek/", pos: "verb", meaning: "kiểm chứng sự thật", collocation: "fact-check a story", example: "Always fact-check a story before believing it.", exampleVi: "Luôn kiểm chứng một câu chuyện trước khi tin vào nó." },
    { id: 39, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "credible", ipa: "/ˈkredəbl/", pos: "adjective", meaning: "đáng tin, có căn cứ", collocation: "credible source", example: "Official newspapers are usually a credible source of news.", exampleVi: "Các tờ báo chính thống thường là nguồn tin đáng tin cậy." },
    { id: 40, unit: 2, unitName: "Unit 7: Truyền Thông Đại Chúng", word: "reluctant", ipa: "/rɪˈlʌktənt/", pos: "adjective", meaning: "ngần ngại, không sẵn lòng", collocation: "reluctant to change / reluctant to share", example: "Some older people are reluctant to shop online.", exampleVi: "Một số người lớn tuổi ngần ngại mua sắm trực tuyến." }
  ],

  grammarModules: [
    {
      id: "gram1",
      title: "1. Thể Sai Khiến (Active & Passive Causatives) — Unit 6",
      focus: "HAVE sb V | GET sb to-V | HAVE/GET sth V3/ed",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#1d4ed8;">📌 1. THỂ SAI KHIẾN CHỦ ĐỘNG (Nhờ NGƯỜI làm):</strong><br>
            • <code>S + HAVE + someone + V_bare</code> &nbsp;(VD: <em>I <strong>had</strong> my brother <strong>fix</strong> my phone.</em>)<br>
            • <code>S + GET + someone + to-V</code> &nbsp;(VD: <em>I <strong>got</strong> my brother <strong>to fix</strong> my phone.</em>)<br>
            • <code>S + MAKE / LET + someone + V_bare</code> &nbsp;(Bị động: <em>be made to-V / be allowed to-V</em>)
          </div>
          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#15803d;">📌 2. THỂ SAI KHIẾN BỊ ĐỘNG (Cho VẬT được làm bởi người khác):</strong><br>
            • <code>S + HAVE / GET + something + V3/ed</code><br>
            • <em>Ví dụ:</em> My father <strong>had his car washed</strong> yesterday. <em>(Bố tôi mang xe đi rửa, thợ rửa chứ bố không tự rửa).</em>
          </div>
          <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:12px;">
            <strong>💡 Thần chú nhớ nhanh:</strong> "HAVE người thì BARE, GET người thì TO, còn VẬT thì cứ V3/ED mà điền!"
          </div>
        </div>
      `,
      drills: [
        { id: "g1_1", question: "The teacher had an IT student ______ the smart board before class.", options: ["A. check", "B. to check", "C. checked", "D. checking"], correct: 0, explanation: "Cấu trúc: have + someone (an IT student) + V_bare ➔ chọn 'check'." },
        { id: "g1_2", question: "We got a local technician ______ our home Wi-Fi yesterday.", options: ["A. repair", "B. to repair", "C. repaired", "D. repairing"], correct: 1, explanation: "Cấu trúc: get + someone (a local technician) + to-V ➔ chọn 'to repair'." },
        { id: "g1_3", question: "Nam Viet is going to have his laptop ______ this afternoon.", options: ["A. clean", "B. cleaning", "C. cleaned", "D. to clean"], correct: 2, explanation: "'his laptop' là VẬT ➔ dùng thể sai khiến bị động: have + something + V3/ed ➔ 'cleaned'." }
      ]
    },
    {
      id: "gram2",
      title: "2. Mệnh Đề Trạng Ngữ Chỉ Cách Thức (As / Just as / Like / As if / As though) — Unit 7",
      focus: "Phân biệt tình huống có thật và giả định lùi thì (WERE / HAD V3)",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong>📌 1. Liên từ chỉ cách thức:</strong> <code>as</code> (theo như), <code>just as</code> (đúng hệt như), <code>like</code> (giống như - thân mật).<br>
            <em>Ví dụ:</em> She made the poster <strong>just as</strong> her teacher showed her.
          </div>
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:14px;">
            <strong style="color:#1d4ed8;">📌 2. Cấu trúc giả định AS IF / AS THOUGH (Như thể là):</strong><br>
            • <strong>Có thật / sắp xảy ra:</strong> Chia thì bình thường (VD: <em>Look at the dark clouds! It looks as if it <strong>is going to rain</strong>.</em>)<br>
            • <strong>Trái HIỆN TẠI:</strong> Lùi về <code>V2/ed</code> hoặc <code>WERE</code> cho mọi ngôi (VD: <em>He talks as if he <strong>were</strong> my boss.</em>)<br>
            • <strong>Trái QUÁ KHỨ:</strong> Lùi về <code>had + V3/ed</code> (VD: <em>She acted as if nothing <strong>had happened</strong>.</em>)
          </div>
        </div>
      `,
      drills: [
        { id: "g2_1", question: "He spends money as if he ______ a millionaire, but he is just a student.", options: ["A. is", "B. were", "C. will be", "D. has been"], correct: 1, explanation: "Thực tế anh ấy chỉ là học sinh (trái hiện tại) ➔ sau 'as if' dùng 'were' cho mọi ngôi." },
        { id: "g2_2", question: "After the small accident, the driver smiled as if nothing ______.", options: ["A. happens", "B. is happening", "C. had happened", "D. will happen"], correct: 2, explanation: "Vụ tai nạn xảy ra trong quá khứ (smiled) ➔ giả định trái quá khứ dùng 'had + V3/ed' ➔ 'had happened'." }
      ]
    },
    {
      id: "gram3",
      title: "3. Mệnh Đề Trạng Ngữ Chỉ Kết Quả (So...that / Such...that) — Unit 7",
      focus: "SO + adj/adv + that | SUCH + (a/an) + adj + N + that | Đảo ngữ So/Such",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#1d4ed8;">📌 1. Cấu trúc với SO ... THAT:</strong><br>
            • <code>S + be/V + so + adj/adv + that + S + V</code><br>
            • <code>so many / so few + N(đếm được số nhiều) + that</code> | <code>so much / so little + N(không đếm được) + that</code>
          </div>
          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#15803d;">📌 2. Cấu trúc với SUCH ... THAT (Bắt buộc có Danh từ):</strong><br>
            • <code>S + V + such + a/an + adj + N(số ít) + that + S + V</code><br>
            • <code>S + V + such + adj + N(số nhiều / không đếm được) + that + S + V</code>
          </div>
          <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:12px;">
            <strong>📌 3. Đảo ngữ nâng cao:</strong> <code>So + adj + be + S + that...</code> &nbsp;|&nbsp; <code>Such + be + (a/an) + adj + N + that...</code>
          </div>
        </div>
      `,
      drills: [
        { id: "g3_1", question: "The video was ______ funny that everyone in my class laughed.", options: ["A. such", "B. so", "C. too", "D. very"], correct: 1, explanation: "Sau chỗ trống là tính từ 'funny' đứng một mình trước 'that' ➔ chọn 'so'." },
        { id: "g3_2", question: "It was ______ an interesting book that I finished it in two days.", options: ["A. so", "B. such", "C. very", "D. too"], correct: 1, explanation: "Sau chỗ trống là cụm danh từ số ít 'an interesting book' ➔ chọn 'such'." },
        { id: "g3_3", question: "There were ______ people at the concert that we could not find a seat.", options: ["A. so much", "B. so many", "C. such many", "D. too many"], correct: 1, explanation: "'people' là danh từ đếm được số nhiều và phía sau có 'that' ➔ chọn 'so many'." }
      ]
    }
  ]
};
