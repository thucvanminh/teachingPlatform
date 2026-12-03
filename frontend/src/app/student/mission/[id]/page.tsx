'use client';

import React, { useEffect, useRef, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { api, getUser } from '@/lib/api';
import { FormattedContent } from '@/components/KatexMath';
import { HighSchoolExamStudio } from '@/components/HighSchoolExamStudio';
import { SpaceBackground } from '@/components/SpaceBackground';
import {
  Clock,
  Send,
  Upload,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Check,
  Grid,
  X,
  BookOpen,
  HelpCircle,
  Award,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Minus,
  Rocket,
  Compass,
  Sparkles,
  Orbit,
  Volume2,
  VolumeX,
  GraduationCap,
  Target,
  Zap,
} from 'lucide-react';

// Web Audio API Sound Synthesizer for instant, lag-free gamified audio
class MissionSoundFX {
  private ctx: AudioContext | null = null;
  public muted: boolean = false;

  private initCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  // Play crisp buzzer on error / wrong option selection
  playWrong() {
    if (this.muted) return;
    try {
      const ctx = this.initCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Primary downward saw wave (alarm buzzer)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(190, now);
      osc1.frequency.exponentialRampToValueAtTime(110, now + 0.28);

      gain1.gain.setValueAtTime(0.2, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.3);

      // Discordant square wave pulse for authentic cosmic warning sound
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(140, now);
      osc2.frequency.exponentialRampToValueAtTime(95, now + 0.28);

      gain2.gain.setValueAtTime(0.12, now);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now);
      osc2.stop(now + 0.3);
    } catch {
      // Audio playback failed or blocked by policy
    }
  }

  // Play ascending harmonic chime on correct answer
  playCorrect() {
    if (this.muted) return;
    try {
      const ctx = this.initCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      // 3 ascending notes: C5 (523.25Hz), E5 (659.25Hz), G5 (783.99Hz)
      const notes = [
        { freq: 523.25, time: 0, dur: 0.16, gain: 0.15 },
        { freq: 659.25, time: 0.08, dur: 0.2, gain: 0.16 },
        { freq: 783.99, time: 0.16, dur: 0.32, gain: 0.18 },
      ];

      notes.forEach((note) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.freq, now + note.time);

        gain.gain.setValueAtTime(note.gain, now + note.time);
        gain.gain.exponentialRampToValueAtTime(0.001, now + note.time + note.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + note.time);
        osc.stop(now + note.time + note.dur);
      });
    } catch {
      // Audio playback failed or blocked
    }
  }

  // Soft subtle click for UI selection
  playClick() {
    if (this.muted) return;
    try {
      const ctx = this.initCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(700, now);
      osc.frequency.exponentialRampToValueAtTime(350, now + 0.04);

      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch {}
  }
}

function splitEmbeddedImage(markdown: string) {
  const match = markdown.match(/!\[([^\]]*)\]\(([^)]+)\)/);
  if (!match) {
    return { text: markdown, imageSrc: null, imageAlt: null };
  }

  return {
    text: markdown.replace(match[0], '').trim(),
    imageSrc: match[2],
    imageAlt: match[1] || 'Hình minh họa câu hỏi',
  };
}

function normalizeFillText(val: unknown): string {
  return (val ?? '')
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function stripDegreeSuffix(val: string): string {
  return val
    .replace(/\s*(°|degrees?|degs?|độ|do)\s*$/i, '')
    .trim();
}

function getQuestionAcceptableAnswers(q: any): string[] {
  const gkp = q?.grading_key_payload || {};
  const qp = q?.question_payload || {};
  const raw =
    gkp.acceptable_answers ||
    gkp.accepted_answers ||
    qp.acceptable_answers ||
    qp.accepted_answers ||
    (gkp.correct_text !== undefined ? [gkp.correct_text] : null) ||
    (qp.correct_text !== undefined ? [qp.correct_text] : null) ||
    (gkp.expected_value !== undefined ? [gkp.expected_value] : null) ||
    (qp.expected_value !== undefined ? [qp.expected_value] : null) ||
    [];
  return Array.isArray(raw) ? raw.map((x) => x?.toString() ?? '').filter(Boolean) : [];
}

function isFillAnswerCorrect(studentRaw: unknown, q: any): boolean {
  const acceptable = getQuestionAcceptableAnswers(q);
  const studentNorm = normalizeFillText(studentRaw);
  if (!studentNorm || acceptable.length === 0) return false;

  const studentCompact = studentNorm.replace(/\s+/g, '');
  const studentDegStripped = stripDegreeSuffix(studentNorm);
  const isStudentNum = /^-?\d+(\.\d+)?$/.test(studentDegStripped);

  return acceptable.some((item) => {
    const ansNorm = normalizeFillText(item);
    if (!ansNorm) return false;
    if (ansNorm === studentNorm) return true;
    if (ansNorm.replace(/\s+/g, '') === studentCompact) return true;

    const ansDegStripped = stripDegreeSuffix(ansNorm);
    if (ansDegStripped && ansDegStripped === studentDegStripped) return true;

    if (isStudentNum && /^-?\d+(\.\d+)?$/.test(ansDegStripped)) {
      return Number(studentDegStripped) === Number(ansDegStripped);
    }

    return false;
  });
}

const sfx = new MissionSoundFX();

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

interface LocalAttemptDraft {
  answers: Record<string, any>;
  hadWrongAttempt: Record<string, boolean>;
  checkedFillState: Record<string, 'CORRECT' | 'WRONG'>;
  currentIndex: number;
  timeSpentSeconds: number;
  updatedAt: number;
}

function getDraftStorageKey(attemptId: string): string {
  return `lms_draft_${attemptId}`;
}

function readLocalDraft(attemptId: string): LocalAttemptDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(getDraftStorageKey(attemptId));
    if (!raw) return null;
    return JSON.parse(raw) as LocalAttemptDraft;
  } catch {
    return null;
  }
}

function writeLocalDraft(attemptId: string, draft: LocalAttemptDraft): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(getDraftStorageKey(attemptId), JSON.stringify(draft));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function clearLocalDraft(attemptId: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(getDraftStorageKey(attemptId));
  } catch {
    // Ignore storage errors
  }
}

export default function MissionRoomPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const attemptId = resolvedParams.id;
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [attempt, setAttempt] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [timeLeft, setTimeLeft] = useState<number>(5400); // 90 mins default
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showGridDrawer, setShowGridDrawer] = useState(false);
  const [passageExpanded, setPassageExpanded] = useState(false);
  const [shakingOption, setShakingOption] = useState<string | null>(null);
  const [hadWrongAttempt, setHadWrongAttempt] = useState<Record<string, boolean>>({});
  const [checkedFillState, setCheckedFillState] = useState<Record<string, 'CORRECT' | 'WRONG'>>({});
  const [shakingFillInput, setShakingFillInput] = useState<string | null>(null);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const navTimestampsRef = useRef<number[]>([]);
  const dirtyQuestionIdsRef = useRef<Set<string>>(new Set());
  const answersRef = useRef<Record<string, any>>({});
  const hadWrongRef = useRef<Record<string, boolean>>({});
  const checkedFillRef = useRef<Record<string, 'CORRECT' | 'WRONG'>>({});
  const timeLeftRef = useRef<number>(5400);
  const attemptRef = useRef<any>(null);
  const isHydratedRef = useRef<boolean>(false);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    hadWrongRef.current = hadWrongAttempt;
  }, [hadWrongAttempt]);

  useEffect(() => {
    checkedFillRef.current = checkedFillState;
  }, [checkedFillState]);

  useEffect(() => {
    timeLeftRef.current = timeLeft;
  }, [timeLeft]);

  useEffect(() => {
    attemptRef.current = attempt;
  }, [attempt]);

  useEffect(() => {
    sfx.muted = soundMuted;
  }, [soundMuted]);

  // Per-Question Chronometer (Default: 2 minutes = 120s with +/- controls)
  const [questionTimeLeft, setQuestionTimeLeft] = useState<number>(120);
  const [isQuestionTimerRunning, setIsQuestionTimerRunning] = useState<boolean>(true);

  useEffect(() => {
    const currentUser = getUser();
    if (!currentUser || currentUser.role !== 'STUDENT') {
      router.push('/login');
      return;
    }
    setUser(currentUser);

    const initAttempt = async () => {
      try {
        await api.startAttempt(attemptId).catch(() => {});
        const data = await api.getAttemptDetails(attemptId);
        setAttempt(data);
        attemptRef.current = data;

        const totalSecs = (data.assessments?.time_limit_minutes || 90) * 60;
        const isLocked = data.status === 'SUBMITTED' || data.status === 'GRADED';

        const serverAnsMap: Record<string, any> = {};
        const serverHadWrong: Record<string, boolean> = {};
        const serverCheckedFill: Record<string, 'CORRECT' | 'WRONG'> = {};

        if (data.student_answers && data.student_answers.length > 0) {
          data.student_answers.forEach((sa: any) => {
            const payload = sa.answer_payload ? { ...sa.answer_payload } : {};
            if (payload._had_wrong) {
              serverHadWrong[sa.question_id] = true;
            }
            if (payload._fill_status === 'CORRECT' || payload._fill_status === 'WRONG') {
              serverCheckedFill[sa.question_id] = payload._fill_status;
            }
            delete payload._had_wrong;
            delete payload._fill_status;
            serverAnsMap[sa.question_id] = payload;
          });
        }

        if (isLocked) {
          clearLocalDraft(attemptId);
          setAnswers(serverAnsMap);
          setHadWrongAttempt(serverHadWrong);
          setCheckedFillState(serverCheckedFill);
          setTimeLeft(Math.max(0, totalSecs - (data.time_spent_seconds || 0)));
        } else {
          const localDraft = readLocalDraft(attemptId);
          const mergedAnswers = { ...serverAnsMap };
          const mergedHadWrong = { ...serverHadWrong };
          const mergedCheckedFill = { ...serverCheckedFill };

          if (localDraft) {
            Object.entries(localDraft.answers || {}).forEach(([qId, localPayload]) => {
              const serverPayload = serverAnsMap[qId];
              if (!serverPayload || JSON.stringify(serverPayload) !== JSON.stringify(localPayload)) {
                mergedAnswers[qId] = localPayload;
                dirtyQuestionIdsRef.current.add(qId);
              }
            });
            Object.entries(localDraft.hadWrongAttempt || {}).forEach(([qId, val]) => {
              if (val && !mergedHadWrong[qId]) {
                mergedHadWrong[qId] = true;
                dirtyQuestionIdsRef.current.add(qId);
              }
            });
            Object.entries(localDraft.checkedFillState || {}).forEach(([qId, val]) => {
              if (val && mergedCheckedFill[qId] !== val) {
                mergedCheckedFill[qId] = val;
                dirtyQuestionIdsRef.current.add(qId);
              }
            });

            const qCount = data.assessments?.questions?.length || 0;
            if (typeof localDraft.currentIndex === 'number' && localDraft.currentIndex >= 0 && localDraft.currentIndex < qCount) {
              setCurrentIndex(localDraft.currentIndex);
            }
          }

          const spentSecs = Math.max(data.time_spent_seconds || 0, localDraft?.timeSpentSeconds || 0);
          const restoredTimeLeft = Math.max(0, totalSecs - spentSecs);

          answersRef.current = mergedAnswers;
          hadWrongRef.current = mergedHadWrong;
          checkedFillRef.current = mergedCheckedFill;
          timeLeftRef.current = restoredTimeLeft;

          setAnswers(mergedAnswers);
          setHadWrongAttempt(mergedHadWrong);
          setCheckedFillState(mergedCheckedFill);
          setTimeLeft(restoredTimeLeft);

          if (Object.keys(mergedAnswers).length > 0) {
            setSaveStatus('saved');
          }
        }
        isHydratedRef.current = true;
      } catch (err: any) {
        alert(err.message || (currentUser?.username === 'keithley' ? 'Failed to load mission exercises' : 'Lỗi tải bài tập'));
      } finally {
        setLoading(false);
      }
    };

    initAttempt();
  }, [attemptId, router]);

  const flushProgress = async (options?: { keepalive?: boolean; forceTimeSync?: boolean }) => {
    const currentAttempt = attemptRef.current;
    if (!isHydratedRef.current || !currentAttempt) return;
    if (currentAttempt.status === 'SUBMITTED' || currentAttempt.status === 'GRADED') return;

    const dirtyIds = Array.from(dirtyQuestionIdsRef.current);
    if (dirtyIds.length === 0 && !options?.forceTimeSync) return;

    const totalSecs = (currentAttempt.assessments?.time_limit_minutes || 90) * 60;
    const timeSpentSeconds = Math.max(0, totalSecs - timeLeftRef.current);

    const payloadList = dirtyIds.map((qId) => {
      const base = answersRef.current[qId] || {};
      const answerPayload: Record<string, any> = { ...base };
      if (hadWrongRef.current[qId]) answerPayload._had_wrong = true;
      if (checkedFillRef.current[qId]) answerPayload._fill_status = checkedFillRef.current[qId];
      return {
        questionId: qId,
        answerPayload,
      };
    });

    dirtyIds.forEach((id) => dirtyQuestionIdsRef.current.delete(id));
    if (!options?.keepalive) {
      setSaveStatus('saving');
    }

    try {
      await api.saveAttemptProgress(
        attemptId,
        {
          answers: payloadList,
          timeSpentSeconds,
        },
        { keepalive: options?.keepalive },
      );
      if (!options?.keepalive) {
        setSaveStatus('saved');
      }
    } catch {
      dirtyIds.forEach((id) => dirtyQuestionIdsRef.current.add(id));
      if (!options?.keepalive) {
        setSaveStatus('error');
      }
    }
  };

  const scheduleAutoSave = (questionId?: string) => {
    if (questionId) {
      dirtyQuestionIdsRef.current.add(questionId);
    }
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = setTimeout(() => {
      flushProgress();
    }, 1500);
  };

  // Persist local draft immediately on state changes
  useEffect(() => {
    if (!isHydratedRef.current || !attempt) return;
    if (attempt.status === 'SUBMITTED' || attempt.status === 'GRADED') return;

    const totalSecs = (attempt.assessments?.time_limit_minutes || 90) * 60;
    writeLocalDraft(attemptId, {
      answers,
      hadWrongAttempt,
      checkedFillState,
      currentIndex,
      timeSpentSeconds: Math.max(0, totalSecs - timeLeftRef.current),
      updatedAt: Date.now(),
    });
  }, [attemptId, attempt, answers, hadWrongAttempt, checkedFillState, currentIndex]);

  // Periodic 30s heartbeat + flush on tab hide / page exit
  useEffect(() => {
    if (loading || !attempt) return;
    if (attempt.status === 'SUBMITTED' || attempt.status === 'GRADED') return;

    // Sync any local-only answers recovered during init
    if (dirtyQuestionIdsRef.current.size > 0) {
      flushProgress();
    }

    const heartbeat = setInterval(() => {
      flushProgress({ forceTimeSync: true });
    }, 30000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushProgress({ keepalive: true, forceTimeSync: true });
      }
    };

    const handlePageHide = () => {
      flushProgress({ keepalive: true, forceTimeSync: true });
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      clearInterval(heartbeat);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      flushProgress({ keepalive: true, forceTimeSync: true });
    };
  }, [loading, attempt?.id, attempt?.status]);

  // Countdown Timer
  useEffect(() => {
    if (loading || !attempt) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [loading, attempt]);

  // Reset per-question chronometer when question changes (default 2 minutes = 120s)
  useEffect(() => {
    setQuestionTimeLeft(120);
    setIsQuestionTimerRunning(true);
  }, [currentIndex]);

  // Per-Question countdown timer
  useEffect(() => {
    if (!isQuestionTimerRunning) return;
    const qInterval = setInterval(() => {
      setQuestionTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(qInterval);
  }, [isQuestionTimerRunning]);

  const adjustQuestionTimer = (deltaSecs: number) => {
    setQuestionTimeLeft((prev) => Math.max(5, prev + deltaSecs));
  };

  const resetQuestionTimer = () => {
    setQuestionTimeLeft(120);
    setIsQuestionTimerRunning(true);
  };

  const toggleQuestionTimer = () => {
    setIsQuestionTimerRunning((prev) => !prev);
  };

  const SOLAR_STATIONS = [
    { name: 'Mercury Orbit', symbol: '☿', color: 'from-amber-500 to-orange-500', desc: 'Orbital Angle Foundations' },
    { name: 'Venus Base', symbol: '♀', color: 'from-yellow-400 to-amber-500', desc: 'Linear Pairs & Adjacent Angles' },
    { name: 'Earth Mission Control', symbol: '⊕', color: 'from-cyan-400 to-blue-500', desc: 'Vertical Opposite Angles' },
    { name: 'Mars Outpost', symbol: '♂', color: 'from-red-500 to-orange-600', desc: 'Angle Equations & Computations' },
    { name: 'Jupiter Station', symbol: '♃', color: 'from-amber-600 to-yellow-600', desc: 'Angle Bisectors Trajectory' },
    { name: 'Saturn Rings', symbol: '♄', color: 'from-yellow-500 to-emerald-500', desc: 'Perpendicular Bisector Theorems' },
    { name: 'Uranus Deep Space', symbol: '♅', color: 'from-teal-400 to-cyan-600', desc: 'Multi-Step Geometric Proofs' },
    { name: 'Neptune Frontier', symbol: '♆', color: 'from-blue-600 to-indigo-600', desc: 'Interplanetary Telemetry' },
  ];

  const questions = attempt?.assessments?.questions || [];
  const totalQuestions = questions.length;
  const currentQ = questions[currentIndex] || null;

  // Keyboard Navigation (rate-limited to max 3 question jumps per 1 second)
  useEffect(() => {
    const canNavigateByKey = () => {
      const now = Date.now();
      const recent = navTimestampsRef.current.filter((ts) => now - ts < 1000);
      if (recent.length >= 3) {
        navTimestampsRef.current = recent;
        return false;
      }
      navTimestampsRef.current = [...recent, now];
      return true;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (currentIndex < totalQuestions - 1 && canNavigateByKey()) {
          setCurrentIndex((prev) => prev + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0 && canNavigateByKey()) {
          setCurrentIndex((prev) => prev - 1);
        }
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const optionMap = ['A', 'B', 'C', 'D'];
        const chosen = optionMap[parseInt(e.key, 10) - 1];
        if (currentQ?.type === 'MULTIPLE_CHOICE' && chosen) {
          handleSelectOption(currentQ.id, chosen);
        }
      } else if (['a', 'b', 'c', 'd', 'A', 'B', 'C', 'D'].includes(e.key)) {
        const chosen = e.key.toUpperCase();
        if (currentQ?.type === 'MULTIPLE_CHOICE') {
          handleSelectOption(currentQ.id, chosen);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, totalQuestions, currentQ]);

  const handleSelectOption = (questionId: string, optionId: string) => {
    const targetQ = questions.find((q: any) => q.id === questionId) || currentQ;
    const correctOpt = (
      targetQ?.grading_key_payload?.correct_option_id ||
      targetQ?.question_payload?.correct_option_id ||
      ''
    ).toString().trim().toUpperCase();

    const normalizedChosen = optionId.toString().trim().toUpperCase();

    if (correctOpt) {
      if (normalizedChosen !== correctOpt) {
        // Wrong answer: play alarm buzzer, record wrong attempt for UI color, and trigger shake animation
        sfx.playWrong();
        setHadWrongAttempt((prev) => (prev[questionId] ? prev : { ...prev, [questionId]: true }));
        setShakingOption(null);
        requestAnimationFrame(() => {
          setShakingOption(optionId);
          setTimeout(() => {
            setShakingOption((curr) => (curr === optionId ? null : curr));
          }, 500);
        });
      } else {
        // Correct answer: play harmonic victory chime
        sfx.playCorrect();
        setShakingOption(null);
      }
    } else {
      sfx.playClick();
      setShakingOption(null);
    }

    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        selected_option_id: optionId,
      },
    }));
    scheduleAutoSave(questionId);
  };

  const handleFillText = (questionId: string, text: string) => {
    setCheckedFillState((prev) => {
      if (!prev[questionId]) return prev;
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        text,
      },
    }));
    scheduleAutoSave(questionId);
  };

  const handleCheckFillBlank = (q: any) => {
    if (!q) return;
    const rawText = (answers[q.id]?.text || '').toString();
    if (!rawText.trim()) {
      sfx.playWrong();
      setShakingFillInput(null);
      requestAnimationFrame(() => {
        setShakingFillInput(q.id);
        setTimeout(() => {
          setShakingFillInput((curr) => (curr === q.id ? null : curr));
        }, 500);
      });
      return;
    }

    const acceptable = getQuestionAcceptableAnswers(q);
    if (acceptable.length === 0) {
      sfx.playClick();
      return;
    }

    if (isFillAnswerCorrect(rawText, q)) {
      sfx.playCorrect();
      setShakingFillInput(null);
      setCheckedFillState((prev) => ({ ...prev, [q.id]: 'CORRECT' }));
      scheduleAutoSave(q.id);
    } else {
      sfx.playWrong();
      setHadWrongAttempt((prev) => (prev[q.id] ? prev : { ...prev, [q.id]: true }));
      setCheckedFillState((prev) => ({ ...prev, [q.id]: 'WRONG' }));
      setShakingFillInput(null);
      requestAnimationFrame(() => {
        setShakingFillInput(q.id);
        setTimeout(() => {
          setShakingFillInput((curr) => (curr === q.id ? null : curr));
        }, 500);
      });
      scheduleAutoSave(q.id);
    }
  };

  const handleEssayText = (questionId: string, textResponse: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        text_response: textResponse,
      },
    }));
    scheduleAutoSave(questionId);
  };

  const handleAddSampleImage = (questionId: string, imageUrl: string) => {
    setAnswers((prev) => {
      const currentImages = prev[questionId]?.image_urls || [];
      return {
        ...prev,
        [questionId]: {
          ...prev[questionId],
          image_urls: [...currentImages, imageUrl],
        },
      };
    });
    scheduleAutoSave(questionId);
  };

  const handleSubmit = async () => {
    const currentAnswered = questions.filter((q: any) => {
      const ans = answers[q.id];
      return (
        ans &&
        ((ans.selected_option_id !== undefined && ans.selected_option_id !== '') ||
          (ans.text !== undefined && ans.text.toString().trim() !== '') ||
          (ans.text_response !== undefined && ans.text_response.toString().trim() !== '') ||
          (Array.isArray(ans.image_urls) && ans.image_urls.length > 0))
      );
    }).length;

    let confirmMsg = '';
    if (currentAnswered < totalQuestions) {
      const remaining = totalQuestions - currentAnswered;
      confirmMsg = isKids
        ? `Bé đã làm ${currentAnswered}/${totalQuestions} câu (còn ${remaining} câu chưa làm). Bé có muốn nộp bài luôn không?`
        : isCosmic
        ? `You have completed ${currentAnswered} of ${totalQuestions} celestial problems (${remaining} questions unanswered). Do you want to submit your mission telemetry now?`
        : `Con đã hoàn thành ${currentAnswered}/${totalQuestions} câu hỏi (còn ${remaining} câu chưa làm). Con có chắc chắn muốn nộp bài bây giờ không?`;
    } else {
      confirmMsg = isKids
        ? `Tuyệt vời! Bé đã làm đủ ${totalQuestions}/${totalQuestions} câu. Bé nộp bài nhé! 🌟`
        : isCosmic
        ? `Outstanding! You have completed all ${totalQuestions}/${totalQuestions} questions. Are you ready to transmit your telemetry?`
        : `Tuyệt vời! Con đã hoàn thành đủ tất cả ${totalQuestions}/${totalQuestions} câu hỏi. Con có chắc chắn muốn nộp bài không?`;
    }

    const confirm = window.confirm(confirmMsg);
    if (!confirm) return;

    setSubmitting(true);
    try {
      const formattedAnswers = Object.entries(answers)
        .filter(([qId, payload]) => {
          if (!payload) return false;
          if (payload.selected_option_id !== undefined && payload.selected_option_id !== '') return true;
          if (payload.text !== undefined && payload.text.toString().trim() !== '') return true;
          if (payload.text_response !== undefined && payload.text_response.toString().trim() !== '') return true;
          if (Array.isArray(payload.image_urls) && payload.image_urls.length > 0) return true;
          return false;
        })
        .map(([qId, payload]) => ({
          questionId: qId,
          answerPayload: payload,
        }));

      const timeSpent = (attempt.assessments?.time_limit_minutes || 90) * 60 - timeLeft;

      await api.submitAttempt({
        attemptId,
        answers: formattedAnswers,
        timeSpentSeconds: Math.max(timeSpent, 60),
      });

      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      dirtyQuestionIdsRef.current.clear();
      clearLocalDraft(attemptId);

      alert(
        isCosmic
          ? `🎉 Mission transmitted successfully! Completed ${currentAnswered}/${totalQuestions} problems. Telemetry logged to Command.`
          : isKids
          ? `🎉 Hoan hô bé đã nộp bài thành công! Bé làm được ${currentAnswered}/${totalQuestions} câu.`
          : `🎉 Nộp bài thành công! Con đã hoàn thành ${currentAnswered}/${totalQuestions} câu. Thầy Thức đã nhận được bài làm của con.`
      );
      router.push(`/student/results/${attemptId}`);
    } catch (err: any) {
      alert(
        isCosmic
          ? `Mission submission failed: ${err.message}`
          : `Nộp bài thất bại: ${err.message}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isKids =
    user?.username === 'an_lake' ||
    user?.studentProfile?.grade_level === 1 ||
    user?.student_profiles?.grade_level === 1 ||
    attempt?.assessments?.learning_units?.subjects?.code === 'MATH_1';

  // Cosmic theme for Keithley and Secondary (Grades 7, 8, 9)
  const isCosmic =
    !isKids &&
    (user?.username?.toLowerCase() === 'keithley' ||
      user?.full_name?.toLowerCase().includes('keithley') ||
      user?.fullName?.toLowerCase().includes('keithley') ||
      user?.studentProfile?.grade_level === 7 ||
      user?.studentProfile?.grade_level === 9 ||
      user?.student_profiles?.grade_level === 7 ||
      user?.student_profiles?.grade_level === 9 ||
      user?.studentProfile?.ui_theme === 'STANDARD_SECONDARY' ||
      user?.student_profiles?.ui_theme === 'STANDARD_SECONDARY' ||
      attempt?.assessments?.learning_units?.subjects?.code === 'MATH_7' ||
      attempt?.assessments?.learning_units?.subjects?.code === 'CHEM_9' ||
      attempt?.assessments?.title?.toLowerCase().includes('cosmic') ||
      attempt?.assessments?.title?.toLowerCase().includes('acid') ||
      attempt?.assessments?.title?.toLowerCase().includes('angle') ||
      attempt?.assessments?.title?.toLowerCase().includes('geometry'));

  const isNamViet =
    user?.username?.toLowerCase() === 'nam_viet' ||
    user?.full_name?.toLowerCase().includes('nam việt') ||
    user?.fullName?.toLowerCase().includes('nam việt') ||
    user?.studentProfile?.grade_level === 12 ||
    user?.student_profiles?.grade_level === 12;

  const isThai =
    user?.username?.toLowerCase() === 'thai' ||
    user?.full_name?.toLowerCase().includes('thái') ||
    user?.fullName?.toLowerCase().includes('thái') ||
    user?.studentProfile?.grade_level === 11 ||
    user?.student_profiles?.grade_level === 11;

  const isHighSchool =
    !isKids &&
    !isCosmic &&
    (isNamViet ||
      isThai ||
      user?.studentProfile?.ui_theme === 'HIGH_SCHOOL_EXAM' ||
      user?.student_profiles?.ui_theme === 'HIGH_SCHOOL_EXAM' ||
      attempt?.assessments?.learning_units?.subjects?.code?.startsWith('ENG_11') ||
      attempt?.assessments?.learning_units?.subjects?.code?.startsWith('ENG_12'));

  const isEnglish = isCosmic;

  const questionMarkdown =
    currentQ?.question_payload?.content_markdown ||
    currentQ?.question_payload?.prompt_markdown ||
    '';
  const kidsQuestionVisual = isKids ? splitEmbeddedImage(questionMarkdown) : null;
  const isParallelWorkbook = isCosmic && currentQ?.question_payload?.practice_layout === 'parallel-workbook';

  const stationIndex = Math.min(
    SOLAR_STATIONS.length - 1,
    Math.floor((currentIndex / Math.max(1, totalQuestions)) * SOLAR_STATIONS.length)
  );
  const currentStation = SOLAR_STATIONS[stationIndex] || SOLAR_STATIONS[0];

  if (loading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isCosmic ? 'bg-[#05070E] text-cyan-400' : 'bg-slate-50 text-slate-600'
        }`}
      >
        <div className="flex flex-col items-center space-y-3">
          <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-semibold tracking-wider uppercase text-cyan-300">
            {isEnglish ? 'Charging Orbital Telemetry & Problems...' : 'Đang nạp đề bài luyện tập...'}
          </span>
        </div>
      </div>
    );
  }

  const currentAnswer = currentQ ? answers[currentQ.id] || {} : {};

  const getQuestionStatus = (q: any) => {
    if (!q) return 'UNANSWERED';
    const ans = answers[q.id];
    if (!ans) return 'UNANSWERED';

    const correctOpt = (
      q.grading_key_payload?.correct_option_id ||
      q.question_payload?.correct_option_id ||
      ''
    ).toString().trim().toUpperCase();

    const selectedOpt = (ans.selected_option_id || '').toString().trim().toUpperCase();

    if (selectedOpt && correctOpt) {
      if (selectedOpt === correctOpt) {
        return hadWrongAttempt[q.id] ? 'CORRECT_AFTER_WRONG' : 'CORRECT';
      }
      return 'WRONG';
    }

    if (q.type === 'FILL_IN_BLANK') {
      const checkedStatus = checkedFillState[q.id];
      if (checkedStatus === 'CORRECT') {
        return hadWrongAttempt[q.id] ? 'CORRECT_AFTER_WRONG' : 'CORRECT';
      }
      if (checkedStatus === 'WRONG') {
        return 'WRONG';
      }
      if (ans.text && ans.text.toString().trim() !== '') {
        return 'ANSWERED';
      }
      return 'UNANSWERED';
    }

    if (
      ans.selected_option_id ||
      (ans.text && ans.text.toString().trim() !== '') ||
      (ans.text_response && ans.text_response.toString().trim() !== '') ||
      (Array.isArray(ans.image_urls) && ans.image_urls.length > 0)
    ) {
      return 'ANSWERED';
    }

    return 'UNANSWERED';
  };

  const getQuestionButtonClass = (q: any, i: number) => {
    const status = getQuestionStatus(q);
    const isCurrent = i === currentIndex;
    const ringClass = isCurrent
      ? isCosmic
        ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-950 scale-105 z-10'
        : 'ring-2 ring-indigo-600 ring-offset-2 ring-offset-white scale-105 z-10'
      : '';

    if (status === 'CORRECT') {
      return isCosmic
        ? `border-2 border-emerald-500 bg-emerald-950/70 text-emerald-300 font-bold shadow-[0_0_10px_rgba(16,185,129,0.35)] ${ringClass}`
        : `border-2 border-emerald-500 bg-emerald-50 text-emerald-800 font-bold shadow-2xs ${ringClass}`;
    }
    if (status === 'CORRECT_AFTER_WRONG') {
      return isCosmic
        ? `border-2 border-yellow-400 bg-yellow-500/25 text-yellow-200 font-bold shadow-[0_0_12px_rgba(250,204,21,0.45)] ${ringClass}`
        : `border-2 border-yellow-500 bg-yellow-100 text-yellow-900 font-bold shadow-2xs ${ringClass}`;
    }
    if (status === 'WRONG') {
      return isCosmic
        ? `border-2 border-rose-500 bg-rose-950/70 text-rose-300 font-bold shadow-[0_0_10px_rgba(244,63,94,0.35)] ${ringClass}`
        : `border-2 border-rose-500 bg-rose-50 text-rose-800 font-bold shadow-2xs ${ringClass}`;
    }
    if (status === 'ANSWERED') {
      return isCosmic
        ? `border-2 border-cyan-400 bg-cyan-950/70 text-cyan-200 font-bold ${ringClass}`
        : `border-2 border-indigo-500 bg-indigo-50 text-indigo-700 font-bold shadow-2xs ${ringClass}`;
    }
    if (isCosmic) {
      return `border border-slate-700/80 bg-slate-800/80 text-slate-400 hover:bg-slate-700 hover:border-slate-500 hover:text-slate-200 ${ringClass}`;
    }
    if (isKids) {
      return `border border-pink-200 bg-pink-50 text-pink-700 hover:bg-pink-100 ${ringClass}`;
    }
    return `border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 font-semibold ${ringClass}`;
  };
  const progressPercent = totalQuestions > 0 ? ((currentIndex + 1) / totalQuestions) * 100 : 0;
  const answeredCount = questions.filter((q: any) => {
    const ans = answers[q.id];
    return ans && (ans.selected_option_id || ans.text || ans.text_response || (ans.image_urls && ans.image_urls.length > 0));
  }).length;

  if (isHighSchool) {
    return (
      <HighSchoolExamStudio
        attempt={attempt}
        questions={questions}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
        answers={answers}
        timeLeft={timeLeft}
        answeredCount={answeredCount}
        submitting={submitting}
        soundMuted={soundMuted}
        setSoundMuted={setSoundMuted}
        showGridDrawer={showGridDrawer}
        setShowGridDrawer={setShowGridDrawer}
        shakingOption={shakingOption}
        checkedFillState={checkedFillState}
        shakingFillInput={shakingFillInput}
        isNamViet={isNamViet}
        isThai={isThai}
        saveStatus={saveStatus}
        getQuestionStatus={getQuestionStatus}
        handleSelectOption={handleSelectOption}
        handleFillText={handleFillText}
        handleCheckFillBlank={handleCheckFillBlank}
        handleSubmit={handleSubmit}
        onExit={async () => {
          if (window.confirm('Tiến độ làm bài của con đã được tự động lưu. Con có muốn rời phòng thi và quay lại sau không?')) {
            await flushProgress({ forceTimeSync: true });
            router.push('/student');
          }
        }}
      />
    );
  }

  const content = (
    <div
      className={`h-screen max-h-screen min-h-0 w-full overflow-hidden flex flex-col ${
        isCosmic
          ? 'text-slate-100 bg-[#05070E]'
          : isKids
          ? 'bg-gradient-to-b from-amber-50/80 via-pink-50/60 to-purple-50/60 text-slate-900'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* 1. TOP COCKPIT HEADER */}
      <header
        className={`z-30 shrink-0 px-3 sm:px-6 py-2 sm:py-2.5 border-b backdrop-blur-md transition-colors ${
          isCosmic
            ? 'bg-[#05070E]/95 border-cyan-500/30 text-white'
            : isKids
            ? 'bg-white/95 border-pink-200 text-pink-900 shadow-sm'
            : 'bg-white/95 border-slate-200 text-slate-900 shadow-xs'
        }`}
      >
        <div className="max-w-[1600px] w-full mx-auto flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Exit Cockpit + Current Station Badge */}
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <button
              onClick={async () => {
                const msg = isKids
                  ? 'Tiến độ làm bài của bé đã được tự động lưu. Bé có muốn về trang chủ không?'
                  : isCosmic
                  ? 'Your mission progress is auto-saved. Exit cockpit and resume later?'
                  : 'Tiến độ làm bài của con đã được tự động lưu. Con có muốn rời phòng thi và quay lại sau không?';
                if (window.confirm(msg)) {
                  await flushProgress({ forceTimeSync: true });
                  router.push('/student');
                }
              }}
              className={`flex shrink-0 items-center space-x-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-xl transition ${
                isCosmic
                  ? 'text-slate-300 hover:bg-slate-800/90 border border-slate-700/60 hover:border-cyan-500/50'
                  : isKids
                  ? 'text-pink-700 hover:bg-pink-100 border border-pink-200 font-bold'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{isKids ? 'Về trang chủ' : isCosmic ? 'Exit Cockpit' : 'Rời phòng thi'}</span>
            </button>

            {/* Station indicator (Cosmic) */}
            {isCosmic && (
              <div className="hidden md:flex items-center space-x-2 px-2.5 py-1 rounded-xl bg-slate-900/90 border border-cyan-500/30">
                <span className={`w-6 h-6 rounded-lg bg-gradient-to-tr ${currentStation.color} flex items-center justify-center font-bold text-white text-xs shadow-xs`}>
                  {currentStation.symbol}
                </span>
                <div className="leading-tight">
                  <span className="font-bold text-cyan-300 text-xs block truncate max-w-[180px] xl:max-w-[240px]">
                    {currentStation.name}
                  </span>
                  <span className="text-[10px] text-slate-400 block truncate max-w-[180px] xl:max-w-[240px]">
                    {currentStation.desc}
                  </span>
                </div>
              </div>
            )}

            {/* High School Assessment Indicator */}
            {isHighSchool && (
              <div className="hidden md:flex items-center space-x-2 px-3 py-1 rounded-xl bg-slate-50 border border-slate-200/90">
                <div className={`w-6 h-6 rounded-lg ${isNamViet ? 'bg-amber-500 text-white' : 'bg-indigo-600 text-white'} flex items-center justify-center font-bold text-xs shadow-2xs`}>
                  <GraduationCap className="w-3.5 h-3.5" />
                </div>
                <div className="leading-tight">
                  <span className="font-bold text-slate-900 text-xs block truncate max-w-[220px] xl:max-w-[320px]">
                    {attempt?.assessments?.title || (isNamViet ? 'Đề Thi THPTQG Chuẩn Hóa' : 'Bài Thi Tiếng Anh 11')}
                  </span>
                  <span className="text-[10px] text-slate-500 block">
                    {isNamViet ? 'Nam Việt · Mục tiêu 7.0+ THPT' : isThai ? 'Thái · Mục tiêu 8.5+ Học kỳ' : 'Phòng thi trực tuyến'}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Center: Mission Timer & SFX & Quick Jump */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            {/* Auto-save status pill */}
            {saveStatus !== 'idle' && (
              <div
                className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                  saveStatus === 'saving'
                    ? isCosmic
                      ? 'bg-slate-900 border-amber-500/40 text-amber-300'
                      : 'bg-amber-50 border-amber-200 text-amber-700'
                    : saveStatus === 'error'
                    ? isCosmic
                      ? 'bg-rose-950/70 border-rose-500/40 text-rose-300'
                      : 'bg-rose-50 border-rose-200 text-rose-700'
                    : isCosmic
                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                    : isKids
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                }`}
                title={isCosmic ? 'Auto-save status' : 'Trạng thái tự động lưu'}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    saveStatus === 'saving'
                      ? 'bg-amber-400 animate-pulse'
                      : saveStatus === 'error'
                      ? 'bg-rose-500'
                      : 'bg-emerald-500'
                  }`}
                />
                <span>
                  {saveStatus === 'saving'
                    ? isCosmic
                      ? 'Saving...'
                      : 'Đang lưu...'
                    : saveStatus === 'error'
                    ? isCosmic
                      ? 'Saved locally'
                      : 'Lưu tạm'
                    : isCosmic
                    ? 'Saved'
                    : 'Đã lưu'}
                </span>
              </div>
            )}

            {/* Total Timer Badge */}
            <div
              className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1 rounded-xl font-mono text-xs sm:text-sm font-bold border ${
                timeLeft < 600
                  ? 'bg-red-500/20 border-red-400 text-red-500 animate-pulse'
                  : isCosmic
                  ? 'bg-cyan-950/80 border-cyan-500/50 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                  : isKids
                  ? 'bg-pink-50 border-pink-300 text-pink-700 shadow-2xs font-sans font-bold'
                  : 'bg-slate-900 border-slate-800 text-white shadow-2xs'
              }`}
              title={isCosmic ? 'Mission time remaining' : 'Thời gian làm bài còn lại'}
            >
              <Clock className={`w-3.5 h-3.5 ${isCosmic ? 'text-cyan-400' : isKids ? 'text-pink-600' : 'text-slate-400'}`} />
              <span>{formatTimer(timeLeft)}</span>
            </div>

            {/* Question count toggle drawer */}
            <button
              onClick={() => setShowGridDrawer(true)}
              className={`flex items-center space-x-1 px-2.5 sm:px-3 py-1 rounded-xl text-xs font-semibold border transition ${
                isCosmic
                  ? 'bg-slate-900 border-cyan-500/40 text-cyan-300 hover:bg-slate-800 shadow-[0_0_10px_rgba(6,182,212,0.15)]'
                  : isKids
                  ? 'bg-pink-100 border-pink-300 text-pink-800 hover:bg-pink-200 font-bold'
                  : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200'
              }`}
              title={isCosmic ? 'Open question roster' : 'Xem danh sách câu hỏi'}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>
                <span className="hidden sm:inline">{isKids ? 'Câu' : isCosmic ? 'Sector' : 'Câu'} </span>
                <strong>{currentIndex + 1}</strong>/{totalQuestions}
              </span>
            </button>

            {/* Audio SFX Toggle Button */}
            <button
              onClick={() => setSoundMuted((prev) => !prev)}
              className={`p-1.5 sm:px-2.5 sm:py-1 rounded-xl text-xs font-semibold border transition flex items-center space-x-1.5 active:scale-95 ${
                soundMuted
                  ? 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                  : isCosmic
                  ? 'bg-cyan-950/90 text-cyan-300 border-cyan-500/40 hover:bg-cyan-900/60 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                  : isKids
                  ? 'bg-pink-100 text-pink-700 border-pink-300 hover:bg-pink-200'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
              title={soundMuted ? (isCosmic ? 'Unmute Sound FX' : 'Bật âm thanh') : (isCosmic ? 'Mute Sound FX' : 'Tắt âm thanh')}
            >
              {soundMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className={`w-3.5 h-3.5 ${isHighSchool ? 'text-indigo-600' : ''}`} />}
              <span className="hidden md:inline text-[11px] font-bold">
                {soundMuted ? (isCosmic ? 'Muted' : 'Tắt tiếng') : (isCosmic ? 'SFX ON' : 'Âm thanh')}
              </span>
            </button>
          </div>

          {/* Right: Cadet info & Quick Submit */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            {isCosmic && (
              <div className="hidden lg:flex items-center space-x-1.5 text-slate-300 text-[11px] font-mono bg-slate-900/90 px-2.5 py-1.5 rounded-xl border border-cyan-500/30">
                <Rocket className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span className="truncate">{isEnglish ? 'Cadet Keithley Lake' : 'Keithley Lake'}</span>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={submitting}
              title={isCosmic ? 'Submit your telemetry anytime' : 'Nộp bài thi'}
              className={`p-2 sm:px-3.5 sm:py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition shadow-xs disabled:opacity-40 active:scale-95 ${
                isCosmic
                  ? 'bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : isKids
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 text-white shadow-sm font-bold'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs'
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {submitting
                  ? '...'
                  : isKids
                  ? `Nộp bài (${answeredCount}/${totalQuestions})`
                  : isCosmic
                  ? `Submit (${answeredCount}/${totalQuestions})`
                  : `Nộp bài (${answeredCount}/${totalQuestions})`}
              </span>
            </button>
          </div>
        </div>

        {/* Progress Bar Line */}
        <div className="w-full bg-slate-200 dark:bg-slate-800/80 h-1 sm:h-1.5 mt-2 rounded-full overflow-hidden relative">
          <div
            className={`h-full transition-all duration-300 ${
              isCosmic
                ? 'bg-gradient-to-r from-cyan-500 via-purple-500 to-amber-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]'
                : isKids
                ? 'bg-gradient-to-r from-pink-400 via-rose-400 to-amber-400 shadow-[0_0_10px_rgba(244,63,94,0.5)]'
                : isNamViet
                ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 shadow-2xs'
                : 'bg-gradient-to-r from-indigo-600 to-emerald-500 shadow-2xs'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* 2. QUESTION QUICK-JUMP TRACK (Fixed Sub-Bar) */}
      <div
        className={`z-20 shrink-0 px-3 sm:px-6 py-1.5 border-b backdrop-blur-md flex items-center justify-between gap-2 overflow-x-auto scrollbar-none ${
          isCosmic
            ? 'bg-[#070B16]/90 border-cyan-500/20'
            : isKids
            ? 'bg-pink-50/90 border-pink-200'
            : 'bg-white/95 border-slate-200/90 shadow-2xs'
        }`}
      >
        <div className="max-w-[1600px] w-full mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center space-x-1.5 min-w-max px-0.5 py-0.5">
            {questions.map((q: any, i: number) => {
              const status = getQuestionStatus(q);
              return (
                <button
                  key={q.id || i}
                  type="button"
                  onClick={() => setCurrentIndex(i)}
                  className={`h-7 sm:h-8 min-w-[2.2rem] px-2 rounded-lg text-xs font-bold transition flex items-center justify-center relative ${getQuestionButtonClass(
                    q,
                    i
                  )}`}
                  title={`${isCosmic ? 'Question' : 'Câu'} ${i + 1}${
                    status === 'CORRECT'
                      ? isCosmic ? ' (Correct)' : ' (Đúng)'
                      : status === 'CORRECT_AFTER_WRONG'
                      ? isCosmic ? ' (Correct after retry)' : ' (Đúng sau khi thử lại)'
                      : status === 'WRONG'
                      ? isCosmic ? ' (Incorrect - Click to review)' : ' (Sai - Bấm để xem lại)'
                      : ''
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setShowGridDrawer(true)}
            className={`shrink-0 p-1.5 rounded-lg border text-xs flex items-center space-x-1 transition active:scale-95 ${
              isCosmic
                ? 'bg-slate-900 border-cyan-500/30 text-cyan-300 hover:bg-slate-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-2xs'
            }`}
            title={isCosmic ? 'View full roster by sector' : 'Xem toàn bộ danh sách câu hỏi'}
          >
            <Grid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline text-[11px] font-semibold">{isCosmic ? 'Sectors' : 'Tất cả câu'}</span>
          </button>
        </div>
      </div>

      {/* 3. MAIN COCKPIT VIEW */}
      <main className="mission-main flex-1 min-h-0 w-full max-w-[1600px] mx-auto p-3 sm:p-4 lg:p-5 overflow-hidden flex flex-col">
        {currentQ ? (
          <div className="w-full h-full min-h-0 lg:grid lg:grid-cols-12 lg:gap-5 xl:gap-6 flex flex-col overflow-y-auto lg:overflow-hidden mission-scroll">
            {/* LEFT COLUMN: Question & Reference Deck */}
            <div
              className={`lg:col-span-7 xl:col-span-7 rounded-2xl sm:rounded-3xl p-4 sm:p-5 xl:p-6 border shadow-sm transition flex flex-col min-h-0 lg:h-full shrink-0 lg:shrink ${
                isCosmic
                  ? 'bg-[#0A0E1A]/95 border-cyan-500/40 text-slate-100 shadow-[0_0_25px_rgba(6,182,212,0.12)] backdrop-blur-xl'
                  : isKids
                  ? 'bg-white border-2 border-pink-200 text-slate-800 shadow-lg'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              {/* Question Metadata Header */}
              <div
                className={`flex items-center justify-between border-b pb-2.5 mb-3 shrink-0 ${
                  isCosmic ? 'border-cyan-500/20' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider ${
                      isCosmic
                        ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 text-[11px]'
                        : 'bg-indigo-50 text-indigo-700 border border-indigo-200/80'
                    }`}
                  >
                    {currentQ.question_payload?.sectionName ||
                      (currentQ.type === 'MULTIPLE_CHOICE'
                        ? (isCosmic ? 'Multiple Choice' : 'Trắc nghiệm')
                        : currentQ.type === 'FILL_IN_BLANK'
                        ? (isCosmic ? 'Numerical Fill-in' : 'Điền số')
                        : (isCosmic ? 'Geometric Proof / Essay' : 'Tự luận'))}
                  </span>
                  <span className={`text-xs font-semibold ${isCosmic ? 'text-slate-400' : 'text-slate-600'}`}>
                    {isCosmic ? 'Question' : 'Câu'} {currentIndex + 1} / {totalQuestions}
                  </span>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-lg font-mono ${
                    isCosmic
                      ? 'text-amber-300 bg-amber-950/70 border border-amber-500/40'
                      : 'text-amber-800 bg-amber-50 border border-amber-200'
                  }`}
                >
                  {currentQ.points} {isCosmic ? 'pts' : 'điểm'}
                </span>
              </div>

              {/* Reference Diagram / Illustration (if present) */}
              {currentQ.question_payload?.diagram_url && (
                <div
                  className={`shrink-0 mb-3 p-2.5 rounded-xl border flex flex-col items-center ${
                    isCosmic
                      ? 'border-cyan-500/30 bg-[#080d1a]'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <img
                    src={currentQ.question_payload.diagram_url}
                    alt={currentQ.question_payload.diagram_alt || 'Geometry reference'}
                    className="max-h-[160px] xl:max-h-[220px] w-auto object-contain"
                  />
                  {currentQ.question_payload.reference_note && (
                    <p
                      className={`text-[11px] mt-1.5 text-center ${
                        isCosmic ? 'text-cyan-200/80' : 'text-slate-600'
                      }`}
                    >
                      {currentQ.question_payload.reference_note}
                    </p>
                  )}
                  {currentQ.question_payload.method_markdown && (
                    <details className="mt-1 text-xs text-slate-300 w-full">
                      <summary className="cursor-pointer text-cyan-300 font-semibold hover:text-cyan-200">Flight manual · Type strategy</summary>
                      <p className="mt-1 p-2 rounded bg-slate-900/80 border border-slate-800 leading-relaxed">{currentQ.question_payload.method_markdown}</p>
                    </details>
                  )}
                </div>
              )}

              {/* Kids visual */}
              {isKids && kidsQuestionVisual?.imageSrc && (
                <figure className="mb-3 shrink-0 overflow-hidden rounded-2xl border-2 border-pink-200 bg-white shadow-md">
                  <img
                    src={kidsQuestionVisual.imageSrc}
                    alt={kidsQuestionVisual.imageAlt || 'Hình minh họa'}
                    className="h-44 sm:h-52 w-full bg-pink-50 object-contain"
                  />
                </figure>
              )}

              {/* Optional Collapsible Passage */}
              {currentQ.question_payload?.passage && (
                <div className="mb-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPassageExpanded(!passageExpanded)}
                    className={`w-full py-1.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition ${
                      isCosmic
                        ? 'bg-slate-800/80 border-cyan-500/30 text-cyan-300'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center space-x-1.5">
                      <BookOpen className={`w-3.5 h-3.5 ${isCosmic ? 'text-cyan-400' : 'text-indigo-600'}`} />
                      <span>{isCosmic ? 'Mission Briefing / Reference Diagram' : 'Tài liệu / Đoạn văn đọc hiểu'}</span>
                    </span>
                    <span className={isCosmic ? 'text-cyan-400 font-bold' : 'text-indigo-600 font-bold'}>
                      {passageExpanded ? (isCosmic ? '▲ Collapse' : '▲ Thu gọn') : (isCosmic ? '▼ Expand Briefing' : '▼ Bấm để đọc đoạn văn')}
                    </span>
                  </button>

                  {passageExpanded && (
                    <div
                      className={`mt-2 p-3.5 rounded-xl border text-sm leading-relaxed max-h-48 overflow-y-auto mission-scroll ${
                        isCosmic
                          ? 'border-slate-800 bg-slate-900 text-slate-200'
                          : 'border-slate-200 bg-slate-50/90 text-slate-800'
                      }`}
                    >
                      <FormattedContent text={currentQ.question_payload.passage} />
                    </div>
                  )}
                </div>
              )}

              {/* Question Stem / Content */}
              <div
                className={`flex-1 min-h-0 overflow-y-auto mission-scroll pr-1.5 text-base sm:text-lg xl:text-xl font-medium leading-relaxed ${
                  isCosmic ? 'text-white' : 'text-slate-900'
                }`}
              >
                <FormattedContent
                  className={
                    isCosmic
                      ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]'
                      : 'text-slate-900 font-bold'
                  }
                  text={isKids ? kidsQuestionVisual?.text || questionMarkdown : questionMarkdown}
                />
              </div>
            </div>

            {/* RIGHT COLUMN: Telemetry Input & Controls Deck */}
            <div
              className={`lg:col-span-5 xl:col-span-5 rounded-2xl sm:rounded-3xl p-4 sm:p-5 xl:p-6 border shadow-sm transition flex flex-col justify-between min-h-0 lg:h-full shrink-0 lg:shrink ${
                isCosmic
                  ? 'bg-[#0A0E1A]/95 border-cyan-500/40 text-slate-100 shadow-[0_0_25px_rgba(6,182,212,0.12)] backdrop-blur-xl'
                  : isKids
                  ? 'bg-white border-2 border-pink-200 text-slate-800 shadow-lg'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              {/* Question Chronometer HUD */}
              {!isKids && (
                <div
                  className={`shrink-0 p-2 sm:p-2.5 rounded-xl border mb-3 flex items-center justify-between gap-2 transition-all ${
                    isCosmic
                      ? questionTimeLeft <= 15
                        ? 'bg-red-950/40 border-red-500/60 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                        : 'bg-slate-900/90 border-cyan-500/40 shadow-[0_0_10px_rgba(6,182,212,0.15)]'
                      : questionTimeLeft <= 15
                      ? 'bg-red-50 border-red-200 shadow-xs'
                      : 'bg-slate-50 border-slate-200/80 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                        questionTimeLeft <= 15
                          ? 'bg-red-500/20 text-red-500 border border-red-400 animate-pulse'
                          : isCosmic
                          ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/40'
                          : 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 leading-tight">
                        {isCosmic ? 'Question Timer' : 'Thời gian câu hỏi'}
                      </div>
                      <div
                        className={`text-base font-mono font-extrabold leading-tight ${
                          questionTimeLeft <= 15
                            ? 'text-red-500 animate-pulse'
                            : isCosmic
                            ? 'text-cyan-300'
                            : 'text-slate-900'
                        }`}
                      >
                        {formatTimer(questionTimeLeft)}
                      </div>
                    </div>
                  </div>

                  {/* Adjust Controls */}
                  <div className="flex items-center space-x-1">
                    <button
                      type="button"
                      onClick={() => adjustQuestionTimer(-30)}
                      className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition ${
                        isCosmic
                          ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                          : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs'
                      }`}
                      title="Bớt 30 giây"
                    >
                      -30s
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustQuestionTimer(30)}
                      className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition ${
                        isCosmic
                          ? 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30'
                          : 'bg-white hover:bg-slate-100 text-indigo-700 border border-slate-200 shadow-2xs'
                      }`}
                      title="Thêm 30 giây"
                    >
                      +30s
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustQuestionTimer(60)}
                      className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition ${
                        isCosmic
                          ? 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30'
                          : 'bg-white hover:bg-slate-100 text-indigo-700 border border-slate-200 shadow-2xs'
                      }`}
                      title="Thêm 1 phút"
                    >
                      +1m
                    </button>
                    <button
                      type="button"
                      onClick={toggleQuestionTimer}
                      className={`p-1 rounded border text-xs transition ${
                        isQuestionTimerRunning
                          ? isCosmic
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                            : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                          : isCosmic
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                      }`}
                      title={isQuestionTimerRunning ? (isCosmic ? "Pause" : "Tạm dừng") : (isCosmic ? "Play" : "Tiếp tục")}
                    >
                      {isQuestionTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={resetQuestionTimer}
                      className={`p-1 rounded transition ${
                        isCosmic
                          ? 'bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700'
                          : 'bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-200 shadow-2xs'
                      }`}
                      title={isCosmic ? "Reset" : "Đặt lại"}
                    >
                      <RotateCcw className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              )}

              {/* Options & Input Area */}
              <div className="flex-1 min-h-0 overflow-y-auto mission-scroll py-1 space-y-2 pr-1 flex flex-col justify-center">
                {/* MULTIPLE_CHOICE OPTIONS */}
                {currentQ.type === 'MULTIPLE_CHOICE' && currentQ.question_payload?.options && (
                  <div className="space-y-2">
                    {currentQ.question_payload.options.map((opt: any) => {
                      const isSelected = currentAnswer.selected_option_id === opt.id;
                      const correctOptionId = (
                        currentQ.grading_key_payload?.correct_option_id ||
                        currentQ.question_payload?.correct_option_id ||
                        ''
                      ).toString().trim().toUpperCase();

                      const isWrong = isSelected && Boolean(correctOptionId) && opt.id.toString().trim().toUpperCase() !== correctOptionId;
                      const isCorrect = isSelected && Boolean(correctOptionId) && opt.id.toString().trim().toUpperCase() === correctOptionId;
                      const isShaking = shakingOption === opt.id;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectOption(currentQ.id, opt.id)}
                          className={`w-full py-2.5 px-3 sm:py-3 sm:px-3.5 rounded-xl text-left border text-sm sm:text-base font-medium transition-all flex items-center justify-between active:scale-[0.99] ${
                            isShaking ? 'animate-shake' : ''
                          } ${
                            isSelected
                              ? isWrong
                                ? isCosmic
                                  ? 'bg-rose-950/90 border-rose-500 text-rose-100 shadow-[0_0_20px_rgba(244,63,94,0.45)] ring-2 ring-rose-500/80 scale-[1.01]'
                                  : 'bg-rose-50 border-2 border-rose-500 text-rose-950 shadow-xs'
                                : isCorrect
                                ? isCosmic
                                  ? 'bg-emerald-950/90 border-emerald-400 text-white shadow-[0_0_20px_rgba(16,185,129,0.45)] ring-2 ring-emerald-400/80 scale-[1.01]'
                                  : 'bg-emerald-50 border-2 border-emerald-600 text-emerald-950 shadow-xs'
                                : isCosmic
                                ? 'bg-cyan-950/90 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.35)] ring-1 ring-cyan-400'
                                : 'bg-indigo-50/90 border-2 border-indigo-600 text-indigo-950 shadow-xs'
                              : isCosmic
                              ? 'bg-slate-900/80 border-slate-700/80 text-white hover:bg-slate-800 hover:border-cyan-500/50'
                              : isKids
                              ? 'bg-white border-2 border-pink-100 text-slate-800 hover:border-pink-300 hover:bg-pink-50/60 shadow-xs'
                              : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-300 shadow-2xs hover:-translate-y-0.5'
                          }`}
                        >
                          <div className="flex items-center space-x-3 pr-2 min-w-0">
                            <span
                              className={`w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0 rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm font-mono transition-colors ${
                                isSelected
                                  ? isWrong
                                    ? 'bg-rose-500 text-white font-black shadow-sm'
                                    : isCorrect
                                    ? 'bg-emerald-600 text-white font-black shadow-sm'
                                    : isCosmic
                                    ? 'bg-cyan-500 text-slate-950 font-black shadow-sm'
                                    : 'bg-indigo-600 text-white font-black shadow-sm'
                                  : isCosmic
                                  ? 'bg-slate-800 text-cyan-300 border border-cyan-500/30'
                                  : 'bg-slate-100 text-slate-700 border border-slate-200'
                              }`}
                            >
                              {opt.id}
                            </span>
                            <span
                              className={`leading-snug break-words ${
                                isWrong
                                  ? isCosmic
                                    ? 'text-rose-100 font-semibold'
                                    : 'text-rose-950 font-bold'
                                  : isCorrect
                                  ? isCosmic
                                    ? 'text-emerald-100 font-semibold'
                                    : 'text-emerald-950 font-bold'
                                  : isCosmic
                                  ? 'text-white font-medium'
                                  : 'text-slate-900 font-medium'
                              }`}
                            >
                              <FormattedContent
                                text={opt.text}
                                className={
                                  isWrong
                                    ? isCosmic
                                      ? 'text-rose-100'
                                      : 'text-rose-950 font-bold'
                                    : isCorrect
                                    ? isCosmic
                                      ? 'text-emerald-100'
                                      : 'text-emerald-950 font-bold'
                                    : isCosmic
                                    ? 'text-white'
                                    : 'text-slate-900'
                                }
                              />
                            </span>
                          </div>
                          {isSelected && (
                            isWrong ? (
                              <X className="w-5 h-5 flex-shrink-0 text-rose-500 stroke-[2.5] animate-in zoom-in-75" />
                            ) : isCorrect ? (
                              <Check className="w-5 h-5 flex-shrink-0 text-emerald-600 stroke-[2.5] animate-in zoom-in-75" />
                            ) : (
                              <Check className={`w-5 h-5 flex-shrink-0 ${isCosmic ? 'text-cyan-400' : 'text-indigo-600'}`} />
                            )
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Feedback Banner for Multiple Choice */}
                {currentQ.type === 'MULTIPLE_CHOICE' && currentAnswer.selected_option_id && Boolean(
                  (currentQ.grading_key_payload?.correct_option_id || currentQ.question_payload?.correct_option_id || '')
                ) && (() => {
                  const correctOpt = (
                    currentQ.grading_key_payload?.correct_option_id ||
                    currentQ.question_payload?.correct_option_id ||
                    ''
                  ).toString().trim().toUpperCase();
                  const isWrong = currentAnswer.selected_option_id.toString().trim().toUpperCase() !== correctOpt;

                  return isWrong ? (
                    <div
                      className={`mt-2 p-2.5 rounded-xl border text-xs font-bold flex items-center space-x-2 animate-in fade-in slide-in-from-top-1 ${
                        isCosmic
                          ? 'bg-rose-950/60 border-rose-500/50 text-rose-200 shadow-[0_0_12px_rgba(244,63,94,0.25)]'
                          : 'bg-rose-50 border-rose-200 text-rose-900'
                      }`}
                    >
                      <X className="w-4 h-4 text-rose-500 flex-shrink-0 stroke-[2.5]" />
                      <span>
                        {isKids
                          ? 'Chưa đúng rồi! Bé chọn lại đáp án khác nhé 🌸'
                          : isCosmic
                          ? 'Incorrect telemetry! Re-evaluate and select another option.'
                          : 'Chưa chính xác! Con hãy suy nghĩ kỹ và chọn lại đáp án khác nhé.'}
                      </span>
                    </div>
                  ) : (
                    <div
                      className={`mt-2 p-2.5 rounded-xl border text-xs font-bold flex items-center space-x-2 animate-in fade-in slide-in-from-top-1 ${
                        isCosmic
                          ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.25)]'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      }`}
                    >
                      <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 stroke-[2.5]" />
                      <span>
                        {isKids
                          ? 'Chính xác rồi! Bé thông minh quá! ⭐'
                          : isCosmic
                          ? 'Correct telemetry locked on target! 🎯 Proceed to next sector.'
                          : 'Chính xác! Con làm rất tốt! 🎯 Bấm "Tiếp theo" để tiếp tục.'}
                      </span>
                    </div>
                  );
                })()}

                {/* FILL_IN_BLANK INPUT */}
                {currentQ.type === 'FILL_IN_BLANK' && (() => {
                  const fillStatus = checkedFillState[currentQ.id];
                  const isFillCorrect = fillStatus === 'CORRECT';
                  const isFillWrong = fillStatus === 'WRONG';
                  const isFillShaking = shakingFillInput === currentQ.id;

                  return (
                    <div className="space-y-2">
                      <div className={`flex items-center gap-2 ${isFillShaking ? 'animate-shake' : ''}`}>
                        <input
                          type="text"
                          placeholder={isCosmic ? "Enter numerical value (e.g. 45 or 80)..." : "Gõ đáp số của con vào đây..."}
                          value={currentAnswer.text || ''}
                          onChange={(e) => handleFillText(currentQ.id, e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleCheckFillBlank(currentQ);
                            }
                          }}
                          className={`flex-1 min-w-0 p-3 rounded-xl text-sm focus:outline-none transition ${
                            isFillCorrect
                              ? isCosmic
                                ? 'bg-emerald-950/60 border-2 border-emerald-400 text-emerald-100 ring-2 ring-emerald-400/50 shadow-[0_0_16px_rgba(16,185,129,0.35)]'
                                : 'bg-emerald-50 border-2 border-emerald-500 text-emerald-950 font-bold ring-2 ring-emerald-500/30'
                              : isFillWrong
                              ? isCosmic
                                ? 'bg-rose-950/60 border-2 border-rose-500 text-rose-100 ring-2 ring-rose-500/50 shadow-[0_0_16px_rgba(244,63,94,0.35)]'
                                : 'bg-rose-50 border-2 border-rose-500 text-rose-950 font-bold ring-2 ring-rose-500/30'
                              : isCosmic
                              ? 'bg-slate-900 border border-cyan-500/40 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                              : 'bg-slate-50 border border-slate-300 text-slate-900 font-semibold focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => handleCheckFillBlank(currentQ)}
                          className={`shrink-0 px-4 py-3 rounded-xl text-xs sm:text-sm font-extrabold flex items-center space-x-1.5 transition active:scale-95 border ${
                            isFillCorrect
                              ? isCosmic
                                ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.45)]'
                                : 'bg-emerald-600 text-white border-emerald-600'
                              : isCosmic
                              ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.35)]'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600 shadow-xs'
                          }`}
                        >
                          <Check className="w-4 h-4 stroke-[2.5]" />
                          <span>Check</span>
                        </button>
                      </div>

                      {isFillWrong && (
                        <div
                          className={`p-2.5 rounded-xl border text-xs font-bold flex items-center space-x-2 animate-in fade-in slide-in-from-top-1 ${
                            isCosmic
                              ? 'bg-rose-950/60 border-rose-500/50 text-rose-200 shadow-[0_0_12px_rgba(244,63,94,0.25)]'
                              : 'bg-rose-50 border-rose-200 text-rose-900'
                          }`}
                        >
                          <X className="w-4 h-4 text-rose-500 flex-shrink-0 stroke-[2.5]" />
                          <span>
                            {isKids
                              ? 'Chưa đúng rồi! Bé kiểm tra và nhập lại nhé 🌸'
                              : isCosmic
                              ? 'Incorrect telemetry! Re-evaluate and try again.'
                              : 'Chưa chính xác! Con hãy tính lại và bấm Check nhé.'}
                          </span>
                        </div>
                      )}

                      {isFillCorrect && (
                        <div
                          className={`p-2.5 rounded-xl border text-xs font-bold flex items-center space-x-2 animate-in fade-in slide-in-from-top-1 ${
                            isCosmic
                              ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.25)]'
                              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          }`}
                        >
                          <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 stroke-[2.5]" />
                          <span>
                            {isKids
                              ? 'Chính xác rồi! Bé thông minh quá! ⭐'
                              : isCosmic
                              ? 'Correct telemetry locked on target! 🎯 Proceed to next sector.'
                              : 'Chính xác! Con làm rất tốt! 🎯 Bấm "Tiếp theo" để tiếp tục.'}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* ESSAY_UPLOAD INPUT */}
                {currentQ.type === 'ESSAY_UPLOAD' && (
                  <div className="space-y-2">
                    <textarea
                      rows={3}
                      aria-label={isCosmic ? 'Written solution' : 'Lời giải'}
                      placeholder={isCosmic ? "Write your solution and steps here..." : "Gõ lời giải từng bước tại đây..."}
                      value={currentAnswer.text_response || ''}
                      onChange={(e) => handleEssayText(currentQ.id, e.target.value)}
                      className={`w-full p-2.5 rounded-xl text-xs sm:text-sm focus:outline-none leading-relaxed font-mono resize-none transition ${
                        isCosmic
                          ? 'bg-slate-900 border border-cyan-500/40 text-white focus:border-cyan-400'
                          : 'bg-slate-50 border border-slate-300 text-slate-900 font-semibold focus:bg-white focus:border-indigo-500'
                      }`}
                    />
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{isCosmic ? "Tip: Include units and steps" : "Gợi ý: Gõ đơn vị và các bước"}</span>
                      <button
                        type="button"
                        onClick={() => handleAddSampleImage(currentQ.id, '/images/kids/princess_math.png')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center space-x-1 border transition ${
                          isCosmic
                            ? 'bg-cyan-950 text-cyan-300 border-cyan-500/40 hover:bg-cyan-900'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                        }`}
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{isCosmic ? "Attach Work" : "Đính kèm ảnh"}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Controls Deck */}
              <div
                className={`shrink-0 pt-3 mt-2 border-t flex items-center justify-between gap-2 ${
                  isCosmic ? 'border-cyan-500/20' : 'border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                  disabled={currentIndex === 0}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center space-x-1 transition disabled:opacity-30 disabled:cursor-not-allowed ${
                    isCosmic
                      ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                      : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">{isCosmic ? 'Previous' : 'Câu trước'}</span>
                </button>

                <div className={`text-center text-[11px] ${isCosmic ? 'text-slate-400' : 'text-slate-600'}`}>
                  <span>{isCosmic ? 'Solved: ' : 'Đã làm: '}</span>
                  <strong className={`font-bold ${isCosmic ? 'text-cyan-300' : 'text-indigo-600'}`}>{answeredCount}</strong>/{totalQuestions}
                </div>

                {currentIndex < totalQuestions - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center space-x-1.5 transition shadow-sm active:scale-95 ${
                      isCosmic
                        ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                    }`}
                  >
                    <span>{isCosmic ? 'Next Sector' : 'Tiếp theo'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={submitting}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center space-x-1.5 transition shadow-sm active:scale-95 disabled:opacity-50 ${
                      isCosmic
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.5)]'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                    }`}
                  >
                    <span>{submitting ? 'Đang nộp...' : (isCosmic ? 'Submit Telemetry' : 'Nộp bài thi')}</span>
                    <Send className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400">
            {isCosmic ? 'Loading orbital mission...' : 'Đang nạp câu hỏi...'}
          </div>
        )}
      </main>

      {/* 4. QUESTION DRAWER MODAL */}
      {showGridDrawer && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-150">
          <div
            className={`w-full max-w-lg rounded-t-3xl sm:rounded-3xl border p-5 sm:p-6 shadow-2xl max-h-[80vh] flex flex-col ${
              isCosmic
                ? 'bg-[#0A0E1A] border-cyan-500/40 text-white shadow-[0_0_35px_rgba(6,182,212,0.25)]'
                : 'bg-white border-slate-200 text-slate-900 shadow-2xl'
            }`}
          >
            <div className={`flex items-center justify-between border-b pb-3 mb-4 ${isCosmic ? 'border-slate-800' : 'border-slate-200'}`}>
              <div>
                <h3 className={`font-bold text-sm ${isCosmic ? 'text-cyan-300' : 'text-slate-900'}`}>
                  {isCosmic ? 'Cosmic Flight Question Roster' : 'Bảng Trạng Thái Câu Hỏi'}
                </h3>
                <p className={`text-xs mt-0.5 ${isCosmic ? 'text-slate-400' : 'text-slate-500'}`}>
                  {isCosmic
                    ? `Solved ${answeredCount} of ${totalQuestions} celestial problems`
                    : `Đã làm ${answeredCount} trên tổng số ${totalQuestions} câu hỏi`}
                </p>
              </div>
              <button
                onClick={() => setShowGridDrawer(false)}
                className={`p-1.5 rounded-lg transition ${
                  isCosmic
                    ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                    : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Grid of numbers grouped by sector */}
            <div className="overflow-y-auto p-1 flex-1 space-y-3.5 pr-1.5 scrollbar-thin">
              {(() => {
                const sections: { title: string; items: { q: any; index: number }[] }[] = [];
                questions.forEach((q: any, i: number) => {
                  const sName = q.question_payload?.sectionName || (isCosmic ? `Sector ${Math.floor(i / 5) + 1}` : `Phần ${Math.floor(i / 10) + 1}`);
                  let sec = sections.find((s) => s.title === sName);
                  if (!sec) {
                    sec = { title: sName, items: [] };
                    sections.push(sec);
                  }
                  sec.items.push({ q, index: i });
                });

                return sections.map((sec, secIdx) => (
                  <div key={secIdx} className={`space-y-1.5 p-2.5 rounded-2xl border ${isCosmic ? 'bg-slate-900/40 border-slate-800/80' : 'bg-slate-50 border-slate-200'}`}>
                    <div className={`text-[11px] font-bold tracking-wide flex items-center justify-between ${isCosmic ? 'text-cyan-300' : 'text-slate-800'}`}>
                      <span className="flex items-center space-x-1.5">
                        <span className={`w-2 h-2 rounded-full ${isCosmic ? 'bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'bg-indigo-600'}`} />
                        <span>{sec.title}</span>
                      </span>
                      <span className={`text-[10px] ${isCosmic ? 'text-slate-400' : 'text-slate-500'}`}>
                        {sec.items.filter(({ q }) => getQuestionStatus(q) !== 'UNANSWERED').length}/{sec.items.length}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {sec.items.map(({ q, index }) => (
                        <button
                          key={q.id || index}
                          type="button"
                          onClick={() => {
                            setCurrentIndex(index);
                            setShowGridDrawer(false);
                          }}
                          className={`h-10 rounded-xl text-xs font-bold transition flex items-center justify-center relative ${getQuestionButtonClass(
                            q,
                            index
                          )}`}
                        >
                          {index + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                ));
              })()}
            </div>

            <div className={`mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs ${isCosmic ? 'border-slate-800' : 'border-slate-200'}`}>
              <div className={`flex flex-wrap items-center gap-3 ${isCosmic ? 'text-slate-400' : 'text-slate-600'}`}>
                <div className="flex items-center space-x-1.5">
                  <span className={`w-3.5 h-3.5 rounded-md border-2 border-emerald-500 ${isCosmic ? 'bg-emerald-950/70' : 'bg-emerald-50'}`} />
                  <span className="text-emerald-600 font-bold">{isCosmic ? 'Correct' : 'Đúng'}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className={`w-3.5 h-3.5 rounded-md border-2 border-yellow-400 ${isCosmic ? 'bg-yellow-500/25' : 'bg-yellow-100'}`} />
                  <span className="text-yellow-400 font-bold">{isCosmic ? 'Corrected' : 'Đúng (sau khi sai)'}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className={`w-3.5 h-3.5 rounded-md border-2 border-rose-500 ${isCosmic ? 'bg-rose-950/70' : 'bg-rose-50'}`} />
                  <span className="text-rose-600 font-bold">{isCosmic ? 'Incorrect' : 'Sai'}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className={`w-3.5 h-3.5 rounded-md border-2 ${isCosmic ? 'bg-cyan-950/70 border-cyan-400' : 'bg-indigo-50 border-indigo-600'}`} />
                  <span className={isCosmic ? 'text-cyan-300 font-bold' : 'text-indigo-600 font-bold'}>
                    {isCosmic ? 'Answered' : 'Đã làm'}
                  </span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className={`w-3.5 h-3.5 rounded-md border ${isCosmic ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-white'}`} />
                  <span>{isCosmic ? 'Unanswered' : 'Chưa làm'}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowGridDrawer(false);
                    handleSubmit();
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition ${
                    isCosmic
                      ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black'
                      : isKids
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {isKids
                      ? `Nộp bài ngay (${answeredCount}/${totalQuestions})`
                      : isCosmic
                      ? `Transmit (${answeredCount}/${totalQuestions})`
                      : `Nộp bài ngay (${answeredCount}/${totalQuestions})`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowGridDrawer(false)}
                  className={`px-3 py-1.5 rounded-xl font-medium text-xs border transition ${
                    isCosmic
                      ? 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                  }`}
                >
                  {isCosmic ? 'Close' : 'Đóng'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return isCosmic ? <SpaceBackground fitViewport={true}>{content}</SpaceBackground> : content;
}
