/**
 * DỮ LIỆU BÀI GIẢNG: 8 THÌ CƠ BẢN TRONG TIẾNG ANH (SIÊU DỄ HIỂU) — 11/12/2026
 * Dành cho học sinh: Minh Anh & Thái (Lớp 11)
 * Hướng dẫn: Thầy Thức
 */

const LECTURE_DATA = {
  title: "8 Thì Cơ Bản Trong Tiếng Anh — Cỗ Máy Thời Gian 3 Ngăn",
  subject: "Tiếng Anh Cơ Bản • 8 Thì Cốt Lõi (Minh Anh & Thái)",
  teacher: "Thầy Thức",
  meta: {
    subject: "Tiếng Anh Cơ Bản",
    unit: "8 Thì Cốt Lõi",
    title: "Cỗ Máy Thời Gian 3 Ngăn (11/12/2026)"
  },

  vocabList: [
    // NHÓM 1: DẤU HIỆU 3 THÌ ĐƠN (8 từ)
    { id: 1, unit: 1, unitName: "Nhóm 1: Dấu Hiệu 3 Thì Đơn", word: "every day", ipa: "/ˈevri deɪ/", pos: "adv. phr.", meaning: "mỗi ngày (Hiện tại đơn)", collocation: "go to school every day", example: "I drink milk every day.", exampleVi: "Tôi uống sữa mỗi ngày." },
    { id: 2, unit: 1, unitName: "Nhóm 1: Dấu Hiệu 3 Thì Đơn", word: "usually", ipa: "/ˈjuːʒuəli/", pos: "adverb", meaning: "thường xuyên (Hiện tại đơn)", collocation: "usually get up early", example: "She usually walks to school.", exampleVi: "Cô ấy thường đi bộ đến trường." },
    { id: 3, unit: 1, unitName: "Nhóm 1: Dấu Hiệu 3 Thì Đơn", word: "yesterday", ipa: "/ˈjestədeɪ/", pos: "adverb", meaning: "hôm qua (Quá khứ đơn)", collocation: "yesterday morning / yesterday evening", example: "We played football yesterday.", exampleVi: "Hôm qua chúng tôi đã chơi đá bóng." },
    { id: 4, unit: 1, unitName: "Nhóm 1: Dấu Hiệu 3 Thì Đơn", word: "last week", ipa: "/lɑːst wiːk/", pos: "adv. phr.", meaning: "tuần trước (Quá khứ đơn)", collocation: "last night / last month / last year", example: "He bought a new pen last week.", exampleVi: "Tuần trước anh ấy đã mua một cây bút mới." },
    { id: 5, unit: 1, unitName: "Nhóm 1: Dấu Hiệu 3 Thì Đơn", word: "ago", ipa: "/əˈɡəʊ/", pos: "adverb", meaning: "cách đây... (Quá khứ đơn)", collocation: "two days ago / three years ago", example: "My dad visited Ha Noi two days ago.", exampleVi: "Bố tôi đã thăm Hà Nội cách đây hai ngày." },
    { id: 6, unit: 1, unitName: "Nhóm 1: Dấu Hiệu 3 Thì Đơn", word: "tomorrow", ipa: "/təˈmɒrəʊ/", pos: "adverb", meaning: "ngày mai (Tương lai đơn)", collocation: "tomorrow morning / see you tomorrow", example: "I will help you tomorrow.", exampleVi: "Ngày mai tôi sẽ giúp bạn." },
    { id: 7, unit: 1, unitName: "Nhóm 1: Dấu Hiệu 3 Thì Đơn", word: "next week", ipa: "/nekst wiːk/", pos: "adv. phr.", meaning: "tuần tới (Tương lai đơn)", collocation: "next month / next year / next Sunday", example: "They will travel to Da Nang next week.", exampleVi: "Tuần tới họ sẽ đi du lịch Đà Nẵng." },
    { id: 8, unit: 1, unitName: "Nhóm 1: Dấu Hiệu 3 Thì Đơn", word: "tonight", ipa: "/təˈnaɪt/", pos: "adverb", meaning: "tối nay (Tương lai đơn)", collocation: "call you tonight / study tonight", example: "She will watch a funny movie tonight.", exampleVi: "Tối nay cô ấy sẽ xem một bộ phim hài." },

    // NHÓM 2: DẤU HIỆU 3 THÌ TIẾP DIỄN (8 từ)
    { id: 9, unit: 2, unitName: "Nhóm 2: Dấu Hiệu 3 Thì Tiếp Diễn", word: "now", ipa: "/naʊ/", pos: "adverb", meaning: "bây giờ (Hiện tại tiếp diễn)", collocation: "doing homework now", example: "I am reading a comic book now.", exampleVi: "Bây giờ tôi đang đọc một cuốn truyện tranh." },
    { id: 10, unit: 2, unitName: "Nhóm 2: Dấu Hiệu 3 Thì Tiếp Diễn", word: "at the moment", ipa: "/æt ðə ˈməʊmənt/", pos: "adv. phr.", meaning: "ngay lúc này (Hiện tại tiếp diễn)", collocation: "busy at the moment", example: "Mom is cooking dinner at the moment.", exampleVi: "Ngay lúc này mẹ đang nấu bữa tối." },
    { id: 11, unit: 2, unitName: "Nhóm 2: Dấu Hiệu 3 Thì Tiếp Diễn", word: "right now", ipa: "/raɪt naʊ/", pos: "adv. phr.", meaning: "ngay bây giờ (Hiện tại tiếp diễn)", collocation: "raining right now", example: "It is raining outside right now.", exampleVi: "Ngay bây giờ ngoài trời đang mưa." },
    { id: 12, unit: 2, unitName: "Nhóm 2: Dấu Hiệu 3 Thì Tiếp Diễn", word: "Look! / Listen!", ipa: "/lʊk/ • /ˈlɪsn/", pos: "interj.", meaning: "Nhìn kìa! / Nghe kìa! (Hiện tại tiếp diễn)", collocation: "Look! The bus is coming!", example: "Look! The baby is smiling at you.", exampleVi: "Nhìn kìa! Em bé đang cười với bạn kìa." },
    { id: 13, unit: 2, unitName: "Nhóm 2: Dấu Hiệu 3 Thì Tiếp Diễn", word: "at 8 p.m. yesterday", ipa: "/æt eɪt piː em ˈjestədeɪ/", pos: "adv. phr.", meaning: "lúc 8 giờ tối hôm qua (Quá khứ tiếp diễn)", collocation: "at 7 a.m. yesterday / at that time", example: "I was sleeping at 8 p.m. yesterday.", exampleVi: "Lúc 8 giờ tối hôm qua tôi đang ngủ." },
    { id: 14, unit: 2, unitName: "Nhóm 2: Dấu Hiệu 3 Thì Tiếp Diễn", word: "while", ipa: "/waɪl/", pos: "conj.", meaning: "trong khi (Quá khứ tiếp diễn)", collocation: "while I was studying", example: "While I was eating, my friend called me.", exampleVi: "Trong khi tôi đang ăn thì bạn tôi gọi điện." },
    { id: 15, unit: 2, unitName: "Nhóm 2: Dấu Hiệu 3 Thì Tiếp Diễn", word: "at this time tomorrow", ipa: "/æt ðɪs taɪm təˈmɒrəʊ/", pos: "adv. phr.", meaning: "vào giờ này ngày mai (Tương lai tiếp diễn)", collocation: "at 9 a.m. tomorrow", example: "We will be sitting on the beach at this time tomorrow.", exampleVi: "Vào giờ này ngày mai chúng tôi sẽ đang ngồi trên bãi biển." },
    { id: 16, unit: 2, unitName: "Nhóm 2: Dấu Hiệu 3 Thì Tiếp Diễn", word: "at present", ipa: "/æt ˈpreznt/", pos: "adv. phr.", meaning: "hiện tại (Hiện tại tiếp diễn)", collocation: "working hard at present", example: "They are learning English at present.", exampleVi: "Hiện tại họ đang học tiếng Anh." },

    // NHÓM 3: DẤU HIỆU 2 THÌ HOÀN THÀNH (8 từ)
    { id: 17, unit: 3, unitName: "Nhóm 3: Dấu Hiệu 2 Thì Hoàn Thành", word: "since", ipa: "/sɪns/", pos: "prep / conj", meaning: "kể từ mốc thời gian... (Hiện tại hoàn thành)", collocation: "since 2020 / since Monday", example: "I have lived here since 2020.", exampleVi: "Tôi đã sống ở đây kể từ năm 2020." },
    { id: 18, unit: 3, unitName: "Nhóm 3: Dấu Hiệu 2 Thì Hoàn Thành", word: "for", ipa: "/fɔː/", pos: "prep.", meaning: "trong khoảng thời gian... (Hiện tại hoàn thành)", collocation: "for 3 years / for two hours", example: "She has known Nam for 5 years.", exampleVi: "Cô ấy đã quen Nam được 5 năm rồi." },
    { id: 19, unit: 3, unitName: "Nhóm 3: Dấu Hiệu 2 Thì Hoàn Thành", word: "already", ipa: "/ɔːlˈredi/", pos: "adverb", meaning: "đã... rồi (Hiện tại hoàn thành)", collocation: "have already finished", example: "I have already done my homework.", exampleVi: "Tôi đã làm xong bài tập về nhà rồi." },
    { id: 20, unit: 3, unitName: "Nhóm 3: Dấu Hiệu 2 Thì Hoàn Thành", word: "just", ipa: "/dʒʌst/", pos: "adverb", meaning: "vừa mới (Hiện tại hoàn thành)", collocation: "have just arrived / has just eaten", example: "He has just washed his hands.", exampleVi: "Anh ấy vừa mới rửa tay xong." },
    { id: 21, unit: 3, unitName: "Nhóm 3: Dấu Hiệu 2 Thì Hoàn Thành", word: "yet", ipa: "/jet/", pos: "adverb", meaning: "chưa (dùng cuối câu phủ định/hỏi - HTHT)", collocation: "haven't finished yet", example: "We haven't eaten lunch yet.", exampleVi: "Chúng tôi vẫn chưa ăn trưa." },
    { id: 22, unit: 3, unitName: "Nhóm 3: Dấu Hiệu 2 Thì Hoàn Thành", word: "ever / never", ipa: "/ˈevə/ • /ˈnevə/", pos: "adverb", meaning: "đã từng / chưa bao giờ (HTHT)", collocation: "Have you ever...? / have never seen", example: "I have never seen snow before.", exampleVi: "Tôi chưa bao giờ nhìn thấy tuyết trước đây." },
    { id: 23, unit: 3, unitName: "Nhóm 3: Dấu Hiệu 2 Thì Hoàn Thành", word: "before", ipa: "/bɪˈfɔː/", pos: "conj / prep", meaning: "trước khi (Quá khứ hoàn thành + QKĐ)", collocation: "had left before I arrived", example: "The bus had left before I arrived.", exampleVi: "Xe buýt đã rời đi trước khi tôi tới." },
    { id: 24, unit: 3, unitName: "Nhóm 3: Dấu Hiệu 2 Thì Hoàn Thành", word: "by the time", ipa: "/baɪ ðə taɪm/", pos: "conj. phr.", meaning: "vào lúc mà... (Quá khứ hoàn thành + QKĐ)", collocation: "by the time mom came home", example: "By the time mom came home, I had cleaned my room.", exampleVi: "Vào lúc mẹ về nhà thì tôi đã dọn phòng xong rồi." }
  ],

  grammarModules: [
    {
      id: "gram1",
      title: "1. Bản Đồ 8 Thì Cho Bé 6 Tuổi & Nhóm 1: 3 Thì ĐƠN",
      focus: "Cỗ Máy Thời Gian 3 Ngăn • HTĐ: S + V(s/es) • QKĐ: S + V2/ed • TLĐ: S + will + V0",
      formula: "HTĐ: S + V(s/es)   |   QKĐ: S + V2/ed   |   TLĐ: S + will + V0",
      equivalent: "3 Thì ĐƠN = Kể chuyện bình thường ở 3 ngăn: Hôm nay (📍) — Hôm qua (⏪) — Ngày mai (⏩)",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#1d4ed8;">🚀 CỖ MÁY THỜI GIAN 3 NGĂN &amp; 3 NHÓM BẠN THÂN (Bé 6 tuổi đọc là hiểu ngay!):</strong><br>
            Hãy tưởng tượng thời gian như một chiếc hộp có <strong>3 ngăn</strong>: <strong>Quá khứ ⏪ (Hôm qua)</strong> — <strong>Hiện tại 📍 (Hôm nay)</strong> — <strong>Tương lai ⏩ (Ngày mai)</strong>.<br>
            Trong đó có <strong>3 Nhóm Bạn Thân</strong> sống cùng nhau:<br>
            • <strong>Nhóm 1 — Bạn ĐƠN (3 thì):</strong> Chỉ kể chuyện bình thường (ăn, ngủ, đi học).<br>
            • <strong>Nhóm 2 — Bạn TIẾP DIỄN (3 thì):</strong> Lúc nào cũng <em>đang làm dở tay</em> (công thức chung: <code>be + V-ing</code>).<br>
            • <strong>Nhóm 3 — Bạn HOÀN THÀNH (2 thì):</strong> Khoái khoe là mình <em>đã làm xong rồi</em> (<code>have/has + V3/ed</code> hoặc <code>had + V3/ed</code>).
          </div>
          <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong>1️⃣ Hiện tại đơn (HTĐ): <code>S + V(s/es)</code></strong> — Dùng cho <em>thói quen lặp đi lặp lại mỗi ngày</em> hoặc sự thật hiển nhiên.<br>
            • Mẹo nhớ: <code>I / You / We / They</code> ➔ giữ nguyên <code>V0</code>; <code>He / She / It</code> (1 người/1 vật) ➔ thêm đuôi <code>s / es</code>!<br>
            • <em>VD1:</em> <strong>I (S)</strong> <strong>drink (V)</strong> <strong>milk (O)</strong> every day. <em>(Tôi uống sữa mỗi ngày.)</em><br>
            • <em>VD2:</em> <strong>She (S)</strong> <strong>watches (V-es)</strong> <strong>TV (O)</strong> every night. <em>(Cô ấy xem TV mỗi tối.)</em>
          </div>
          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#15803d;">2️⃣ Quá khứ đơn (QKĐ): <code>S + V2/ed</code></strong> — Chuyện <em>đã xảy ra và chấm dứt hẳn trong quá khứ</em> (hôm qua, tuần trước, năm 2020).<br>
            • <em>VD1:</em> <strong>We (S)</strong> <strong>played (V-ed)</strong> <strong>football (O)</strong> yesterday. <em>(Hôm qua chúng tôi đã chơi đá bóng.)</em><br>
            • <em>VD2:</em> <strong>He (S)</strong> <strong>went (V2)</strong> <strong>to school (O)</strong> last Monday. <em>(Thứ Hai tuần trước anh ấy đã đi học.)</em>
          </div>
          <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#b45309;">3️⃣ Tương lai đơn (TLĐ): <code>S + will + V0</code></strong> — Chuyện <em>sẽ làm trong tương lai</em> (ngày mai, tuần tới, quyết định ngay lúc nói).<br>
            • Mẹo siêu dễ: Sau <code>will</code> lúc nào động từ cũng để <strong>nguyên mẫu V0</strong> (không thêm s, không thêm ed)!<br>
            • <em>VD:</em> <strong>I (S)</strong> <strong>will buy (will + V0)</strong> <strong>a cake (O)</strong> tomorrow. <em>(Ngày mai tôi sẽ mua một cái bánh.)</em>
          </div>
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:12px;">
            <strong style="color:#b91c1c;">🚨 BẪY HAY SAI:</strong> Quên thêm <code>s/es</code> khi chủ ngữ là <code>He / She / It / Lan / My cat</code> ở Hiện tại đơn, hoặc lỡ thêm <code>s/ed</code> sau <code>will</code>!
          </div>
        </div>
      `,
      quickQuiz: {
        question: "My little brother ______ his teeth every morning.",
        options: [
          { id: "A", text: "brush" },
          { id: "B", text: "brushes" },
          { id: "C", text: "brushed" },
          { id: "D", text: "will brush" }
        ],
        correct: "B",
        explanation: "Có dấu hiệu 'every morning' (mỗi sáng ➔ Hiện tại đơn). Chủ ngữ 'My little brother' là ngôi thứ 3 số ít (He) ➔ thêm -es thành 'brushes'."
      },
      drills: [
        { id: "g1_1", question: "My little brother ______ his teeth every morning.", options: ["A. brush", "B. brushes", "C. brushed", "D. will brush"], correct: 1, explanation: "Có 'every morning' (HTĐ) + chủ ngữ số ít 'My little brother' ➔ brushes." },
        { id: "g1_2", question: "We ______ a great movie at the cinema last night.", options: ["A. watch", "B. watches", "C. watched", "D. will watch"], correct: 2, explanation: "Có 'last night' (tối qua ➔ Quá khứ đơn) ➔ S + V2/ed ➔ watched." },
        { id: "g1_3", question: "Don't worry! I ______ you with your homework tomorrow.", options: ["A. will help", "B. helped", "C. helps", "D. helping"], correct: 0, explanation: "Có 'tomorrow' (ngày mai ➔ Tương lai đơn) ➔ S + will + V0 ➔ will help." }
      ]
    },
    {
      id: "gram2",
      title: "2. Nhóm 2: 3 Thì TIẾP DIỄN (Chung 1 Công Thức Gốc: be + V-ing)",
      focus: "HTTD: am/is/are + V-ing • QKTD: was/were + V-ing • TLTD: will be + V-ing",
      formula: "GỐC: S + be + V-ing   ➔   am/is/are | was/were | will be + V-ing",
      equivalent: "Chỉ cần đổi chữ 'be' theo 3 ngăn thời gian, còn đuôi V-ing GIỮ NGUYÊN 100%!",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#1d4ed8;">🎬 BÍ KÍP BÉ 6 TUỔI NHỚ 3 THÌ TIẾP DIỄN TRONG 5 GIÂY:</strong><br>
            Cứ tưởng tượng con đang bấm nút <strong>PAUSE (Tạm dừng video)</strong> đúng ngay khoảnh khắc ai đó <strong>ĐANG LÀM DỞ TAY</strong>! Cả 3 thì chỉ dùng <strong>DUY NHẤT 1 công thức gốc <code>S + be + V-ing</code></strong>, chỉ đổi màu chiếc áo <code>be</code>:<br>
            • <strong>📍 Hiện tại tiếp diễn (HTTD):</strong> <code>S + am / is / are + V-ing</code> (Đang làm ngay lúc này: <em>now, right now, at the moment, Look!</em>)<br>
            • <strong>⏪ Quá khứ tiếp diễn (QKTD):</strong> <code>S + was / were + V-ing</code> (Đang làm vào <em>đúng 1 giờ cụ thể hôm qua</em> hoặc <em>đang làm thì việc khác xen vào</em>)<br>
            • <strong>⏩ Tương lai tiếp diễn (TLTD):</strong> <code>S + will be + V-ing</code> (Sẽ đang làm vào <em>đúng 1 giờ cụ thể ngày mai</em>: <em>at 8 p.m. tomorrow, at this time tomorrow</em>)
          </div>
          <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong>💡 Ví Dụ Song Ngữ Phân Tích S – V – O:</strong><br>
            • <em>HTTD:</em> <strong>Look! The cat (S)</strong> <strong>is chasing (is + V-ing)</strong> <strong>a mouse (O)</strong> right now. <em>(Nhìn kìa! Con mèo đang đuổi theo con chuột ngay lúc này.)</em><br>
            • <em>QKTD:</em> <strong>I (S)</strong> <strong>was eating (was + V-ing)</strong> <strong>dinner (O)</strong> at 7 p.m. yesterday. <em>(Lúc 7 giờ tối hôm qua tôi đang ăn tối.)</em><br>
            • <em>TLTD:</em> <strong>At 9 a.m. tomorrow, we (S)</strong> <strong>will be taking (will be + V-ing)</strong> <strong>an English test (O)</strong>. <em>(Lúc 9 giờ sáng mai chúng tôi sẽ đang làm bài kiểm tra tiếng Anh.)</em>
          </div>
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:12px;">
            <strong style="color:#b91c1c;">🚨 BẪY HAY SAI:</strong> Có <code>yesterday</code> nhưng thêm <strong>giờ cụ thể</strong> (<code>at 8 p.m. yesterday</code>) ➔ phải dùng <strong>QKTD (was/were + V-ing)</strong>, KHÔNG dùng QKĐ! Tương tự, <code>at 8 p.m. tomorrow</code> ➔ dùng <strong>TLTD (will be + V-ing)</strong>!
          </div>
        </div>
      `,
      quickQuiz: {
        question: "At 8 p.m. yesterday, my sister ______ a book in her bedroom.",
        options: [
          { id: "A", text: "is reading" },
          { id: "B", text: "reads" },
          { id: "C", text: "was reading" },
          { id: "D", text: "will be reading" }
        ],
        correct: "C",
        explanation: "Có giờ cụ thể trong quá khứ 'At 8 p.m. yesterday' ➔ Quá khứ tiếp diễn (S + was/were + V-ing). Chủ ngữ 'my sister' số ít ➔ was reading."
      },
      drills: [
        { id: "g2_1", question: "Listen! Someone ______ the piano in the next room.", options: ["A. plays", "B. played", "C. is playing", "D. was playing"], correct: 2, explanation: "Có 'Listen!' (Nghe kìa! ➔ đang diễn ra ngay lúc nói) ➔ HTTD: is playing." },
        { id: "g2_2", question: "At 8 p.m. yesterday, my sister ______ a book in her bedroom.", options: ["A. is reading", "B. reads", "C. was reading", "D. will be reading"], correct: 2, explanation: "Có giờ cụ thể trong quá khứ 'At 8 p.m. yesterday' ➔ QKTD: was reading." },
        { id: "g2_3", question: "At this time tomorrow, they ______ on the plane to Japan.", options: ["A. will be sitting", "B. are sitting", "C. sat", "D. were sitting"], correct: 0, explanation: "Có 'At this time tomorrow' (vào giờ này ngày mai) ➔ TLTD: will be sitting." }
      ]
    },
    {
      id: "gram3",
      title: "3. Nhóm 3: 2 Thì HOÀN THÀNH & Công Thức Bị Động Cực Quan Trọng",
      focus: "HTHT: have/has + V3/ed (BĐ: have/has been + V3/ed) • QKHT: had + V3/ed (BĐ: had been + V3/ed)",
      formula: "HTHT: S + have/has + V3/ed   |   QKHT: S + had + V3/ed",
      equivalent: "BỊ ĐỘNG (khi chủ ngữ BỊ / ĐƯỢC tác động): thêm chữ 'been' vào giữa ➔ have/has been + V3/ed & had been + V3/ed",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#15803d;">🏆 1️⃣ Hiện tại hoàn thành (HTHT): <code>S + have / has + V3/ed</code></strong><br>
            • Hiểu kiểu bé 6 tuổi: <strong>"Bắc cầu từ quá khứ tới hiện tại"</strong> — làm từ trước rồi nhưng kết quả vẫn còn dính tới hôm nay (hoặc vừa mới xong, chưa biết làm lúc nào).<br>
            • Chọn <code>have / has</code>: <code>I / You / We / They</code> ➔ <code>have</code>; <code>He / She / It</code> ➔ <code>has</code>.<br>
            • <em>VD Chủ động:</em> <strong>I (S)</strong> <strong>have finished (have + V3/ed)</strong> <strong>my homework (O)</strong> already. <em>(Tôi đã làm xong bài tập rồi — giờ được đi chơi!)</em><br>
            • <strong>🛡️ Dạng BỊ ĐỘNG HTHT: <code>S + have / has been + V3/ed</code></strong> (khi chủ ngữ là vật/người <strong>bị hoặc được</strong> làm gì đó):<br>
            • <em>VD Bị động:</em> <strong>The cake (S - bị ăn)</strong> <strong>has been eaten (has been + V3)</strong> by the cat. <em>(Cái bánh đã bị con mèo ăn mất rồi.)</em>
          </div>
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:14px; margin-bottom:12px;">
            <strong style="color:#1d4ed8;">⏪⏪ 2️⃣ Quá khứ hoàn thành (QKHT): <code>S + had + V3/ed</code></strong><br>
            • Hiểu kiểu bé 6 tuổi: <strong>"Quá khứ của Quá khứ" (Chuyện xảy ra TRƯỚC 1 chuyện khác trong quá khứ)</strong>! Rất dễ nhớ: mọi chủ ngữ (I, He, She, They...) đều dùng chung 1 chữ <code>had</code>!<br>
            • <em>VD Chủ động:</em> <strong>The train (S)</strong> <strong>had left (had + V3)</strong> before <strong>I (S)</strong> <strong>arrived (V2/ed)</strong>. <em>(Tàu đã chạy trước khi tôi tới — Tàu chạy TRƯỚC ➔ had left; Tôi tới SAU ➔ arrived.)</em><br>
            • <strong>🛡️ Dạng BỊ ĐỘNG QKHT: <code>S + had been + V3/ed</code></strong> (khi chủ ngữ <strong>đã bị / đã được</strong> làm gì trước một mốc quá khứ):<br>
            • <em>VD Bị động:</em> <strong>The room (S - được dọn)</strong> <strong>had been cleaned (had been + V3)</strong> before the guests came. <em>(Căn phòng đã được dọn sạch trước khi khách đến.)</em>
          </div>
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:12px;">
            <strong style="color:#b91c1c;">🚨 BẪY HAY SAI:</strong> Nhìn chủ ngữ trước khi chia! Nếu chủ ngữ là đồ vật (<code>The house, The letter, The cake</code>) không tự làm hành động được ➔ nhớ nhét chữ <strong><code>been</code></strong> vào ngay: <code>has/have been + V3/ed</code> hoặc <code>had been + V3/ed</code>!
          </div>
        </div>
      `,
      quickQuiz: {
        question: "The classroom ______ before the teacher arrived this morning.",
        options: [
          { id: "A", text: "had cleaned" },
          { id: "B", text: "had been cleaned" },
          { id: "C", text: "has cleaned" },
          { id: "D", text: "is cleaning" }
        ],
        correct: "B",
        explanation: "Hành động dọn lớp xảy ra TRƯỚC lúc thầy đến ('before the teacher arrived' ➔ QKHT). Chủ ngữ 'The classroom' là vật (được dọn ➔ Bị động) ➔ had been cleaned."
      },
      drills: [
        { id: "g3_1", question: "She ______ in Da Nang since 2019.", options: ["A. lived", "B. lives", "C. has lived", "D. is living"], correct: 2, explanation: "Có 'since 2019' (kể từ 2019 tới nay ➔ HTHT). Chủ ngữ 'She' ➔ has lived." },
        { id: "g3_2", question: "By the time we got to the station, the bus ______.", options: ["A. leaves", "B. has left", "C. had left", "D. is leaving"], correct: 2, explanation: "Có 'By the time + QKĐ (got)' ➔ vế còn lại chia QKHT (xảy ra trước) ➔ had left." },
        { id: "g3_3", question: "The classroom ______ before the teacher arrived this morning.", options: ["A. had cleaned", "B. had been cleaned", "C. has cleaned", "D. is cleaning"], correct: 1, explanation: "Xảy ra trước 'arrived' (QKHT) + 'The classroom' được dọn (Bị động) ➔ had been cleaned." },
        { id: "g3_4", question: "All the tickets ______ already. We cannot buy one now.", options: ["A. have been sold", "B. have sold", "C. had sold", "D. sold"], correct: 0, explanation: "Có 'already' + kết quả ở hiện tại ('now' ➔ HTHT). 'All the tickets' bị bán hết (Bị động) ➔ have been sold." }
      ]
    },
    {
      id: "gram4",
      title: "4. Bảng Tóm Tắt Thần Thánh & 4 Cái Bẫy Hay Sai Nhất",
      focus: "When / While • Before / After • Since / For • Chủ ngữ số ít He / She / It",
      formula: "Nhìn 1 bảng — Nhớ trọn 8 thì — Né sạch 4 cái bẫy!",
      equivalent: "Đọc từ khóa thời gian trước ➔ Kiểm tra Chủ động hay Bị động ➔ Chốt đáp án 100%!",
      theoryHtml: `
        <div class="grammar-rule-card">
          <div style="overflow-x:auto; margin-bottom:14px;">
            <table style="width:100%; border-collapse:collapse; font-size:0.92rem; background:#ffffff; border:1px solid #e2e8f0; border-radius:8px;">
              <thead>
                <tr style="background:#eff6ff; color:#1e3a8a;">
                  <th style="padding:10px; border:1px solid #cbd5e1; text-align:left;">Nhóm</th>
                  <th style="padding:10px; border:1px solid #cbd5e1; text-align:left;">Tên Thì</th>
                  <th style="padding:10px; border:1px solid #cbd5e1; text-align:left;">Công Thức Chuẩn</th>
                  <th style="padding:10px; border:1px solid #cbd5e1; text-align:left;">Từ Khóa Vàng</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style="padding:8px; border:1px solid #e2e8f0;" rowspan="3"><strong>ĐƠN</strong></td><td style="padding:8px; border:1px solid #e2e8f0;">Hiện tại đơn</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>S + V(s/es)</code></td><td style="padding:8px; border:1px solid #e2e8f0;">every day, usually, always</td></tr>
                <tr><td style="padding:8px; border:1px solid #e2e8f0;">Quá khứ đơn</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>S + V2/ed</code></td><td style="padding:8px; border:1px solid #e2e8f0;">yesterday, last..., ...ago</td></tr>
                <tr><td style="padding:8px; border:1px solid #e2e8f0;">Tương lai đơn</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>S + will + V0</code></td><td style="padding:8px; border:1px solid #e2e8f0;">tomorrow, next..., tonight</td></tr>
                <tr style="background:#f8fafc;"><td style="padding:8px; border:1px solid #e2e8f0;" rowspan="3"><strong>TIẾP DIỄN</strong><br><em>(be + V-ing)</em></td><td style="padding:8px; border:1px solid #e2e8f0;">Hiện tại TD</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>S + am/is/are + V-ing</code></td><td style="padding:8px; border:1px solid #e2e8f0;">now, at the moment, Look!</td></tr>
                <tr style="background:#f8fafc;"><td style="padding:8px; border:1px solid #e2e8f0;">Quá khứ TD</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>S + was/were + V-ing</code></td><td style="padding:8px; border:1px solid #e2e8f0;">at 8 p.m. yesterday, while</td></tr>
                <tr style="background:#f8fafc;"><td style="padding:8px; border:1px solid #e2e8f0;">Tương lai TD</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>S + will be + V-ing</code></td><td style="padding:8px; border:1px solid #e2e8f0;">at this time tomorrow</td></tr>
                <tr><td style="padding:8px; border:1px solid #e2e8f0;" rowspan="2"><strong>HOÀN THÀNH</strong></td><td style="padding:8px; border:1px solid #e2e8f0;">Hiện tại HT</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>S + have/has + V3/ed</code><br><small>(BĐ: <code>have/has been + V3/ed</code>)</small></td><td style="padding:8px; border:1px solid #e2e8f0;">since, for, already, just, yet</td></tr>
                <tr><td style="padding:8px; border:1px solid #e2e8f0;">Quá khứ HT</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>S + had + V3/ed</code><br><small>(BĐ: <code>had been + V3/ed</code>)</small></td><td style="padding:8px; border:1px solid #e2e8f0;">before, after, by the time</td></tr>
              </tbody>
            </table>
          </div>
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:14px;">
            <strong style="color:#b91c1c;">🚨 4 CÁI BẪY HỌC SINH HAY SAI NHẤT (Ghi nhớ để không bao giờ mất điểm!):</strong><br>
            • <strong>Bẫy 1 — When &amp; While:</strong> Việc <em>đang làm dở</em> dùng <code>was/were + V-ing</code>, việc <em>bất ngờ chen ngang</em> dùng <code>V2/ed</code>. (VD: <em>While I <strong>was cooking</strong>, the phone <strong>rang</strong>.</em>)<br>
            • <strong>Bẫy 2 — Before &amp; After:</strong> Chuyện làm <strong>TRƯỚC</strong> luôn là <code>had + V3/ed</code>; chuyện làm <strong>SAU</strong> luôn là <code>V2/ed</code>. (<code>QKHT + before + QKĐ</code> | <code>QKĐ + after + QKHT</code>).<br>
            • <strong>Bẫy 3 — Since &amp; For:</strong> <code>since + MỐC thời gian</code> (since 2022, since Monday); <code>for + KHOẢNG thời gian</code> (for 3 years, for 2 hours).<br>
            • <strong>Bẫy 4 — Chủ ngữ số ít (He / She / It / 1 người):</strong> HTĐ phải có <code>s/es</code>; HTTD dùng <code>is</code>; QKTD dùng <code>was</code>; HTHT dùng <code>has</code>!
          </div>
        </div>
      `,
      quickQuiz: {
        question: "While we ______ dinner last night, the lights suddenly went out.",
        options: [
          { id: "A", text: "have" },
          { id: "B", text: "had" },
          { id: "C", text: "were having" },
          { id: "D", text: "are having" }
        ],
        correct: "C",
        explanation: "Bẫy When/While: Đang ăn tối (hành động dài đang diễn ra ➔ QKTD: were having) thì đèn bất ngờ tắt (hành động chen ngang ➔ QKĐ: went out)."
      },
      drills: [
        { id: "g4_1", question: "While we ______ dinner last night, the lights suddenly went out.", options: ["A. have", "B. had", "C. were having", "D. are having"], correct: 2, explanation: "Hành động đang diễn ra trong quá khứ (sau While) ➔ QKTD: were having." },
        { id: "g4_2", question: "We have been best friends ______ five years.", options: ["A. since", "B. for", "C. ago", "D. yesterday"], correct: 1, explanation: "'five years' là KHOẢNG thời gian ➔ dùng 'for'." },
        { id: "g4_3", question: "After Nam ______ his homework, he went to bed.", options: ["A. finishes", "B. has finished", "C. had finished", "D. is finishing"], correct: 2, explanation: "Làm bài tập XẢY RA TRƯỚC khi đi ngủ ('went') ➔ QKHT: had finished." }
      ]
    }
  ]
};

window.LECTURE_DATA = LECTURE_DATA;
