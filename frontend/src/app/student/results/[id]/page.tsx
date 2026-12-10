'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { api, getUser } from '@/lib/api';
import { SpaceBackground } from '@/components/SpaceBackground';
import { FormattedContent } from '@/components/KatexMath';
import {
  Rocket,
  Award,
  Star,
  ArrowLeft,
  MessageSquare,
  CheckCircle,
  XCircle,
  Trophy,
  Target,
  Clock,
  Check,
  X,
  Filter,
  Sparkles,
  BookOpen,
  Quote,
  HelpCircle,
  GraduationCap,
  RotateCcw,
} from 'lucide-react';

export default function StudentResultPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const attemptId = resolvedParams.id;
  const router = useRouter();

  const [attempt, setAttempt] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [retaking, setRetaking] = useState(false);
  const [filter, setFilter] = useState<'ALL' | 'WRONG' | 'CORRECT' | 'UNANSWERED'>('ALL');

  useEffect(() => {
    const user = getUser();
    if (!user) {
      router.push('/login');
      return;
    }

    const load = async () => {
      try {
        const data = await api.getAttemptDetails(attemptId);
        setAttempt(data);
      } catch (e: any) {
        alert(e.message || 'Lỗi tải kết quả');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [attemptId, router]);

  const user = getUser();
  const isKeithley =
    user?.username === 'keithley' ||
    user?.full_name?.toLowerCase().includes('keithley') ||
    user?.fullName?.toLowerCase().includes('keithley') ||
    attempt?.users_assessment_attempts_student_idTousers?.username === 'keithley' ||
    attempt?.users_assessment_attempts_student_idTousers?.full_name?.toLowerCase().includes('keithley') ||
    attempt?.assessments?.learning_units?.subjects?.code === 'MATH_7' ||
    attempt?.assessments?.learning_units?.subjects?.code === 'CHEM_9' ||
    attempt?.assessments?.learning_units?.subjects?.code === 'PHYS_6';

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-slate-600">
        <span className="text-sm font-medium">
          {isKeithley ? 'Loading results...' : 'Đang tải kết quả bài làm...'}
        </span>
      </div>
    );
  }

  const questions = attempt?.assessments?.questions || [];
  const answersMap = new Map<string, any>((attempt?.student_answers || []).map((a: any) => [a.question_id, a]));
  const answeredCount = attempt?.student_answers?.length || 0;
  const totalQuestions = questions.length;

  const correctCount = questions.filter((q: any) => (answersMap.get(q.id) as any)?.is_correct === true).length;
  const wrongCount = questions.filter((q: any) => (answersMap.get(q.id) as any)?.is_correct === false).length;
  const unansweredCount = questions.filter((q: any) => !answersMap.get(q.id)).length;

  const maxScore = attempt?.assessments?.max_score || 10;
  const scorePercent = maxScore > 0 ? Math.round((attempt.total_score / maxScore) * 100) : 0;

  // Đánh giá xếp loại học lực cho học sinh THPT
  const getGradeRating = (score: number, max: number) => {
    const ratio = max > 0 ? score / max : 0;
    if (ratio >= 0.85) return { label: 'Xuất Sắc • Mức 8.5+', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    if (ratio >= 0.7) return { label: 'Đạt Mục Tiêu • Mức 7.0+', color: 'text-blue-700 bg-blue-50 border-blue-200' };
    if (ratio >= 0.5) return { label: 'Khá • Cần Bứt Phá', color: 'text-amber-700 bg-amber-50 border-amber-200' };
    return { label: 'Cần Ôn Luyện Lại', color: 'text-rose-700 bg-rose-50 border-rose-200' };
  };

  const rating = getGradeRating(attempt.total_score, maxScore);
  const canRetake = user?.role === 'STUDENT' && (attempt?.status === 'SUBMITTED' || attempt?.status === 'GRADED');

  const handleRetake = async () => {
    if (retaking) return;
    const msg = isKeithley
      ? 'Restart this practice from scratch? Your previous score and answers will be cleared.'
      : 'Bạn có chắc muốn làm lại bài này từ đầu? Điểm và câu trả lời cũ của lượt trước sẽ được đặt lại.';
    if (!window.confirm(msg)) return;
    setRetaking(true);
    try {
      await api.retakeAttempt(attemptId);
      router.push(`/student/mission/${attemptId}`);
    } catch (e: any) {
      alert(e.message || (isKeithley ? 'Failed to restart practice' : 'Không thể đặt lại lượt làm bài'));
      setRetaking(false);
    }
  };

  const displayedQuestions = questions.filter((q: any) => {
    const ans = answersMap.get(q.id);
    if (filter === 'CORRECT') return ans?.is_correct === true;
    if (filter === 'WRONG') return ans?.is_correct === false;
    if (filter === 'UNANSWERED') return !ans;
    return true;
  });

  // ==========================================
  // 1. ULTRA-MINIMALIST RESULTS VIEW FOR KEITHLEY (WARM PAPER LIGHT THEME)
  // ==========================================
  if (isKeithley) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <button
              type="button"
              onClick={() => router.push('/student')}
              className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </button>

            {canRetake && (
              <button
                type="button"
                onClick={handleRetake}
                disabled={retaking}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 transition disabled:opacity-50"
              >
                <RotateCcw className={`w-3.5 h-3.5 ${retaking ? 'animate-spin' : ''}`} />
                <span>{retaking ? 'Resetting...' : 'Retake Practice'}</span>
              </button>
            )}
          </div>

          {/* Minimalist Score Summary */}
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Practice Results
              </p>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                {attempt.assessments?.title}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="px-2.5 py-1 rounded-md bg-slate-100 font-medium">
                  Completed: {answeredCount}/{totalQuestions}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 font-medium">
                  Correct: {correctCount}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-rose-50 text-rose-800 font-medium">
                  Incorrect: {wrongCount}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-100">
                  Time: {Math.max(1, Math.floor((attempt.time_spent_seconds || 0) / 60))} mins
                </span>
              </div>
            </div>

            <div className="px-5 py-3.5 rounded-xl bg-[#FAF9F6] border border-slate-200 text-right shrink-0">
              <span className="text-xs text-slate-500 block font-medium">Total Score</span>
              <span className="text-3xl font-bold text-slate-900">
                {attempt.total_score}{' '}
                <span className="text-sm text-slate-400 font-normal">/ {maxScore}</span>
              </span>
            </div>
          </div>

          {/* Teacher Feedback */}
          {attempt.overall_feedback && (
            <div className="p-5 rounded-2xl bg-white border border-slate-200 mb-6 flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Tutor Feedback
                </h3>
                <p className="text-slate-800 text-sm mt-1 leading-relaxed">
                  {attempt.overall_feedback}
                </p>
              </div>
            </div>
          )}

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Question Review
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'ALL', label: `All (${totalQuestions})` },
                  { id: 'WRONG', label: `Incorrect (${wrongCount})` },
                  { id: 'CORRECT', label: `Correct (${correctCount})` },
                  { id: 'UNANSWERED', label: `Skipped (${unansweredCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                    filter === tab.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Question List */}
          <div className="space-y-4">
            {displayedQuestions.map((q: any) => {
              const idx = questions.findIndex((item: any) => item.id === q.id);
              const studentAns = answersMap.get(q.id) as any;
              const hasAnswered = !!studentAns;
              const isCorrect = studentAns?.is_correct;
              const pointsEarned = studentAns?.awarded_points || 0;

              return (
                <div
                  key={q.id}
                  className="p-5 rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-3">
                    <span className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                      {!hasAnswered ? (
                        <span className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center text-[10px] text-slate-400">
                          -
                        </span>
                      ) : isCorrect === true ? (
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                      ) : isCorrect === false ? (
                        <XCircle className="w-4 h-4 text-rose-600" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-amber-500" />
                      )}
                      <span>Question {idx + 1}</span>
                      {!hasAnswered && (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-500">
                          Skipped
                        </span>
                      )}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {pointsEarned} / {q.points} pts
                    </span>
                  </div>

                  <div className="text-slate-800 text-sm mb-3">
                    <FormattedContent
                      variant="light"
                      text={q.question_payload?.content_markdown || q.question_payload?.prompt_markdown || ''}
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-[#FAF9F6] border border-slate-200 text-xs text-slate-700 mb-3">
                    <span className="font-semibold text-slate-500 block mb-1">Your Answer:</span>
                    {!hasAnswered ? (
                      <span className="text-slate-400">No answer submitted.</span>
                    ) : studentAns?.answer_payload?.selected_option_id ? (
                      <span className="font-semibold text-slate-900 text-sm">
                        Option {studentAns.answer_payload.selected_option_id}
                      </span>
                    ) : (
                      <span>{studentAns?.answer_payload?.text || studentAns?.answer_payload?.text_response || 'Written response'}</span>
                    )}
                  </div>

                  {studentAns?.teacher_comment && (
                    <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 mb-3">
                      <span className="font-semibold block mb-0.5">Tutor Comment:</span>
                      <p>{studentAns.teacher_comment}</p>
                    </div>
                  )}

                  {q.grading_key_payload?.explanation_markdown && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                      <span className="font-semibold text-slate-900 block mb-1">Solution:</span>
                      <FormattedContent
                        variant="light"
                        text={q.grading_key_payload.explanation_markdown}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // 2. GIAO DIỆN HỌC THUẬT CHO THÁI & NAM VIỆT
  // (ACADEMIC PERFORMANCE SCORECARD - TASTE SKILL)
  // ==========================================
  const studentName = attempt?.users_assessment_attempts_student_idTousers?.full_name || 'Học Sinh';
  const timeSpentMins = Math.max(1, Math.round((attempt.time_spent_seconds || 0) / 60));

  return (
    <div className="min-h-dvh bg-[#E8EEF5] text-slate-950 py-6 sm:py-10 px-3 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
        {/* Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => router.push('/student')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 hover:text-blue-700 bg-white border-2 border-slate-300 px-4 py-2 rounded-xl transition shadow-xs hover:border-blue-600"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Về Bảng Điều Khiển</span>
          </button>

          <div className="flex items-center gap-2">
            {canRetake && (
              <button
                onClick={handleRetake}
                disabled={retaking}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl transition shadow-xs disabled:opacity-60"
              >
                <RotateCcw className={`w-4 h-4 ${retaking ? 'animate-spin' : ''}`} />
                <span>{retaking ? 'Đang đặt lại...' : 'Làm Lại Bài Này'}</span>
              </button>
            )}
            <span className="text-xs font-bold text-slate-800 bg-white px-3.5 py-1.5 rounded-full border-2 border-slate-300 shadow-2xs">
              Học sinh: <strong className="text-slate-950">{studentName}</strong>
            </span>
          </div>
        </div>

        {/* =========================================================
            HERO SCORECARD: HIGH-CONTRAST ACADEMIC RESULTS
            ========================================================= */}
        <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 bg-white border-2 border-slate-300 shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 absolute top-0 left-0 right-0" />

          <div className="space-y-2 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-0.5 rounded-full border border-blue-200/80">
                BẢNG BÁO CÁO KẾT QUẢ BÀI LÀM
              </span>
              <span className={`text-xs font-extrabold px-3 py-0.5 rounded-full border ${rating.color}`}>
                {rating.label}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {attempt.assessments?.title}
            </h1>

            <p className="text-xs sm:text-sm text-slate-500">
              Bài nộp được ghi nhận và chấm điểm tự động kết hợp đánh giá chi tiết từ Thầy Thức.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
              <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold border border-slate-200 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>Thời gian: {timeSpentMins} phút</span>
              </span>
              <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-800 font-bold border border-blue-200 flex items-center gap-1.5 font-mono">
                <Check className="w-3.5 h-3.5 text-blue-600" />
                <span>Đã làm: {answeredCount}/{totalQuestions} câu</span>
              </span>
            </div>
          </div>

          {/* Big Score Block */}
          <div className="flex items-center gap-4 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white shadow-md border border-slate-800 shrink-0 min-w-[220px]">
            <Trophy className="w-12 h-12 text-amber-400 shrink-0" />
            <div>
              <span className="text-xs text-slate-400 uppercase font-extrabold tracking-wider block">
                TỔNG ĐIỂM ĐẠT ĐƯỢC
              </span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400">
                  {attempt.total_score}
                </span>
                <span className="text-base text-slate-400 font-mono">/ {maxScore}</span>
              </div>
              <span className="text-xs text-slate-300 font-semibold mt-1 block">
                Độ chính xác: <strong className="text-amber-300 font-mono">{scorePercent}%</strong>
              </span>
            </div>
          </div>
        </div>

        {/* =========================================================
            METRICS STRIP (ĐÚNG / SAI / CHƯA LÀM)
            ========================================================= */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center shadow-xs">
            <span className="text-xs text-slate-500 font-semibold block mb-1">Tổng Số Câu</span>
            <span className="text-xl font-extrabold text-slate-900 font-mono block">{totalQuestions}</span>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-center shadow-xs">
            <span className="text-xs text-emerald-800 font-bold block mb-1">Số Câu Đúng</span>
            <span className="text-xl font-extrabold text-emerald-700 font-mono block">
              ✅ {correctCount}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 text-center shadow-xs">
            <span className="text-xs text-rose-800 font-bold block mb-1">Số Câu Sai</span>
            <span className="text-xl font-extrabold text-rose-700 font-mono block">
              ❌ {wrongCount}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center shadow-xs">
            <span className="text-xs text-slate-500 font-semibold block mb-1">Chưa Trả Lời</span>
            <span className="text-xl font-extrabold text-slate-600 font-mono block">
              ⚪ {unansweredCount}
            </span>
          </div>
        </div>

        {/* =========================================================
            TEACHER'S EVALUATION FEEDBACK
            ========================================================= */}
        {attempt.overall_feedback && (
          <div className="p-6 rounded-3xl bg-amber-50/80 border border-amber-200/90 shadow-xs flex items-start gap-4">
            <Quote className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
            <div className="space-y-1">
              <h3 className="text-sm font-extrabold text-amber-900 uppercase tracking-wider">
                Nhận xét & Định hướng cải thiện từ Thầy Thức:
              </h3>
              <p className="text-slate-800 text-sm leading-relaxed italic font-medium">
                "{attempt.overall_feedback}"
              </p>
            </div>
          </div>
        )}

        {/* =========================================================
            QUESTION-BY-QUESTION DEBRIEF WITH QUICK FILTER
            ========================================================= */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                Chi Tiết Từng Câu Hỏi & Lời Giải Thích
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Xem lại phương án đã chọn, đối chiếu đáp án chính xác và rút kinh nghiệm từ lời giải chi tiết.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 self-start sm:self-center shrink-0">
              <button
                type="button"
                onClick={() => setFilter('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  filter === 'ALL'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tất cả ({totalQuestions})
              </button>
              <button
                type="button"
                onClick={() => setFilter('WRONG')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  filter === 'WRONG'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-rose-700 hover:bg-rose-50'
                }`}
              >
                Câu sai ({wrongCount})
              </button>
              <button
                type="button"
                onClick={() => setFilter('CORRECT')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  filter === 'CORRECT'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                Câu đúng ({correctCount})
              </button>
              {unansweredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setFilter('UNANSWERED')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    filter === 'UNANSWERED'
                      ? 'bg-slate-700 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Chưa làm ({unansweredCount})
                </button>
              )}
            </div>
          </div>

          {displayedQuestions.length > 0 ? (
            <div className="space-y-6">
              {displayedQuestions.map((q: any) => {
                const originalIndex = questions.findIndex((item: any) => item.id === q.id);
                const studentAns = answersMap.get(q.id) as any;
                const hasAnswered = !!studentAns;
                const isCorrect = studentAns?.is_correct;
                const pointsEarned = studentAns?.awarded_points || 0;

                const correctOptionId = (
                  q.grading_key_payload?.correct_option_id ||
                  q.question_payload?.correct_option_id ||
                  ''
                ).toString().trim().toUpperCase();

                const studentOptionId = (
                  studentAns?.answer_payload?.selected_option_id || ''
                ).toString().trim().toUpperCase();

                return (
                  <div
                    key={q.id}
                    className={`p-4 sm:p-6 rounded-2xl border-2 bg-white shadow-sm ${
                      !hasAnswered
                        ? 'border-slate-300'
                        : isCorrect === true
                        ? 'border-emerald-500'
                        : 'border-rose-500'
                    }`}
                  >
                    {/* Header Card */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-200 pb-3 mb-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-xs tabular-nums ${
                            !hasAnswered
                              ? 'bg-slate-200 text-slate-800'
                              : isCorrect === true
                              ? 'bg-emerald-600 text-white'
                              : 'bg-rose-600 text-white'
                          }`}
                        >
                          {originalIndex + 1}
                        </span>

                        <span className="font-extrabold text-slate-950 text-sm">
                          Câu {originalIndex + 1}
                        </span>

                        {(q.question_payload?.sectionName || q.question_payload?.section_name) && (
                          <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-900 border border-blue-300 truncate max-w-[240px] sm:max-w-[340px]">
                            {q.question_payload?.sectionName || q.question_payload?.section_name}
                          </span>
                        )}

                        <span
                          className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                            !hasAnswered
                              ? 'bg-slate-200 text-slate-800 border border-slate-300'
                              : isCorrect === true
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-400'
                              : 'bg-rose-100 text-rose-900 border border-rose-400'
                          }`}
                        >
                          {!hasAnswered ? (
                            <span>Chưa làm</span>
                          ) : isCorrect === true ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Chính xác</span>
                            </>
                          ) : (
                            <>
                              <X className="w-3.5 h-3.5" />
                              <span>Chưa chính xác</span>
                            </>
                          )}
                        </span>
                      </div>

                      <span className="text-xs font-extrabold font-mono tabular-nums text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-300">
                        {pointsEarned} / {q.points} điểm
                      </span>
                    </div>

                    {/* Question Content */}
                    <div className="text-slate-950 text-sm sm:text-base font-medium leading-relaxed mb-4">
                      <FormattedContent variant="light" text={q.question_payload?.content_markdown || q.question_payload?.prompt_markdown || ''} />
                    </div>

                    {/* Options list if MULTIPLE_CHOICE */}
                    {q.type === 'MULTIPLE_CHOICE' && q.question_payload?.options && (
                      <div className="space-y-2 mb-4">
                        {q.question_payload.options.map((opt: any) => {
                          const optId = opt.id.toString().trim().toUpperCase();
                          const isStudentChoice = studentOptionId === optId;
                          const isTargetCorrect = correctOptionId === optId;

                          let optionStyle = 'border-slate-300 bg-slate-50 text-slate-900 font-medium';
                          if (isTargetCorrect) {
                            optionStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold';
                          } else if (isStudentChoice && !isTargetCorrect) {
                            optionStyle = 'border-rose-600 bg-rose-50 text-rose-950 font-bold';
                          }

                          return (
                            <div
                              key={opt.id}
                              className={`p-3 rounded-xl border-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm ${optionStyle}`}
                            >
                              <div className="flex items-start gap-2.5 min-w-0">
                                <span
                                  className={`w-6 h-6 shrink-0 rounded-md font-extrabold font-mono text-xs flex items-center justify-center ${
                                    isTargetCorrect
                                      ? 'bg-emerald-600 text-white'
                                      : isStudentChoice
                                      ? 'bg-rose-600 text-white'
                                      : 'bg-slate-900 text-white'
                                  }`}
                                >
                                  {opt.id}
                                </span>
                                <span className="break-words pt-0.5">{opt.text}</span>
                              </div>

                              <div className="flex items-center gap-2">
                                {isStudentChoice && (
                                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                                    Phương án bạn chọn
                                  </span>
                                )}
                                {isTargetCorrect && (
                                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-600 text-white flex items-center gap-1">
                                    <Check className="w-3 h-3" /> Đáp án đúng
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Student Written / Numerical Answer if not multiple choice */}
                    {q.type !== 'MULTIPLE_CHOICE' && (
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 mb-4">
                        <span className="font-bold text-slate-600 block mb-1">
                          Câu trả lời của bạn:
                        </span>
                        {!hasAnswered ? (
                          <span className="italic text-slate-500">Chưa nhập câu trả lời khi nộp bài.</span>
                        ) : (
                          <span className="font-semibold text-slate-900">
                            {studentAns?.answer_payload?.text || studentAns?.answer_payload?.text_response || 'Đã nộp bài giải'}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Teacher's specific comment on this question */}
                    {studentAns?.teacher_comment && (
                      <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 mb-3 flex items-start gap-2">
                        <MessageSquare className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-extrabold block text-blue-950">Ghi chú từ Thầy:</span>
                          <p className="italic font-medium">"{studentAns.teacher_comment}"</p>
                        </div>
                      </div>
                    )}

                    {/* Detailed Explanation / Key Takeaways */}
                    {q.grading_key_payload?.explanation_markdown && (
                      <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 text-xs sm:text-sm text-slate-800">
                        <span className="font-extrabold text-amber-900 block mb-1.5 flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4 text-amber-700" />
                          <span>Giải thích chi tiết & Bẫy cần lưu ý:</span>
                        </span>
                        <div className="leading-relaxed text-slate-700">
                          <FormattedContent variant="light" text={q.grading_key_payload.explanation_markdown} />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-10 bg-white rounded-3xl border border-slate-200 text-center">
              <p className="text-slate-500 font-medium">Không có câu hỏi nào khớp với bộ lọc hiện tại.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
