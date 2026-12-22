import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SubmitAttemptDto } from './dto/submit-attempt.dto';
import { SaveProgressDto } from './dto/save-progress.dto';
import { attempt_status, question_type, user_role, assessment_type } from '@prisma/client';

@Injectable()
export class AttemptsService {
  constructor(private prisma: PrismaService) {}

  private normalizeFillText(val: unknown): string {
    return (val ?? '')
      .toString()
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  }

  private stripDegreeSuffix(val: string): string {
    return val
      .replace(/\s*(°|degrees?|degs?|độ|do)\s*$/i, '')
      .trim();
  }

  private isFillAnswerCorrect(studentRaw: unknown, gradingKey: any): boolean {
    const rawList: unknown[] =
      gradingKey?.acceptable_answers ||
      gradingKey?.accepted_answers ||
      (gradingKey?.correct_text !== undefined ? [gradingKey.correct_text] : []) ||
      (gradingKey?.expected_value !== undefined ? [gradingKey.expected_value] : []);

    const studentNorm = this.normalizeFillText(studentRaw);
    if (!studentNorm) return false;

    const studentCompact = studentNorm.replace(/\s+/g, '');
    const studentDegStripped = this.stripDegreeSuffix(studentNorm);
    const isStudentNum = /^-?\d+(\.\d+)?$/.test(studentDegStripped);

    return rawList.some((item) => {
      const ansNorm = this.normalizeFillText(item);
      if (!ansNorm) return false;
      if (ansNorm === studentNorm) return true;
      if (ansNorm.replace(/\s+/g, '') === studentCompact) return true;

      const ansDegStripped = this.stripDegreeSuffix(ansNorm);
      if (ansDegStripped && ansDegStripped === studentDegStripped) return true;

      if (isStudentNum && /^-?\d+(\.\d+)?$/.test(ansDegStripped)) {
        return Number(studentDegStripped) === Number(ansDegStripped);
      }

      return false;
    });
  }

  async startAttempt(attemptId: string, studentId: string) {
    const attempt = await this.prisma.assessment_attempts.findUnique({
      where: { id: attemptId },
      include: { assessments: true },
    });

    if (!attempt) {
      throw new NotFoundException('Không tìm thấy lượt làm bài');
    }

    if (attempt.student_id !== studentId) {
      throw new ForbiddenException('Bạn không có quyền thực hiện bài tập này');
    }

    if (attempt.status === attempt_status.GRADED || attempt.status === attempt_status.SUBMITTED) {
      throw new BadRequestException('Bài tập này đã được nộp trước đó');
    }

    // Nếu chưa bắt đầu thì ghi nhận thời điểm bắt đầu
    if (attempt.status === attempt_status.NOT_STARTED) {
      return this.prisma.assessment_attempts.update({
        where: { id: attemptId },
        data: {
          status: attempt_status.IN_PROGRESS,
          started_at: new Date(),
        },
      });
    }

    return attempt;
  }

  async saveProgress(attemptId: string, dto: SaveProgressDto, studentId: string) {
    const attempt = await this.prisma.assessment_attempts.findUnique({
      where: { id: attemptId },
      include: {
        assessments: {
          select: {
            questions: {
              select: { id: true },
            },
          },
        },
      },
    });

    if (!attempt) {
      throw new NotFoundException('Không tìm thấy lượt làm bài');
    }

    if (attempt.student_id !== studentId) {
      throw new ForbiddenException('Bạn không có quyền lưu tiến độ cho học sinh khác');
    }

    if (attempt.status === attempt_status.GRADED || attempt.status === attempt_status.SUBMITTED) {
      throw new BadRequestException('Bài tập đã được nộp trước đó');
    }

    const validQuestionIds = new Set(attempt.assessments.questions.map((q) => q.id));
    const validAnswers = (dto.answers || []).filter((ans) => validQuestionIds.has(ans.questionId));

    const nextTimeSpent =
      typeof dto.timeSpentSeconds === 'number'
        ? Math.max(attempt.time_spent_seconds || 0, Math.floor(dto.timeSpentSeconds))
        : attempt.time_spent_seconds || 0;

    return this.prisma.$transaction(
      async (tx) => {
        if (validAnswers.length > 0) {
          const questionIds = validAnswers.map((ans) => ans.questionId);
          await tx.student_answers.deleteMany({
            where: {
              attempt_id: attemptId,
              question_id: { in: questionIds },
            },
          });
          await tx.student_answers.createMany({
            data: validAnswers.map((ans) => ({
              attempt_id: attemptId,
              question_id: ans.questionId,
              answer_payload: ans.answerPayload,
              is_correct: null,
              awarded_points: 0,
            })),
          });
        }

        const attemptUpdateData: any = {};
        if (attempt.status === attempt_status.NOT_STARTED) {
          attemptUpdateData.status = attempt_status.IN_PROGRESS;
          attemptUpdateData.started_at = attempt.started_at || new Date();
        }
        if (nextTimeSpent !== attempt.time_spent_seconds) {
          attemptUpdateData.time_spent_seconds = nextTimeSpent;
        }
        if (validAnswers.length > 0 || Object.keys(attemptUpdateData).length > 0) {
          attemptUpdateData.updated_at = new Date();
          await tx.assessment_attempts.update({
            where: { id: attemptId },
            data: attemptUpdateData,
          });
        }

        return {
          savedCount: validAnswers.length,
          timeSpentSeconds: nextTimeSpent,
          updatedAt: new Date(),
        };
      },
      { maxWait: 10000, timeout: 30000 },
    );
  }

  async retakeAttempt(attemptId: string, studentId: string) {
    const attempt = await this.prisma.assessment_attempts.findUnique({
      where: { id: attemptId },
    });

    if (!attempt) {
      throw new NotFoundException('Không tìm thấy lượt làm bài');
    }

    if (attempt.student_id !== studentId) {
      throw new ForbiddenException('Bạn không có quyền làm lại bài tập này');
    }

    return this.prisma.$transaction(async (tx) => {
      await tx.student_answers.deleteMany({
        where: { attempt_id: attemptId },
      });

      return tx.assessment_attempts.update({
        where: { id: attemptId },
        data: {
          status: attempt_status.IN_PROGRESS,
          started_at: new Date(),
          submitted_at: null,
          time_spent_seconds: 0,
          is_overtime: false,
          auto_score: 0,
          manual_score: 0,
          total_score: 0,
          overall_feedback: null,
          graded_by: null,
          graded_at: null,
        },
      });
    });
  }

  async submitAttempt(dto: SubmitAttemptDto, studentId: string) {
    const attempt = await this.prisma.assessment_attempts.findUnique({
      where: { id: dto.attemptId },
      include: {
        assessments: {
          include: {
            questions: true,
          },
        },
      },
    });

    if (!attempt) {
      throw new NotFoundException('Không tìm thấy lượt làm bài');
    }

    if (attempt.student_id !== studentId) {
      throw new ForbiddenException('Bạn không có quyền nộp bài cho học sinh khác');
    }

    if (attempt.status === attempt_status.GRADED || attempt.status === attempt_status.SUBMITTED) {
      throw new BadRequestException('Bài tập đã được nộp trước đó');
    }

    const questionsMap = new Map(attempt.assessments.questions.map((q) => [q.id, q]));

    let autoTotalScore = 0;
    let hasEssayQuestions = false;
    const answerRecords: any[] = [];

    // Chấm tự động cho các câu hỏi trắc nghiệm & điền từ
    for (const ans of dto.answers) {
      const question = questionsMap.get(ans.questionId);
      if (!question) continue;

      const qPoints = Number(question.points);
      const gradingKey = (question.grading_key_payload as any) || {};
      const studentPayload = ans.answerPayload || {};

      let isCorrect: boolean | null = null;
      let awardedPoints = 0;

      if (question.type === question_type.MULTIPLE_CHOICE) {
        const correctOpt = gradingKey.correct_option_id;
        const selectedOpt = studentPayload.selected_option_id;
        if (selectedOpt && correctOpt && selectedOpt.toString().trim().toUpperCase() === correctOpt.toString().trim().toUpperCase()) {
          isCorrect = true;
          awardedPoints = qPoints;
          autoTotalScore += qPoints;
        } else {
          isCorrect = false;
          awardedPoints = 0;
        }
      } else if (question.type === question_type.FILL_IN_BLANK) {
        if (this.isFillAnswerCorrect(studentPayload.text, gradingKey)) {
          isCorrect = true;
          awardedPoints = qPoints;
          autoTotalScore += qPoints;
        } else {
          isCorrect = false;
          awardedPoints = 0;
        }
      } else if (question.type === question_type.ESSAY_UPLOAD) {
        // Tự luận hoặc ảnh chụp vở: Chờ giáo viên chấm thủ công
        hasEssayQuestions = true;
        isCorrect = null;
        awardedPoints = 0;
      }

      answerRecords.push({
        attempt_id: attempt.id,
        question_id: question.id,
        answer_payload: studentPayload,
        is_correct: isCorrect,
        awarded_points: awardedPoints,
      });
    }

    // Nếu đề thi 100% trắc nghiệm -> chuyển thẳng thành GRADED
    // Nếu đề có câu tự luận -> chuyển thành SUBMITTED chờ giáo viên chấm
    const finalStatus = hasEssayQuestions ? attempt_status.SUBMITTED : attempt_status.GRADED;

    return this.prisma.$transaction(
      async (tx) => {
        // Lưu câu trả lời hàng loạt (tránh N+1 upsert gây timeout transaction với đề 100 câu)
        if (answerRecords.length > 0) {
          const questionIds = answerRecords.map((r) => r.question_id);
          await tx.student_answers.deleteMany({
            where: {
              attempt_id: attempt.id,
              question_id: { in: questionIds },
            },
          });
          await tx.student_answers.createMany({
            data: answerRecords,
          });
        }

      // Cập nhật attempt
      const updatedAttempt = await tx.assessment_attempts.update({
        where: { id: attempt.id },
        data: {
          status: finalStatus,
          submitted_at: new Date(),
          time_spent_seconds: dto.timeSpentSeconds,
          auto_score: autoTotalScore,
          manual_score: 0,
          total_score: finalStatus === attempt_status.GRADED ? autoTotalScore : 0,
        },
        include: {
          student_answers: true,
        },
      });

        return updatedAttempt;
      },
      { maxWait: 10000, timeout: 30000 },
    );
  }

  async getAttemptDetails(attemptId: string, user: { id: string; role: user_role }) {
    const attempt = await this.prisma.assessment_attempts.findUnique({
      where: { id: attemptId },
      include: {
        assessments: {
          include: {
            learning_units: {
              include: {
                subjects: true,
              },
            },
            questions: {
              orderBy: { order_index: 'asc' },
              include: { other_questions: true },
            },
          },
        },
        student_answers: true,
        users_assessment_attempts_student_idTousers: {
          select: { id: true, full_name: true, username: true },
        },
      },
    });

    if (!attempt) {
      throw new NotFoundException('Không tìm thấy lượt làm bài');
    }

    // Kiểm tra quyền truy cập:
    // - Giáo viên: xem được tất cả
    // - Học sinh: chỉ xem bài của mình
    // - Phụ huynh: chỉ xem bài của con mình
    if (user.role === user_role.STUDENT && attempt.student_id !== user.id) {
      throw new ForbiddenException('Bạn không có quyền xem bài làm này');
    }

    if (user.role === user_role.PARENT) {
      const isParent = await this.prisma.parent_student_links.findUnique({
        where: {
          parent_id_student_id: {
            parent_id: user.id,
            student_id: attempt.student_id,
          },
        },
      });
      if (!isParent) {
        throw new ForbiddenException('Bạn không có quyền xem bài làm của học sinh này');
      }
    }

    // Nếu bài chưa chấm xong và người xem là học sinh/phụ huynh -> ẩn grading_key_payload
    // Lưu ý: Đối với IN_SESSION_90M (luyện tập tương tác tại lớp), trích xuất correct_option_id & acceptable_answers vào question_payload để kích hoạt animation rung lắc, âm thanh và phản hồi tức thì
    if (user.role !== user_role.TEACHER && attempt.status !== attempt_status.GRADED) {
      const isInSession = attempt.assessments?.type === assessment_type.IN_SESSION_90M;
      attempt.assessments.questions = attempt.assessments.questions.map((q) => {
        const { grading_key_payload, ...safeQ } = q;
        const gkp = (grading_key_payload as any) || {};
        const qp = (safeQ.question_payload as any) || {};
        const correctOpt = gkp.correct_option_id || qp.correct_option_id;
        const acceptableAnswers =
          gkp.acceptable_answers ||
          gkp.accepted_answers ||
          qp.acceptable_answers ||
          qp.accepted_answers ||
          (gkp.correct_text !== undefined ? [gkp.correct_text] : undefined) ||
          (gkp.expected_value !== undefined ? [gkp.expected_value] : undefined);

        const explanationMarkdown =
          gkp.explanation_markdown ||
          gkp.explanation ||
          qp.explanation_markdown ||
          qp.explanation;

        if (isInSession && (correctOpt || acceptableAnswers)) {
          return {
            ...safeQ,
            question_payload: {
              ...qp,
              ...(correctOpt ? { correct_option_id: correctOpt } : {}),
              ...(acceptableAnswers ? { acceptable_answers: acceptableAnswers } : {}),
              ...(explanationMarkdown ? { explanation_markdown: explanationMarkdown } : {}),
            },
          } as any;
        }
        return safeQ as any;
      });
    }

    return attempt;
  }
}
