'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Layers,
  RotateCw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { FormattedContent } from '@/components/KatexMath';

interface ExerciseFlashcardDeckProps {
  questions: any[];
  initialIndex?: number;
  onSyncIndex?: (idx: number) => void;
  onBackToQuiz: () => void;
}

interface NormalizedCard {
  id: string;
  originalIndex: number;
  section: string;
  prompt: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  correctOptionText: string;
  explanation: string;
}

export function ExerciseFlashcardDeck({
  questions,
  initialIndex = 0,
  onSyncIndex,
  onBackToQuiz,
}: ExerciseFlashcardDeckProps) {
  const allCards = useMemo<NormalizedCard[]>(() => {
    return (questions || []).map((q, idx) => {
      const qp = q?.question_payload || {};
      const gkp = q?.grading_key_payload || {};
      const prompt = (qp.content_markdown || qp.prompt_markdown || '').toString().trim();
      const options: { id: string; text: string }[] = Array.isArray(qp.options) ? qp.options : [];
      const correctOptionId = (gkp.correct_option_id || qp.correct_option_id || '')
        .toString()
        .trim()
        .toUpperCase();

      const matchedOpt = options.find(
        (o) => (o.id || '').toString().trim().toUpperCase() === correctOptionId
      );

      let correctOptionText = '';
      if (matchedOpt) {
        correctOptionText = matchedOpt.text;
      } else {
        const acceptable =
          gkp.acceptable_answers ||
          gkp.accepted_answers ||
          qp.acceptable_answers ||
          [];
        if (Array.isArray(acceptable) && acceptable.length > 0) {
          correctOptionText = acceptable.join(' / ');
        } else if (correctOptionId) {
          correctOptionText = `Đáp án ${correctOptionId}`;
        } else {
          correctOptionText = 'Chưa có đáp án mẫu';
        }
      }

      const explanation = (
        gkp.explanation_markdown ||
        gkp.explanation ||
        qp.explanation_markdown ||
        qp.explanation ||
        ''
      )
        .toString()
        .trim();

      const section = (
        qp.sectionName ||
        qp.section_name ||
        qp.part ||
        `Phần ${Math.floor(idx / 10) + 1}`
      ).toString();

      return {
        id: q.id || `q-${idx}`,
        originalIndex: idx,
        section,
        prompt,
        options,
        correctOptionId,
        correctOptionText,
        explanation,
      };
    });
  }, [questions]);

  const sections = useMemo(() => {
    const map = new Map<string, number>();
    allCards.forEach((c) => map.set(c.section, (map.get(c.section) || 0) + 1));
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [allCards]);

  const [selectedSection, setSelectedSection] = useState<string>('ALL');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [showOptionsOnFront, setShowOptionsOnFront] = useState(false);
  const [masteredIds, setMasteredIds] = useState<Record<string, boolean>>({});
  const [order, setOrder] = useState<number[]>(() => allCards.map((_, i) => i));
  const [deckPos, setDeckPos] = useState<number>(Math.min(initialIndex, Math.max(0, allCards.length - 1)));
  const [flipped, setFlipped] = useState(false);

  // Build visible deck based on section & mastered filter
  const visibleCards = useMemo(() => {
    return order
      .map((i) => allCards[i])
      .filter((c) => {
        if (!c) return false;
        if (selectedSection !== 'ALL' && c.section !== selectedSection) return false;
        if (onlyUnmastered && masteredIds[c.id]) return false;
        return true;
      });
  }, [order, allCards, selectedSection, onlyUnmastered, masteredIds]);

  const safePos = visibleCards.length > 0 ? Math.min(deckPos, visibleCards.length - 1) : 0;
  const currentCard = visibleCards[safePos] || null;

  useEffect(() => {
    setFlipped(false);
    if (currentCard && onSyncIndex) {
      onSyncIndex(currentCard.originalIndex);
    }
  }, [safePos, currentCard?.id]);

  // Keyboard shortcuts: Space to flip, Left/Right to navigate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight' && visibleCards.length > 0) {
        e.preventDefault();
        setDeckPos((p) => (p + 1) % visibleCards.length);
      } else if (e.key === 'ArrowLeft' && visibleCards.length > 0) {
        e.preventDefault();
        setDeckPos((p) => (p - 1 + visibleCards.length) % visibleCards.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visibleCards.length]);

  const masteredCount = Object.values(masteredIds).filter(Boolean).length;
  const masteredPercent = allCards.length > 0 ? Math.round((masteredCount / allCards.length) * 100) : 0;

  const handleShuffle = () => {
    setOrder((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
    setDeckPos(0);
    setFlipped(false);
  };

  const toggleMastered = (id: string, markKnown: boolean) => {
    setMasteredIds((prev) => ({ ...prev, [id]: markKnown }));
    if (visibleCards.length > 1) {
      setDeckPos((p) => (p + 1) % visibleCards.length);
    }
    setFlipped(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Top Toolbar */}
      <div className="rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-300 text-teal-800 text-xs font-extrabold">
              <Layers className="w-3.5 h-3.5" />
              Chế độ Flashcard ({allCards.length} câu)
            </span>
            <span className="text-xs font-bold text-slate-600 tabular-nums">
              Đã thuộc: <strong className="text-emerald-700">{masteredCount}/{allCards.length}</strong> ({masteredPercent}%)
            </span>
          </div>

          <button
            type="button"
            onClick={onBackToQuiz}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
          >
            <span>📝 Quay lại Làm bài</span>
          </button>
        </div>

        {/* Controls Row */}
        <div className="flex flex-wrap items-center gap-2">
          {sections.length > 1 && (
            <select
              aria-label="Lọc theo bài"
              value={selectedSection}
              onChange={(e) => {
                setSelectedSection(e.target.value);
                setDeckPos(0);
                setFlipped(false);
              }}
              className="flex-1 min-w-[160px] min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-bold focus:outline-none focus:border-teal-600"
            >
              <option value="ALL">Tất cả ({allCards.length} thẻ)</option>
              {sections.map((s) => (
                <option key={s.name} value={s.name}>
                  {s.name} ({s.count})
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={() => setShowOptionsOnFront((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl border text-xs font-bold transition ${
              showOptionsOnFront
                ? 'bg-blue-50 border-blue-300 text-blue-800'
                : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {showOptionsOnFront ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{showOptionsOnFront ? 'Đang hiện A/B/C/D' : 'Ẩn A/B/C/D'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setOnlyUnmastered((v) => !v);
              setDeckPos(0);
              setFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl border text-xs font-bold transition ${
              onlyUnmastered
                ? 'bg-amber-50 border-amber-400 text-amber-900'
                : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chưa thuộc</span>
          </button>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-xl bg-slate-50 border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-bold transition"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Trộn thẻ</span>
          </button>
        </div>
      </div>

      {/* Flashcard Stage */}
      {currentCard ? (
        <>
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 px-1">
            <span>
              Thẻ <strong className="text-slate-900">{safePos + 1} / {visibleCards.length}</strong> · Câu #{currentCard.originalIndex + 1}
            </span>
            <span className="truncate max-w-[60%] text-teal-800">{currentCard.section}</span>
          </div>

          <div style={{ perspective: '1200px' }} className="w-full">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setFlipped((f) => !f);
              }}
              aria-label="Chạm để lật thẻ flashcard"
              style={{
                transformStyle: 'preserve-3d',
                transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                transition: 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative w-full min-h-[320px] sm:min-h-[360px] cursor-pointer select-none"
            >
              {/* FRONT FACE: PURE QUESTION */}
              <div
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                className="absolute inset-0 rounded-3xl border-2 border-slate-300 hover:border-blue-400 bg-white p-5 sm:p-8 shadow-md flex flex-col justify-between overflow-y-auto"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-blue-100 text-blue-800">
                    ❓ CÂU HỎI
                  </span>
                  {masteredIds[currentCard.id] && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Đã thuộc
                    </span>
                  )}
                </div>

                <div className="py-6 flex-1 flex flex-col justify-center items-center text-center">
                  <div className="text-lg sm:text-xl font-extrabold text-slate-900 leading-relaxed max-w-2xl">
                    <FormattedContent variant="light" text={currentCard.prompt} />
                  </div>

                  {showOptionsOnFront && currentCard.options.length > 0 && (
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 pt-5 text-left">
                      {currentCard.options.map((opt) => (
                        <div
                          key={opt.id}
                          className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 font-medium flex items-start gap-2"
                        >
                          <span className="font-extrabold text-blue-700 shrink-0">{opt.id}.</span>
                          <span className="min-w-0">
                            <FormattedContent variant="light" text={opt.text} />
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-center gap-2 text-xs text-slate-500 font-semibold">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Chạm vào thẻ để lật xem đáp án</span>
                </div>
              </div>

              {/* BACK FACE: INSTANT ANSWER & TIP */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="absolute inset-0 rounded-3xl border-2 border-teal-500 bg-gradient-to-b from-teal-50 via-white to-white p-5 sm:p-8 shadow-md flex flex-col justify-between overflow-y-auto"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-teal-200/80">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-teal-600 text-white">
                    ✅ ĐÁP ÁN
                  </span>
                  {currentCard.correctOptionId && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold">
                      Chọn {currentCard.correctOptionId}
                    </span>
                  )}
                </div>

                <div className="py-5 flex-1 flex flex-col justify-center items-center text-center space-y-4">
                  <div className="w-full p-4 sm:p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-400">
                    <div className="text-lg sm:text-2xl font-extrabold text-emerald-950 leading-snug">
                      <FormattedContent variant="light" text={currentCard.correctOptionText} />
                    </div>
                  </div>

                  {currentCard.explanation && (
                    <div className="w-full p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs sm:text-sm text-amber-950 leading-relaxed text-left">
                      <div className="font-extrabold text-amber-800 text-[11px] uppercase tracking-wider mb-1">
                        💡 Mẹo học hiểu / Giải thích
                      </div>
                      <FormattedContent variant="light" text={currentCard.explanation} />
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-teal-200/80 flex items-center justify-center gap-2 text-xs text-teal-700 font-semibold">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Chạm vào thẻ để lật lại câu hỏi</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Bar: Prev / Mastered / Next */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={() => setDeckPos((p) => (p - 1 + visibleCards.length) % visibleCards.length)}
              className="min-h-[46px] px-4 rounded-2xl bg-white border-2 border-slate-300 hover:border-slate-400 text-slate-900 font-bold text-sm inline-flex items-center justify-center gap-1.5 shadow-xs transition active:scale-[0.98]"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Thẻ trước</span>
            </button>

            <button
              type="button"
              onClick={() => toggleMastered(currentCard.id, false)}
              className="min-h-[46px] px-4 rounded-2xl bg-amber-50 border-2 border-amber-300 hover:bg-amber-100 text-amber-900 font-bold text-sm inline-flex items-center justify-center gap-1.5 shadow-xs transition active:scale-[0.98]"
            >
              <span>🔁 Ôn lại</span>
            </button>

            <button
              type="button"
              onClick={() => toggleMastered(currentCard.id, true)}
              className="min-h-[46px] px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm inline-flex items-center justify-center gap-1.5 shadow-xs transition active:scale-[0.98]"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Đã thuộc</span>
            </button>

            <button
              type="button"
              onClick={() => setDeckPos((p) => (p + 1) % visibleCards.length)}
              className="min-h-[46px] px-4 rounded-2xl bg-blue-700 hover:bg-blue-600 text-white font-bold text-sm inline-flex items-center justify-center gap-1.5 shadow-xs transition active:scale-[0.98]"
            >
              <span>Thẻ tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </>
      ) : (
        <div className="rounded-3xl bg-white border-2 border-emerald-300 p-8 text-center space-y-3 shadow-sm">
          <div className="text-3xl">🎉</div>
          <h3 className="text-lg font-extrabold text-slate-900">
            Bạn đã thuộc hết tất cả thẻ trong mục này!
          </h3>
          <button
            type="button"
            onClick={() => {
              setOnlyUnmastered(false);
              setSelectedSection('ALL');
              setDeckPos(0);
            }}
            className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-bold"
          >
            Xem lại toàn bộ {allCards.length} thẻ
          </button>
        </div>
      )}
    </div>
  );
}
