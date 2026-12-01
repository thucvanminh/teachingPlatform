const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🐴 Bắt đầu tạo Card Bài Giảng & 12 Thử Thách Toán Đố Phép Chia Có Dư cho Bé an_lake ngày 01/12/2026...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Không tìm thấy tài khoản học sinh an_lake');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Không tìm thấy tài khoản teacher');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Không tìm thấy môn MATH_1');

  const targetDate = new Date('2026-12-01T00:00:00.000Z');

  // Dọn dẹp bài cũ ngày 01/12/2026 của Bé An nếu đã có
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Tìm thấy ${existingAsgns.length} bài cũ ngày 01/12/2026 của Bé An, dọn dẹp để thay thế...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 🐴 BÍ ẨN CHUYẾN XE NGỰA HOÀNG GIA: TOÁN ĐỐ PHÉP CHIA CÓ DƯ
**Dành tặng Công chúa nhỏ an_lake thông thái • 01/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-princess-carriage-0112/index.html\`

---

### 📖 1. Câu Chuyện Lễ Hội Mùa Đông Hoàng Gia
Hôm nay Công chúa **An Lake** 👸 chuẩn bị **Lễ Hội Mùa Đông** ❄️!  
Khi thuê xe ngựa chở khách mời, xếp hoa vào giỏ hay dùng xu vàng mua vương miện, phép chia luôn xuất hiện **số dư lẻ ra**.  
Vậy khi nào ta cần **cộng thêm 1 (+1)**, và khi nào ta **chỉ lấy phần thương**?

![Bí kíp xử lý số dư trong toán đố hoàng gia](/images/lop1/princess_carriage_0112/lecture_princess_carriage_0112.svg)

---

### 🪄 2. 3 Bí Kíp Vàng Xử Lý Số Dư
| Dạng toán | Từ khóa nhận biết | Cách xử lý số dư | Ví dụ mẫu |
| :--- | :--- | :--- | :--- |
| **Dạng 1: Cần thêm 1** | *ít nhất, chở hết, đựng hết, đủ chỗ* | Lấy **Thương + 1** (vì phần dư vẫn cần 1 xe/giỏ nữa!) | $75 \\div 6 = 12$ dư $3 \\to 12 + 1 = \\mathbf{13}$ xe |
| **Dạng 2: Chỉ lấy thương** | *nhiều nhất, tối đa, đủ làm/mua* | **Chỉ lấy Thương** (vì phần dư không đủ mua/làm thêm!) | $85 \\div 7 = 12$ dư $1 \\to \\mathbf{12}$ vương miện |
| **Dạng 3: Hỏi dư / thiếu** | *còn thừa mấy* / *cần thêm mấy cho đủ* | Thừa = **Số dư** / Thiếu = **Số chia $-$ Số dư** | $195 \\div 6 = 32$ dư $3 \\to$ thêm $6 - 3 = \\mathbf{3}$ |

---

### 🎮 Khám Phá Phòng Phép Thuật Tương Tác:
Bé bấm **"Khám Phá Bài Học 🎈"** để mở **Studio Xe Ngựa Hoàng Gia** với đũa thần đặt tính chia từng bước và chinh phục **20 thử thách minh họa** rực rỡ nhé! 🐴❄️👑
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Bí Ẩn Chuyến Xe Ngựa Hoàng Gia: Toán Đố Phép Chia Có Dư (20 Thử Thách Ngày 01/12)',
      description:
        'Bài giảng tương tác & 20 thử thách toán đố thực tế dùng phép chia có dư (Dạng Cần thêm 1, Chỉ lấy phần nguyên, Tìm số dư/số còn thiếu và chia 3 chữ số cho 1 chữ số) cho Bé An ngày 01/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Lễ Hội Mùa Đông: Giải Mã 20 Bài Toán Đố Phép Chia Có Dư 🐴👑',
      instructions:
        'Công chúa An Lake hãy quan sát tranh minh họa, đặt tính chia cẩn thận rồi đọc kỹ từ khóa ("ít nhất / chở hết" hay "nhiều nhất / tối đa") để chọn đáp án chính xác nhé!',
      time_limit_minutes: 45,
      max_score: 20.0,
    },
  });

  const questionsData = [
    {
      order_index: 1,
      prompt: '![Chuyến xe ngựa hoàng gia](/images/lop1/princess_carriage_0112/q01.svg)\n\n🐴 Có **75** vị khách dự Lễ Hội Mùa Đông, mỗi xe ngựa hoàng gia chở tối đa **6** vị khách. Hỏi cần **ít nhất** bao nhiêu xe ngựa để chở hết tất cả khách mời?',
      options: [
        { id: 'A', text: '12 xe ngựa' },
        { id: 'B', text: '13 xe ngựa' },
        { id: 'C', text: '14 xe ngựa' },
        { id: 'D', text: '11 xe ngựa' },
      ],
      correct_option_id: 'B',
      explanation: 'Ta có $75 \\div 6 = 12$ (dư $3$). Vì còn $3$ vị khách lẻ chưa có chỗ ngồi nên cần thêm $1$ xe nữa: $12 + 1 = 13$ xe ngựa! 🐴',
    },
    {
      order_index: 2,
      prompt: '![Mua vương miện pha lê](/images/lop1/princess_carriage_0112/q02.svg)\n\n👑 Công chúa An Lake có **85** đồng xu vàng. Mỗi chiếc vương miện pha lê giá **7** đồng xu. Hỏi Công chúa mua được **nhiều nhất** bao nhiêu chiếc vương miện?',
      options: [
        { id: 'A', text: '13 chiếc vương miện' },
        { id: 'B', text: '11 chiếc vương miện' },
        { id: 'C', text: '14 chiếc vương miện' },
        { id: 'D', text: '12 chiếc vương miện' },
      ],
      correct_option_id: 'D',
      explanation: 'Ta có $85 \\div 7 = 12$ (dư $1$). Còn dư $1$ đồng xu không đủ mua thêm chiếc nào nên chỉ mua được nhiều nhất $12$ chiếc vương miện! 👑',
    },
    {
      order_index: 3,
      prompt: '![Giỏ hoa hồng tuyết](/images/lop1/princess_carriage_0112/q03.svg)\n\n🌹 Vườn hoàng cung hái được **148** bông hoa hồng tuyết, mỗi giỏ pha lê đựng tối đa **5** bông hoa. Hỏi cần **ít nhất** bao nhiêu chiếc giỏ để đựng hết số hoa đó?',
      options: [
        { id: 'A', text: '30 chiếc giỏ' },
        { id: 'B', text: '29 chiếc giỏ' },
        { id: 'C', text: '28 chiếc giỏ' },
        { id: 'D', text: '31 chiếc giỏ' },
      ],
      correct_option_id: 'A',
      explanation: 'Ta có $148 \\div 5 = 29$ (dư $3$). Còn dư $3$ bông hoa lẻ nên cần thêm $1$ chiếc giỏ nữa: $29 + 1 = 30$ chiếc giỏ! 🌹',
    },
    {
      order_index: 4,
      prompt: '![Cắt ruy-băng thắt nơ](/images/lop1/princess_carriage_0112/q04.svg)\n\n🎀 Cô thợ may có cuộn dây ruy-băng dài **137 cm**. Để thắt một chiếc nơ công chúa cần **6 cm** ruy-băng. Hỏi cô làm được **nhiều nhất** bao nhiêu chiếc nơ?',
      options: [
        { id: 'A', text: '23 chiếc nơ' },
        { id: 'B', text: '21 chiếc nơ' },
        { id: 'C', text: '22 chiếc nơ' },
        { id: 'D', text: '24 chiếc nơ' },
      ],
      correct_option_id: 'C',
      explanation: 'Ta có $137 \\div 6 = 22$ (dư $5$). Đoạn dư $5\\text{ cm}$ ngắn hơn $6\\text{ cm}$ nên không thắt thêm được nơ nào $\\to 22$ chiếc nơ! 🎀',
    },
    {
      order_index: 5,
      prompt: '![Bánh quy tuyết còn thừa](/images/lop1/princess_carriage_0112/q05.svg)\n\n🍪 Bếp trưởng gói **245** chiếc bánh quy tuyết vào các hộp, mỗi hộp **4** chiếc. Sau khi xếp đầy các hộp, hỏi còn **thừa lại mấy chiếc** bánh quy lẻ?',
      options: [
        { id: 'A', text: '2 chiếc bánh quy' },
        { id: 'B', text: '1 chiếc bánh quy' },
        { id: 'C', text: '3 chiếc bánh quy' },
        { id: 'D', text: '0 chiếc bánh quy' },
      ],
      correct_option_id: 'B',
      explanation: 'Ta có $245 \\div 4 = 61$ (dư $1$). Vậy xếp được $61$ hộp đầy và còn thừa lại đúng $1$ chiếc bánh quy lẻ! 🍪',
    },
    {
      order_index: 6,
      prompt: '![Bàn tròn tiệc trà mùa đông](/images/lop1/princess_carriage_0112/q06.svg)\n\n🫖 Có **129** bạn nhỏ đến dự tiệc trà mùa đông. Mỗi bàn tròn xếp tối đa **8** bạn. Hỏi hoàng cung cần kê **ít nhất** bao nhiêu chiếc bàn để mọi bạn đều có chỗ ngồi?',
      options: [
        { id: 'A', text: '17 chiếc bàn' },
        { id: 'B', text: '16 chiếc bàn' },
        { id: 'C', text: '15 chiếc bàn' },
        { id: 'D', text: '18 chiếc bàn' },
      ],
      correct_option_id: 'A',
      explanation: 'Ta có $129 \\div 8 = 16$ (dư $1$). Còn $1$ bạn nhỏ chưa có chỗ nên phải kê thêm $1$ bàn nữa: $16 + 1 = 17$ chiếc bàn! 🫖',
    },
    {
      order_index: 7,
      prompt: '![May váy lễ hội nhung hồng](/images/lop1/princess_carriage_0112/q07.svg)\n\n👗 Xưởng may có **165 mét** vải nhung hồng. May mỗi bộ váy lễ hội hết **4 mét** vải. Hỏi xưởng may được **nhiều nhất** bao nhiêu bộ váy?',
      options: [
        { id: 'A', text: '42 bộ váy' },
        { id: 'B', text: '40 bộ váy' },
        { id: 'C', text: '43 bộ váy' },
        { id: 'D', text: '41 bộ váy' },
      ],
      correct_option_id: 'D',
      explanation: 'Ta có $165 \\div 4 = 41$ (dư $1$). Còn dư $1\\text{ m}$ vải không đủ may thêm $1$ bộ váy nên may được tối đa $41$ bộ váy! 👗',
    },
    {
      order_index: 8,
      prompt: '![Thuyền pha lê qua hồ băng](/images/lop1/princess_carriage_0112/q08.svg)\n\n⛵ Đoàn kỵ sĩ gồm **214** người muốn qua hồ băng trên các chiếc thuyền pha lê, mỗi thuyền chở tối đa **5** người. Hỏi cần **ít nhất** bao nhiêu chiếc thuyền?',
      options: [
        { id: 'A', text: '42 chiếc thuyền' },
        { id: 'B', text: '44 chiếc thuyền' },
        { id: 'C', text: '43 chiếc thuyền' },
        { id: 'D', text: '41 chiếc thuyền' },
      ],
      correct_option_id: 'C',
      explanation: 'Ta có $214 \\div 5 = 42$ (dư $4$). Còn $4$ kỵ sĩ chưa qua hồ nên cần thêm $1$ chiếc thuyền nữa: $42 + 1 = 43$ chiếc thuyền! ⛵',
    },
    {
      order_index: 9,
      prompt: '![Đổi ngôi sao cưỡi kỳ lân](/images/lop1/princess_carriage_0112/q09.svg)\n\n🦄 Công chúa An Lake có **239** ngôi sao thưởng. Mỗi lượt cưỡi kỳ lân tốn **9** ngôi sao. Hỏi Công chúa cưỡi kỳ lân được **nhiều nhất** bao nhiêu lượt?',
      options: [
        { id: 'A', text: '26 lượt' },
        { id: 'B', text: '27 lượt' },
        { id: 'C', text: '25 lượt' },
        { id: 'D', text: '28 lượt' },
      ],
      correct_option_id: 'A',
      explanation: 'Ta có $239 \\div 9 = 26$ (dư $5$). Còn dư $5$ ngôi sao không đủ $9$ ngôi sao cho lượt tiếp theo $\\to 26$ lượt! 🦄',
    },
    {
      order_index: 10,
      prompt: '![Hộp ngọc trai lấp lánh](/images/lop1/princess_carriage_0112/q10.svg)\n\n🔮 Có **195** viên ngọc trai lấp lánh xếp vào các hộp nhung, mỗi hộp đựng đúng **6** viên. Hỏi cần **thêm ít nhất bao nhiêu viên ngọc trai** nữa để xếp đầy thêm được 1 hộp mới?',
      options: [
        { id: 'A', text: '2 viên ngọc trai' },
        { id: 'B', text: '4 viên ngọc trai' },
        { id: 'C', text: '5 viên ngọc trai' },
        { id: 'D', text: '3 viên ngọc trai' },
      ],
      correct_option_id: 'D',
      explanation: 'Ta có $195 \\div 6 = 32$ (dư $3$). Đang có $3$ viên lẻ, để đủ $6$ viên thành $1$ hộp mới thì cần thêm: $6 - 3 = 3$ viên ngọc trai! 🔮',
    },
    {
      order_index: 11,
      prompt: '![Đèn lồng cây thông tuyết](/images/lop1/princess_carriage_0112/q11.svg)\n\n🎄 Người làm vườn thắp sáng **317** chiếc đèn lồng, cứ **3** chiếc treo trên một cây thông tuyết. Hỏi cần **ít nhất** bao nhiêu cây thông để treo hết số đèn lồng đó?',
      options: [
        { id: 'A', text: '105 cây thông' },
        { id: 'B', text: '106 cây thông' },
        { id: 'C', text: '107 cây thông' },
        { id: 'D', text: '104 cây thông' },
      ],
      correct_option_id: 'B',
      explanation: 'Ta có $317 \\div 3 = 105$ (dư $2$). Còn $2$ chiếc đèn lồng lẻ vẫn cần thêm $1$ cây thông nữa: $105 + 1 = 106$ cây thông! 🎄',
    },
    {
      order_index: 12,
      prompt: '![Thiệp mời lễ hội mùa đông](/images/lop1/princess_carriage_0112/q12.svg)\n\n💌 Công chúa có **358** tấm thiệp mời, mỗi phong bì đựng **4** tấm thiệp. Hỏi có **nhiều nhất** bao nhiêu phong bì đựng đủ 4 tấm thiệp?',
      options: [
        { id: 'A', text: '90 phong bì' },
        { id: 'B', text: '88 phong bì' },
        { id: 'C', text: '89 phong bì' },
        { id: 'D', text: '91 phong bì' },
      ],
      correct_option_id: 'C',
      explanation: 'Ta có $358 \\div 4 = 89$ (dư $2$). Còn dư $2$ tấm thiệp không đủ $4$ tấm nên có nhiều nhất $89$ phong bì đựng đủ! 💌',
    },
    {
      order_index: 13,
      prompt: '![Hộp chuông bạc hoàng gia](/images/lop1/princess_carriage_0112/q13.svg)\n\n🔔 Xưởng quà hoàng gia gói **617** chiếc chuông bạc vào các hộp nhung, mỗi hộp đựng **3** chiếc. Hỏi cần **ít nhất** bao nhiêu chiếc hộp để đựng hết số chuông bạc đó?',
      options: [
        { id: 'A', text: '206 chiếc hộp' },
        { id: 'B', text: '205 chiếc hộp' },
        { id: 'C', text: '26 chiếc hộp' },
        { id: 'D', text: '207 chiếc hộp' },
      ],
      correct_option_id: 'A',
      explanation: 'Ta có $617 \\div 3 = 205$ (dư $2$) — nhớ viết chữ số $0$ ở thương khi $1 < 3$! Còn dư $2$ chiếc chuông lẻ nên cần thêm $1$ hộp: $205 + 1 = 206$ chiếc hộp! 🔔',
    },
    {
      order_index: 14,
      prompt: '![Kết vòng hoa tuyết pha lê](/images/lop1/princess_carriage_0112/q14.svg)\n\n❄️ Công chúa An Lake có **425** bông hoa tuyết pha lê. Để kết một vòng hoa đeo đầu cần **4** bông hoa. Hỏi Công chúa kết được **nhiều nhất** bao nhiêu vòng hoa?',
      options: [
        { id: 'A', text: '107 vòng hoa' },
        { id: 'B', text: '16 vòng hoa' },
        { id: 'C', text: '105 vòng hoa' },
        { id: 'D', text: '106 vòng hoa' },
      ],
      correct_option_id: 'D',
      explanation: 'Ta có $425 \\div 4 = 106$ (dư $1$). Còn dư $1$ bông hoa không đủ kết thêm vòng nào nữa nên kết được nhiều nhất $106$ vòng hoa! ❄️',
    },
    {
      order_index: 15,
      prompt: '![Xe trượt tuyết tuần lộc](/images/lop1/princess_carriage_0112/q15.svg)\n\n🛷 Có **538** bạn nhỏ tham gia diễu hành, mỗi xe trượt tuyết tuần lộc chở tối đa **5** bạn. Hỏi cần **ít nhất** bao nhiêu xe trượt tuyết để chở hết các bạn?',
      options: [
        { id: 'A', text: '107 xe trượt tuyết' },
        { id: 'B', text: '108 xe trượt tuyết' },
        { id: 'C', text: '18 xe trượt tuyết' },
        { id: 'D', text: '109 xe trượt tuyết' },
      ],
      correct_option_id: 'B',
      explanation: 'Ta có $538 \\div 5 = 107$ (dư $3$). Còn $3$ bạn nhỏ lẻ chưa có xe nên cần thêm $1$ xe nữa: $107 + 1 = 108$ xe trượt tuyết! 🛷',
    },
    {
      order_index: 16,
      prompt: '![Túi kẹo gậy bạc hà](/images/lop1/princess_carriage_0112/q16.svg)\n\n🍬 Bếp trưởng chia **743** cây kẹo gậy bạc hà vào các túi quà, mỗi túi **6** cây. Hỏi sau khi chia đầy các túi thì còn **thừa lại mấy cây** kẹo gậy?',
      options: [
        { id: 'A', text: '3 cây kẹo gậy' },
        { id: 'B', text: '4 cây kẹo gậy' },
        { id: 'C', text: '5 cây kẹo gậy' },
        { id: 'D', text: '2 cây kẹo gậy' },
      ],
      correct_option_id: 'C',
      explanation: 'Ta có $743 \\div 6 = 123$ (dư $5$). Vậy chia được $123$ túi đầy và còn thừa lại $5$ cây kẹo gậy! 🍬',
    },
    {
      order_index: 17,
      prompt: '![Mua sách phép thuật mới](/images/lop1/princess_carriage_0112/q17.svg)\n\n📖 Thư viện hoàng cung có **819** đồng xu bạc. Mỗi cuốn sách phép thuật giá **8** đồng xu. Hỏi thư viện mua được **nhiều nhất** bao nhiêu cuốn sách?',
      options: [
        { id: 'A', text: '102 cuốn sách' },
        { id: 'B', text: '103 cuốn sách' },
        { id: 'C', text: '12 cuốn sách' },
        { id: 'D', text: '101 cuốn sách' },
      ],
      correct_option_id: 'A',
      explanation: 'Ta có $819 \\div 8 = 102$ (dư $3$). Còn dư $3$ đồng xu không đủ mua thêm cuốn nào nên mua được nhiều nhất $102$ cuốn sách! 📖',
    },
    {
      order_index: 18,
      prompt: '![Giá nến pha lê cung điện](/images/lop1/princess_carriage_0112/q18.svg)\n\n🕯️ Cung điện thắp sáng **649** ngọn nến thơm, mỗi giá nến pha lê cắm tối đa **7** ngọn nến. Hỏi cần **ít nhất** bao nhiêu giá nến để cắm hết số nến đó?',
      options: [
        { id: 'A', text: '92 giá nến' },
        { id: 'B', text: '93 giá nến' },
        { id: 'C', text: '94 giá nến' },
        { id: 'D', text: '91 giá nến' },
      ],
      correct_option_id: 'B',
      explanation: 'Ta có $649 \\div 7 = 92$ (dư $5$). Còn $5$ ngọn nến lẻ vẫn cần thêm $1$ giá nến nữa: $92 + 1 = 93$ giá nến! 🕯️',
    },
    {
      order_index: 19,
      prompt: '![Lọ hạt pha lê xanh biếc](/images/lop1/princess_carriage_0112/q19.svg)\n\n💎 Công chúa có **923** hạt pha lê xanh xếp vào các lọ thủy tinh, mỗi lọ đựng đúng **9** hạt. Hỏi cần **thêm ít nhất bao nhiêu hạt pha lê** nữa để xếp đầy thêm được 1 lọ mới?',
      options: [
        { id: 'A', text: '5 hạt pha lê' },
        { id: 'B', text: '3 hạt pha lê' },
        { id: 'C', text: '6 hạt pha lê' },
        { id: 'D', text: '4 hạt pha lê' },
      ],
      correct_option_id: 'D',
      explanation: 'Ta có $923 \\div 9 = 102$ (dư $5$). Đang có $5$ hạt lẻ, để đủ $9$ hạt thành $1$ lọ mới cần thêm: $9 - 5 = 4$ hạt pha lê! 💎',
    },
    {
      order_index: 20,
      prompt: '![Đúc huy chương vàng ròng](/images/lop1/princess_carriage_0112/q20.svg)\n\n🏅 Xưởng đúc hoàng gia có **875** gam vàng ròng, đúc mỗi chiếc huy chương hết **6** gam vàng. Hỏi xưởng đúc được **nhiều nhất** bao nhiêu chiếc huy chương?',
      options: [
        { id: 'A', text: '145 chiếc huy chương' },
        { id: 'B', text: '146 chiếc huy chương' },
        { id: 'C', text: '144 chiếc huy chương' },
        { id: 'D', text: '147 chiếc huy chương' },
      ],
      correct_option_id: 'A',
      explanation: 'Ta có $875 \\div 6 = 145$ (dư $5$). Còn dư $5$ gam vàng không đủ đúc thêm $1$ chiếc nên đúc được tối đa $145$ chiếc huy chương! 🏅',
    },
  ];

  for (const q of questionsData) {
    await prisma.questions.create({
      data: {
        assessment_id: assessment.id,
        order_index: q.order_index,
        type: 'MULTIPLE_CHOICE',
        points: 1.0,
        question_payload: {
          content_markdown: q.prompt,
          options: q.options,
          correct_option_id: q.correct_option_id,
        },
        grading_key_payload: {
          correct_option_id: q.correct_option_id,
          explanation_markdown: q.explanation,
        },
      },
    });
  }

  const assignment = await prisma.daily_student_assignments.create({
    data: {
      student_id: studentAn.id,
      learning_unit_id: learningUnit.id,
      assigned_by: teacher.id,
      assigned_date: targetDate,
      custom_session_minutes: 45,
      teacher_daily_note:
        'Chào Công chúa An Lake! Hôm nay chúng mình cùng chuẩn bị Lễ Hội Mùa Đông với Bí Ẩn Chuyến Xe Ngựa Hoàng Gia: học cách đọc từ khóa để biết khi nào cần thêm 1 xe (+1) và khi nào chỉ lấy phần nguyên trong phép chia có dư nhé! 🐴❄️👑',
      is_published: true,
    },
  });

  const attempt = await prisma.assessment_attempts.create({
    data: {
      daily_assignment_id: assignment.id,
      assessment_id: assessment.id,
      student_id: studentAn.id,
      status: 'NOT_STARTED',
    },
  });

  console.log('✓ Đã giao Card học tập & 12 bài tập ngày 01/12/2026 cho Công chúa An Lake!');
  console.log(`  - Assignment ID: ${assignment.id}`);
  console.log(`  - Assessment ID: ${assessment.id}`);
  console.log(`  - Attempt ID: ${attempt.id}`);
}

main()
  .catch((e) => {
    console.error('❌ Lỗi:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
