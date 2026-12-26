'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { api, getUser } from '@/lib/api';
import { SpaceBackground } from '@/components/SpaceBackground';
import { FormattedContent } from '@/components/KatexMath';

const Wonderland3D = dynamic(
  () => import('@/components/3d/Wonderland3D').then((mod) => mod.Wonderland3D),
  { ssr: false }
);
import {
  Rocket,
  Clock,
  Sparkles,
  BookOpen,
  Calendar,
  Flame,
  Star,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  FileText,
  Target,
  Layers,
  Volume2,
  Quote,
  Award,
  CheckCircle2,
  Trophy,
  Zap,
  CheckCircle,
  GraduationCap,
  Timer,
  ArrowUpRight,
  Check,
  Compass,
  RotateCcw,
} from 'lucide-react';

function formatAssignmentDate(dateStr: string): string {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    const day = String(d.getUTCDate()).padStart(2, '0');
    const month = String(d.getUTCMonth() + 1).padStart(2, '0');
    const year = d.getUTCFullYear();
    return `${day}/${month}/${year}`;
  } catch {
    return dateStr;
  }
}

export default function StudentDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [todayAssignment, setTodayAssignment] = useState<any>(null);
  const [allAssignments, setAllAssignments] = useState<any[]>([]);
  const [expandedAssignmentId, setExpandedAssignmentId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeLectureAssignment, setActiveLectureAssignment] = useState<any>(null);
  const [lectureViewMode, setLectureViewMode] = useState<'interactive' | 'briefing'>('interactive');
  const [retakingAttemptId, setRetakingAttemptId] = useState<string | null>(null);

  const handleRetakeAttempt = async (attemptId: string, isEnglishUi = false) => {
    if (retakingAttemptId) return;
    const msg = isEnglishUi
      ? 'Restart this practice from scratch? Your previous score and answers will be cleared.'
      : 'Bạn có chắc muốn làm lại bài này từ đầu? Điểm và câu trả lời cũ của lượt trước sẽ được đặt lại.';
    if (!window.confirm(msg)) return;
    setRetakingAttemptId(attemptId);
    try {
      await api.retakeAttempt(attemptId);
      router.push(`/student/mission/${attemptId}`);
    } catch (e: any) {
      alert(e.message || (isEnglishUi ? 'Failed to restart practice' : 'Không thể đặt lại lượt làm bài'));
      setRetakingAttemptId(null);
    }
  };

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === 'YHCT_CLOSE_LECTURE') {
        setActiveLectureAssignment(null);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    const currentUser = getUser();
    if (!currentUser || currentUser.role !== 'STUDENT') {
      router.push('/login');
      return;
    }
    setUser(currentUser);

    const loadData = async () => {
      try {
        const [today, all] = await Promise.all([
          api.getTodayStudent().catch(() => null),
          api.getAllStudent().catch(() => []),
        ]);
        setTodayAssignment(today);

        // Ghép danh sách bài tập đầy đủ
        let list: any[] = Array.isArray(all) ? all : [];
        if (today && !list.some((a) => a.id === today.id)) {
          list = [today, ...list];
        }
        setAllAssignments(list);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router]);

  const toggleExpand = (assignmentId: string) => {
    setExpandedAssignmentId((prev) => (prev === assignmentId ? null : assignmentId));
  };

  const handleOpenLecture = async (assignment: any, mode: 'interactive' | 'briefing' = 'interactive') => {
    if (assignment && !assignment.lecture_viewed_at) {
      await api.markLectureViewed(assignment.id).catch(() => {});
      setAllAssignments((prev) =>
        prev.map((a) => (a.id === assignment.id ? { ...a, lecture_viewed_at: new Date() } : a)),
      );
      if (todayAssignment?.id === assignment.id) {
        setTodayAssignment({ ...todayAssignment, lecture_viewed_at: new Date() });
      }
    }

    setLectureViewMode(mode);

    const appMatch = assignment?.learning_units?.lecture_content_markdown?.match(/\/lectures\/[a-zA-Z0-9_\-\/]+\.html/);
    const interactiveUrl = appMatch ? appMatch[0] : (
      assignment?.learning_units?.title?.toLowerCase().includes('ôn tập thi giữa kì') ||
      assignment?.learning_units?.lecture_content_markdown?.includes('/lectures/eng11-midterm')
        ? '/lectures/eng11-midterm/index.html'
        : null
    );

    if (mode === 'interactive' && interactiveUrl) {
      window.open(interactiveUrl, '_blank');
      return;
    }

    setActiveLectureAssignment(assignment);
  };

  const isKeithley =
    user?.username === 'keithley' ||
    user?.full_name?.includes('Keithley') ||
    user?.fullName?.includes('Keithley');
  const isKids =
    user?.username === 'an_lake' ||
    user?.studentProfile?.grade_level === 1 ||
    user?.student_profiles?.grade_level === 1;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-slate-700 flex items-center justify-center">
        <p className="text-sm font-medium text-slate-500">Loading study hub...</p>
      </div>
    );
  }

  // ==========================================
  // 1. ULTRA-MINIMALIST FOCUS THEME (KEITHLEY LAKE - MATH 7 & CHEM 9)
  // ==========================================
  if (isKeithley) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Minimalist Header */}
          <header className="mb-8 pb-6 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Grade 7 Math &amp; Grade 9 Chemistry
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Hi, Keithley
              </h1>
              {todayAssignment?.teacher_daily_note && (
                <p className="text-sm text-slate-600 mt-2 bg-white border border-slate-200 rounded-xl px-3.5 py-2 inline-block">
                  Note: {todayAssignment.teacher_daily_note}
                </p>
              )}
            </div>
            <div className="text-xs text-slate-500 font-medium">
              Select a lesson below to begin.
            </div>
          </header>

          {/* Daily Lessons List */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Lessons &amp; Practice
              </h2>
              <span className="text-xs text-slate-400">
                {allAssignments.length} {allAssignments.length === 1 ? 'lesson' : 'lessons'}
              </span>
            </div>

            {allAssignments.length > 0 ? (
              <div className="space-y-3">
                {allAssignments.map((assignment: any) => {
                  const isExpanded = expandedAssignmentId === assignment.id;
                  const dateLabel = formatAssignmentDate(assignment.assigned_date);
                  const title = assignment.learning_units?.title || 'Lesson';
                  const subjectCode = assignment.learning_units?.subjects?.code;
                  const subjectLabel =
                    subjectCode === 'CHEM_9'
                      ? 'Chemistry 9'
                      : subjectCode === 'MATH_7'
                      ? 'Math 7'
                      : subjectCode === 'PHYS_6'
                      ? 'Physics 6'
                      : assignment.learning_units?.subjects?.name || 'Subject';
                  const inSessionAttempt = assignment.assessment_attempts?.find(
                    (a: any) => a.assessments?.type === 'IN_SESSION_90M',
                  );
                  const homeworkAttempt = assignment.assessment_attempts?.find(
                    (a: any) => a.assessments?.type === 'HOMEWORK',
                  );
                  const totalAttempts = assignment.assessment_attempts?.length || 0;
                  const gradedCount =
                    assignment.assessment_attempts?.filter((a: any) => a.status === 'GRADED')
                      .length || 0;

                  return (
                    <div
                      key={assignment.id}
                      className={`rounded-2xl border bg-white transition-colors ${
                        isExpanded
                          ? 'border-blue-600/50 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleExpand(assignment.id)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                              {subjectLabel}
                            </span>
                            {assignment.assigned_date && (
                              <span className="text-xs text-slate-500 font-medium">
                                {dateLabel}
                              </span>
                            )}
                            {totalAttempts > 0 && (
                              <span className="text-xs text-slate-400">
                                · {gradedCount}/{totalAttempts} completed
                              </span>
                            )}
                          </div>
                          <h3 className="text-base sm:text-lg font-semibold text-slate-900 break-words">
                            {title}
                          </h3>
                        </div>

                        <div className="shrink-0 text-slate-400">
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5 text-slate-700" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </div>
                      </button>

                      {isExpanded && (() => {
                        const appMatch = assignment.learning_units?.lecture_content_markdown?.match(/\/lectures\/[a-zA-Z0-9_\-\/]+\.html/);
                        const interactiveUrl = appMatch ? appMatch[0] : null;
                        const hasInteractive = !!interactiveUrl;
                        const hasExercises = !!inSessionAttempt || !!homeworkAttempt;

                        return (
                          <div className="px-5 pb-5 pt-3 border-t border-slate-100 bg-[#FAF9F6]/60 rounded-b-2xl">
                            <div className={`grid grid-cols-1 ${hasExercises ? 'md:grid-cols-2 lg:grid-cols-3' : ''} gap-4`}>
                              {/* 1. Lesson Card */}
                              <div className="rounded-xl p-4 bg-white border border-slate-200 flex flex-col justify-between">
                                <div>
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                      1. Lesson
                                    </span>
                                    <span
                                      className={`text-xs font-medium ${
                                        assignment.lecture_viewed_at ? 'text-emerald-700' : 'text-slate-400'
                                      }`}
                                    >
                                      {assignment.lecture_viewed_at ? 'Reviewed' : 'Not started'}
                                    </span>
                                  </div>
                                  <h4 className="text-sm font-semibold text-slate-900">
                                    {assignment.learning_units?.title}
                                  </h4>
                                  {assignment.learning_units?.description && (
                                    <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                                      {assignment.learning_units.description}
                                    </p>
                                  )}
                                </div>

                                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                                  {hasInteractive ? (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => handleOpenLecture(assignment, 'interactive')}
                                        className="flex-1 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition"
                                      >
                                        Open Lesson
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleOpenLecture(assignment, 'briefing')}
                                        className="py-2 px-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold transition"
                                      >
                                        Notes
                                      </button>
                                    </>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => handleOpenLecture(assignment, 'briefing')}
                                      className="w-full py-2 px-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold transition"
                                    >
                                      Read Notes
                                    </button>
                                  )}
                                </div>
                              </div>

                              {/* 2. In-Session Practice */}
                              {hasExercises && (
                                inSessionAttempt ? (
                                  <div className="rounded-xl p-4 bg-white border border-slate-200 flex flex-col justify-between">
                                    <div>
                                      <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                          2. Practice
                                        </span>
                                        <span
                                          className={`text-xs font-medium ${
                                            inSessionAttempt.status === 'GRADED'
                                              ? 'text-emerald-700'
                                              : inSessionAttempt.status === 'SUBMITTED'
                                              ? 'text-amber-700'
                                              : inSessionAttempt.status === 'IN_PROGRESS'
                                              ? 'text-blue-700'
                                              : 'text-slate-400'
                                          }`}
                                        >
                                          {inSessionAttempt.status === 'GRADED'
                                            ? 'Graded'
                                            : inSessionAttempt.status === 'SUBMITTED'
                                            ? 'Submitted'
                                            : inSessionAttempt.status === 'IN_PROGRESS'
                                            ? 'In Progress'
                                            : 'Not Started'}
                                        </span>
                                      </div>

                                      <h4 className="text-sm font-semibold text-slate-900">
                                        {inSessionAttempt.assessments?.title || 'In-Session Practice'}
                                      </h4>

                                      <p className="text-xs text-slate-500 mt-1.5">
                                        {inSessionAttempt.assessments?.time_limit_minutes || 120} mins · Max {inSessionAttempt.assessments?.max_score || 10} pts
                                      </p>

                                      {inSessionAttempt.status === 'GRADED' && (
                                        <div className="mt-3 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
                                          <p className="font-semibold">
                                            Score: {inSessionAttempt.total_score} / {inSessionAttempt.assessments?.max_score}
                                          </p>
                                          {inSessionAttempt.overall_feedback && (
                                            <p className="mt-1 text-emerald-800">{inSessionAttempt.overall_feedback}</p>
                                          )}
                                        </div>
                                      )}
                                    </div>

                                    <div className="mt-4 pt-3 border-t border-slate-100">
                                      {inSessionAttempt.status === 'GRADED' || inSessionAttempt.status === 'SUBMITTED' ? (
                                        <div className="flex gap-2">
                                          <Link
                                            href={`/student/results/${inSessionAttempt.id}`}
                                            className="flex-1 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold text-center transition"
                                          >
                                            View Results
                                          </Link>
                                          <button
                                            type="button"
                                            onClick={() => handleRetakeAttempt(inSessionAttempt.id, true)}
                                            disabled={retakingAttemptId === inSessionAttempt.id}
                                            className="py-2 px-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold transition disabled:opacity-50"
                                          >
                                            {retakingAttemptId === inSessionAttempt.id ? 'Reset...' : 'Retake'}
                                          </button>
                                        </div>
                                      ) : (
                                        <Link
                                          href={`/student/mission/${inSessionAttempt.id}`}
                                          className="w-full py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                                        >
                                          <span>
                                            {inSessionAttempt.status === 'IN_PROGRESS'
                                              ? 'Continue Practice'
                                              : 'Start Practice'}
                                          </span>
                                          <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                      )}
                                    </div>
                                  </div>
                                ) : (
                                  <div className="rounded-xl p-4 bg-white/60 border border-slate-200/70 flex items-center justify-center text-xs text-slate-400">
                                    No in-session practice
                                  </div>
                                )
                              )}

                              {/* 3. Homework */}
                              {hasExercises && (
                                homeworkAttempt ? (
                                  <div className="rounded-xl p-4 bg-white border border-slate-200 flex flex-col justify-between">
                                    <div>
                                      <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                          3. Homework
                                        </span>
                                        <span
                                          className={`text-xs font-medium ${
                                            homeworkAttempt.status === 'GRADED'
                                              ? 'text-emerald-700'
                                              : homeworkAttempt.status === 'SUBMITTED'
                                              ? 'text-amber-700'
                                              : homeworkAttempt.status === 'IN_PROGRESS'
                                              ? 'text-blue-700'
                                              : 'text-slate-400'
                                          }`}
                                        >
                                          {homeworkAttempt.status === 'GRADED'
                                            ? 'Graded'
                                            : homeworkAttempt.status === 'SUBMITTED'
                                            ? 'Submitted'
                                            : homeworkAttempt.status === 'IN_PROGRESS'
                                            ? 'In Progress'
                                            : 'Not Started'}
                                        </span>
                                      </div>

                                      <h4 className="text-sm font-semibold text-slate-900">
                                        {homeworkAttempt.assessments?.title || 'Homework'}
                                      </h4>

                                      <p className="text-xs text-slate-500 mt-1.5">
                                        Self-paced · Max {homeworkAttempt.assessments?.max_score || 10} pts
                                      </p>

                                      {homeworkAttempt.status === 'GRADED' && (
                                        <div className="mt-3 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
                                          <p className="font-semibold">
                                            Score: {homeworkAttempt.total_score} / {homeworkAttempt.assessments?.max_score}
                                          </p>
                                          {homeworkAttempt.overall_feedback && (
                                            <p className="mt-1 text-emerald-800">{homeworkAttempt.overall_feedback}</p>
                                          )}
                                        </div>
                                      )}
                                    </div>

                                    <div className="mt-4 pt-3 border-t border-slate-100">
                                      {homeworkAttempt.status === 'GRADED' || homeworkAttempt.status === 'SUBMITTED' ? (
                                        <div className="flex gap-2">
                                          <Link
                                            href={`/student/results/${homeworkAttempt.id}`}
                                            className="flex-1 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold text-center transition"
                                          >
                                            View Results
                                          </Link>
                                          <button
                                            type="button"
                                            onClick={() => handleRetakeAttempt(homeworkAttempt.id, true)}
                                            disabled={retakingAttemptId === homeworkAttempt.id}
                                            className="py-2 px-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold transition disabled:opacity-50"
                                          >
                                            {retakingAttemptId === homeworkAttempt.id ? 'Reset...' : 'Retake'}
                                          </button>
                                        </div>
                                      ) : (
                                        <Link
                                          href={`/student/mission/${homeworkAttempt.id}`}
                                          className="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                                        >
                                          <span>
                                            {homeworkAttempt.status === 'IN_PROGRESS'
                                              ? 'Continue Homework'
                                              : 'Start Homework'}
                                          </span>
                                          <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                      )}
                                    </div>
                                  </div>
                                ) : (
                                  <div className="rounded-xl p-4 bg-white/60 border border-slate-200/70 flex items-center justify-center text-xs text-slate-400">
                                    No homework assigned
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl p-8 bg-white border border-slate-200 text-center">
                <h3 className="text-base font-semibold text-slate-800">No lessons assigned yet</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Your next lesson will appear here once scheduled.
                </p>
              </div>
            )}
          </section>

          {/* Minimalist Lesson Modal */}
          {activeLectureAssignment && (() => {
            const appMatch = activeLectureAssignment.learning_units?.lecture_content_markdown?.match(/\/lectures\/[a-zA-Z0-9_\-\/]+\.html/);
            const interactiveUrl = appMatch ? appMatch[0] : null;
            const hasInteractive = !!interactiveUrl;
            const showInteractive = hasInteractive && lectureViewMode === 'interactive';

            return (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-2 sm:p-4">
                <div className="w-full max-w-5xl h-[92vh] max-h-[92vh] bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 flex flex-col overflow-hidden shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 flex-shrink-0 flex-wrap gap-3">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        {formatAssignmentDate(activeLectureAssignment.assigned_date)}
                      </p>
                      <h3 className="text-lg font-bold text-slate-900">
                        {activeLectureAssignment.learning_units?.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {hasInteractive && (
                        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200">
                          <button
                            type="button"
                            onClick={() => setLectureViewMode('interactive')}
                            className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                              lectureViewMode === 'interactive'
                                ? 'bg-white text-slate-900 shadow-2xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Interactive Lesson
                          </button>
                          <button
                            type="button"
                            onClick={() => setLectureViewMode('briefing')}
                            className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                              lectureViewMode === 'briefing'
                                ? 'bg-white text-slate-900 shadow-2xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Summary Notes
                          </button>
                        </div>
                      )}

                      {hasInteractive && interactiveUrl && (
                        <a
                          href={interactiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 transition"
                        >
                          <span>Full Screen</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveLectureAssignment(null)}
                        className="px-2.5 py-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 text-sm font-semibold transition"
                        aria-label="Close"
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  {showInteractive && interactiveUrl ? (
                    <div className="flex-1 w-full h-full min-h-0 py-3">
                      <iframe
                        src={interactiveUrl}
                        className="w-full h-full border border-slate-200 rounded-xl bg-[#FAF9F6]"
                        title="Interactive Lesson"
                      />
                    </div>
                  ) : (
                    <div className="flex-1 overflow-y-auto py-5 pr-2">
                      <FormattedContent
                        variant="light"
                        text={activeLectureAssignment.learning_units?.lecture_content_markdown || ''}
                        className="text-slate-800 text-base leading-relaxed space-y-4"
                      />

                      {activeLectureAssignment.learning_units?.lecture_attachments?.map((att: any, idx: number) => (
                        <div key={idx} className="mt-5 p-4 rounded-xl bg-[#FAF9F6] border border-slate-200">
                          <img
                            src={att.url}
                            alt={att.name || 'Study Resource'}
                            className="max-h-72 w-auto mx-auto rounded-lg border border-slate-200 object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="border-t border-slate-200 pt-3 flex justify-end flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveLectureAssignment(null)}
                      className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg transition"
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    );
  }

  // ==========================================
  // 2. GIAO DIỆN BÉ AN (TOÁN LỚP 1 - KIDS WONDERLAND)
  // ==========================================
  if (isKids) {
    return (
      <div className="min-h-screen bg-amber-50 text-slate-900 py-10 px-4 relative overflow-hidden">
        {/* Three.js Wonderland 3D Interactive Mascot & Magical Sparkles */}
        <Wonderland3D />

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Banner Công Chúa & Rồng Xanh */}
          <div className="rounded-3xl p-6 bg-pink-100 border-2 border-pink-300 shadow-xl flex flex-col sm:flex-row items-center gap-6 mb-8">
            <img
              src="/images/kids/an_lake_princess_avatar.svg"
              alt="Công chúa An Lake"
              className="w-32 h-32 object-cover rounded-2xl shadow-md border-2 border-pink-400 bg-pink-50"
            />
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-pink-700 font-serif">
                Chào bạn An Lake! 👑
              </h1>
              <p className="text-sm text-pink-900 mt-2 font-medium">
                Chào mừng bạn đến với Vương Quốc Toán Học Lớp 1. Bạn hãy bấm vào từng ngày bên dưới để xem bài học và đố vui nhé!
              </p>
            </div>
          </div>

          {/* DANH SÁCH BÀI HỌC THEO NGÀY CỦA AN LAKE */}
          <h2 className="text-xl font-extrabold text-pink-800 mb-4 flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-pink-600" />
            <span>⭐ Lịch Học Và Bài Tập Theo Ngày Của An Lake:</span>
          </h2>

          {allAssignments.length > 0 ? (
            <div className="space-y-5">
              {allAssignments.map((assignment: any) => {
                const isExpanded = expandedAssignmentId === assignment.id;
                const dateLabel = formatAssignmentDate(assignment.assigned_date);
                const title = assignment.learning_units?.title || 'Bài học của An Lake';
                const hasLecture = Boolean(
                  assignment.learning_units?.lecture_content_markdown &&
                  assignment.learning_units.lecture_content_markdown.trim() !== ''
                );
                const attempts = assignment.assessment_attempts || [];
                const firstAttempt = attempts[0];

                return (
                  <div
                    key={assignment.id}
                    className={`rounded-3xl border-2 transition duration-300 overflow-hidden bg-white ${
                      isExpanded ? 'border-pink-500 shadow-xl ring-2 ring-pink-300' : 'border-pink-200 hover:border-pink-400 shadow-md'
                    }`}
                  >
                    {/* Card Header ghi ngày */}
                    <div className="w-full p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-pink-50/50 transition">
                      <div
                        onClick={() => toggleExpand(assignment.id)}
                        className="cursor-pointer flex-1"
                      >
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-xs font-extrabold px-3 py-0.5 rounded-full bg-pink-500 text-white">
                            Ngày {dateLabel}
                          </span>
                          <span className="text-xs font-bold text-pink-700">Toán Lớp 1</span>
                          {!hasLecture && (
                            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                              Chuyên đề bài tập
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-slate-800">
                          {dateLabel} : {title}
                        </h3>
                        {assignment.teacher_daily_note && (
                          <p className="text-xs text-pink-600 mt-1 font-semibold italic">
                            💌 Thầy Thức dặn dò: "{assignment.teacher_daily_note}"
                          </p>
                        )}
                      </div>

                      <div className="flex items-center space-x-2 self-end sm:self-center">
                        {hasLecture && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenLecture(assignment, 'interactive');
                            }}
                            className="px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-amber-950 font-extrabold text-xs sm:text-sm shadow-[0_3px_0_#b45309] active:translate-y-0.5 transition flex items-center space-x-1.5"
                          >
                            <span>Khám Phá Bài Học 🎈</span>
                          </button>
                        )}
                        {firstAttempt && (
                          <Link
                            href={`/student/mission/${firstAttempt.id}`}
                            className="px-4 py-2 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-extrabold text-xs sm:text-sm shadow-[0_3px_0_#be185d] active:translate-y-0.5 transition flex items-center space-x-1.5"
                          >
                            <span>Làm Bài Tập Ngay 🚀</span>
                          </Link>
                        )}
                        <button
                          onClick={() => toggleExpand(assignment.id)}
                          className="text-xs font-bold text-pink-600 bg-pink-100 hover:bg-pink-200 px-3 py-2 rounded-2xl flex items-center space-x-1 transition"
                        >
                          <span>{isExpanded ? 'Thu gọn' : hasLecture ? 'Xem bài học & bài tập' : 'Xem bài tập'}</span>
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Chi tiết khi mở card: CHỈ HIỂN THỊ BÀI HỌC NẾU CÓ hasLecture */}
                    {isExpanded && (
                      <div className="p-6 pt-2 border-t-2 border-pink-100 bg-pink-50/30">
                        <div className={`grid grid-cols-1 ${hasLecture ? 'md:grid-cols-2' : ''} gap-6 mt-4`}>
                          {/* 1. Bài giảng của An Lake (CHỈ HIỆN KHI CÓ BÀI HỌC) */}
                          {hasLecture && (
                            <div className="p-5 rounded-2xl bg-white border-2 border-pink-200 flex flex-col justify-between">
                              <div>
                                <span className="text-xs font-bold px-2.5 py-1 bg-amber-400 text-amber-950 rounded-full">
                                  📖 Bài Giảng Thần Tiên
                                </span>
                                <h4 className="text-base font-extrabold text-slate-800 mt-3">
                                  {assignment.learning_units?.title}
                                </h4>
                                <p className="text-xs text-slate-600 mt-1">
                                  {assignment.learning_units?.description || 'Bé xem ví dụ và hình vẽ phép tính nhé!'}
                                </p>
                              </div>
                              <div className="mt-6 flex flex-col sm:flex-row gap-2">
                                <button
                                  onClick={() => handleOpenLecture(assignment, 'interactive')}
                                  className="flex-1 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-amber-950 font-extrabold text-sm rounded-xl transition shadow flex items-center justify-center space-x-1"
                                >
                                  <span>Mở Card Tương Tác 🍭</span>
                                </button>
                                <button
                                  onClick={() => handleOpenLecture(assignment, 'briefing')}
                                  className="px-4 py-2.5 bg-pink-100 hover:bg-pink-200 text-pink-800 font-bold text-xs rounded-xl transition"
                                >
                                  Xem Tóm Tắt 📜
                                </button>
                              </div>
                            </div>
                          )}

                          {/* 2. Danh sách bài tập */}
                          {attempts.map((att: any) => {
                            const answeredCount = att._count?.student_answers ?? att.student_answers?.length ?? 0;
                            const totalQuestions = att.assessments?._count?.questions ?? att.assessments?.questions?.length ?? 0;

                            return (
                              <div
                                key={att.id}
                                className={`p-6 rounded-3xl bg-white border-2 border-pink-200 flex flex-col justify-between shadow-sm ${
                                  !hasLecture ? 'max-w-2xl mx-auto w-full' : ''
                                }`}
                              >
                                <div>
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-bold px-3 py-1 bg-pink-500 text-white rounded-full">
                                      {att.assessments?.title || 'Bài tập'}
                                    </span>
                                    <span className="text-xs font-extrabold text-pink-700 bg-pink-100 px-2.5 py-1 rounded-full">
                                      {att.status === 'GRADED'
                                        ? `⭐ Đạt ${att.total_score} điểm`
                                        : att.status === 'SUBMITTED'
                                        ? `Đã làm ${answeredCount}/${totalQuestions} câu`
                                        : 'Chưa làm'}
                                    </span>
                                  </div>
                                  <h4 className="text-base font-bold text-slate-800 mt-3">
                                    {att.assessments?.instructions || 'Bé bấm vào làm bài để nhận thật nhiều sao phép thuật nhé!'}
                                  </h4>

                                  {(att.status === 'SUBMITTED' || att.status === 'GRADED') && (
                                    <div className="mt-3 p-3 bg-pink-50 border border-pink-200 rounded-2xl flex items-center justify-between text-xs font-extrabold text-pink-700">
                                      <span>🌟 Đã hoàn thành:</span>
                                      <span className="bg-white px-2.5 py-1 rounded-xl shadow-xs border border-pink-200">
                                        {answeredCount} / {totalQuestions} câu
                                      </span>
                                    </div>
                                  )}
                                </div>
                                {att.status === 'GRADED' || att.status === 'SUBMITTED' ? (
                                  <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                                    <Link
                                      href={`/student/results/${att.id}`}
                                      className="flex-1 py-3.5 px-4 text-center bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-[0_4px_0_#be185d] active:translate-y-1 transition"
                                    >
                                      {att.status === 'GRADED'
                                        ? `Xem Lại (${answeredCount}/${totalQuestions}) ⭐`
                                        : `Xem Bài Nộp (${answeredCount}/${totalQuestions}) 🌟`}
                                    </Link>
                                    <button
                                      type="button"
                                      onClick={() => handleRetakeAttempt(att.id, false)}
                                      disabled={retakingAttemptId === att.id}
                                      className="py-3.5 px-4 text-center bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-slate-900 font-extrabold text-sm sm:text-base rounded-2xl shadow-[0_4px_0_#c2410c] active:translate-y-1 transition flex items-center justify-center gap-1.5 disabled:opacity-60"
                                    >
                                      <RotateCcw className={`w-4 h-4 ${retakingAttemptId === att.id ? 'animate-spin' : ''}`} />
                                      <span>{retakingAttemptId === att.id ? 'Đang tạo...' : 'Làm Lại 🔄'}</span>
                                    </button>
                                  </div>
                                ) : (
                                  <Link
                                    href={`/student/mission/${att.id}`}
                                    className="mt-6 block w-full py-3.5 text-center bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-extrabold text-base rounded-2xl shadow-[0_4px_0_#be185d] active:translate-y-1 transition"
                                  >
                                    Bắt Đầu Làm Bài Tập Ngay! 🚀
                                  </Link>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 bg-white rounded-3xl text-center border-2 border-amber-200">
              <p className="text-pink-600 font-bold">Hôm nay An Lake chưa có bài tập mới. Chúc bạn một ngày vui vẻ!</p>
            </div>
          )}

          {/* Modal Bài Giảng của An Lake */}
          {activeLectureAssignment && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <div className="w-full max-w-2xl max-h-[85vh] bg-white border-4 border-pink-300 rounded-3xl p-6 sm:p-8 flex flex-col overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between border-b-2 border-pink-100 pb-4">
                  <div>
                    <span className="text-xs font-extrabold text-pink-600 uppercase">
                      Bài Học Của An Lake • {formatAssignmentDate(activeLectureAssignment.assigned_date)}
                    </span>
                    <h3 className="text-xl font-extrabold text-pink-800 mt-1">
                      {activeLectureAssignment.learning_units?.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveLectureAssignment(null)}
                    className="p-2 text-slate-400 hover:text-pink-600 rounded-lg hover:bg-pink-50 transition"
                  >
                    ✕
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto py-6">
                  <FormattedContent
                    text={activeLectureAssignment.learning_units?.lecture_content_markdown || ''}
                    className="text-slate-800 text-sm leading-relaxed"
                  />
                </div>

                <div className="border-t-2 border-pink-100 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                  {activeLectureAssignment?.learning_units?.lecture_content_markdown?.match(/\/lectures\/[a-zA-Z0-9_\-\/]+\.html/) ? (
                    <button
                      onClick={() => handleOpenLecture(activeLectureAssignment, 'interactive')}
                      className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-amber-950 font-extrabold text-xs sm:text-sm rounded-2xl shadow-[0_3px_0_#b45309] active:translate-y-0.5 transition flex items-center justify-center space-x-1.5"
                    >
                      <span>🚀 Mở Card Tương Tác Chia Kẹo</span>
                    </button>
                  ) : <div />}
                  <button
                    onClick={() => setActiveLectureAssignment(null)}
                    className="w-full sm:w-auto px-6 py-2.5 bg-pink-500 hover:bg-pink-600 text-white font-extrabold text-sm rounded-2xl shadow-[0_3px_0_#db2777] active:translate-y-0.5 transition"
                  >
                    Đã Hiểu Bài Rồi! 🌟
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==========================================
  // 3. GIAO DIỆN TRUNG HỌC & LUYỆN THI (THÁI LỚP 11 & NAM VIỆT LỚP 12)
  // TASTE SKILL HIGH-SCHOOL EXAM SUITE
  // ==========================================
  const studentName = user?.fullName || user?.full_name || user?.username || 'Học Sinh';
  const gradeLabel = user?.studentProfile?.grade_level || user?.student_profiles?.grade_level || 11;

  const isThai =
    user?.username === 'thai' ||
    user?.full_name?.toLowerCase().includes('thái') ||
    user?.fullName?.toLowerCase().includes('thái');
  const isMedicalStudent =
    user?.username?.toLowerCase() === 'voyeu' ||
    user?.username?.toLowerCase() === 'nuhosinh' ||
    allAssignments.some((a) => ['YHCT_MED', 'STAT_MED', 'YDUC_TCYT'].includes(a.learning_units?.subjects?.code));
  const isNamViet =
    !isMedicalStudent &&
    (user?.username === 'nam_viet' ||
      user?.full_name?.toLowerCase().includes('việt') ||
      user?.fullName?.toLowerCase().includes('việt'));

  const studentTarget = isMedicalStudent
    ? 'Ôn thi Điều dưỡng – Hộ sinh'
    : isThai
    ? '8.5+ Giữa Kì & THPT Chuyên Sâu'
    : isNamViet
    ? '7+ THPT Quốc Gia (Bứt phá 8.0+)'
    : `${gradeLabel === 12 ? '7+ THPTQG' : '8.0+ Giữa Kì'}`;

  const studentSubject = isMedicalStudent
    ? 'Y học cổ truyền · Thống kê Y học · Y đức'
    : isThai
    ? 'Tiếng Anh 11 • Global Success'
    : isNamViet
    ? 'Tiếng Anh 12 • Global Success'
    : `Tiếng Anh ${gradeLabel} • Global Success`;

  const studentFocus = isMedicalStudent
    ? 'Học hiểu bản chất qua sơ đồ trực quan SVG, ôn nhanh bằng Flashcard 3D và luyện tập ngân hàng câu hỏi trắc nghiệm chuyên sâu.'
    : isThai
    ? 'Khai phá từ vựng học thuật B2/C1, Collocations nâng cao, Cây từ loại (Word Family) và phương pháp giải đề đạt mốc 8.5+.'
    : isNamViet
    ? (todayAssignment?.learning_units?.title?.includes('Unit 7')
        ? 'Luyện phản xạ 50 từ vựng Unit 7 (Mass Media) bằng Flashcard 3D hai chiều, làm chủ Mệnh đề cách thức (As if/were) & Mệnh đề kết quả, khóa chắc 7+ THPTQG.'
        : 'Luyện phản xạ từ vựng trọng tâm bằng Flashcard 3D hai chiều, khóa chắc điểm ngữ pháp & Chắc suất 7+ THPTQG.')
    : 'Tập trung rèn luyện tư duy, chiến thuật làm bài và tăng tốc độ giải đề.';

  // Đếm ngược ngày thi THPT Quốc Gia 2027 (dành riêng cho học sinh cuối cấp như Nam Việt)
  const thptqgTargetDate = new Date('2027-06-25T00:00:00');
  const now = new Date();
  const daysUntilTHPTQG = Math.max(0, Math.ceil((thptqgTargetDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));

  // Tìm studio bài giảng tương tác mới nhất để tạo Spotlight Quick Action
  const featuredAssignment = todayAssignment || allAssignments[0] || null;
  const featuredMatch = featuredAssignment?.learning_units?.lecture_content_markdown?.match(/\/lectures\/[a-zA-Z0-9_\-\/]+\.html/);
  const featuredStudioUrl = featuredMatch ? featuredMatch[0] : (
    isNamViet
      ? '/lectures/eng12-unit7/index.html'
      : isThai
      ? '/lectures/eng11-unit4/index.html'
      : null
  );

  return (
    <div className="min-h-dvh bg-[#E8EEF5] text-slate-900 py-6 sm:py-10 px-3 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {/* =========================================================
            HERO COMMAND HUB: PERSONALIZED FOR THÁI & NAM VIỆT
            ========================================================= */}
        <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 bg-white border-2 border-slate-300 shadow-md relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Top subtle accent gradient bar */}
          <div
            className={`h-1.5 absolute top-0 left-0 right-0 ${
              isNamViet
                ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500'
                : 'bg-gradient-to-r from-indigo-700 via-blue-600 to-emerald-500'
            }`}
          />

          <div className="max-w-2xl">
            {/* Tag Pills Header */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full tracking-wide shadow-xs">
                <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                <span>{studentSubject}</span>
              </span>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full shadow-xs ${
                  isNamViet
                    ? 'text-amber-800 bg-amber-50 border border-amber-200/80'
                    : 'text-emerald-800 bg-emerald-50 border border-emerald-200/80'
                }`}
              >
                <Target className={`w-3.5 h-3.5 ${isNamViet ? 'text-amber-600' : 'text-emerald-600'}`} />
                <span>{studentTarget}</span>
              </span>
              <span className="text-xs text-slate-600 font-bold px-3 py-1 bg-slate-100 rounded-full border border-slate-200/80">
                {isMedicalStudent ? 'Hệ Cao đẳng' : `Lớp ${gradeLabel}`}
              </span>
            </div>

            {/* Main Greeting & Mission Statement */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Xin chào, <span className={isNamViet ? 'text-blue-700' : 'text-indigo-700'}>{studentName}</span>! 👋
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed font-normal">
              {studentFocus}
            </p>

            {/* Lời dặn từ Thầy Thức */}
            {todayAssignment?.teacher_daily_note && (
              <div className="mt-4 p-4 rounded-2xl bg-amber-50/70 border border-amber-200/90 text-amber-950 text-sm flex items-start gap-3.5 shadow-xs">
                <Quote className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold text-amber-900 block text-xs uppercase tracking-wider mb-1">
                    {isMedicalStudent ? 'Ghi chú ôn tập hôm nay:' : 'Chiến lược học tập hôm nay từ Thầy Thức:'}
                  </span>
                  <p className="italic font-medium leading-relaxed text-slate-800">
                    "{todayAssignment.teacher_daily_note}"
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Quick Metrics & Target Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3 shrink-0 min-w-[240px]">
            {/* Metric 1: Mục tiêu điểm số / Số chuyên đề */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center shadow-xs transition hover:translate-y-[-2px] hover:shadow-sm">
              <div className="flex items-center justify-center gap-1.5 text-slate-500 text-xs font-semibold mb-1">
                <Trophy className={`w-4 h-4 ${isNamViet ? 'text-amber-600' : 'text-emerald-600'}`} />
                <span>{isMedicalStudent ? 'Chuyên Đề Ôn' : 'Mục Tiêu Điểm'}</span>
              </div>
              <span className="text-lg sm:text-xl font-extrabold text-slate-900 block font-mono">
                {isMedicalStudent
                  ? `${allAssignments.length} Bài`
                  : isThai
                  ? '8.5+ THPT'
                  : isNamViet
                  ? '7+ THPTQG'
                  : `${gradeLabel === 12 ? '7+' : '8.0+'}`}
              </span>
            </div>

            {/* Metric 2: Đếm ngược THPTQG hoặc Chuỗi học */}
            {isNamViet ? (
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/90 text-center shadow-xs transition hover:translate-y-[-2px] hover:shadow-sm">
                <div className="flex items-center justify-center gap-1.5 text-amber-800 text-xs font-bold mb-1">
                  <Timer className="w-4 h-4 text-amber-600 animate-pulse" />
                  <span>Đếm Ngược Thi</span>
                </div>
                <span className="text-lg sm:text-xl font-extrabold text-amber-900 block font-mono">
                  {daysUntilTHPTQG} Ngày
                </span>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center shadow-xs transition hover:translate-y-[-2px] hover:shadow-sm">
                <div className="flex items-center justify-center gap-1.5 text-slate-500 text-xs font-semibold mb-1">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span>Chuỗi Luyện Tập</span>
                </div>
                <span className="text-lg sm:text-xl font-extrabold text-blue-600 block font-mono">
                  7 Ngày
                </span>
              </div>
            )}

            {/* Metric 3: Nền tảng học tập */}
            <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80 text-center shadow-xs transition hover:translate-y-[-2px] hover:shadow-sm">
              <div className="flex items-center justify-center gap-1.5 text-blue-800 text-xs font-bold mb-1">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Không Gian Học</span>
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-blue-900 block">
                {isMedicalStudent ? 'Sơ đồ SVG & Quiz' : 'Live Studio 3D'}
              </span>
            </div>
          </div>
        </div>

        {/* =========================================================
            SPOTLIGHT QUICK LAUNCHER: PHÒNG HỌC TƯƠNG TÁC
            ========================================================= */}
        {featuredStudioUrl && (
          <div className="rounded-3xl p-6 sm:p-7 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-lg border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative z-10">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tracking-wider uppercase bg-blue-500/20 text-blue-300 border border-blue-400/30 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    <span>Live Interactive Lab • 3D Flashcard</span>
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {featuredAssignment?.assigned_date
                      ? `Ngày ${formatAssignmentDate(featuredAssignment.assigned_date)}`
                      : isNamViet ? 'Tiếng Anh 12' : 'Tiếng Anh 11'}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  {featuredAssignment?.learning_units?.title ||
                    (isNamViet
                      ? 'Phòng Luyện Từ Vựng & Ngữ Pháp Tiếng Anh 12'
                      : 'Phòng Luyện Từ Vựng Học Thuật & Ngữ Pháp Chuyên Sâu')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">
                  {featuredAssignment?.learning_units?.description ||
                    (isNamViet
                      ? 'Lật thẻ Flashcard 3D 2 chiều, phát âm Web Speech API, ngữ pháp chi tiết kèm bài tập phản xạ nhanh Quick Check.'
                      : 'Nắm chắc từ vựng cốt lõi bằng Flashcard 3D 2 chiều, công thức ngữ pháp chuyên sâu và bài tập phản xạ nhanh.')}
                </p>
              </div>

              <a
                href={featuredStudioUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (featuredAssignment && !featuredAssignment.lecture_viewed_at) {
                    api.markLectureViewed(featuredAssignment.id).catch(() => {});
                  }
                }}
                className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-md shadow-blue-600/30 active:scale-[0.98] transition-all shrink-0"
              >
                <BookOpen className="w-4 h-4 text-blue-200" />
                <span>Vào Studio Học Ngay</span>
                <ArrowUpRight className="w-4 h-4 text-blue-200" />
              </a>
            </div>
          </div>
        )}

        {/* =========================================================
            LỊCH BÀI HỌC VÀ BÀI TẬP THEO NGÀY (TIMELINE BENTO)
            ========================================================= */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center space-x-2.5">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span>Lịch Bài Học & Bài Tập Theo Ngày:</span>
            </h2>
            <span className="text-xs text-slate-500 font-medium">Bấm vào ngày để mở trạm bài tập</span>
          </div>

          {allAssignments.length > 0 ? (
            <div className="space-y-6">
              {allAssignments.map((assignment: any) => {
                const isExpanded = expandedAssignmentId === assignment.id;
                const dateLabel = formatAssignmentDate(assignment.assigned_date);
                const title = assignment.learning_units?.title || 'Bài học';
                const hasLecture = Boolean(
                  assignment.learning_units?.lecture_content_markdown &&
                  assignment.learning_units.lecture_content_markdown.trim() !== ''
                );

                // Tính tổng quan trạng thái của buổi học
                const attempts = assignment.assessment_attempts || [];
                const allGraded = attempts.length > 0 && attempts.every((a: any) => a.status === 'GRADED');
                const anySubmitted = attempts.some((a: any) => a.status === 'SUBMITTED' || a.status === 'GRADED');
                const totalQuestionsCount = attempts.reduce(
                  (sum: number, att: any) => sum + (att.assessments?._count?.questions ?? att.assessments?.questions?.length ?? 0),
                  0
                );

                return (
                  <div
                    key={assignment.id}
                    className={`rounded-2xl sm:rounded-3xl border-2 transition-[border-color,box-shadow] duration-200 overflow-hidden bg-white ${
                      isExpanded
                        ? 'border-blue-600 shadow-lg'
                        : 'border-slate-300 hover:border-slate-400 shadow-sm hover:shadow-md'
                    }`}
                  >
                    <button
                      onClick={() => toggleExpand(assignment.id)}
                      className="w-full p-5 sm:p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition"
                    >
                      <div className="flex items-start space-x-4">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold shrink-0 ${
                            allGraded
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-blue-50 text-blue-600 border border-blue-200'
                          }`}
                        >
                          <Calendar className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80">
                              Ngày {dateLabel}
                            </span>
                            <span className="text-xs text-slate-500 font-semibold">Lớp {gradeLabel}</span>
                            {totalQuestionsCount > 0 ? (
                              <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                                {totalQuestionsCount} câu trắc nghiệm
                              </span>
                            ) : (
                              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200/80">
                                Lý thuyết & Flashcard 3D
                              </span>
                            )}
                            {allGraded ? (
                              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Đã hoàn thành</span>
                              </span>
                            ) : anySubmitted ? (
                              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-amber-600" />
                                <span>Đã nộp bài</span>
                              </span>
                            ) : null}
                          </div>
                          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                            {dateLabel} : {title}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 self-end sm:self-center shrink-0">
                        <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-xl flex items-center space-x-1.5 hover:bg-blue-100 transition shadow-2xs">
                          <span>{isExpanded ? 'Thu gọn' : 'Xem chi tiết bài học'}</span>
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="p-5 sm:p-6 pt-2 border-t border-slate-100 bg-slate-50/50">
                        {/* Thông báo nếu buổi học không có BTVN (toàn bộ dồn làm tại lớp) */}
                        {assignment.assessment_attempts?.length > 0 && assignment.assessment_attempts?.every((a: any) => a.assessments?.type !== 'HOMEWORK') && (
                          <div className="mt-4 px-4 py-3 rounded-2xl bg-blue-50/90 border border-blue-200 text-blue-900 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2 shadow-2xs">
                            <span className="font-semibold flex items-center space-x-2">
                              <span className="text-base">🎯</span>
                              <span>Toàn bộ câu hỏi được hoàn thành trực tiếp tại lớp (không có BTVN).</span>
                            </span>
                            <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                              {assignment.assessment_attempts?.[0]?.assessments?.title?.match(/\d+\s*câu/)?.[0]
                                ? `${assignment.assessment_attempts[0].assessments.title.match(/\d+\s*câu/)[0]} tại lớp`
                                : 'Luyện tập tại lớp'}
                            </span>
                          </div>
                        )}

                        <div className={`grid grid-cols-1 ${(() => {
                          const totalCards = (hasLecture ? 1 : 0) + (assignment.assessment_attempts?.length || 0);
                          if (totalCards >= 3) return 'md:grid-cols-3';
                          if (totalCards === 2) return 'md:grid-cols-2';
                          return '';
                        })()} gap-5 mt-5`}>
                          {/* ========================================================
                              TRẠM 1: GIẢNG ĐƯỜNG TƯƠNG TÁC & FLASHCARD 3D (CHỈ HIỆN KHI CÓ BÀI GIẢNG)
                              ======================================================== */}
                          {hasLecture && (() => {
                            const appMatch = assignment.learning_units?.lecture_content_markdown?.match(/\/lectures\/[a-zA-Z0-9_\-\/]+\.html/);
                            const interactiveUrl = appMatch ? appMatch[0] : (
                              assignment.learning_units?.title?.toLowerCase().includes('ôn tập thi giữa kì') ||
                              assignment.learning_units?.lecture_content_markdown?.includes('/lectures/eng11-midterm')
                                ? '/lectures/eng11-midterm/index.html'
                                : null
                            );
                            const hasInteractive = !!interactiveUrl;

                            return (
                              <div
                                className={`group p-5 rounded-2xl bg-white border flex flex-col justify-between shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                                  hasInteractive
                                    ? 'border-blue-300/90 bg-gradient-to-b from-blue-50/50 via-white to-white ring-1 ring-blue-100'
                                    : 'border-slate-200 hover:border-slate-300'
                                }`}
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2">
                                    <span
                                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg border ${
                                        hasInteractive
                                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                                          : 'bg-slate-50 text-slate-700 border-slate-200'
                                      }`}
                                    >
                                      <Layers className="w-3.5 h-3.5" />
                                      <span>{hasInteractive ? 'Trạm 1: Phòng Học Tương Tác' : 'Trạm 1: Lý Thuyết & Từ Vựng'}</span>
                                    </span>
                                    {hasInteractive && interactiveUrl && (
                                      <a
                                        href={interactiveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs text-slate-500 hover:text-blue-600 font-medium inline-flex items-center gap-1 px-2 py-1 rounded-md hover:bg-blue-50 transition"
                                        title="Mở toàn màn hình trong tab mới"
                                      >
                                        <span>Mở tab mới</span>
                                        <ExternalLink className="w-3 h-3" />
                                      </a>
                                    )}
                                  </div>

                                  <h4 className="text-base font-extrabold text-slate-900 mt-3.5 leading-snug tracking-tight group-hover:text-blue-900 transition-colors">
                                    {assignment.learning_units?.title}
                                  </h4>
                                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
                                    {assignment.learning_units?.description || 'Nắm vững hệ thống từ vựng, ngữ pháp và bài tập phản xạ.'}
                                  </p>

                                  {hasInteractive && (
                                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/80 inline-flex items-center gap-1">
                                        <Volume2 className="w-3 h-3 text-blue-500" /> Phát âm AI
                                      </span>
                                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/80 inline-flex items-center gap-1">
                                        <Sparkles className="w-3 h-3 text-emerald-500" /> Flashcard 2 chiều
                                      </span>
                                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200/80 inline-flex items-center gap-1">
                                        <Zap className="w-3 h-3 text-purple-500" /> Quick Check Quiz
                                      </span>
                                    </div>
                                  )}
                                </div>

                                <div className="mt-5 pt-3 border-t border-slate-100 flex flex-col gap-2">
                                  {hasInteractive && interactiveUrl ? (
                                    <>
                                      <a
                                        href={interactiveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => {
                                          if (!assignment.lecture_viewed_at) {
                                            api.markLectureViewed(assignment.id).catch(() => {});
                                            setAllAssignments((prev) =>
                                              prev.map((a) => (a.id === assignment.id ? { ...a, lecture_viewed_at: new Date() } : a)),
                                            );
                                          }
                                        }}
                                        className="w-full py-2.5 px-4 font-bold text-xs sm:text-sm rounded-xl border transition-all duration-150 active:scale-[0.98] inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white border-blue-600 shadow-sm hover:shadow-blue-500/20"
                                      >
                                        <BookOpen className="w-4 h-4" />
                                        <span>Vào phòng học tương tác</span>
                                        <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                                      </a>
                                      <button
                                        onClick={() => handleOpenLecture(assignment, 'briefing')}
                                        className="w-full py-2 px-3 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition"
                                      >
                                        Đọc tóm tắt lý thuyết (KaTeX)
                                      </button>
                                    </>
                                  ) : (
                                    <button
                                      onClick={() => handleOpenLecture(assignment, 'briefing')}
                                      className="w-full py-2.5 px-4 font-bold text-xs sm:text-sm rounded-xl border transition-all duration-150 active:scale-[0.98] inline-flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                                    >
                                      <BookOpen className="w-4 h-4" />
                                      <span>Xem Lý Thuyết</span>
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })()}

                          {/* ========================================================
                              TRẠM 2 & TRẠM 3: LUYỆN TẬP TẠI LỚP & BÀI TẬP VỀ NHÀ
                              ======================================================== */}
                          {assignment.assessment_attempts?.map((att: any) => {
                            const isHw = att.assessments?.type === 'HOMEWORK';
                            const isGraded = att.status === 'GRADED';
                            const isSubmitted = att.status === 'SUBMITTED';
                            const answeredCount = att._count?.student_answers ?? att.student_answers?.length ?? 0;
                            const totalQuestions = att.assessments?._count?.questions ?? att.assessments?.questions?.length ?? 0;

                            return (
                              <div
                                key={att.id}
                                className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 flex flex-col justify-between shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2">
                                    <span
                                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg border ${
                                        isHw
                                          ? 'bg-amber-50 text-amber-800 border-amber-200/80'
                                          : 'bg-indigo-50 text-indigo-800 border-indigo-200/80'
                                      }`}
                                    >
                                      {isHw ? <FileText className="w-3.5 h-3.5 text-amber-600" /> : <Clock className="w-3.5 h-3.5 text-indigo-600" />}
                                      <span>{isHw ? 'Trạm 3: Bài Tập Về Nhà' : 'Trạm 2: Luyện Tập Tại Lớp'}</span>
                                    </span>
                                    {totalQuestions > 0 && (
                                      <span className="text-xs font-bold text-slate-700 bg-slate-50 px-2.5 py-0.5 rounded-md border border-slate-200 font-mono">
                                        {totalQuestions} câu
                                      </span>
                                    )}
                                  </div>

                                  <h4 className="text-base font-extrabold text-slate-900 mt-3.5 leading-snug tracking-tight group-hover:text-blue-900 transition-colors">
                                    {att.assessments?.title}
                                  </h4>
                                  <p className="text-xs text-slate-500 mt-1.5">
                                    Thang điểm: {att.assessments?.max_score || 10}đ • Thời lượng: {att.assessments?.time_limit_minutes || 90} phút
                                  </p>

                                  {(isSubmitted || isGraded) && (
                                    <div className="mt-3.5 p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between text-xs">
                                      <span className="text-slate-600 font-medium">Tiến độ bài làm:</span>
                                      <span className="font-bold text-slate-900 bg-white px-2 py-0.5 rounded-md border border-slate-200 font-mono">
                                        {answeredCount}/{totalQuestions} câu
                                      </span>
                                    </div>
                                  )}
                                </div>

                                <div className="mt-5 pt-3 border-t border-slate-100">
                                  {isGraded ? (
                                    <div className="flex gap-2">
                                      <Link
                                        href={`/student/results/${att.id}`}
                                        className="flex-1 py-2.5 px-3 text-center bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs sm:text-sm rounded-xl transition-all duration-150 active:scale-[0.98]"
                                      >
                                        Xem Kết Quả: {att.total_score}đ ({answeredCount}/{totalQuestions})
                                      </Link>
                                      <button
                                        type="button"
                                        onClick={() => handleRetakeAttempt(att.id, false)}
                                        disabled={retakingAttemptId === att.id}
                                        className="py-2.5 px-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-150 active:scale-[0.98] inline-flex items-center justify-center gap-1.5 disabled:opacity-60"
                                      >
                                        <RotateCcw className={`w-3.5 h-3.5 ${retakingAttemptId === att.id ? 'animate-spin' : ''}`} />
                                        <span>{retakingAttemptId === att.id ? 'Đặt lại...' : 'Làm lại'}</span>
                                      </button>
                                    </div>
                                  ) : isSubmitted ? (
                                    <div className="flex gap-2">
                                      <Link
                                        href={`/student/results/${att.id}`}
                                        className="flex-1 py-2.5 px-3 text-center bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold text-xs sm:text-sm rounded-xl transition-all duration-150 active:scale-[0.98]"
                                      >
                                        Đã nộp ({answeredCount}/{totalQuestions}) • Xem lại
                                      </Link>
                                      <button
                                        type="button"
                                        onClick={() => handleRetakeAttempt(att.id, false)}
                                        disabled={retakingAttemptId === att.id}
                                        className="py-2.5 px-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-150 active:scale-[0.98] inline-flex items-center justify-center gap-1.5 disabled:opacity-60"
                                      >
                                        <RotateCcw className={`w-3.5 h-3.5 ${retakingAttemptId === att.id ? 'animate-spin' : ''}`} />
                                        <span>{retakingAttemptId === att.id ? 'Đặt lại...' : 'Làm lại'}</span>
                                      </button>
                                    </div>
                                  ) : (
                                    <Link
                                      href={`/student/mission/${att.id}`}
                                      className={`block w-full py-2.5 px-4 text-center text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-150 active:scale-[0.98] shadow-sm ${
                                        isHw
                                          ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/20'
                                          : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'
                                      }`}
                                    >
                                      {att.status === 'IN_PROGRESS'
                                        ? 'Tiếp Tục Làm Bài'
                                        : `Bắt Đầu Làm Bài ${
                                            totalQuestions
                                              ? `(${totalQuestions} câu)`
                                              : ''
                                          }`}
                                    </Link>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 bg-white rounded-3xl text-center border border-slate-200 shadow-xs">
              <p className="text-slate-500 font-medium">Chưa có bài học mới được giao.</p>
            </div>
          )}
        </div>

        {/* Modal Bài Giảng */}
        {activeLectureAssignment && (() => {
          const appMatch = activeLectureAssignment.learning_units?.lecture_content_markdown?.match(/\/lectures\/[a-zA-Z0-9_\-\/]+\.html/);
          const interactiveUrl = appMatch ? appMatch[0] : (
            activeLectureAssignment.learning_units?.title?.toLowerCase().includes('ôn tập thi giữa kì') ||
            activeLectureAssignment.learning_units?.lecture_content_markdown?.includes('/lectures/eng11-midterm')
              ? '/lectures/eng11-midterm/index.html'
              : null
          );
          const hasInteractive = !!interactiveUrl;

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-2 sm:p-4 animate-in fade-in duration-200">
              <div
                className={`w-full ${
                  hasInteractive ? 'max-w-6xl h-[92vh] max-h-[92vh]' : 'max-w-3xl max-h-[85vh]'
                } bg-white border border-slate-200/80 rounded-2xl flex flex-col overflow-hidden shadow-2xl transition-all`}
              >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 bg-slate-50/50 flex-shrink-0">
                  <div className="min-w-0 pr-4">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-500 uppercase tracking-wider text-[11px]">
                        {hasInteractive ? 'Giảng Đường Tương Tác' : 'Lý Thuyết & Từ Vựng'}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500 font-mono text-[11px]">
                        {formatAssignmentDate(activeLectureAssignment.assigned_date)}
                      </span>
                      {hasInteractive && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          Studio Live
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1 truncate">
                      {activeLectureAssignment.learning_units?.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {hasInteractive && interactiveUrl && (
                      <>
                        <a
                          href={`${interactiveUrl}?fullscreen=1#tab-flashcards`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800 text-xs font-bold border border-blue-200 shadow-2xs transition"
                          title="Mở riêng phòng Flashcards toàn màn hình"
                        >
                          <span>⚡ Flashcard Toàn màn hình</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={interactiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-slate-700 hover:text-blue-600 hover:border-blue-300 text-xs font-semibold border border-slate-200 shadow-2xs transition"
                          title="Mở toàn bộ phòng học trong tab mới"
                        >
                          <span>Mở tab mới</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </>
                    )}
                    <button
                      onClick={() => setActiveLectureAssignment(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 hover:text-slate-900 rounded-lg shadow-2xs transition"
                      aria-label="Quay về trang chủ"
                    >
                      <span>← Trang chủ</span>
                    </button>
                  </div>
                </div>

                {/* Content / Iframe Frame */}
                {hasInteractive && interactiveUrl && lectureViewMode === 'interactive' ? (
                  <div className="flex-1 w-full h-full min-h-0 bg-slate-100 p-2">
                    <iframe
                      src={interactiveUrl}
                      className="w-full h-full border border-slate-200 rounded-xl shadow-xs bg-white"
                      title={activeLectureAssignment.learning_units?.title || "Bài Giảng Tương Tác"}
                    />
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-white">
                    <FormattedContent
                      variant="light"
                      text={activeLectureAssignment.learning_units?.lecture_content_markdown || ''}
                      className="text-slate-800 text-base sm:text-lg leading-relaxed space-y-4"
                    />
                  </div>
                )}

                {/* Footer */}
                <div className="border-t border-slate-200 px-5 py-3 bg-white flex flex-col sm:flex-row items-center justify-between gap-2.5 flex-shrink-0">
                  <div className="text-xs text-slate-500 flex items-center gap-3">
                    {hasInteractive ? (
                      <div className="flex flex-wrap items-center gap-2 text-slate-500 text-[11px]">
                        <span className="font-semibold text-slate-600">Phím tắt:</span>
                        <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 text-slate-700">Space: Lật thẻ</span>
                        <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 text-slate-700">← / →: Chuyển</span>
                        <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 text-slate-700">P: Phát âm</span>
                        <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 text-slate-700">F: Toàn màn hình</span>
                        <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 text-slate-700">Esc: Thoát</span>
                      </div>
                    ) : (
                      <span className="font-medium text-slate-600">
                        {isMedicalStudent
                          ? 'Học hiểu bản chất qua sơ đồ trực quan & luyện trắc nghiệm đều đặn!'
                          : 'Thầy Thức chúc bạn học tốt! Nắm chắc từ vựng & cấu trúc ngữ pháp.'}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setActiveLectureAssignment(null)}
                    className="w-full sm:w-auto px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm rounded-xl transition duration-150 active:scale-[0.98] shadow-xs"
                  >
                    Đã Hoàn Thành Buổi Học
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
