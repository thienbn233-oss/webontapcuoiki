import { useMemo, useState } from 'react';
import { Award, Medal, Play, Trash2, Trophy } from 'lucide-react';
import { DIFFICULTIES, SUBJECTS, getDifficultyById, getSubjectById } from '../data/subjects';
import type { DifficultyId, LeaderboardEntry, SubjectId } from '../types/quiz';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  onClearLeaderboard: () => void;
  onStartChallenge: () => void;
}

export function LeaderboardView({
  entries,
  onClearLeaderboard,
  onStartChallenge,
}: LeaderboardViewProps) {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | DifficultyId>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchSubj = subjectFilter === 'all' || entry.subject === subjectFilter;
      const matchDiff = difficultyFilter === 'all' || entry.difficulty === difficultyFilter;
      return matchSubj && matchDiff;
    });
  }, [entries, subjectFilter, difficultyFilter]);

  const stats = useMemo(() => {
    if (entries.length === 0) {
      return { total: 0, bestScore: 0, avgAccuracy: 0, bestStreak: 0 };
    }
    const bestScore = Math.max(...entries.map((e) => e.score));
    const bestStreak = Math.max(...entries.map((e) => e.maxStreak));
    const avgAccuracy = Math.round(
      entries.reduce((sum, e) => sum + e.accuracyPercent, 0) / entries.length
    );
    return { total: entries.length, bestScore, avgAccuracy, bestStreak };
  }, [entries]);

  const topThree = filteredEntries.slice(0, 3);

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  return (
    <div className="py-8 pb-16 space-y-8 animate-subtle-pop">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-indigo-700">Lưu trữ cục bộ trên thiết bị</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
            Bảng xếp hạng
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {entries.length > 0 && !confirmClear && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-rose-300 hover:bg-rose-50 text-slate-700 hover:text-rose-700 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Xóa lịch sử</span>
            </button>
          )}
          {confirmClear && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClearLeaderboard();
                  setConfirmClear(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                Xác nhận xóa hết
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                Hủy
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onStartChallenge}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>Thi lượt mới</span>
          </button>
        </div>
      </div>

      {/* SUMMARY STATS STRIP */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Tổng lượt đã thi</p>
          <p className="font-mono tabular-nums text-2xl font-bold text-slate-900 mt-1">
            {stats.total}
          </p>
        </div>
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Điểm cao nhất</p>
          <p className="font-mono tabular-nums text-2xl font-bold text-amber-600 mt-1">
            {stats.bestScore.toLocaleString('vi-VN')}
          </p>
        </div>
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Độ chính xác TB</p>
          <p className="font-mono tabular-nums text-2xl font-bold text-emerald-700 mt-1">
            {stats.avgAccuracy}%
          </p>
        </div>
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Chuỗi đúng kỷ lục</p>
          <p className="font-mono tabular-nums text-2xl font-bold text-indigo-700 mt-1">
            {stats.bestStreak} câu
          </p>
        </div>
      </div>

      {/* FILTERS */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                subjectFilter === 'all'
                  ? 'bg-indigo-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Tất cả môn
            </button>
            {SUBJECTS.map((subj) => (
              <button
                key={subj.id}
                type="button"
                onClick={() => setSubjectFilter(subj.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  subjectFilter === subj.id
                    ? 'bg-indigo-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {subj.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setDifficultyFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                difficultyFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Mọi cấp độ
            </button>
            {DIFFICULTIES.map((diff) => (
              <button
                key={diff.id}
                type="button"
                onClick={() => setDifficultyFilter(diff.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  difficultyFilter === diff.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {diff.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* EMPTY STATE OR PODIUM + TABLE */}
      {filteredEntries.length === 0 ? (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center mx-auto">
            <Trophy className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {entries.length === 0
                ? 'Chưa có kỷ lục nào trên thiết bị'
                : 'Không có kết quả khớp bộ lọc'}
            </h2>
            <p className="text-sm text-slate-600">
              {entries.length === 0
                ? 'Hãy hoàn thành lượt thi trắc nghiệm đầu tiên để ghi danh lên bảng xếp hạng cục bộ.'
                : 'Thử chọn bộ lọc môn học hoặc mức độ khác để xem lịch sử điểm.'}
            </p>
          </div>
          {entries.length === 0 && (
            <button
              type="button"
              onClick={onStartChallenge}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-semibold cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Bắt đầu lượt thi đầu tiên</span>
            </button>
          )}
        </div>
      ) : (
        <>
          {/* TOP 3 PODIUM */}
          {topThree.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topThree.map((entry, idx) => {
                const subj = getSubjectById(entry.subject);
                const diff = getDifficultyById(entry.difficulty);
                const isFirst = idx === 0;
                return (
                  <div
                    key={entry.id}
                    className={`rounded-2xl p-6 border flex flex-col justify-between ${
                      isFirst
                        ? 'bg-[#14193B] text-white border-[#14193B]'
                        : 'bg-white text-slate-900 border-slate-200/90'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-sm ${
                            isFirst
                              ? 'bg-amber-400 text-slate-950'
                              : idx === 1
                                ? 'bg-slate-200 text-slate-800'
                                : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          #{idx + 1}
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-base truncate max-w-[160px]">
                            {entry.playerName}
                          </h3>
                          <p
                            className={`text-xs ${
                              isFirst ? 'text-indigo-200' : 'text-slate-500'
                            }`}
                          >
                            {subj.name} · {diff.name}
                          </p>
                        </div>
                      </div>
                      {isFirst ? (
                        <Award className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
                      ) : (
                        <Medal className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-current/10 flex items-baseline justify-between">
                      <span
                        className={`font-mono tabular-nums text-2xl font-bold ${
                          isFirst ? 'text-amber-300' : 'text-indigo-700'
                        }`}
                      >
                        {entry.score.toLocaleString('vi-VN')}đ
                      </span>
                      <span
                        className={`font-mono tabular-nums text-xs ${
                          isFirst ? 'text-indigo-200' : 'text-slate-500'
                        }`}
                      >
                        {entry.correctCount}/{entry.totalQuestions} ({entry.accuracyPercent}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* FULL RANKINGS TABLE */}
          <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-5">Hạng</th>
                    <th className="py-3.5 px-4">Thí sinh</th>
                    <th className="py-3.5 px-4">Môn học</th>
                    <th className="py-3.5 px-4">Cấp độ</th>
                    <th className="py-3.5 px-4 text-right">Điểm số</th>
                    <th className="py-3.5 px-4 text-right">Chính xác</th>
                    <th className="py-3.5 px-4 text-right">Chuỗi</th>
                    <th className="py-3.5 px-5 text-right">Thời gian</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 text-sm">
                  {filteredEntries.map((entry, idx) => {
                    const subj = getSubjectById(entry.subject);
                    const diff = getDifficultyById(entry.difficulty);
                    return (
                      <tr key={entry.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-5 font-mono tabular-nums font-bold text-slate-700">
                          #{idx + 1}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-900">
                          {entry.playerName}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">{subj.name}</td>
                        <td className="py-3.5 px-4 text-slate-600">{diff.name}</td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums font-bold text-indigo-700">
                          {entry.score.toLocaleString('vi-VN')}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                          {entry.correctCount}/{entry.totalQuestions} ({entry.accuracyPercent}%)
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                          {entry.maxStreak}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono tabular-nums text-xs text-slate-500">
                          {formatDate(entry.createdAt)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
