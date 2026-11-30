#!/usr/bin/env node

/**
 * SEED SCRIPT: HKI REVIEW 60-QUESTION PRACTICE SET FOR NAM VIỆT (30/11/2026)
 * Format: Đề Cương Ôn Tập Học Kỳ I - Tiếng Anh 12 Global Success (Basic Vocabulary A2-B1)
 * Không có phần bài giảng (lecture_content_markdown: null)
 * Thầy Thức - Tiếng Anh 12 (Global Success)
 */

const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const CONSTANTS = {
  TEACHER_ID: 'dc62e5df-2344-4785-b058-b95f5dbe0983', // Thầy Thức
  STUDENT_ID: 'd76bd9d6-6cf5-409c-847b-b0e5c07a0876', // Bạn Nam Việt (Lớp 12)
  SUBJECT_ID: 'a15d4b19-412a-4bff-acd5-86714381b7af', // ENG_12
  ASSIGNED_DATE: new Date('2026-11-30T00:00:00.000Z')
};

async function main() {
  console.log(`🚀 Bắt đầu tạo Card Luyện Tập HKI 60 Câu ngày 30/11/2026 cho Bạn Nam Việt (${CONSTANTS.STUDENT_ID})...`);

  const questionsPath = path.resolve(__dirname, 'questions_data_60_30112026.json');
  if (!fs.existsSync(questionsPath)) {
    throw new Error(`Tệp ${questionsPath} không tồn tại!`);
  }
  const questions = JSON.parse(fs.readFileSync(questionsPath, 'utf8'));
  if (questions.length < 50) {
    throw new Error(`Cần tối thiểu 50 câu hỏi, hiện có ${questions.length} câu!`);
  }
  console.log(`📋 Đã tải ${questions.length} câu hỏi đạt chuẩn.`);

  // Dọn dẹp nếu đã tồn tại assignment ngày 30/11/2026 cho Nam Việt
  const startOfDay = new Date('2026-11-30T00:00:00.000Z');
  const endOfDay = new Date('2026-11-30T23:59:59.999Z');
  const existingAssignment = await prisma.daily_student_assignments.findFirst({
    where: {
      student_id: CONSTANTS.STUDENT_ID,
      assigned_date: { gte: startOfDay, lte: endOfDay }
    }
  });

  if (existingAssignment) {
    console.log(`⚠️ Đã tồn tại Assignment ngày 30/11/2026 (${existingAssignment.id}), tiến hành dọn dẹp để tạo lại sạch sẽ...`);
    await prisma.daily_student_assignments.delete({ where: { id: existingAssignment.id } });
    await prisma.learning_units.delete({ where: { id: existingAssignment.learning_unit_id } }).catch(() => {});
  }

  // 1. Tạo Learning Unit (KHÔNG CÓ PHẦN BÀI GIẢNG)
  console.log(`📝 Đang tạo Learning Unit (Exercise Only - No Lecture)...`);
  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: CONSTANTS.SUBJECT_ID,
      created_by: CONSTANTS.TEACHER_ID,
      title: "Ôn Tập Thi Cuối Kỳ 1 (HKI): Đề Cương 60 Câu Chuẩn Form Mới (Từ Vựng Basic)",
      description: "Bộ 60 câu luyện tập sát cấu trúc Đề cương ôn tập Học kỳ I Tiếng Anh 12 Global Success (không có bài giảng mới), sử dụng từ vựng cơ bản (A2-B1) giúp con dễ làm và tự tin: Đọc điền Quảng cáo & Tờ rơi (24 câu, gồm 10 câu Word Formation), Sắp xếp Hội thoại/Thư/Đoạn văn (8 câu), Hoàn thành Đoạn văn theo cụm/mệnh đề (10 câu), và 2 bài Đọc hiểu 8 câu & 10 câu (18 câu).",
      lecture_content_markdown: null,
      lecture_attachments: [],
      is_template: true
    }
  });
  console.log(`✅ Đã tạo Learning Unit ID: ${learningUnit.id}`);

  // 2. Tạo Daily Student Assignment cho ngày 30/11/2026
  console.log(`📅 Đang tạo Daily Student Assignment cho ngày 30/11/2026...`);
  const assignment = await prisma.daily_student_assignments.create({
    data: {
      student_id: CONSTANTS.STUDENT_ID,
      learning_unit_id: learningUnit.id,
      assigned_by: CONSTANTS.TEACHER_ID,
      assigned_date: CONSTANTS.ASSIGNED_DATE,
      custom_session_minutes: 90,
      teacher_daily_note: "Thầy Thức dặn Nam Việt: Card ngày 30/11/2026 hôm nay chỉ tập trung thực hành giải đề ôn thi Cuối Kỳ 1 (không có bài giảng mới). Thầy đã biên soạn 60 câu hỏi giống hệt các dạng trong Đề cương HKI của con nhưng sử dụng từ vựng cơ bản, gần gũi nhất để con đọc hiểu mượt mà và không bị nản: (1) Đọc điền Quảng cáo & Tờ rơi, (2) Sắp xếp Hội thoại/Thư/Đoạn văn, (3) Hoàn thành Đoạn văn theo mệnh đề, (4) Đọc hiểu 8 câu & 10 câu. Con làm thật bình tĩnh và đọc giải thích chi tiết sau mỗi câu nhé!",
      is_published: true
    }
  });
  console.log(`✅ Đã tạo Assignment ID: ${assignment.id}`);

  // 3. Tạo Assessment (60 câu, 90 phút, 10 điểm)
  console.log(`🎯 Đang tạo Assessment (${questions.length} câu)...`);
  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      title: "Ôn Tập Cuối Kỳ 1 (HKI): 60 Câu Chuẩn Form Đề Cương (Từ Vựng Basic)",
      type: "IN_SESSION_90M",
      time_limit_minutes: 90,
      max_score: 10.00
    }
  });
  console.log(`✅ Đã tạo Assessment ID: ${assessment.id}`);

  // 4. Nạp 60 câu hỏi (40 câu * 0.17 + 20 câu * 0.16 = 10.00 điểm tròn)
  const questionRecords = questions.map((q, idx) => {
    const pts = questions.length === 60 ? (idx < 40 ? 0.17 : 0.16) : Number((10.0 / questions.length).toFixed(2));
    return {
      assessment_id: assessment.id,
      order_index: idx + 1,
      type: 'MULTIPLE_CHOICE',
      points: pts,
      question_payload: {
        content_markdown: q.content,
        options: q.options,
        correct_option_id: q.correctAnswer,
        section_name: q.sectionName
      },
      grading_key_payload: {
        correct_option_id: q.correctAnswer,
        explanation_markdown: q.explanation || 'Đáp án chính xác được Thầy Thức biên soạn.'
      }
    };
  });

  console.log(`📥 Đang nạp ${questionRecords.length} câu hỏi vào bảng questions...`);
  await prisma.questions.createMany({
    data: questionRecords
  });

  const verifiedCount = await prisma.questions.count({
    where: { assessment_id: assessment.id }
  });
  console.log(`✅ Đã nạp thành công ${verifiedCount}/${questions.length} câu hỏi vào database!`);

  // 5. Tạo Assessment Attempt (NOT_STARTED)
  console.log(`⏳ Đang tạo Assessment Attempt (NOT_STARTED)...`);
  const attempt = await prisma.assessment_attempts.create({
    data: {
      daily_assignment_id: assignment.id,
      assessment_id: assessment.id,
      student_id: CONSTANTS.STUDENT_ID,
      status: 'NOT_STARTED',
      total_score: 0.0
    }
  });
  console.log(`✅ Đã tạo Assessment Attempt ID: ${attempt.id}`);

  console.log(`\n🎉🎉🎉 HOÀN THÀNH TẠO CARD 30/11/2026 CHO BẠN NAM VIỆT!`);
  console.log(`- Assignment ID: ${assignment.id}`);
  console.log(`- Learning Unit ID: ${learningUnit.id}`);
  console.log(`- Assessment ID: ${assessment.id}`);
  console.log(`- Số câu hỏi: ${verifiedCount} câu`);
  console.log(`- Link làm bài tập: /student/mission/${attempt.id}`);
}

main()
  .catch(err => {
    console.error("❌ Lỗi khi seed:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
