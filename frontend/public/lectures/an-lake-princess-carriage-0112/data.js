window.PRINCESS_LESSON = {
  meta: {
    title: '🐴 Bí Ẩn Chuyến Xe Ngựa Hoàng Gia: Toán Đố Phép Chia Có Dư',
    dateBadge: '❄️ Lễ Hội Mùa Đông • 01/12/2026',
    subtitleHtml: 'Dành tặng Công chúa nhỏ <strong>an_lake</strong> thông thái • Học cách xử lý <strong>Số Dư</strong> trong thực tế!',
    storyTabLabel: '📖 1. Bí Kíp Công Chúa',
    simTabLabel: '🪄 2. Đũa Thần Đặt Tính Chia',
    quizTabLabel: '👑 3. Đấu Trường Thử Thách',
    parentsTabLabel: '💌 4. Cẩm Nang Ba Mẹ',
    footerHtml: '👑 Học viện Toán Công Chúa • Bé <strong>An Lake</strong> • 01/12/2026'
  },
  story: {
    emoji: '👸🐴❄️✨',
    html: `
      <p>Hôm nay Công chúa <strong>An Lake</strong> tổ chức <strong>Lễ Hội Mùa Đông Hoàng Gia</strong>! ❄️</p>
      <p style="margin-top:8px;">Nhưng khi chuẩn bị xe ngựa, giỏ hoa và vương miện, phép chia luôn xuất hiện <strong>số dư lẻ ra</strong>. Lúc nào ta cần <strong>lấy thêm 1 xe (+1)</strong>, lúc nào ta <strong>chỉ lấy phần nguyên</strong>? Hãy cùng khám phá 3 bí kíp vàng dưới đây nhé!</p>
    `,
    imgSrc: '/images/lop1/princess_carriage_0112/lecture_princess_carriage_0112.svg',
    imgAlt: 'Bí kíp xử lý số dư trong toán đố hoàng gia',
    stepsTitle: '🪄 3 Bí Kíp Vàng Giải Toán Đố Phép Chia Có Dư',
    steps: [
      {
        badge: 'Bước 1: Chia Đúng',
        color: '#EC4899',
        html: 'Đặt tính chia từ trái sang phải thật cẩn thận để tìm đúng <strong>Thương</strong> và <strong>Số dư</strong> (nhớ kiểm tra: Số dư &lt; Số chia).'
      },
      {
        badge: 'Dạng 1: Cần Thêm 1 (+1)',
        color: '#10B981',
        html: 'Khi đề hỏi <strong>"cần ít nhất"</strong>, <strong>"chở hết"</strong>, <strong>"đựng hết"</strong>: phần dư còn lẻ vẫn cần chỗ chứa nên đáp án là <strong>Thương + 1</strong>!'
      },
      {
        badge: 'Dạng 2: Chỉ Lấy Thương',
        color: '#7C3AED',
        html: 'Khi đề hỏi <strong>"mua nhiều nhất"</strong>, <strong>"làm tối đa"</strong>, <strong>"đựng đủ"</strong>: phần dư không đủ lập thêm 1 nhóm nên <strong>chỉ lấy Thương</strong>!'
      },
      {
        badge: 'Dạng 3: Hỏi Số Dư / Thiếu',
        color: '#F59E0B',
        html: 'Nếu hỏi <strong>"còn thừa mấy"</strong> $\\rightarrow$ lấy chính <strong>Số dư</strong>. Nếu hỏi <strong>"cần thêm mấy để đủ"</strong> $\\rightarrow$ lấy <strong>Số chia &minus; Số dư</strong>!'
      }
    ],
    examplesTitle: '✨ 2 Ví Dụ Mẫu Nhanh Của Công Chúa',
    examples: [
      {
        title: '🐴 Ví dụ 1: Thuê Xe Ngựa Chở Khách',
        titleColor: '#BE185D',
        html: 'Có <strong>75</strong> vị khách, mỗi xe chở <strong>6</strong> người. Cần ít nhất mấy xe để chở <strong>hết</strong> khách?',
        formula: '75 : 6 = 12 (dư 3) ➔ 3 khách lẻ cần thêm 1 xe ➔ 12 + 1 = 13 xe!'
      },
      {
        title: '👑 Ví dụ 2: Mua Vương Miện Pha Lê',
        titleColor: '#6B21A8',
        html: 'Có <strong>85</strong> xu vàng, mỗi vương miện giá <strong>7</strong> xu. Mua được <strong>nhiều nhất</strong> mấy chiếc?',
        formula: '85 : 7 = 12 (dư 1) ➔ 1 xu lẻ không đủ mua thêm ➔ Tối đa 12 chiếc!'
      }
    ]
  },
  sim: {
    title: '🪄 Phòng Phép Thuật Đặt Tính Chia Từng Bước',
    subtitle: 'Chọn một phép tính từ Lễ Hội Mùa Đông và bấm "Bước Tiếp Theo" để xem đũa thần giải từng bước nhé!',
    cases: [
      {
        label: '🐴 75 : 6 (Xe ngựa)',
        dividend: '75',
        divisor: '6',
        steps: [
          { rows: [], q: '', msg: 'Chuẩn bị chia <strong>75 : 6</strong> để tìm số xe ngựa chở khách!' },
          { rows: ['-6', ' 1'], q: '1', msg: 'Lấy <strong>7 : 6 = 1</strong>. Viết 1 vào thương. 1 &times; 6 = 6, <strong>7 - 6 = 1</strong>.' },
          { rows: ['-6', ' 15', '-12', '  3'], q: '12 (dư 3)', msg: 'Hạ <strong>5</strong> được <strong>15</strong>. Lấy <strong>15 : 6 = 2</strong> (dư 3). Vậy 12 xe đầy và còn dư 3 khách ➔ Cần <strong>12 + 1 = 13 xe</strong>!' }
        ]
      },
      {
        label: '🌹 148 : 5 (Giỏ hoa)',
        dividend: '148',
        divisor: '5',
        steps: [
          { rows: [], q: '', msg: 'Chuẩn bị chia <strong>148 : 5</strong> để xếp hoa hồng tuyết vào giỏ!' },
          { rows: ['-10', '  4'], q: '2', msg: 'Vì 1 &lt; 5, gộp <strong>14 : 5 = 2</strong>. 2 &times; 5 = 10, <strong>14 - 10 = 4</strong>.' },
          { rows: ['-10', '  48', ' -45', '   3'], q: '29 (dư 3)', msg: 'Hạ <strong>8</strong> được <strong>48</strong>. <strong>48 : 5 = 9</strong> (dư 3). Còn 3 bông lẻ nên cần <strong>29 + 1 = 30 giỏ</strong>!' }
        ]
      },
      {
        label: '👗 165 : 4 (May váy)',
        dividend: '165',
        divisor: '4',
        steps: [
          { rows: [], q: '', msg: 'Chuẩn bị chia <strong>165 : 4</strong> xem may được tối đa bao nhiêu bộ váy!' },
          { rows: ['-16', '  0'], q: '4', msg: 'Gộp <strong>16 : 4 = 4</strong>. 4 &times; 4 = 16, <strong>16 - 16 = 0</strong>.' },
          { rows: ['-16', '  05', '  -4', '   1'], q: '41 (dư 1)', msg: 'Hạ <strong>5</strong>. <strong>5 : 4 = 1</strong> (dư 1). Còn dư 1 mét vải không đủ may thêm bộ nào ➔ Tối đa <strong>41 bộ váy</strong>!' }
        ]
      }
    ]
  },
  quiz: {
    title: '👑 Đấu Trường Thử Thách Lễ Hội Mùa Đông',
    winTitle: 'CHÚC MỪNG CÔNG CHÚA AN LAKE!',
    winSummaryHtml: 'Công chúa đã giải mã xuất sắc toàn bộ <strong>12/12 bài toán đố phép chia có dư</strong> và giúp Lễ Hội Mùa Đông diễn ra trọn vẹn! 🐴❄️👑',
    questions: [
      {
        prompt: '🐴 <strong>Thử thách 1:</strong> Có <strong>75</strong> vị khách dự Lễ Hội Mùa Đông, mỗi xe ngựa chở tối đa <strong>6</strong> vị khách. Hỏi cần <strong>ít nhất</strong> bao nhiêu xe ngựa để chở hết tất cả khách mời?',
        img: '/images/lop1/princess_carriage_0112/q01.svg',
        options: [
          { id: 'A', text: '12 xe ngựa' },
          { id: 'B', text: '13 xe ngựa' },
          { id: 'C', text: '14 xe ngựa' },
          { id: 'D', text: '11 xe ngựa' }
        ],
        correct: 'B',
        explain: '75 : 6 = 12 (dư 3). Vì còn 3 vị khách lẻ chưa có chỗ ngồi nên cần thêm 1 xe nữa: 12 + 1 = 13 xe ngựa!'
      },
      {
        prompt: '👑 <strong>Thử thách 2:</strong> Công chúa An Lake có <strong>85</strong> đồng xu vàng. Mỗi chiếc vương miện pha lê giá <strong>7</strong> đồng xu. Hỏi Công chúa mua được <strong>nhiều nhất</strong> bao nhiêu chiếc vương miện?',
        img: '/images/lop1/princess_carriage_0112/q02.svg',
        options: [
          { id: 'A', text: '13 chiếc vương miện' },
          { id: 'B', text: '11 chiếc vương miện' },
          { id: 'C', text: '14 chiếc vương miện' },
          { id: 'D', text: '12 chiếc vương miện' }
        ],
        correct: 'D',
        explain: '85 : 7 = 12 (dư 1). Còn dư 1 đồng xu không đủ mua thêm chiếc nào nên chỉ mua được nhiều nhất 12 chiếc!'
      },
      {
        prompt: '🌹 <strong>Thử thách 3:</strong> Vườn hoàng cung hái được <strong>148</strong> bông hoa hồng tuyết, mỗi giỏ pha lê đựng tối đa <strong>5</strong> bông hoa. Cần <strong>ít nhất</strong> bao nhiêu chiếc giỏ để đựng hết số hoa đó?',
        img: '/images/lop1/princess_carriage_0112/q03.svg',
        options: [
          { id: 'A', text: '30 chiếc giỏ' },
          { id: 'B', text: '29 chiếc giỏ' },
          { id: 'C', text: '28 chiếc giỏ' },
          { id: 'D', text: '31 chiếc giỏ' }
        ],
        correct: 'A',
        explain: '148 : 5 = 29 (dư 3). Còn dư 3 bông hoa lẻ cần thêm 1 giỏ nữa: 29 + 1 = 30 chiếc giỏ!'
      },
      {
        prompt: '🎀 <strong>Thử thách 4:</strong> Cô thợ may có cuộn ruy-băng dài <strong>137 cm</strong>. Để thắt 1 chiếc nơ công chúa cần <strong>6 cm</strong> ruy-băng. Hỏi cô làm được <strong>nhiều nhất</strong> bao nhiêu chiếc nơ?',
        img: '/images/lop1/princess_carriage_0112/q04.svg',
        options: [
          { id: 'A', text: '23 chiếc nơ' },
          { id: 'B', text: '21 chiếc nơ' },
          { id: 'C', text: '22 chiếc nơ' },
          { id: 'D', text: '24 chiếc nơ' }
        ],
        correct: 'C',
        explain: '137 : 6 = 22 (dư 5). Đoạn dư 5 cm ngắn hơn 6 cm nên không thắt thêm được nơ nào nữa ➔ 22 chiếc nơ!'
      },
      {
        prompt: '🍪 <strong>Thử thách 5:</strong> Bếp trưởng gói <strong>245</strong> chiếc bánh quy tuyết vào các hộp, mỗi hộp <strong>4</strong> chiếc. Sau khi xếp đầy các hộp, hỏi còn <strong>thừa lại mấy chiếc</strong> bánh quy lẻ?',
        img: '/images/lop1/princess_carriage_0112/q05.svg',
        options: [
          { id: 'A', text: '2 chiếc bánh quy' },
          { id: 'B', text: '1 chiếc bánh quy' },
          { id: 'C', text: '3 chiếc bánh quy' },
          { id: 'D', text: '0 chiếc bánh quy' }
        ],
        correct: 'B',
        explain: '245 : 4 = 61 (dư 1). Vậy xếp được 61 hộp đầy và còn thừa lại đúng 1 chiếc bánh quy lẻ!'
      },
      {
        prompt: '🫖 <strong>Thử thách 6:</strong> Có <strong>129</strong> bạn nhỏ dự tiệc trà mùa đông. Mỗi bàn tròn xếp tối đa <strong>8</strong> bạn. Hoàng cung cần kê <strong>ít nhất</strong> bao nhiêu chiếc bàn để mọi bạn đều có chỗ?',
        img: '/images/lop1/princess_carriage_0112/q06.svg',
        options: [
          { id: 'A', text: '17 chiếc bàn' },
          { id: 'B', text: '16 chiếc bàn' },
          { id: 'C', text: '15 chiếc bàn' },
          { id: 'D', text: '18 chiếc bàn' }
        ],
        correct: 'A',
        explain: '129 : 8 = 16 (dư 1). Còn 1 bạn nhỏ chưa có chỗ nên phải kê thêm 1 bàn nữa: 16 + 1 = 17 chiếc bàn!'
      },
      {
        prompt: '👗 <strong>Thử thách 7:</strong> Xưởng may có <strong>165 m</strong> vải nhung hồng. May mỗi bộ váy hết <strong>4 m</strong> vải. Hỏi xưởng may được <strong>nhiều nhất</strong> bao nhiêu bộ váy?',
        img: '/images/lop1/princess_carriage_0112/q07.svg',
        options: [
          { id: 'A', text: '42 bộ váy' },
          { id: 'B', text: '40 bộ váy' },
          { id: 'C', text: '43 bộ váy' },
          { id: 'D', text: '41 bộ váy' }
        ],
        correct: 'D',
        explain: '165 : 4 = 41 (dư 1). Còn dư 1 m vải không đủ may thêm 1 bộ váy nên may được tối đa 41 bộ!'
      },
      {
        prompt: '⛵ <strong>Thử thách 8:</strong> Đoàn kỵ sĩ gồm <strong>214</strong> người qua hồ băng bằng thuyền pha lê, mỗi thuyền chở tối đa <strong>5</strong> người. Cần <strong>ít nhất</strong> bao nhiêu chiếc thuyền?',
        img: '/images/lop1/princess_carriage_0112/q08.svg',
        options: [
          { id: 'A', text: '42 chiếc thuyền' },
          { id: 'B', text: '44 chiếc thuyền' },
          { id: 'C', text: '43 chiếc thuyền' },
          { id: 'D', text: '41 chiếc thuyền' }
        ],
        correct: 'C',
        explain: '214 : 5 = 42 (dư 4). Còn 4 kỵ sĩ chưa qua hồ nên cần thêm 1 thuyền nữa: 42 + 1 = 43 chiếc thuyền!'
      },
      {
        prompt: '🦄 <strong>Thử thách 9:</strong> Công chúa An Lake có <strong>239</strong> ngôi sao thưởng. Mỗi lượt cưỡi kỳ lân tốn <strong>9</strong> ngôi sao. Hỏi Công chúa cưỡi kỳ lân được <strong>nhiều nhất</strong> bao nhiêu lượt?',
        img: '/images/lop1/princess_carriage_0112/q09.svg',
        options: [
          { id: 'A', text: '26 lượt' },
          { id: 'B', text: '27 lượt' },
          { id: 'C', text: '25 lượt' },
          { id: 'D', text: '28 lượt' }
        ],
        correct: 'A',
        explain: '239 : 9 = 26 (dư 5). Còn dư 5 ngôi sao không đủ 9 ngôi sao cho lượt tiếp theo ➔ Tối đa 26 lượt!'
      },
      {
        prompt: '🔮 <strong>Thử thách 10:</strong> Có <strong>195</strong> viên ngọc trai xếp vào các hộp nhung, mỗi hộp đựng đúng <strong>6</strong> viên. Hỏi cần <strong>thêm ít nhất bao nhiêu viên ngọc</strong> nữa để xếp đầy thêm được 1 hộp mới?',
        img: '/images/lop1/princess_carriage_0112/q10.svg',
        options: [
          { id: 'A', text: '2 viên ngọc trai' },
          { id: 'B', text: '4 viên ngọc trai' },
          { id: 'C', text: '5 viên ngọc trai' },
          { id: 'D', text: '3 viên ngọc trai' }
        ],
        correct: 'D',
        explain: '195 : 6 = 32 (dư 3). Đang có 3 viên lẻ, để đủ 6 viên thành 1 hộp mới thì cần thêm: 6 - 3 = 3 viên ngọc trai!'
      },
      {
        prompt: '🎄 <strong>Thử thách 11:</strong> Người làm vườn có <strong>317</strong> chiếc đèn lồng, cứ <strong>3</strong> chiếc treo lên một cây thông tuyết. Cần <strong>ít nhất</strong> bao nhiêu cây thông để treo hết số đèn đó?',
        img: '/images/lop1/princess_carriage_0112/q11.svg',
        options: [
          { id: 'A', text: '105 cây thông' },
          { id: 'B', text: '106 cây thông' },
          { id: 'C', text: '107 cây thông' },
          { id: 'D', text: '104 cây thông' }
        ],
        correct: 'B',
        explain: '317 : 3 = 105 (dư 2). Còn 2 chiếc đèn lồng lẻ vẫn phải có cây để treo nên cần: 105 + 1 = 106 cây thông!'
      },
      {
        prompt: '💌 <strong>Thử thách 12:</strong> Công chúa có <strong>358</strong> tấm thiệp mời, mỗi phong bì đựng <strong>4</strong> tấm thiệp. Hỏi có <strong>nhiều nhất</strong> bao nhiêu phong bì đựng đủ 4 tấm thiệp?',
        img: '/images/lop1/princess_carriage_0112/q12.svg',
        options: [
          { id: 'A', text: '90 phong bì' },
          { id: 'B', text: '88 phong bì' },
          { id: 'C', text: '89 phong bì' },
          { id: 'D', text: '91 phong bì' }
        ],
        correct: 'C',
        explain: '358 : 4 = 89 (dư 2). Còn dư 2 tấm thiệp không đủ 4 tấm nên có nhiều nhất 89 phong bì đựng đủ!'
      }
    ]
  },
  parents: {
    title: '💌 Cẩm Nang Ba Mẹ Đồng Hành Cùng Bé',
    tips: [
      '<strong>Mục tiêu trọng tâm:</strong> Sau khi đã thành thạo đặt tính chia có dư hôm 30/11, hôm nay bé An luyện kỹ năng <strong>đọc hiểu từ khóa thực tế</strong> để quyết định xem số dư làm tăng kết quả (+1) hay bỏ qua.',
      '<strong>Mẹo hỏi gợi mở cho bé:</strong> Với câu xe ngựa hoặc bàn tiệc, ba mẹ hỏi: <em>"Nếu không thuê thêm xe thì 3 bạn khách lẻ đi bộ sao con?"</em> — bé sẽ tự hiểu ngay tại sao phải <strong>+ 1</strong>.',
      '<strong>Với câu mua đồ / cắt ruy-băng:</strong> Ba mẹ hỏi: <em>"Còn dư 1 đồng xu có đủ trả cho chiếc vương miện 7 xu không?"</em> — bé sẽ hiểu ngay tại sao <strong>không được + 1</strong>.'
    ]
  }
};
