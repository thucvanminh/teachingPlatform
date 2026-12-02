window.PRINCESS_LESSON = {
  meta: {
    title: '🚂 Đoàn Tàu Phép Thuật Mùa Đông: Thứ Tự Thực Hiện Phép Tính',
    dateBadge: '❄️ Ga Tuyết Pha Lê • 02/12/2026',
    subtitleHtml: 'Dành tặng Công chúa nhỏ <strong>an_lake</strong> thông thái • Chinh phục <strong>Biểu Thức Có Ngoặc &amp; Không Ngoặc</strong>!',
    storyTabLabel: '📖 1. Bí Kíp Đoàn Tàu',
    simTabLabel: '🪄 2. Đũa Thần Tính Biểu Thức',
    quizTabLabel: '👑 3. Đấu Trường 20 Ga Tàu',
    parentsTabLabel: '💌 4. Cẩm Nang Ba Mẹ',
    footerHtml: '👑 Học viện Toán Công Chúa • Bé <strong>An Lake</strong> • 02/12/2026'
  },
  story: {
    emoji: '👸🚂❄️✨',
    html: `
      <p>Hôm nay Công chúa <strong>An Lake</strong> lên chuyến <strong>Đoàn Tàu Phép Thuật Mùa Đông</strong> qua 20 nhà ga lấp lánh! ❄️</p>
      <p style="margin-top:8px;">Mỗi toa tàu mang một <strong>biểu thức</strong> gồm nhiều phép tính (+, &minus;, &times;, :). Để tàu chạy đúng đường ray và không bị trật bánh, Công chúa hãy nhớ <strong>3 Quy Tắc Vàng</strong> dưới đây nhé!</p>
    `,
    imgSrc: '/images/lop1/magic_train_0212/lecture_magic_train_0212.svg',
    imgAlt: '3 Quy tắc vàng Đoàn Tàu Phép Thuật',
    stepsTitle: '🪄 3 Quy Tắc Vàng Thứ Tự Thực Hiện Phép Tính',
    steps: [
      {
        badge: 'Quy tắc 1: Cùng bậc',
        color: '#3B82F6',
        html: 'Nếu biểu thức chỉ có <strong>+ , &minus;</strong> HOẶC chỉ có <strong>&times; , :</strong>, ta tính lần lượt từ <strong>TRÁI sang PHẢI</strong>!'
      },
      {
        badge: 'Quy tắc 2: Nhân chia trước',
        color: '#EC4899',
        html: 'Nếu có đủ <strong>+, &minus;, &times;, :</strong> (không có ngoặc), luôn tính <strong>NHÂN, CHIA trước</strong> rồi mới <strong>CỘNG, TRỪ sau</strong>!'
      },
      {
        badge: 'Quy tắc 3: Trong ngoặc ( )',
        color: '#F59E0B',
        html: 'Gặp toa VIP có dấu ngoặc <strong>( ... )</strong> thì tính <strong>TRONG NGOẶC TRƯỚC</strong>, ngoài ngoặc tính sau!'
      },
      {
        badge: 'Mẹo Kiểm Tra Nhanh',
        color: '#10B981',
        html: 'Luôn gạch chân phần phép tính làm ở <strong>Bước 1</strong> và hạ nguyên các số chưa tính xuống đúng vị trí!'
      }
    ],
    examplesTitle: '✨ 2 Ví Dụ Mẫu Trên Đường Ray Tuyết',
    examples: [
      {
        title: '🚂 Ví dụ 1: Không có ngoặc (125 + 24 × 3)',
        titleColor: '#BE185D',
        html: 'Có phép cộng và phép nhân ➔ Làm <strong>24 &times; 3</strong> trước, rồi cộng <strong>125</strong>!',
        formula: '125 + 24 × 3 = 125 + 72 = 197'
      },
      {
        title: '🌟 Ví dụ 2: Có dấu ngoặc ((148 + 32) : 5)',
        titleColor: '#B45309',
        html: 'Có dấu ngoặc ( ) ➔ Tính <strong>148 + 32</strong> trong ngoặc trước, rồi chia cho <strong>5</strong>!',
        formula: '(148 + 32) : 5 = 180 : 5 = 36'
      }
    ]
  },
  sim: {
    title: '🪄 Đũa Thần Giải Biểu Thức Từng Bước',
    subtitle: 'Chọn một biểu thức và bấm "Bước Tiếp Theo" để xem tàu chạy qua từng bước tính nhé!',
    cases: [
      {
        label: '🚂 120 : 4 × 3',
        dividend: '120 : 4 × 3',
        divisor: 'Cùng bậc',
        steps: [
          { rows: [], q: '?', msg: 'Chỉ có chia và nhân ➔ Tính từ <strong>TRÁI sang PHẢI</strong>!' },
          { rows: ['= 30 × 3'], q: 'Bước 1', msg: 'Bước 1: Lấy <strong>120 : 4 = 30</strong>. Hạ <strong>× 3</strong> xuống.' },
          { rows: ['= 30 × 3', '= 90'], q: '90', msg: 'Bước 2: Lấy <strong>30 × 3 = 90</strong>. Hoàn thành!' }
        ]
      },
      {
        label: '💖 125 + 24 × 3',
        dividend: '125 + 24 × 3',
        divisor: '× trước',
        steps: [
          { rows: [], q: '?', msg: 'Có cộng và nhân ➔ Làm <strong>NHÂN trước, CỘNG sau</strong>!' },
          { rows: ['= 125 + 72'], q: 'Bước 1', msg: 'Bước 1: Hạ <strong>125 +</strong>, tính <strong>24 × 3 = 72</strong>.' },
          { rows: ['= 125 + 72', '= 197'], q: '197', msg: 'Bước 2: Lấy <strong>125 + 72 = 197</strong>. Tuyệt vời!' }
        ]
      },
      {
        label: '⭐ (148 + 32) : 5',
        dividend: '(148 + 32) : 5',
        divisor: 'Ngoặc ( )',
        steps: [
          { rows: [], q: '?', msg: 'Có dấu ngoặc ( ) ➔ Tính <strong>TRONG NGOẶC trước</strong>!' },
          { rows: ['= 180 : 5'], q: 'Bước 1', msg: 'Bước 1: Tính <strong>148 + 32 = 180</strong>. Hạ <strong>: 5</strong> xuống.' },
          { rows: ['= 180 : 5', '= 36'], q: '36', msg: 'Bước 2: Lấy <strong>180 : 5 = 36</strong>. Xuất sắc!' }
        ]
      }
    ]
  },
  quiz: {
    title: '👑 Đấu Trường 20 Ga Tàu Phép Thuật',
    winTitle: 'CHÚC MỪNG CÔNG CHÚA AN LAKE!',
    winSummaryHtml: 'Công chúa đã xuất sắc vượt qua trọn vẹn <strong>20/20 ga tàu</strong> và làm chủ hoàn toàn Thứ tự thực hiện phép tính! 🚂❄️👑',
    questions: [
      {
        prompt: '🚂 <strong>Ga số 1:</strong> Tính giá trị biểu thức: <strong>245 &minus; 80 + 35</strong>',
        img: '/images/lop1/magic_train_0212/q01.svg',
        options: [
          { id: 'A', text: '130' },
          { id: 'B', text: '200' },
          { id: 'C', text: '190' },
          { id: 'D', text: '210' }
        ],
        correct: 'B',
        explain: 'Chỉ có trừ và cộng nên tính từ trái sang phải: 245 - 80 = 165, rồi 165 + 35 = 200!'
      },
      {
        prompt: '🚂 <strong>Ga số 2:</strong> Tính giá trị biểu thức: <strong>120 : 4 &times; 3</strong>',
        img: '/images/lop1/magic_train_0212/q02.svg',
        options: [
          { id: 'A', text: '10' },
          { id: 'B', text: '60' },
          { id: 'C', text: '80' },
          { id: 'D', text: '90' }
        ],
        correct: 'D',
        explain: 'Chỉ có chia và nhân nên tính từ trái sang phải: 120 : 4 = 30, rồi 30 × 3 = 90!'
      },
      {
        prompt: '🚂 <strong>Ga số 3:</strong> Tính giá trị biểu thức: <strong>125 + 24 &times; 3</strong>',
        img: '/images/lop1/magic_train_0212/q03.svg',
        options: [
          { id: 'A', text: '197' },
          { id: 'B', text: '447' },
          { id: 'C', text: '187' },
          { id: 'D', text: '207' }
        ],
        correct: 'A',
        explain: 'Nhân trước, cộng sau: 24 × 3 = 72, rồi 125 + 72 = 197!'
      },
      {
        prompt: '🚂 <strong>Ga số 4:</strong> Tính giá trị biểu thức: <strong>350 &minus; 240 : 4</strong>',
        img: '/images/lop1/magic_train_0212/q04.svg',
        options: [
          { id: 'A', text: '280' },
          { id: 'B', text: '300' },
          { id: 'C', text: '290' },
          { id: 'D', text: '270' }
        ],
        correct: 'C',
        explain: 'Chia trước, trừ sau: 240 : 4 = 60, rồi 350 - 60 = 290!'
      },
      {
        prompt: '🚂 <strong>Ga số 5:</strong> Tính giá trị biểu thức: <strong>(148 + 32) : 5</strong>',
        img: '/images/lop1/magic_train_0212/q05.svg',
        options: [
          { id: 'A', text: '35' },
          { id: 'B', text: '36' },
          { id: 'C', text: '38' },
          { id: 'D', text: '34' }
        ],
        correct: 'B',
        explain: 'Trong ngoặc trước: 148 + 32 = 180, rồi 180 : 5 = 36!'
      },
      {
        prompt: '🚂 <strong>Ga số 6:</strong> Tính giá trị biểu thức: <strong>4 &times; (215 &minus; 125)</strong>',
        img: '/images/lop1/magic_train_0212/q06.svg',
        options: [
          { id: 'A', text: '360' },
          { id: 'B', text: '320' },
          { id: 'C', text: '380' },
          { id: 'D', text: '340' }
        ],
        correct: 'A',
        explain: 'Trong ngoặc trước: 215 - 125 = 90, rồi 4 × 90 = 360!'
      },
      {
        prompt: '🚂 <strong>Ga số 7:</strong> Tính giá trị biểu thức: <strong>315 : 3 + 145</strong>',
        img: '/images/lop1/magic_train_0212/q07.svg',
        options: [
          { id: 'A', text: '160' },
          { id: 'B', text: '240' },
          { id: 'C', text: '260' },
          { id: 'D', text: '250' }
        ],
        correct: 'D',
        explain: 'Chia trước, cộng sau: 315 : 3 = 105 (nhớ số 0 ở thương!), rồi 105 + 145 = 250!'
      },
      {
        prompt: '🚂 <strong>Ga số 8:</strong> Tính giá trị biểu thức: <strong>500 &minus; 115 &times; 4</strong>',
        img: '/images/lop1/magic_train_0212/q08.svg',
        options: [
          { id: 'A', text: '50' },
          { id: 'B', text: '60' },
          { id: 'C', text: '40' },
          { id: 'D', text: '30' }
        ],
        correct: 'C',
        explain: 'Nhân trước, trừ sau: 115 × 4 = 460, rồi 500 - 460 = 40!'
      },
      {
        prompt: '🚂 <strong>Ga số 9:</strong> Tính giá trị biểu thức: <strong>(462 &minus; 142) : 4</strong>',
        img: '/images/lop1/magic_train_0212/q09.svg',
        options: [
          { id: 'A', text: '80' },
          { id: 'B', text: '70' },
          { id: 'C', text: '90' },
          { id: 'D', text: '85' }
        ],
        correct: 'A',
        explain: 'Trong ngoặc trước: 462 - 142 = 320, rồi 320 : 4 = 80!'
      },
      {
        prompt: '🚂 <strong>Ga số 10:</strong> Tính giá trị biểu thức: <strong>216 : 3 &times; 2</strong>',
        img: '/images/lop1/magic_train_0212/q10.svg',
        options: [
          { id: 'A', text: '36' },
          { id: 'B', text: '124' },
          { id: 'C', text: '134' },
          { id: 'D', text: '144' }
        ],
        correct: 'D',
        explain: 'Chỉ có chia và nhân nên tính từ trái sang phải: 216 : 3 = 72, rồi 72 × 2 = 144!'
      },
      {
        prompt: '🚂 <strong>Ga số 11:</strong> Tính giá trị biểu thức: <strong>(108 + 112) &times; 3</strong>',
        img: '/images/lop1/magic_train_0212/q11.svg',
        options: [
          { id: 'A', text: '630' },
          { id: 'B', text: '660' },
          { id: 'C', text: '690' },
          { id: 'D', text: '640' }
        ],
        correct: 'B',
        explain: 'Trong ngoặc trước: 108 + 112 = 220, rồi 220 × 3 = 660!'
      },
      {
        prompt: '🚂 <strong>Ga số 12:</strong> Tính giá trị biểu thức: <strong>185 + 615 : 3</strong>',
        img: '/images/lop1/magic_train_0212/q12.svg',
        options: [
          { id: 'A', text: '210' },
          { id: 'B', text: '380' },
          { id: 'C', text: '390' },
          { id: 'D', text: '400' }
        ],
        correct: 'C',
        explain: 'Chia trước, cộng sau: 615 : 3 = 205, rồi 185 + 205 = 390!'
      },
      {
        prompt: '🚂 <strong>Ga số 13:</strong> Tính giá trị biểu thức: <strong>(525 + 105) : 6</strong>',
        img: '/images/lop1/magic_train_0212/q13.svg',
        options: [
          { id: 'A', text: '105' },
          { id: 'B', text: '15' },
          { id: 'C', text: '115' },
          { id: 'D', text: '106' }
        ],
        correct: 'A',
        explain: 'Trong ngoặc trước: 525 + 105 = 630, rồi 630 : 6 = 105!'
      },
      {
        prompt: '🚂 <strong>Ga số 14:</strong> Tính giá trị biểu thức: <strong>750 &minus; 824 : 4</strong>',
        img: '/images/lop1/magic_train_0212/q14.svg',
        options: [
          { id: 'A', text: '524' },
          { id: 'B', text: '534' },
          { id: 'C', text: '554' },
          { id: 'D', text: '544' }
        ],
        correct: 'D',
        explain: 'Chia trước, trừ sau: 824 : 4 = 206, rồi 750 - 206 = 544!'
      },
      {
        prompt: '🚂 <strong>Ga số 15:</strong> Tính giá trị biểu thức: <strong>124 &times; 2 + 306 : 3</strong>',
        img: '/images/lop1/magic_train_0212/q15.svg',
        options: [
          { id: 'A', text: '340' },
          { id: 'B', text: '350' },
          { id: 'C', text: '360' },
          { id: 'D', text: '330' }
        ],
        correct: 'B',
        explain: 'Tính hai cụm nhân, chia trước: 124 × 2 = 248 và 306 : 3 = 102, rồi 248 + 102 = 350!'
      },
      {
        prompt: '🚂 <strong>Ga số 16:</strong> Tính giá trị biểu thức: <strong>640 : (12 &minus; 4)</strong>',
        img: '/images/lop1/magic_train_0212/q16.svg',
        options: [
          { id: 'A', text: '60' },
          { id: 'B', text: '70' },
          { id: 'C', text: '80' },
          { id: 'D', text: '90' }
        ],
        correct: 'C',
        explain: 'Trong ngoặc trước: 12 - 4 = 8, rồi 640 : 8 = 80!'
      },
      {
        prompt: '🚂 <strong>Ga số 17:</strong> Tính giá trị biểu thức: <strong>3 &times; (145 + 55) &minus; 100</strong>',
        img: '/images/lop1/magic_train_0212/q17.svg',
        options: [
          { id: 'A', text: '500' },
          { id: 'B', text: '400' },
          { id: 'C', text: '600' },
          { id: 'D', text: '450' }
        ],
        correct: 'A',
        explain: 'Trong ngoặc trước: 145 + 55 = 200. Tiếp theo nhân: 3 × 200 = 600. Cuối cùng trừ: 600 - 100 = 500!'
      },
      {
        prompt: '🚂 <strong>Ga số 18:</strong> Đoàn tàu có <strong>4</strong> toa, mỗi toa chở <strong>115</strong> hành khách. Đến ga Tuyết Trắng có <strong>60</strong> hành khách xuống tàu. Hỏi trên tàu còn lại bao nhiêu hành khách? <em>(115 &times; 4 &minus; 60)</em>',
        img: '/images/lop1/magic_train_0212/q18.svg',
        options: [
          { id: 'A', text: '380 hành khách' },
          { id: 'B', text: '400 hành khách' },
          { id: 'C', text: '420 hành khách' },
          { id: 'D', text: '390 hành khách' }
        ],
        correct: 'B',
        explain: 'Tính số khách ban đầu: 115 × 4 = 460. Sau khi 60 khách xuống tàu, còn lại: 460 - 60 = 400 hành khách!'
      },
      {
        prompt: '🚂 <strong>Ga số 19:</strong> Toa 1 có <strong>136</strong> hộp quà, toa 2 có <strong>184</strong> hộp quà. Người ta chia đều tất cả số quà đó vào <strong>4</strong> thùng lớn. Hỏi mỗi thùng có bao nhiêu hộp quà? <em>((136 + 184) : 4)</em>',
        img: '/images/lop1/magic_train_0212/q19.svg',
        options: [
          { id: 'A', text: '70 hộp quà' },
          { id: 'B', text: '90 hộp quà' },
          { id: 'C', text: '75 hộp quà' },
          { id: 'D', text: '80 hộp quà' }
        ],
        correct: 'D',
        explain: 'Gộp tổng số quà trong ngoặc trước: 136 + 184 = 320. Chia đều vào 4 thùng: 320 : 4 = 80 hộp quà!'
      },
      {
        prompt: '👑 <strong>Ga Cuối:</strong> Tính giá trị biểu thức: <strong>(936 &minus; 306) : 3 + 190</strong>',
        img: '/images/lop1/magic_train_0212/q20.svg',
        options: [
          { id: 'A', text: '400' },
          { id: 'B', text: '390' },
          { id: 'C', text: '410' },
          { id: 'D', text: '300' }
        ],
        correct: 'A',
        explain: 'Trong ngoặc trước: 936 - 306 = 630. Chia tiếp: 630 : 3 = 210. Cuối cùng cộng: 210 + 190 = 400!'
      }
    ]
  },
  parents: {
    title: '💌 Cẩm Nang Ba Mẹ Đồng Hành Cùng Bé',
    tips: [
      '<strong>Mục tiêu trọng tâm:</strong> Bé An làm quen với 3 quy tắc vàng của thứ tự thực hiện phép tính: (1) Cùng bậc tính từ trái sang phải; (2) Nhân/Chia trước, Cộng/Trừ sau; (3) Trong ngoặc trước, ngoài ngoặc sau.',
      '<strong>Lỗi hay gặp nhất:</strong> Với biểu thức như <code>125 + 24 × 3</code>, bé dễ cộng <code>125 + 24</code> trước vì thói quen đọc từ trái sang phải. Ba mẹ nhắc bé: <em>"Tìm phép Nhân/Chia hoặc dấu Ngoặc làm Bước 1 trước khi tính!"</em>',
      '<strong>Cách trình bày vở:</strong> Khuyến khích bé viết dấu <code>=</code> thẳng hàng theo từng bước và hạ nguyên những số chưa tính xuống đúng vị trí để không bị sót số.'
    ]
  }
};
