const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🧁 Bắt đầu tạo Card Bài Giảng & 12 Thử Thách Phép Chia Có Dư cho Bé an_lake ngày 30/11/2026...');

  // 1. Tìm tài khoản Bé An, Giáo viên và Môn MATH_1
  const studentAn = await prisma.users.findUnique({
    where: { username: 'an_lake' },
  });
  if (!studentAn) throw new Error('Không tìm thấy tài khoản học sinh an_lake');

  const teacher = await prisma.users.findUnique({
    where: { username: 'teacher' },
  });
  if (!teacher) throw new Error('Không tìm thấy tài khoản teacher');

  const mathSubject = await prisma.subjects.findUnique({
    where: { code: 'MATH_1' },
  });
  if (!mathSubject) throw new Error('Không tìm thấy môn MATH_1');

  console.log(`✓ Học sinh: ${studentAn.full_name} (${studentAn.username})`);
  console.log(`✓ Giáo viên: ${teacher.full_name}`);
  console.log(`✓ Môn học: ${mathSubject.name} (${mathSubject.code})`);

  // Target Date: 2026-11-30
  const targetDate = new Date('2026-11-30T00:00:00.000Z');

  // 2. Dọn dẹp bài cũ ngày 30/11/2026 của Bé An nếu đã có
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: {
      student_id: studentAn.id,
      assigned_date: targetDate,
    },
    include: {
      assessment_attempts: true,
    },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Tìm thấy ${existingAsgns.length} bài cũ ngày 30/11/2026 của Bé An, dọn dẹp để thay thế...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
    console.log('✓ Đã dọn dẹp xong bài cũ.');
  }

  // 3. Nội dung bài giảng Markdown Vương Quốc Bánh Ngọt
  const lectureMarkdown = `# 🧁 VƯƠNG QUỐC BÁNH NGỌT: PHÉP CHIA CÓ DƯ (3 CHỮ SỐ CHO 1 CHỮ SỐ)
**Dành tặng Công chúa nhỏ an_lake thông thái • 30/11/2026**

Interactive Simulation Studio: \`/lectures/an-lake-princess-remainder-3011/index.html\`

---

### 📖 1. Câu Chuyện Macaron Thần Tiên Tại Xứ Sở Bánh Ngọt
Hôm nay Công chúa **An Lake** 👸 ghé thăm **Vương Quốc Bánh Ngọt Diệu Kỳ** 🧁!  
Bếp trưởng hoàng gia vừa ra lò **178 chiếc bánh macaron dâu tây** 🍓 ngọt ngào và muốn xếp đều vào **5 chiếc khay pha lê** 🥮.  
Hỏi mỗi chiếc khay pha lê đựng bao nhiêu chiếc bánh và còn dư lại mấy chiếc bánh nhỏ xinh?

![Bí kíp đặt tính phép chia có dư: 178 chia 5 bằng 35 dư 3](/images/lop1/princess_remainder_3011/lecture_princess_remainder_3011.svg)

---

### 🪄 2. Bí Kíp 4 Bước Đặt Tính Chia Có Dư Của Công Chúa
Khi chia số có **3 chữ số** cho số có **1 chữ số**, Công chúa thực hiện tính từ **trái sang phải**:

1. **Bước 1 — Vì $1 < 5$ nên gộp 2 chữ số đầu:**  
   Lấy **17** chia cho **5**:  
   $$17 \\div 5 = 3 \\quad (\\text{vì } 3 \\times 5 = 15, \\, 17 - 15 = 2)$$
2. **Bước 2 — Hạ chữ số tiếp theo cạnh số dư:**  
   Hạ **8** xuống cạnh số dư **2** để được **28**:  
   $$28 \\div 5 = 5 \\quad (\\text{vì } 5 \\times 5 = 25, \\, 28 - 25 = 3)$$
3. **Bước 3 — Nhận diện số dư cuối cùng:**  
   Số dư cuối cùng là **3** ($3 < 5$ hợp lệ!).  
   Kết quả phép chia:  
   $$178 \\div 5 = 35 \\quad (\\text{dư } 3)$$

---

### 👑 3. Hai Quy Tắc Vàng Bất Di Bất Dịch Của Công Chúa

1. **Quy Tắc Vàng 1: Số dư luôn luôn phải bé hơn số chia**  
   $$r < b \\quad (\\text{Số dư} < \\text{Số chia})$$  
   *Ví dụ:* Khi chia cho **5**, số dư chỉ có thể là **1, 2, 3 hoặc 4**. Số dư lớn nhất có thể có luôn là số chia trừ đi 1!
2. **Quy Tắc Vàng 2: Công thức phép thuật kiểm tra lại bài**  
   $$\\text{Thương} \\times \\text{Số chia} + \\text{Số dư} = \\text{Số bị chia}$$  
   Thử lại: $$35 \\times 5 + 3 = 175 + 3 = 178 \\quad (\\text{Chính xác tuyệt đối!})$$

---

### 🌈 4. Bảng Bí Kíp Các Mẫu Phép Chia Có Dư Ngày 30/11
| Phép Tính Bí Kíp | Cách Đặt Tính Của Công Chúa | Thương & Số Dư | Phép Thử Lại |
| :---: | :--- | :---: | :---: |
| **$368 \\div 3$** | $3 \\div 3 = 1$; hạ $6 \\to 6 \\div 3 = 2$; hạ $8 \\to 8 \\div 3 = 2$ dư $2$ | **$122$ dư $2$** | $122 \\times 3 + 2 = 368$ |
| **$178 \\div 5$** | Gộp $17 \\div 5 = 3$ (dư $2$); hạ $8 \\to 28 \\div 5 = 5$ dư $3$ | **$35$ dư $3$** | $35 \\times 5 + 3 = 178$ |
| **$483 \\div 4$** | $4 \\div 4 = 1$; hạ $8 \\to 8 \\div 4 = 2$; hạ $3 < 4$ viết **$0$** dư $3$ | **$120$ dư $3$** | $120 \\times 4 + 3 = 483$ |
| **$739 \\div 7$** | $7 \\div 7 = 1$; hạ $3 < 7$ viết **$0$**; hạ $9 \\to 39 \\div 7 = 5$ dư $4$ | **$105$ dư $4$** | $105 \\times 7 + 4 = 739$ |
| **$845 \\div 8$** | $8 \\div 8 = 1$; hạ $4 < 8$ viết **$0$**; hạ $5 \\to 45 \\div 8 = 5$ dư $5$ | **$105$ dư $5$** | $105 \\times 8 + 5 = 845$ |

---

### 🎮 Khám Phá Phòng Phép Thuật Tương Tác:
Bé bấm **"Khám Phá Bài Học 🎈"** để mở **Đũa Thần Phép Chia Có Dư** với animation trực quan từng bước và chinh phục **12 thử thách Công chúa** rực rỡ nhé! 🧁👑✨
`;

  // 4. Tạo Learning Unit
  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Vương Quốc Bánh Ngọt: Phép Chia Có Dư 3 Chữ Số Cho 1 Chữ Số (12 Thử Thách Ngày 30/11)',
      description:
        'Bài giảng tương tác Đũa Thần Phép Chia Có Dư & 12 thử thách đặt tính chia có dư số có 3 chữ số cho 1 chữ số (quy tắc Số dư < Số chia, có chữ số 0 ở thương và toán đố thực tế) cho Bé An ngày 30/11/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });
  console.log('✓ Đã tạo Learning Unit:', learningUnit.title);

  // 5. Tạo Assessment (12 câu trắc nghiệm minh họa công chúa bánh ngọt)
  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Đại Hội Bánh Ngọt: Chinh Phục 12 Phép Chia Có Dư Kỳ Diệu 🧁👑',
      instructions:
        'Công chúa An Lake hãy quan sát từng bức tranh minh họa dễ thương, đặt tính chia từ trái sang phải, chú ý số dư luôn bé hơn số chia và bấm chọn đáp án đúng để rinh đủ 12 vương miện lấp lánh nhé!',
      time_limit_minutes: 45,
      max_score: 12.0,
    },
  });
  console.log('✓ Đã tạo Assessment:', assessment.title);

  // 6. Danh sách 12 câu hỏi trắc nghiệm (Chuỗi đáp án: C, A, D, B, C, A, D, B, C, A, D, B)
  const questionsData = [
    {
      order_index: 1,
      prompt:
        '![Bánh quy bơ ngôi sao chia vào 4 hộp thiếc hồng](/images/lop1/princess_remainder_3011/q01.svg)\n\n🍪 Công chúa An Lake có **85** chiếc bánh quy bơ ngôi sao thơm giòn được chia đều vào **4** hộp thiếc hồng 🎀. Hỏi mỗi hộp có bao nhiêu chiếc bánh quy và còn dư mấy chiếc bánh?\n\n*Phép tính: $85 \\div 4 = ?$*',
      options: [
        { id: 'A', text: '20 chiếc bánh, dư 3 chiếc' },
        { id: 'B', text: '22 chiếc bánh, dư 1 chiếc' },
        { id: 'C', text: '21 chiếc bánh, dư 1 chiếc' },
        { id: 'D', text: '21 chiếc bánh, dư 2 chiếc' },
      ],
      correct_option_id: 'C',
      explanation:
        'Đặt tính chia từ trái sang phải: $8 \\div 4 = 2$ (dư $0$). Hạ $5$, $5 \\div 4 = 1$ (dư $1$). Vì $1 < 4$, phép chia có thương là $21$ và dư $1$. Vậy $85 \\div 4 = 21$ (dư $1$)! 🍪',
      points: 1.0,
    },
    {
      order_index: 2,
      prompt:
        '![Kẹo cầu vồng chia vào 3 hũ pha lê](/images/lop1/princess_remainder_3011/q02.svg)\n\n🍬 Trong bếp hoàng cung có **368** viên kẹo cầu vồng lấp lánh được chia đều vào **3** hũ pha lê phép thuật 🏺. Hỏi mỗi hũ đựng bao nhiêu viên kẹo và còn dư mấy viên kẹo?\n\n*Phép tính: $368 \\div 3 = ?$*',
      options: [
        { id: 'A', text: '122 viên kẹo, dư 2 viên' },
        { id: 'B', text: '120 viên kẹo, dư 2 viên' },
        { id: 'C', text: '122 viên kẹo, dư 1 viên' },
        { id: 'D', text: '112 viên kẹo, dư 2 viên' },
      ],
      correct_option_id: 'A',
      explanation:
        'Chia từng chữ số từ trái sang phải: $3 \\div 3 = 1$; hạ $6 \\to 6 \\div 3 = 2$; hạ $8 \\to 8 \\div 3 = 2$ (dư $2$). Vì số dư $2 < 3$, kết quả là $122$ viên kẹo, dư $2$ viên! 🍬',
      points: 1.0,
    },
    {
      order_index: 3,
      prompt:
        '![Bánh macaron dâu tây xếp vào 5 khay pha lê](/images/lop1/princess_remainder_3011/q03.svg)\n\n🧁 Tiệm bánh hoàng gia tặng **178** chiếc bánh macaron dâu tây ngọt ngào xếp đều vào **5** khay pha lê ✨. Hỏi mỗi khay có bao nhiêu chiếc bánh và còn dư mấy chiếc bánh?\n\n*Phép tính: $178 \\div 5 = ?$*',
      options: [
        { id: 'A', text: '34 chiếc bánh, dư 3 chiếc' },
        { id: 'B', text: '35 chiếc bánh, dư 2 chiếc' },
        { id: 'C', text: '36 chiếc bánh, dư 3 chiếc' },
        { id: 'D', text: '35 chiếc bánh, dư 3 chiếc' },
      ],
      correct_option_id: 'D',
      explanation:
        'Vì $1 < 5$, ta gộp $17 \\div 5 = 3$ (dư $2$). Hạ $8$ được $28 \\to 28 \\div 5 = 5$ (dư $3$). Vì số dư $3 < 5$, phép chia được $35$ chiếc bánh, dư $3$ chiếc! 🧁',
      points: 1.0,
    },
    {
      order_index: 4,
      prompt:
        '![Việt quất chia đều lên 6 bánh kem tuyết](/images/lop1/princess_remainder_3011/q04.svg)\n\n🫐 Công chúa An Lake hái được **257** quả việt quất ngọt lịm trang trí đều lên **6** chiếc bánh kem tuyết 🎂. Hỏi mỗi chiếc bánh có bao nhiêu quả việt quất và còn dư mấy quả?\n\n*Phép tính: $257 \\div 6 = ?$*',
      options: [
        { id: 'A', text: '41 quả việt quất, dư 5 quả' },
        { id: 'B', text: '42 quả việt quất, dư 5 quả' },
        { id: 'C', text: '43 quả việt quất, dư 1 quả' },
        { id: 'D', text: '42 quả việt quất, dư 3 quả' },
      ],
      correct_option_id: 'B',
      explanation:
        'Vì $2 < 6$, ta lấy $25 \\div 6 = 4$ (vì $4 \\times 6 = 24$, dư $1$). Hạ $7$ được $17 \\to 17 \\div 6 = 2$ (vì $2 \\times 6 = 12$, dư $5$). Vậy $257 \\div 6 = 42$ (dư $5$) quả việt quất! 🫐',
      points: 1.0,
    },
    {
      order_index: 5,
      prompt:
        '![Hạt đường pha lê rắc lên 4 vương miện bánh](/images/lop1/princess_remainder_3011/q05.svg)\n\n💎 Có **483** hạt đường pha lê lấp lánh được rắc đều lên **4** chiếc vương miện bánh ngọt 👑. Hỏi mỗi vương miện có bao nhiêu hạt đường và còn dư mấy hạt?\n\n*Phép tính: $483 \\div 4 = ?$*',
      options: [
        { id: 'A', text: '102 hạt đường, dư 3 hạt' },
        { id: 'B', text: '121 hạt đường, dư 3 hạt' },
        { id: 'C', text: '120 hạt đường, dư 3 hạt' },
        { id: 'D', text: '120 hạt đường, dư 1 hạt' },
      ],
      correct_option_id: 'C',
      explanation:
        'Chia từ trái sang phải: $4 \\div 4 = 1$; hạ $8 \\to 8 \\div 4 = 2$; hạ $3$, vì $3 < 4$ nên viết **$0$** vào hàng đơn vị của thương, dư $3$. Vậy $483 \\div 4 = 120$ (dư $3$) hạt đường! 💎',
      points: 1.0,
    },
    {
      order_index: 6,
      prompt:
        '![Cánh hoa hồng đường trang trí trên 7 tầng tháp bánh](/images/lop1/princess_remainder_3011/q06.svg)\n\n🌹 Thợ làm bánh dùng **739** cánh hoa hồng đường phủ đều lên **7** tầng tháp bánh hoàng gia 🎂. Hỏi mỗi tầng tháp bánh được điểm bao nhiêu cánh hoa và còn dư mấy cánh hoa?\n\n*Phép tính: $739 \\div 7 = ?$*',
      options: [
        { id: 'A', text: '105 cánh hoa, dư 4 cánh' },
        { id: 'B', text: '15 cánh hoa, dư 4 cánh' },
        { id: 'C', text: '104 cánh hoa, dư 4 cánh' },
        { id: 'D', text: '115 cánh hoa, dư 4 cánh' },
      ],
      correct_option_id: 'A',
      explanation:
        'Chia từ trái sang phải: $7 \\div 7 = 1$; hạ $3$, vì $3 < 7$ nên viết **$0$** vào thương; hạ $9$ được $39 \\to 39 \\div 7 = 5$ (dư $4$). Vậy $739 \\div 7 = 105$ (dư $4$) cánh hoa! 🌹',
      points: 1.0,
    },
    {
      order_index: 7,
      prompt:
        '![Bánh su kem thơm lừng chia đều cho 8 bàn tiệc](/images/lop1/princess_remainder_3011/q07.svg)\n\n🥐 Nàng tiên bếp nướng **375** chiếc bánh su kem béo ngậy chia đều cho **8** bàn tiệc thần tiên ✨. Hỏi mỗi bàn tiệc có bao nhiêu chiếc bánh su kem và còn dư mấy chiếc?\n\n*Phép tính: $375 \\div 8 = ?$*',
      options: [
        { id: 'A', text: '45 chiếc bánh, dư 7 chiếc' },
        { id: 'B', text: '46 chiếc bánh, dư 5 chiếc' },
        { id: 'C', text: '47 chiếc bánh, dư 3 chiếc' },
        { id: 'D', text: '46 chiếc bánh, dư 7 chiếc' },
      ],
      correct_option_id: 'D',
      explanation:
        'Vì $3 < 8$, lấy $37 \\div 8 = 4$ (vì $4 \\times 8 = 32$, dư $5$). Hạ $5$ được $55 \\to 55 \\div 8 = 6$ (vì $6 \\times 8 = 48$, dư $7$). Vậy $375 \\div 8 = 46$ (dư $7$) chiếc bánh su kem! 🥐',
      points: 1.0,
    },
    {
      order_index: 8,
      prompt:
        '![Ngọc trai sô-cô-la chia vào 9 túi nhung tím](/images/lop1/princess_remainder_3011/q08.svg)\n\n🦪 Trong kho báu kẹo ngọt có **500** viên ngọc trai sô-cô-la chia đều vào **9** túi nhung tím 💜. Hỏi mỗi túi đựng bao nhiêu viên ngọc trai và còn dư mấy viên?\n\n*Phép tính: $500 \\div 9 = ?$*',
      options: [
        { id: 'A', text: '54 viên ngọc trai, dư 5 viên' },
        { id: 'B', text: '55 viên ngọc trai, dư 5 viên' },
        { id: 'C', text: '56 viên ngọc trai, dư 4 viên' },
        { id: 'D', text: '55 viên ngọc trai, dư 3 viên' },
      ],
      correct_option_id: 'B',
      explanation:
        'Vì $5 < 9$, lấy $50 \\div 9 = 5$ (vì $5 \\times 9 = 45$, dư $5$). Hạ $0$ được $50 \\to 50 \\div 9 = 5$ (dư $5$). Vậy $500 \\div 9 = 55$ (dư $5$) viên ngọc trai sô-cô-la! 🦪',
      points: 1.0,
    },
    {
      order_index: 9,
      prompt:
        '![Quy tắc số dư bé hơn số chia](/images/lop1/princess_remainder_3011/q09.svg)\n\n👑 **BÍ KÍP CÔNG CHÚA THÔNG THÁI:** Trong bất kỳ phép chia cho **7**, số dư lớn nhất có thể có bằng bao nhiêu?',
      options: [
        { id: 'A', text: 'Số dư là 5' },
        { id: 'B', text: 'Số dư là 7' },
        { id: 'C', text: 'Số dư là 6' },
        { id: 'D', text: 'Số dư là 8' },
      ],
      correct_option_id: 'C',
      explanation:
        'Theo Quy Tắc Vàng của Công Chúa: Số dư luôn luôn phải bé hơn số chia ($r < 7$). Các số dư có thể có khi chia cho 7 là $1, 2, 3, 4, 5, 6$. Vậy số dư lớn nhất có thể có là **6**! 👑✨',
      points: 1.0,
    },
    {
      order_index: 10,
      prompt:
        '![Xếp bánh cupcake vào hộp 6 chiếc](/images/lop1/princess_remainder_3011/q10.svg)\n\n🧁 Công chúa nướng được **215** chiếc bánh cupcake dâu tây thơm lừng. Công chúa muốn xếp đều vào các hộp quà, mỗi hộp chứa đúng **6** chiếc bánh. Hỏi Công chúa xếp được bao nhiêu hộp bánh hoàn chỉnh và còn thừa bao nhiêu chiếc bánh?\n\n*Phép tính: $215 \\div 6 = ?$*',
      options: [
        { id: 'A', text: '35 hộp, thừa 5 chiếc' },
        { id: 'B', text: '34 hộp, thừa 5 chiếc' },
        { id: 'C', text: '35 hộp, thừa 3 chiếc' },
        { id: 'D', text: '36 hộp, thừa 1 chiếc' },
      ],
      correct_option_id: 'A',
      explanation:
        'Ta thực hiện phép chia: Vì $2 < 6$, gộp $21 \\div 6 = 3$ (dư $3$). Hạ $5$ được $35 \\to 35 \\div 6 = 5$ (dư $5$). Vậy Công chúa xếp được **35** hộp bánh và còn thừa **5** chiếc bánh cupcake! 🧁',
      points: 1.0,
    },
    {
      order_index: 11,
      prompt:
        '![Cỗ xe ngựa hoàng gia chở các bạn thỏ trắng](/images/lop1/princess_remainder_3011/q11.svg)\n\n🐰 Có **147** bạn thỏ trắng đến tham dự Đại Hội Bánh Ngọt. Mỗi cỗ xe ngựa hoàng gia 🛷 chở được tối đa **4** bạn thỏ. Hỏi cần ít nhất bao nhiêu cỗ xe ngựa để chở hết tất cả các bạn thỏ đến lễ hội?\n\n*Phép tính: $147 \\div 4 = ?$*',
      options: [
        { id: 'A', text: '35 cỗ xe ngựa' },
        { id: 'B', text: '36 cỗ xe ngựa' },
        { id: 'C', text: '38 cỗ xe ngựa' },
        { id: 'D', text: '37 cỗ xe ngựa' },
      ],
      correct_option_id: 'D',
      explanation:
        'Ta có: $147 \\div 4 = 36$ (dư $3$). Như vậy, 36 cỗ xe chở được $36 \\times 4 = 144$ bạn thỏ, còn thừa lại 3 bạn thỏ vẫn cần thêm 1 cỗ xe nữa. Vậy cần ít nhất: $36 + 1 = 37$ cỗ xe ngựa hoàng gia! 🛷🐰',
      points: 1.0,
    },
    {
      order_index: 12,
      prompt:
        '![Kẹo bạc hà ngôi sao và 8 hũ pha lê lớn](/images/lop1/princess_remainder_3011/q12.svg)\n\n👑 **THỬ THÁCH VƯƠNG MIỆN VÀNG:** Để chuẩn bị cho đại tiệc đăng quang, xưởng bánh hoàng gia có **845** viên kẹo bạc hà ngôi sao 🍬 được chia đều vào **8** hũ pha lê lớn. Hỏi mỗi hũ pha lê có bao nhiêu viên kẹo và còn dư mấy viên kẹo?\n\n*Phép tính: $845 \\div 8 = ?$*',
      options: [
        { id: 'A', text: '15 viên kẹo, dư 5 viên' },
        { id: 'B', text: '105 viên kẹo, dư 5 viên' },
        { id: 'C', text: '106 viên kẹo, dư 5 viên' },
        { id: 'D', text: '115 viên kẹo, dư 5 viên' },
      ],
      correct_option_id: 'B',
      explanation:
        'Chia từ trái sang phải: $8 \\div 8 = 1$; hạ $4$, vì $4 < 8$ nên viết **$0$** vào thương; hạ $5$ được $45 \\to 45 \\div 8 = 5$ (dư $5$). Vậy $845 \\div 8 = 105$ (dư $5$). Chúc mừng Công chúa An Lake xuất sắc chinh phục 12 thử thách Phép Chia Có Dư và nhận trọn 12 Vương Miện Vàng! 👑🧁✨',
      points: 1.0,
    },
  ];

  for (const q of questionsData) {
    await prisma.questions.create({
      data: {
        assessment_id: assessment.id,
        order_index: q.order_index,
        type: 'MULTIPLE_CHOICE',
        points: q.points,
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
  console.log(`✓ Đã tạo thành công ${questionsData.length} câu hỏi minh họa Công chúa.`);

  // 7. Giao bài ngày 30/11/2026 cho Bé An
  const assignment = await prisma.daily_student_assignments.create({
    data: {
      student_id: studentAn.id,
      learning_unit_id: learningUnit.id,
      assigned_by: teacher.id,
      assigned_date: targetDate,
      custom_session_minutes: 45,
      teacher_daily_note:
        'Chào Công chúa An Lake! Hôm nay chúng mình cùng ghé thăm Vương Quốc Bánh Ngọt, khám phá bí kíp phép chia có dư 3 chữ số cho 1 chữ số (nhớ quy tắc Số dư < Số chia và chữ số 0 ở thương nhé) và chinh phục 12 thử thách nhận trọn Vương Miện Vàng thật vui nào! 🧁👑🍓',
      is_published: true,
    },
  });

  // 8. Tạo attempt sẵn sàng cho Bé An
  const attempt = await prisma.assessment_attempts.create({
    data: {
      daily_assignment_id: assignment.id,
      assessment_id: assessment.id,
      student_id: studentAn.id,
      status: 'NOT_STARTED',
    },
  });

  console.log('✓ Đã giao Card học tập & 12 bài tập ngày 30/11/2026 cho Công chúa An Lake!');
  console.log(`  - Assignment ID: ${assignment.id}`);
  console.log(`  - Learning Unit ID: ${learningUnit.id}`);
  console.log(`  - Assessment ID: ${assessment.id}`);
  console.log(`  - Attempt ID: ${attempt.id}`);
  console.log('  - Interactive Studio URL: /lectures/an-lake-princess-remainder-3011/index.html');
}

main()
  .catch((e) => {
    console.error('❌ Lỗi:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
