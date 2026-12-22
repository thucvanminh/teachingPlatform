const { PrismaClient } = require('@prisma/client');
const card1 = require('./data/yhct_card1_60q');
const card2 = require('./data/yhct_card2_60q');
const card3 = require('./data/yhct_card3_60q');
const card4 = require('./data/yhct_card4_60q');

const prisma = new PrismaClient();

const CARDS = [
  {
    date: '2026-12-21',
    title: 'YHCT Chuyên đề 1: Lý luận cơ bản (Bài 1–4)',
    description: 'Âm Dương, Ngũ Hành, Tạng Phủ & Nguyên nhân gây bệnh — tinh gọn bằng 3 sơ đồ SVG, mẹo học hiểu bản chất & 60 câu trắc nghiệm.',
    lectureUrl: '/lectures/yhct-01-ly-luan/index.html',
    markdown: `# YHCT Chuyên đề 1: Lý luận cơ bản (Bài 1–4)

Mở **Phòng Học Tương Tác** tại: [Mở Studio Bài giảng YHCT 01](/lectures/yhct-01-ly-luan/index.html)

## Mạch tư duy học hiểu
- **Bài 1 (Âm Dương):** Chỗ đón nắng = Dương (Đầu, lưng, ngoài, sáng, nóng, Lục phủ); chỗ khuất nắng = Âm (Chân, bụng, trong, tối, lạnh, Ngũ tạng). 4 quy luật: *Đối lập – Hỗ căn – Tiêu trưởng – Bình hành*.
- **Bài 2 (Ngũ Hành):** Vòng Tương sinh (Mộc→Hỏa→Thổ→Kim→Thủy) & Tương khắc. Nguyên tắc vàng: **“Hư bổ Mẹ, Thực tả Con”**. Sao tẩm dẫn thuốc: Can-Dấm, Tâm-Mật, Tỳ-Đường, Phế-Gừng, Thận-Muối.
- **Bài 3–4 (Tạng Phủ & Nguyên nhân):** Tạng = Tàng trữ; Phủ = Chứa đựng/thải trừ. Ngoại nhân (Lục dâm: Hỏa riêng gây chảy máu, Hàn riêng gây co rút), Nội nhân (Thất tình: Giận hại Can), Bất nội ngoại nhân.

![Sơ đồ Học thuyết Âm Dương](/images/yhct/yhct_01_am_duong.svg)
![Sơ đồ Học thuyết Ngũ Hành](/images/yhct/yhct_02_ngu_hanh.svg)
![Sơ đồ Tam Tiêu & Nguyên nhân gây bệnh](/images/yhct/yhct_03_tang_phu_nguyen_nhan.svg)
`,
    questions: card1,
  },
  {
    date: '2026-12-22',
    title: 'YHCT Chuyên đề 2: Chẩn đoán & Nguyên tắc điều trị (Bài 5–7)',
    description: 'Tứ chẩn (Vọng–Văn–Vấn–Thiết), Bát cương & Bát pháp — 3 sơ đồ SVG, bí kíp đọc Mạch/Lưỡi & 60 câu trắc nghiệm.',
    lectureUrl: '/lectures/yhct-02-chan-doan/index.html',
    markdown: `# YHCT Chuyên đề 2: Chẩn đoán & Nguyên tắc điều trị (Bài 5–7)

Mở **Phòng Học Tương Tác** tại: [Mở Studio Bài giảng YHCT 02](/lectures/yhct-02-chan-doan/index.html)

## Luồng tư duy 3 bước
1. **Tứ chẩn:** Vọng (nhìn lưỡi: rêu trắng=Hàn, vàng khô=Nhiệt), Văn (nghe), Vấn (hỏi), Thiết (Mạch: Phù=Biểu, Trầm=Lý; Trì <60=Hàn, Hoãn 60–80=Bình thường, Sác >80=Nhiệt).
2. **Bát cương:** 4 cặp đối lập *Biểu–Lý · Hàn–Nhiệt · Hư–Thực · Âm–Dương*. Thiện án (thích ấn) = Hư; Cự án (sợ ấn) = Thực.
3. **Bát pháp:** *Hãn – Thổ – Hạ – Hòa – Ôn – Thanh – Tiêu – Bổ* kèm vị thuốc tiêu biểu & chống chỉ định.

![Sơ đồ Tứ chẩn & Mạch Lưỡi](/images/yhct/yhct_04_tu_chan_mach.svg)
![Ma trận Bát cương](/images/yhct/yhct_05_bat_cuong.svg)
![Bản đồ Bát pháp](/images/yhct/yhct_06_bat_phap.svg)
`,
    questions: card2,
  },
  {
    date: '2026-12-23',
    title: 'YHCT Chuyên đề 3: Châm cứu, Huyệt vị & Lâm sàng (Bài 8–12)',
    description: 'Góc độ châm kim, Bổ–Tả, đo Thốn (75–9–8), bản đồ Huyệt vị, 18 thủ thuật XBBH & Chăm sóc Điều dưỡng (60 câu trắc nghiệm).',
    lectureUrl: '/lectures/yhct-03-ky-thuat/index.html',
    markdown: `# YHCT Chuyên đề 3: Châm cứu, Huyệt vị & Lâm sàng (Bài 8–12)

Mở **Phòng Học Tương Tác** tại: [Mở Studio Bài giảng YHCT 03](/lectures/yhct-03-ky-thuat/index.html)

## Mẹo nhớ thực hành
- **Châm cứu:** 3 góc độ (15° ngang, 45° xuyên, 70–90° thẳng). Bổ = giữ lại (15–20p, vê ít, bịt lỗ); Tả = xả ra (5–10p, vê nhiều, không bịt). Cứu chỉ dùng chứng Hàn.
- **Đo Thốn & Huyệt:** Toàn thân 75t; xương ức → gốc 2 cung sườn 9t; gốc cung sườn → rốn 8t. Kỵ thai: Hợp cốc, Khí hải, Quan nguyên.
- **18 Thủ thuật XBBH:** Chia 4 tầng Da → Cơ → Huyệt → Khớp. Kích thích nhẹ → hưng phấn; hạ HA; da co giãn bóng đẹp.

![Sơ đồ Góc độ châm kim & Bổ Tả](/images/yhct/yhct_07_cham_cuu_goc_do.svg)
![Bản đồ Huyệt vị & Đo Thốn](/images/yhct/yhct_08_ban_do_huyet_vi.svg)
![4 Tầng Xoa bóp & Chăm sóc Điều dưỡng](/images/yhct/yhct_09_xoa_bop_lam_sang.svg)
`,
    questions: card3,
  },
  {
    date: '2026-12-24',
    title: 'YHCT Chuyên đề 4: Dược học & Toa căn bản (Bài 13–14)',
    description: '8 nhóm thuốc YHCT, mẹo giải mã tên Hán-Việt tìm bộ phận dùng & sơ đồ 10 vị Toa căn bản thanh lọc cơ thể (60 câu trắc nghiệm).',
    lectureUrl: '/lectures/yhct-04-duoc-hoc/index.html',
    markdown: `# YHCT Chuyên đề 4: Dược học & Toa căn bản (Bài 13–14)

Mở **Phòng Học Tương Tác** tại: [Mở Studio Bài giảng YHCT 04](/lectures/yhct-04-duoc-hoc/index.html)

## Mẹo học hiểu Dược học
- **Dịch tên Hán-Việt:** *Chi* = cành (Quế chi 6–12g, kỵ có thai); *Căn* = rễ/thân rễ (Bạch mao căn = cỏ tranh); *Bì* = vỏ; *Diệp* = lá; *Nhân* = hạt; Gừng = thân rễ.
- **Giải biểu vs Thanh nhiệt:** Giải biểu vị **cay** (Quế chi, Gừng, Kinh giới, Bạc hà); Thanh nhiệt tính **mát** (Bạch mao căn, Khổ qua, Nhân trần, Cúc hoa, Sinh địa).
- **Toa căn bản (10 vị):** Thanh lọc qua 3 cửa Mồ hôi – Nước tiểu – Đại tiện. Cam thảo đất (bỏ rễ), Cam già = Chỉ xác, Thảo quyết minh sống trị táo bón.

![Bản đồ 8 Nhóm thuốc YHCT](/images/yhct/yhct_10_nhom_thuoc_yhct.svg)
![Mẹo giải mã Bộ phận dùng & Bẫy thi](/images/yhct/yhct_11_thuoc_bo_4_nhom.svg)
![Sơ đồ 10 Vị Toa căn bản](/images/yhct/yhct_12_toa_can_ban.svg)
`,
    questions: card4,
  },
];

async function main() {
  const teacher = await prisma.users.findFirst({ where: { role: 'TEACHER' } });
  if (!teacher) throw new Error('Không tìm thấy tài khoản TEACHER');

  const students = await prisma.users.findMany({
    where: { username: { in: ['voyeu', 'nuhosinh'] } },
  });
  if (students.length === 0) throw new Error('Không tìm thấy tài khoản voyeu / nuhosinh');

  // 1. Upsert subject YHCT_MED (separate from STAT_MED)
  const subject = await prisma.subjects.upsert({
    where: { code: 'YHCT_MED' },
    update: { name: 'Y học cổ truyền', enable_latex: false },
    create: {
      code: 'YHCT_MED',
      name: 'Y học cổ truyền',
      target_grade: 12,
      enable_latex: false,
    },
  });
  console.log(`Subject ready: ${subject.code} (${subject.id})`);

  // 2. Idempotent cleanup of previous YHCT_MED assignments & units for voyeu & nuhosinh
  const studentIds = students.map((s) => s.id);
  const oldAssignments = await prisma.daily_student_assignments.findMany({
    where: {
      student_id: { in: studentIds },
      learning_units: { subject_id: subject.id },
    },
    include: { assessment_attempts: true },
  });
  const oldUnitIds = [...new Set(oldAssignments.map((a) => a.learning_unit_id))];

  for (const asgn of oldAssignments) {
    for (const att of asgn.assessment_attempts) {
      await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
      await prisma.assessment_attempts.delete({ where: { id: att.id } });
    }
    await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
  }
  if (oldUnitIds.length > 0) {
    await prisma.learning_units.deleteMany({ where: { id: { in: oldUnitIds } } });
    console.log(`Cleaned ${oldAssignments.length} previous YHCT_MED assignments & ${oldUnitIds.length} units.`);
  }

  // 3. Seed 4 YHCT cards + 80 MCQs
  let totalQuestions = 0;
  for (const card of CARDS) {
    const unit = await prisma.learning_units.create({
      data: {
        subject_id: subject.id,
        created_by: teacher.id,
        title: card.title,
        description: card.description,
        lecture_content_markdown: card.markdown,
        is_template: true,
      },
    });

    const assessment = await prisma.assessments.create({
      data: {
        learning_unit_id: unit.id,
        type: 'IN_SESSION_90M',
        title: `Trắc nghiệm ${card.title} (${card.questions.length} câu)`,
        instructions: `Hoàn thành ${card.questions.length} câu trắc nghiệm ôn thi theo giáo trình Y học cổ truyền (2025). Xem mẹo học hiểu sau khi nộp bài.`,
        time_limit_minutes: 60,
        max_score: 10.0,
      },
    });

    const pointsPerQ = Number((10 / card.questions.length).toFixed(4));
    const records = card.questions.map((q, idx) => ({
      assessment_id: assessment.id,
      order_index: idx + 1,
      type: 'MULTIPLE_CHOICE',
      points: pointsPerQ,
      question_payload: {
        content_markdown: q.prompt,
        sectionName: q.part,
        options: q.options,
        correct_option_id: q.correct,
      },
      grading_key_payload: {
        correct_option_id: q.correct,
        explanation: q.exp,
        explanation_markdown: q.exp,
      },
    }));

    await prisma.questions.createMany({ data: records });
    totalQuestions += records.length;

    const targetDate = new Date(`${card.date}T00:00:00.000Z`);
    for (const student of students) {
      const assignment = await prisma.daily_student_assignments.create({
        data: {
          student_id: student.id,
          learning_unit_id: unit.id,
          assigned_by: teacher.id,
          assigned_date: targetDate,
          custom_session_minutes: 90,
          teacher_daily_note: `Bài giảng SVG tinh gọn + Flashcards + ${card.questions.length} câu trắc nghiệm tự lượng giá.`,
          is_published: true,
        },
      });

      await prisma.assessment_attempts.create({
        data: {
          daily_assignment_id: assignment.id,
          assessment_id: assessment.id,
          student_id: student.id,
          status: 'NOT_STARTED',
        },
      });
    }

    console.log(`Seeded [${card.title}]: ${records.length} questions -> assigned to ${students.map((s) => s.username).join(', ')}`);
  }

  console.log(`\nDONE! Seeded ${CARDS.length} YHCT cards, ${totalQuestions} total MCQs for voyeu & nuhosinh.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
