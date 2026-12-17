import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  LogOut,
  Snowflake,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { getDifficultyById, getSubjectById } from '../data/subjects';
import type { AnswerRecord, DifficultyId, Question, SubjectId } from '../types/quiz';
import { calculateQuestionPoints, getStreakMultiplier } from '../utils/scoring';
import { playSoundEffect } from '../utils/sound';

interface ArenaViewProps {
  playerName: string;
  subject: SubjectId;
  difficulty: DifficultyId;
  questions: Question[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onFinishRound: (records: AnswerRecord[], finalScore: number, maxStreak: number) => void;
  onAbortRound: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export function ArenaView({
  playerName,
  subject,
  difficulty,
  questions,
  soundEnabled,
  onToggleSound,
  onFinishRound,
  onAbortRound,
}: ArenaViewProps) {
  const diffConfig = useMemo(() => getDifficultyById(difficulty), [difficulty]);
  const subjectMeta = useMemo(() => getSubjectById(subject), [subject]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [records, setRecords] = useState<AnswerRecord[]>([]);

  const [timeLeft, setTimeLeft] = useState<number>(diffConfig.secondsPerQuestion);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [lastPointsDelta, setLastPointsDelta] = useState<number>(0);
  const [lastSpeedBonus, setLastSpeedBonus] = useState<number>(0);

  // Tactical Lifelines (1 use per match each)
  const [fiftyFiftyUsed, setFiftyFiftyUsed] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [extraTimeUsed, setExtraTimeUsed] = useState(false);
  const [addedExtraSeconds, setAddedExtraSeconds] = useState(0);

  const [confirmExit, setConfirmExit] = useState(false);

  const lastTickSecondRef = useRef<number>(diffConfig.secondsPerQuestion);
  const questionStartTimeRef = useRef<number>(Date.now());

  const currentQuestion = questions[currentIndex];

  const handleLockAnswer = useCallback(
    (choiceIndex: number | null, isTimeout: boolean) => {
      if (isLocked || !currentQuestion) return;

      setIsLocked(true);
      setSelectedOption(choiceIndex);

      const isCorrect = choiceIndex !== null && choiceIndex === currentQuestion.correctIndex;
      const newStreak = isCorrect ? streak + 1 : 0;
      const newMaxStreak = Math.max(maxStreak, newStreak);

      const totalAllowed = diffConfig.secondsPerQuestion + addedExtraSeconds;
      const elapsed = Math.min(
        totalAllowed,
        Math.max(0.2, (Date.now() - questionStartTimeRef.current) / 1000)
      );

      const { pointsDelta, speedBonus, streakMultiplier } = calculateQuestionPoints(
        diffConfig,
        timeLeft,
        diffConfig.secondsPerQuestion,
        newStreak,
        isCorrect
      );

      const nextScore = Math.max(0, score + pointsDelta);
      setScore(nextScore);
      setStreak(newStreak);
      setMaxStreak(newMaxStreak);
      setLastPointsDelta(pointsDelta);
      setLastSpeedBonus(speedBonus);

      playSoundEffect(isCorrect ? 'correct' : 'wrong', soundEnabled);

      const record: AnswerRecord = {
        question: currentQuestion,
        selectedIndex: choiceIndex,
        isCorrect,
        isTimeout,
        timeSpentSeconds: Number(elapsed.toFixed(1)),
        pointsEarned: pointsDelta,
        speedBonus,
        streakMultiplier,
      };

      setRecords((prev) => [...prev, record]);
    },
    [
      isLocked,
      currentQuestion,
      streak,
      maxStreak,
      diffConfig,
      addedExtraSeconds,
      timeLeft,
      score,
      soundEnabled,
    ]
  );

  // High-precision countdown timer
  useEffect(() => {
    if (isLocked || !currentQuestion) return;

    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = Math.max(0, Number((prev - 0.1).toFixed(1)));
        const ceilSec = Math.ceil(next);
        if (ceilSec <= 3 && ceilSec > 0 && ceilSec !== lastTickSecondRef.current) {
          lastTickSecondRef.current = ceilSec;
          playSoundEffect('tick', soundEnabled);
        }
        if (next <= 0) {
          window.clearInterval(interval);
          handleLockAnswer(null, true);
          return 0;
        }
        return next;
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [isLocked, currentQuestion, soundEnabled, handleLockAnswer]);

  const handleNextQuestion = useCallback(() => {
    if (!isLocked) return;

    if (currentIndex + 1 >= questions.length) {
      playSoundEffect('victory', soundEnabled);
      onFinishRound(records, score, maxStreak);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setTimeLeft(diffConfig.secondsPerQuestion);
    setSelectedOption(null);
    setIsLocked(false);
    setLastPointsDelta(0);
    setLastSpeedBonus(0);
    setEliminatedOptions([]);
    setAddedExtraSeconds(0);
    lastTickSecondRef.current = diffConfig.secondsPerQuestion;
    questionStartTimeRef.current = Date.now();
  }, [
    isLocked,
    currentIndex,
    questions.length,
    soundEnabled,
    onFinishRound,
    records,
    score,
    maxStreak,
    diffConfig.secondsPerQuestion,
  ]);

  // Keyboard shortcuts (A/B/C/D or 1-4 to answer, Enter/Space for next)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();

      if (!isLocked) {
        const map: Record<string, number> = {
          '1': 0,
          a: 0,
          '2': 1,
          b: 1,
          '3': 2,
          c: 2,
          '4': 3,
          d: 3,
        };
        if (key in map) {
          const idx = map[key];
          if (!eliminatedOptions.includes(idx)) {
            e.preventDefault();
            handleLockAnswer(idx, false);
          }
        }
      } else if (key === 'enter' || key === ' ') {
        e.preventDefault();
        handleNextQuestion();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLocked, eliminatedOptions, handleLockAnswer, handleNextQuestion]);

  const handleUseFiftyFifty = () => {
    if (fiftyFiftyUsed || isLocked || !currentQuestion) return;
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== currentQuestion.correctIndex);
    const shuffled = wrongIndices.sort(() => Math.random() - 0.5);
    setEliminatedOptions(shuffled.slice(0, 2));
    setFiftyFiftyUsed(true);
    playSoundEffect('powerup', soundEnabled);
  };

  const handleUseExtraTime = () => {
    if (extraTimeUsed || isLocked) return;
    setTimeLeft((prev) => Number((prev + 5).toFixed(1)));
    setAddedExtraSeconds(5);
    setExtraTimeUsed(true);
    playSoundEffect('powerup', soundEnabled);
  };

  if (!currentQuestion) return null;

  const totalTimerMax = diffConfig.secondsPerQuestion + addedExtraSeconds;
  const timerPercent = Math.max(0, Math.min(100, (timeLeft / totalTimerMax) * 100));
  const ceilSeconds = Math.ceil(timeLeft);
  const currentMultiplier = getStreakMultiplier(streak);
  const questionSubjectMeta = getSubjectById(currentQuestion.subject);

  const timerColorClass =
    ceilSeconds <= 3
      ? 'text-rose-600'
      : ceilSeconds <= 6
        ? 'text-amber-600'
        : 'text-indigo-700';

  const timerBarColorClass =
    ceilSeconds <= 3
      ? 'bg-rose-600'
      : ceilSeconds <= 6
        ? 'bg-amber-500'
        : 'bg-indigo-600';

  const timerStateLabel =
    ceilSeconds <= 3 ? 'Sắp hết giờ' : ceilSeconds <= 6 ? 'Tăng tốc' : 'Còn thời gian';

  return (
    <div className="max-w-4xl mx-auto py-8 pb-16 space-y-6 animate-subtle-pop">
      {/* ARENA HUD HEADER */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="font-display font-bold text-slate-900">{subjectMeta.name}</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="font-medium text-indigo-700">{diffConfig.name}</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="text-slate-600">
            Thí sinh: <strong className="text-slate-900">{playerName || 'Khách'}</strong>
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Score & Streak */}
          <div className="flex items-center gap-4 pr-2 border-r border-slate-200">
            <div className="text-right">
              <p className="text-xs text-slate-500">Điểm số</p>
              <p className="font-mono tabular-nums font-bold text-lg text-slate-900 leading-tight">
                {score.toLocaleString('vi-VN')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">Chuỗi đúng</p>
              <p className="font-mono tabular-nums font-bold text-lg text-amber-600 leading-tight flex items-center justify-end gap-1">
                <Flame className="w-4 h-4" aria-hidden="true" />
                <span>{streak}</span>
                {currentMultiplier > 1 && (
                  <span className="text-xs text-indigo-700 ml-0.5">×{currentMultiplier}</span>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            className="w-10 h-10 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {!confirmExit ? (
            <button
              type="button"
              onClick={() => setConfirmExit(true)}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Thoát</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onAbortRound}
                className="h-10 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                Xác nhận thoát
              </button>
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                className="h-10 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </div>

      {/* PROGRESS & COUNTDOWN BAR */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <span className="font-mono tabular-nums font-bold text-slate-900">
              Câu {currentIndex + 1}/{questions.length}
            </span>
            {subject === 'tong-hop' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-indigo-700 font-semibold">{questionSubjectMeta.name}</span>
              </>
            )}
          </div>

          <div
            className={`flex items-center gap-2 font-mono tabular-nums font-bold text-base ${timerColorClass}`}
            aria-live="polite"
          >
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>{ceilSeconds}s</span>
            <span className="font-sans text-xs font-semibold">· {timerStateLabel}</span>
          </div>
        </div>

        {/* Countdown Progress Bar (transform scaleX for compositor-only animation) */}
        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full w-full origin-left transition-transform duration-100 ease-linear ${timerBarColorClass}`}
            style={{ transform: `scaleX(${timerPercent / 100})` }}
          />
        </div>

        {/* Question Stepper Dots (subtle indicator) */}
        <div className="flex items-center gap-1.5 pt-1">
          {questions.map((q, idx) => {
            const past = records[idx];
            let barClass = 'bg-slate-200';
            if (past) {
              barClass = past.isCorrect ? 'bg-emerald-500' : 'bg-rose-500';
            } else if (idx === currentIndex) {
              barClass = 'bg-indigo-600';
            }
            return (
              <div
                key={q.id}
                className={`h-1.5 flex-1 rounded-full transition-colors ${barClass}`}
              />
            );
          })}
        </div>
      </div>

      {/* MAIN QUESTION STAGE */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            {currentQuestion.prompt}
          </h2>
        </div>

        {/* Tactical Lifelines */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleUseFiftyFifty}
              disabled={fiftyFiftyUsed || isLocked}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 text-xs font-semibold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
              <span>50:50 {fiftyFiftyUsed ? '(Đã dùng)' : '(Loại 2 đáp án)'}</span>
            </button>

            <button
              type="button"
              onClick={handleUseExtraTime}
              disabled={extraTimeUsed || isLocked}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-300 text-xs font-semibold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <Snowflake className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
              <span>+5 giây {extraTimeUsed ? '(Đã dùng)' : '(Thêm thời gian)'}</span>
            </button>
          </div>

          <span className="hidden sm:inline text-xs text-slate-400">
            Phím tắt: A, B, C, D để chọn · Enter để tiếp tục
          </span>
        </div>

        {/* 4 ANSWER OPTIONS (A, B, C, D) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {currentQuestion.options.map((optionText, idx) => {
            const isEliminated = eliminatedOptions.includes(idx);
            const isSelected = selectedOption === idx;
            const isCorrectOption = idx === currentQuestion.correctIndex;

            let cardStyle =
              'bg-white border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/40 text-slate-900';
            let badgeStyle = 'bg-slate-100 text-slate-700';
            let statusText = '';

            if (isEliminated && !isLocked) {
              cardStyle = 'bg-slate-50 border-slate-100 text-slate-300 opacity-45 cursor-not-allowed';
              badgeStyle = 'bg-slate-100 text-slate-300';
            } else if (isLocked) {
              if (isCorrectOption) {
                cardStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950 ring-1 ring-emerald-600';
                badgeStyle = 'bg-emerald-600 text-white';
                statusText = 'Đáp án đúng';
              } else if (isSelected && !isCorrectOption) {
                cardStyle = 'bg-rose-50 border-rose-600 text-rose-950 ring-1 ring-rose-600';
                badgeStyle = 'bg-rose-600 text-white';
                statusText = 'Bạn đã chọn';
              } else {
                cardStyle = 'bg-slate-50/70 border-slate-200 text-slate-400';
                badgeStyle = 'bg-slate-100 text-slate-400';
              }
            }

            return (
              <button
                key={OPTION_LABELS[idx]}
                type="button"
                disabled={isLocked || isEliminated}
                onClick={() => handleLockAnswer(idx, false)}
                className={`min-h-[68px] p-4 rounded-xl border text-left transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${cardStyle}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-9 h-9 rounded-lg font-mono font-bold text-sm flex items-center justify-center shrink-0 transition-colors ${badgeStyle}`}
                  >
                    {OPTION_LABELS[idx]}
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-snug">
                    {optionText}
                  </span>
                </div>

                {isLocked && isCorrectOption && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{statusText}</span>
                  </span>
                )}
                {isLocked && isSelected && !isCorrectOption && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{statusText}</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* INSTANT FEEDBACK & EXPLANATION BANNER */}
        {isLocked && (
          <div className="pt-4 border-t border-slate-200 animate-subtle-pop space-y-4">
            <div
              className={`rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border ${
                selectedOption === currentQuestion.correctIndex
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50/80 border-rose-200 text-rose-950'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-display font-bold text-base">
                  {selectedOption === currentQuestion.correctIndex ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span>
                        Chính xác! +{lastPointsDelta.toLocaleString('vi-VN')} điểm
                      </span>
                      {lastSpeedBonus > 0 && (
                        <span className="text-xs font-sans font-semibold text-emerald-700">
                          (Gồm +{lastSpeedBonus}đ tốc độ)
                        </span>
                      )}
                    </>
                  ) : selectedOption === null ? (
                    <>
                      <Clock className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
                      <span>
                        Hết giờ!{' '}
                        {lastPointsDelta < 0 ? `${lastPointsDelta} điểm` : 'Không có điểm câu này'}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
                      <span>
                        Chưa chính xác{' '}
                        {lastPointsDelta < 0 ? `(${lastPointsDelta} điểm)` : ''}
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong>Giải thích:</strong> {currentQuestion.explanation}
                </p>
              </div>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                <span>
                  {currentIndex + 1 >= questions.length ? 'Xem kết quả' : 'Câu tiếp theo'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
