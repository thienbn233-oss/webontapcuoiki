import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Home,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { getDifficultyById, getSubjectById } from '../data/subjects';
import type { AnswerRecord, DifficultyId, SubjectId } from '../types/quiz';

interface RoundSummaryViewProps {
  playerName: string;
  subject: SubjectId;
  difficulty: DifficultyId;
  score: number;
  maxStreak: number;
  records: AnswerRecord[];
  rankOnDevice: number | null;
  onPlayAgain: () => void;
  onGoHome: () => void;
  onViewLeaderboard: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function RoundSummaryView({
  playerName,
  subject,
  difficulty,
  score,
  maxStreak,
  records,
  rankOnDevice,
  onPlayAgain,
  onGoHome,
  onViewLeaderboard,
}: RoundSummaryViewProps) {
  const [showReview, setShowReview] = useState(true);

  const subjectMeta = getSubjectById(subject);
  const diffConfig = getDifficultyById(difficulty);
  const totalQuestions = records.length;
  const correctCount = records.filter((r) => r.isCorrect).length;
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const avgTime =
    totalQuestions > 0
      ? Number(
          (records.reduce((sum, r) => sum + r.timeSpentSeconds, 0) / totalQuestions).toFixed(1)
        )
      : 0;

  let performanceTitle = 'Hoàn thành thử thách!';
  if (accuracy >= 90) {
    performanceTitle = 'Xuất sắc! Phong độ đỉnh cao';
  } else if (accuracy >= 70) {
    performanceTitle = 'Ấn tượng! Kết quả rất tốt';
  } else if (accuracy >= 50) {
    performanceTitle = 'Nỗ lực đáng khen!';
  }

  return (
    <div className="max-w-4xl mx-auto py-8 pb-16 space-y-6 animate-subtle-pop">
      {/* HERO RESULT PANEL */}
      <div className="rounded-2xl bg-[#14193B] text-white p-7 sm:p-9 shadow-lg shadow-indigo-950/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-indigo-200">
              <span>{subjectMeta.name}</span>
              <span aria-hidden="true">·</span>
              <span>{diffConfig.name}</span>
              <span aria-hidden="true">·</span>
              <span>Thí sinh: {playerName || 'Khách'}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {performanceTitle}
            </h1>

            {rankOnDevice !== null && (
              <p className="text-sm text-amber-300 font-medium flex items-center gap-2 pt-1">
                <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {rankOnDevice === 1
                    ? 'Kỷ lục mới #1 trên thiết bị của bạn!'
                    : `Xếp hạng #${rankOnDevice} trên bảng xếp hạng thiết bị`}
                </span>
              </p>
            )}
          </div>

          <div className="md:text-right shrink-0">
            <p className="text-xs font-medium text-indigo-200">Tổng điểm đạt được</p>
            <p className="font-mono tabular-nums text-4xl sm:text-5xl font-bold text-amber-400 mt-1">
              {score.toLocaleString('vi-VN')}
            </p>
          </div>
        </div>

        {/* 4 SUMMARY METRICS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10">
          <div>
            <p className="text-xs text-indigo-200">Số câu đúng</p>
            <p className="font-mono tabular-nums text-xl font-bold text-white mt-0.5">
              {correctCount}/{totalQuestions}
            </p>
          </div>
          <div>
            <p className="text-xs text-indigo-200">Độ chính xác</p>
            <p className="font-mono tabular-nums text-xl font-bold text-emerald-300 mt-0.5">
              {accuracy}%
            </p>
          </div>
          <div>
            <p className="text-xs text-indigo-200">Chuỗi đúng dài nhất</p>
            <p className="font-mono tabular-nums text-xl font-bold text-amber-300 mt-0.5">
              {maxStreak} câu
            </p>
          </div>
          <div>
            <p className="text-xs text-indigo-200">Tốc độ trung bình</p>
            <p className="font-mono tabular-nums text-xl font-bold text-sky-300 mt-0.5">
              {avgTime}s/câu
            </p>
          </div>
        </div>
      </div>

      {/* ACTION BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Chơi lại lượt mới</span>
          </button>

          <button
            type="button"
            onClick={onViewLeaderboard}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          >
            <Trophy className="w-4 h-4 text-amber-600" aria-hidden="true" />
            <span>Xem bảng xếp hạng</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>Về trang chủ</span>
        </button>
      </div>

      {/* QUESTION-BY-QUESTION REVIEW */}
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowReview((prev) => !prev)}
          className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Ôn tập đáp án & giải thích chi tiết
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Xem lại từng câu hỏi vừa thi để ghi nhớ kiến thức
            </p>
          </div>
          {showReview ? (
            <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
          )}
        </button>

        {showReview && (
          <div className="divide-y divide-slate-200/80 border-t border-slate-200/80">
            {records.map((rec, index) => {
              const correctText = rec.question.options[rec.question.correctIndex];
              const selectedText =
                rec.selectedIndex !== null ? rec.question.options[rec.selectedIndex] : null;
              return (
                <div key={rec.question.id} className="p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 font-semibold">
                      {rec.isCorrect ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Câu {index + 1} · Chính xác</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-rose-700">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>
                            Câu {index + 1} · {rec.isTimeout ? 'Hết giờ' : 'Chưa đúng'}
                          </span>
                        </span>
                      )}
                    </div>

                    <span className="font-mono tabular-nums text-slate-500">
                      {rec.timeSpentSeconds}s ·{' '}
                      <strong
                        className={rec.pointsEarned >= 0 ? 'text-slate-900' : 'text-rose-600'}
                      >
                        {rec.pointsEarned >= 0 ? `+${rec.pointsEarned}đ` : `${rec.pointsEarned}đ`}
                      </strong>
                    </span>
                  </div>

                  <p className="font-semibold text-slate-900 text-sm sm:text-base">
                    {rec.question.prompt}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 text-xs sm:text-sm">
                    <span className="text-emerald-700">
                      Đáp án đúng:{' '}
                      <strong>
                        {OPTION_LETTERS[rec.question.correctIndex]}. {correctText}
                      </strong>
                    </span>
                    {!rec.isCorrect && selectedText !== null && rec.selectedIndex !== null && (
                      <span className="text-rose-700">
                        Bạn chọn:{' '}
                        <strong>
                          {OPTION_LETTERS[rec.selectedIndex]}. {selectedText}
                        </strong>
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {rec.question.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
