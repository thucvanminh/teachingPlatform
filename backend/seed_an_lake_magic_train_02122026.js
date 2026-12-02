const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🚂 Bắt đầu tạo Card Bài Giảng & 20 Ga Tàu Phép Thuật cho Bé an_lake ngày 02/12/2026...');

  const studentAn = await prisma.users.findUnique({ where: { username: 'an_lake' } });
  if (!studentAn) throw new Error('Không tìm thấy tài khoản học sinh an_lake');

  const teacher = await prisma.users.findUnique({ where: { username: 'teacher' } });
  if (!teacher) throw new Error('Không tìm thấy tài khoản teacher');

  const mathSubject = await prisma.subjects.findUnique({ where: { code: 'MATH_1' } });
  if (!mathSubject) throw new Error('Không tìm thấy môn MATH_1');

  const targetDate = new Date('2026-12-02T00:00:00.000Z');

  // Dọn dẹp bài cũ ngày 02/12/2026 của Bé An nếu đã có
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: { student_id: studentAn.id, assigned_date: targetDate },
    include: { assessment_attempts: true },
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Tìm thấy ${existingAsgns.length} bài cũ ngày 02/12/2026 của Bé An, dọn dẹp để thay thế...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
  }

  const lectureMarkdown = `# 🚂 ĐOÀN TÀU PHÉP THUẬT MÙA ĐÔNG: THỨ TỰ THỰC HIỆN PHÉP TÍNH
**Dành tặng Công chúa nhỏ an_lake thông thái • 02/12/2026**

Interactive Simulation Studio: \`/lectures/an-lake-magic-train-0212/index.html\`

---

### 📖 1. Câu Chuyện Đoàn Tàu Phép Thuật Mùa Đông
Hôm nay Công chúa **An Lake** 👸 lên chuyến **Đoàn Tàu Phép Thuật** đi qua 20 nhà ga tuyết trắng ❄️!  
Mỗi toa tàu mang một **biểu thức** gồm nhiều phép tính ($+, -, \\times, \\div$). Để tàu chạy đúng đường ray, Công chúa hãy nhớ **3 Quy Tắc Vàng** dưới đây nhé!

![3 Quy tắc vàng Đoàn Tàu Phép Thuật](/images/lop1/magic_train_0212/lecture_magic_train_0212.svg)

---

### 🪄 2. Bảng 3 Quy Tắc Vàng Tính Giá Trị Biểu Thức
| Quy tắc | Dấu hiệu nhận biết | Thứ tự thực hiện | Ví dụ mẫu |
| :--- | :--- | :--- | :--- |
| **1. Cùng bậc** | Chỉ có $+, -$ HOẶC chỉ có $\\times, \\div$ | Tính từ **TRÁI sang PHẢI** | $120 \\div 4 \\times 3 = 30 \\times 3 = \\mathbf{90}$ |
| **2. Nhân/Chia trước** | Có cả $+, -$ và $\\times, \\div$ (không ngoặc) | Làm **$\\times, \\div$ trước**, **$+, -$ sau** | $125 + 24 \\times 3 = 125 + 72 = \\mathbf{197}$ |
| **3. Trong ngoặc $( )$** | Có dấu ngoặc đơn $( \\dots )$ | Tính **TRONG NGOẶC trước**, ngoài ngoặc sau | $(148 + 32) \\div 5 = 180 \\div 5 = \\mathbf{36}$ |

---

### 🎮 Khám Phá Phòng Phép Thuật Tương Tác:
Bé bấm **"Khám Phá Bài Học 🎈"** để mở **Studio Đoàn Tàu Phép Thuật** với đũa thần giải biểu thức từng bước và chinh phục **20 ga tàu thử thách** rực rỡ nhé! 🚂❄️👑
`;

  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: mathSubject.id,
      created_by: teacher.id,
      title: 'Đoàn Tàu Phép Thuật Mùa Đông: Thứ Tự Thực Hiện Phép Tính (20 Ga Tàu Ngày 02/12)',
      description:
        'Bài giảng tương tác & 20 thử thách tính giá trị biểu thức (cùng bậc trái sang phải, nhân chia trước cộng trừ sau, biểu thức có dấu ngoặc và toán đố) cho Bé An ngày 02/12/2026.',
      lecture_content_markdown: lectureMarkdown,
      lecture_attachments: [],
      is_template: true,
    },
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      type: 'IN_SESSION_90M',
      title: 'Đoàn Tàu Phép Thuật: Chinh Phục 20 Ga Biểu Thức Mùa Đông 🚂👑',
      instructions:
        'Công chúa An Lake hãy quan sát từng toa tàu biểu thức, xác định đúng phép tính nào làm trước (trong ngoặc ➔ nhân/chia ➔ cộng/trừ từ trái sang phải) để chọn đáp án chính xác nhé!',
      time_limit_minutes: 45,
      max_score: 20.0,
    },
  });

  const questionsData = [
    {
      order_index: 1,
      prompt: '![Ga số 1](/images/lop1/magic_train_0212/q01.svg)\n\n🚂 **Ga số 1:** Tính giá trị biểu thức: **$245 - 80 + 35$**',
      options: [{ id: 'A', text: '130' }, { id: 'B', text: '200' }, { id: 'C', text: '190' }, { id: 'D', text: '210' }],
      correct_option_id: 'B',
      explanation: 'Chỉ có phép trừ và cộng nên tính từ trái sang phải: $245 - 80 = 165$, rồi $165 + 35 = 200$! 🚂',
    },
    {
      order_index: 2,
      prompt: '![Ga số 2](/images/lop1/magic_train_0212/q02.svg)\n\n🚂 **Ga số 2:** Tính giá trị biểu thức: **$120 \\div 4 \\times 3$**',
      options: [{ id: 'A', text: '10' }, { id: 'B', text: '60' }, { id: 'C', text: '80' }, { id: 'D', text: '90' }],
      correct_option_id: 'D',
      explanation: 'Chỉ có phép chia và nhân nên tính từ trái sang phải: $120 \\div 4 = 30$, rồi $30 \\times 3 = 90$! 🚂',
    },
    {
      order_index: 3,
      prompt: '![Ga số 3](/images/lop1/magic_train_0212/q03.svg)\n\n🚂 **Ga số 3:** Tính giá trị biểu thức: **$125 + 24 \\times 3$**',
      options: [{ id: 'A', text: '197' }, { id: 'B', text: '447' }, { id: 'C', text: '187' }, { id: 'D', text: '207' }],
      correct_option_id: 'A',
      explanation: 'Nhân trước, cộng sau: $24 \\times 3 = 72$, rồi $125 + 72 = 197$! ✨',
    },
    {
      order_index: 4,
      prompt: '![Ga số 4](/images/lop1/magic_train_0212/q04.svg)\n\n🚂 **Ga số 4:** Tính giá trị biểu thức: **$350 - 240 \\div 4$**',
      options: [{ id: 'A', text: '280' }, { id: 'B', text: '300' }, { id: 'C', text: '290' }, { id: 'D', text: '270' }],
      correct_option_id: 'C',
      explanation: 'Chia trước, trừ sau: $240 \\div 4 = 60$, rồi $350 - 60 = 290$! ✨',
    },
    {
      order_index: 5,
      prompt: '![Ga số 5](/images/lop1/magic_train_0212/q05.svg)\n\n🚂 **Ga số 5:** Tính giá trị biểu thức: **$(148 + 32) \\div 5$**',
      options: [{ id: 'A', text: '35' }, { id: 'B', text: '36' }, { id: 'C', text: '38' }, { id: 'D', text: '34' }],
      correct_option_id: 'B',
      explanation: 'Trong ngoặc trước: $148 + 32 = 180$, rồi $180 \\div 5 = 36$! ⭐',
    },
    {
      order_index: 6,
      prompt: '![Ga số 6](/images/lop1/magic_train_0212/q06.svg)\n\n🚂 **Ga số 6:** Tính giá trị biểu thức: **$4 \\times (215 - 125)$**',
      options: [{ id: 'A', text: '360' }, { id: 'B', text: '320' }, { id: 'C', text: '380' }, { id: 'D', text: '340' }],
      correct_option_id: 'A',
      explanation: 'Trong ngoặc trước: $215 - 125 = 90$, rồi $4 \\times 90 = 360$! ⭐',
    },
    {
      order_index: 7,
      prompt: '![Ga số 7](/images/lop1/magic_train_0212/q07.svg)\n\n🚂 **Ga số 7:** Tính giá trị biểu thức: **$315 \\div 3 + 145$**',
      options: [{ id: 'A', text: '160' }, { id: 'B', text: '240' }, { id: 'C', text: '260' }, { id: 'D', text: '250' }],
      correct_option_id: 'D',
      explanation: 'Chia trước, cộng sau: $315 \\div 3 = 105$ (nhớ viết số $0$ ở thương!), rồi $105 + 145 = 250$! ❄️',
    },
    {
      order_index: 8,
      prompt: '![Ga số 8](/images/lop1/magic_train_0212/q08.svg)\n\n🚂 **Ga số 8:** Tính giá trị biểu thức: **$500 - 115 \\times 4$**',
      options: [{ id: 'A', text: '50' }, { id: 'B', text: '60' }, { id: 'C', text: '40' }, { id: 'D', text: '30' }],
      correct_option_id: 'C',
      explanation: 'Nhân trước, trừ sau: $115 \\times 4 = 460$, rồi $500 - 460 = 40$! ✨',
    },
    {
      order_index: 9,
      prompt: '![Ga số 9](/images/lop1/magic_train_0212/q09.svg)\n\n🚂 **Ga số 9:** Tính giá trị biểu thức: **$(462 - 142) \\div 4$**',
      options: [{ id: 'A', text: '80' }, { id: 'B', text: '70' }, { id: 'C', text: '90' }, { id: 'D', text: '85' }],
      correct_option_id: 'A',
      explanation: 'Trong ngoặc trước: $462 - 142 = 320$, rồi $320 \\div 4 = 80$! ⭐',
    },
    {
      order_index: 10,
      prompt: '![Ga số 10](/images/lop1/magic_train_0212/q10.svg)\n\n🚂 **Ga số 10:** Tính giá trị biểu thức: **$216 \\div 3 \\times 2$**',
      options: [{ id: 'A', text: '36' }, { id: 'B', text: '124' }, { id: 'C', text: '134' }, { id: 'D', text: '144' }],
      correct_option_id: 'D',
      explanation: 'Chỉ có chia và nhân nên tính từ trái sang phải: $216 \\div 3 = 72$, rồi $72 \\times 2 = 144$! 🚂',
    },
    {
      order_index: 11,
      prompt: '![Ga số 11](/images/lop1/magic_train_0212/q11.svg)\n\n🚂 **Ga số 11:** Tính giá trị biểu thức: **$(108 + 112) \\times 3$**',
      options: [{ id: 'A', text: '630' }, { id: 'B', text: '660' }, { id: 'C', text: '690' }, { id: 'D', text: '640' }],
      correct_option_id: 'B',
      explanation: 'Trong ngoặc trước: $108 + 112 = 220$, rồi $220 \\times 3 = 660$! ⭐',
    },
    {
      order_index: 12,
      prompt: '![Ga số 12](/images/lop1/magic_train_0212/q12.svg)\n\n🚂 **Ga số 12:** Tính giá trị biểu thức: **$185 + 615 \\div 3$**',
      options: [{ id: 'A', text: '210' }, { id: 'B', text: '380' }, { id: 'C', text: '390' }, { id: 'D', text: '400' }],
      correct_option_id: 'C',
      explanation: 'Chia trước, cộng sau: $615 \\div 3 = 205$, rồi $185 + 205 = 390$! ❄️',
    },
    {
      order_index: 13,
      prompt: '![Ga số 13](/images/lop1/magic_train_0212/q13.svg)\n\n🚂 **Ga số 13:** Tính giá trị biểu thức: **$(525 + 105) \\div 6$**',
      options: [{ id: 'A', text: '105' }, { id: 'B', text: '15' }, { id: 'C', text: '115' }, { id: 'D', text: '106' }],
      correct_option_id: 'A',
      explanation: 'Trong ngoặc trước: $525 + 105 = 630$, rồi $630 \\div 6 = 105$! ⭐',
    },
    {
      order_index: 14,
      prompt: '![Ga số 14](/images/lop1/magic_train_0212/q14.svg)\n\n🚂 **Ga số 14:** Tính giá trị biểu thức: **$750 - 824 \\div 4$**',
      options: [{ id: 'A', text: '524' }, { id: 'B', text: '534' }, { id: 'C', text: '554' }, { id: 'D', text: '544' }],
      correct_option_id: 'D',
      explanation: 'Chia trước, trừ sau: $824 \\div 4 = 206$, rồi $750 - 206 = 544$! ❄️',
    },
    {
      order_index: 15,
      prompt: '![Ga số 15](/images/lop1/magic_train_0212/q15.svg)\n\n🚂 **Ga số 15:** Tính giá trị biểu thức: **$124 \\times 2 + 306 \\div 3$**',
      options: [{ id: 'A', text: '340' }, { id: 'B', text: '350' }, { id: 'C', text: '360' }, { id: 'D', text: '330' }],
      correct_option_id: 'B',
      explanation: 'Tính hai cụm nhân, chia trước: $124 \\times 2 = 248$ và $306 \\div 3 = 102$, rồi $248 + 102 = 350$! ✨',
    },
    {
      order_index: 16,
      prompt: '![Ga số 16](/images/lop1/magic_train_0212/q16.svg)\n\n🚂 **Ga số 16:** Tính giá trị biểu thức: **$640 \\div (12 - 4)$**',
      options: [{ id: 'A', text: '60' }, { id: 'B', text: '70' }, { id: 'C', text: '80' }, { id: 'D', text: '90' }],
      correct_option_id: 'C',
      explanation: 'Trong ngoặc trước: $12 - 4 = 8$, rồi $640 \\div 8 = 80$! ⭐',
    },
    {
      order_index: 17,
      prompt: '![Ga số 17](/images/lop1/magic_train_0212/q17.svg)\n\n🚂 **Ga số 17:** Tính giá trị biểu thức: **$3 \\times (145 + 55) - 100$**',
      options: [{ id: 'A', text: '500' }, { id: 'B', text: '400' }, { id: 'C', text: '600' }, { id: 'D', text: '450' }],
      correct_option_id: 'A',
      explanation: 'Trong ngoặc trước: $145 + 55 = 200$. Tiếp theo nhân: $3 \\times 200 = 600$. Cuối cùng trừ: $600 - 100 = 500$! 🚂',
    },
    {
      order_index: 18,
      prompt: '![Ga số 18](/images/lop1/magic_train_0212/q18.svg)\n\n🚂 **Ga số 18:** Đoàn tàu có **4** toa, mỗi toa chở **115** hành khách. Đến ga Tuyết Trắng có **60** hành khách xuống tàu. Hỏi trên tàu còn lại bao nhiêu hành khách?\n\n*Biểu thức: $115 \\times 4 - 60$*',
      options: [{ id: 'A', text: '380 hành khách' }, { id: 'B', text: '400 hành khách' }, { id: 'C', text: '420 hành khách' }, { id: 'D', text: '390 hành khách' }],
      correct_option_id: 'B',
      explanation: 'Tính số khách ban đầu: $115 \\times 4 = 460$. Sau khi $60$ khách xuống tàu, còn lại: $460 - 60 = 400$ hành khách! 🚂',
    },
    {
      order_index: 19,
      prompt: '![Ga số 19](/images/lop1/magic_train_0212/q19.svg)\n\n🚂 **Ga số 19:** Toa 1 có **136** hộp quà, toa 2 có **184** hộp quà. Người ta chia đều tất cả số quà đó vào **4** thùng lớn. Hỏi mỗi thùng có bao nhiêu hộp quà?\n\n*Biểu thức: $(136 + 184) \\div 4$*',
      options: [{ id: 'A', text: '70 hộp quà' }, { id: 'B', text: '90 hộp quà' }, { id: 'C', text: '75 hộp quà' }, { id: 'D', text: '80 hộp quà' }],
      correct_option_id: 'D',
      explanation: 'Gộp tổng số quà trong ngoặc trước: $136 + 184 = 320$. Chia đều vào $4$ thùng: $320 \\div 4 = 80$ hộp quà! 🎁',
    },
    {
      order_index: 20,
      prompt: '![Ga Cuối](/images/lop1/magic_train_0212/q20.svg)\n\n👑 **Ga Cuối:** Tính giá trị biểu thức: **$(936 - 306) \\div 3 + 190$**',
      options: [{ id: 'A', text: '400' }, { id: 'B', text: '390' }, { id: 'C', text: '410' }, { id: 'D', text: '300' }],
      correct_option_id: 'A',
      explanation: 'Trong ngoặc trước: $936 - 306 = 630$. Chia tiếp: $630 \\div 3 = 210$. Cuối cùng cộng: $210 + 190 = 400$! Chúc mừng Công chúa An Lake vượt trọn 20 ga tàu! 👑🚂✨',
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
        'Chào Công chúa An Lake! Hôm nay chúng mình lên Đoàn Tàu Phép Thuật Mùa Đông khám phá 3 quy tắc vàng tính giá trị biểu thức (trong ngoặc trước ➔ nhân chia ➔ cộng trừ từ trái sang phải) qua 20 ga tàu thú vị nhé! 🚂❄️👑',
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

  console.log('✓ Đã giao Card học tập & 20 bài tập ngày 02/12/2026 cho Công chúa An Lake!');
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
