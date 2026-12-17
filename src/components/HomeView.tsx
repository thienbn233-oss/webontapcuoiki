import { ArrowRight, Award, BookOpen, Clock, Layers, Play, Trophy } from 'lucide-react';
import { DIFFICULTIES, SUBJECTS, getDifficultyById, getSubjectById } from '../data/subjects';
import { getQuestionCountBySubject } from '../data/questions';
import type { DifficultyId, LeaderboardEntry, SubjectId } from '../types/quiz';
import { SubjectIcon } from './SubjectIcon';

interface HomeViewProps {
  playerName: string;
  onPlayerNameChange: (name: string) => void;
  selectedSubject: SubjectId;
  onSelectSubject: (subject: SubjectId) => void;
  selectedDifficulty: DifficultyId;
  onSelectDifficulty: (difficulty: DifficultyId) => void;
  onStartGame: (subject?: SubjectId, difficulty?: DifficultyId) => void;
  onOpenLeaderboard: () => void;
  leaderboard: LeaderboardEntry[];
}

export function HomeView({
  playerName,
  onPlayerNameChange,
  selectedSubject,
  onSelectSubject,
  selectedDifficulty,
  onSelectDifficulty,
  onStartGame,
  onOpenLeaderboard,
  leaderboard,
}: HomeViewProps) {
  const activeSubject = getSubjectById(selectedSubject);
  const activeDifficulty = getDifficultyById(selectedDifficulty);

  const coreSubjects = SUBJECTS.filter((s) => s.id !== 'tong-hop');
  const mixedSubject = SUBJECTS.find((s) => s.id === 'tong-hop')!;

  const bestScore = leaderboard.length > 0 ? leaderboard[0].score : 0;
  const totalMatches = leaderboard.length;

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION */}
      <section id="hero-section" className="pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-indigo-700">
                <span>Đấu trường kiến thức</span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-slate-600">6 môn học chuẩn</span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-slate-600">Bảng xếp hạng trên thiết bị</span>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-slate-900 leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.45rem)',
                  textWrap: 'balance',
                }}
              >
                Thử thách trắc nghiệm theo môn học qua từng giây đếm ngược.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Chọn môn học yêu thích, điều chỉnh mức độ thử thách từ Cơ bản đến Siêu thử thách và ghi tên mình lên bảng xếp hạng ngay trên thiết bị với hệ thống tính điểm thưởng tốc độ và chuỗi trả lời đúng.
              </p>
            </div>

            {/* Player Identity & Primary Launch Controls */}
            <div className="mt-8 pt-6 border-t border-slate-200/80 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                <div className="flex-1 max-w-sm">
                  <label
                    htmlFor="player-name-input"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Tên thí sinh tham gia
                  </label>
                  <input
                    id="player-name-input"
                    type="text"
                    maxLength={28}
                    value={playerName}
                    onChange={(e) => onPlayerNameChange(e.target.value)}
                    placeholder="Nhập tên của bạn (VD: Minh Anh)"
                    className="w-full h-12 px-4 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-shadow"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onStartGame()}
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl bg-indigo-700 hover:bg-indigo-800 active:scale-[0.99] text-white font-semibold text-sm transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Bắt đầu thi ngay</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenLeaderboard}
                  className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                >
                  <Trophy className="w-4 h-4 text-amber-600" aria-hidden="true" />
                  <span>Bảng xếp hạng</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500">
                <span>Đang chọn:</span>
                <span className="font-semibold text-slate-800">{activeSubject.name}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-indigo-700">{activeDifficulty.name}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {activeDifficulty.questionCount} câu / {activeDifficulty.secondsPerQuestion}s mỗi câu
                </span>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Royal Indigo Arena Stage Console */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl bg-[#14193B] text-white p-7 sm:p-8 flex flex-col justify-between shadow-lg shadow-indigo-950/15 relative overflow-hidden">
              {/* Subtle geometric radial light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl"
              />

              {/* Console Header */}
              <div className="relative flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-medium text-indigo-200 tracking-wide">
                    Bảng điều khiển đấu trường
                  </p>
                  <h2 className="font-display text-xl font-bold text-white mt-0.5">
                    {activeSubject.name}
                  </h2>
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-400 shrink-0">
                  <Trophy className="w-6 h-6" aria-hidden="true" />
                </div>
              </div>

              {/* Custom SVG Arena Trophy & A/B/C/D Graphic */}
              <div className="relative my-6 flex flex-col items-center">
                <svg
                  viewBox="0 0 280 124"
                  className="w-full max-w-[280px] h-auto"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="cupGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FDE047" />
                      <stop offset="55%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#B45309" />
                    </linearGradient>
                    <linearGradient id="consolePlate" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#E0E7FF" />
                      <stop offset="100%" stopColor="#C7D2FE" />
                    </linearGradient>
                  </defs>

                  {/* Laurel branches */}
                  <g fill="#FBBF24" opacity="0.9">
                    <ellipse cx="64" cy="56" rx="8" ry="4" transform="rotate(-35 64 56)" />
                    <ellipse cx="56" cy="44" rx="8" ry="4" transform="rotate(-25 56 44)" />
                    <ellipse cx="54" cy="30" rx="8" ry="4" transform="rotate(-12 54 30)" />
                    <ellipse cx="74" cy="64" rx="8" ry="4" transform="rotate(-48 74 64)" />

                    <ellipse cx="216" cy="56" rx="8" ry="4" transform="rotate(35 216 56)" />
                    <ellipse cx="224" cy="44" rx="8" ry="4" transform="rotate(25 224 44)" />
                    <ellipse cx="226" cy="30" rx="8" ry="4" transform="rotate(12 226 30)" />
                    <ellipse cx="206" cy="64" rx="8" ry="4" transform="rotate(48 206 64)" />
                  </g>

                  {/* Trophy cup */}
                  <path
                    d="M116 20 H164 V44 C164 59 153 68 140 68 C127 68 116 59 116 44 Z"
                    fill="url(#cupGold)"
                  />
                  <path
                    d="M116 25 H103 C100 25 99 38 106 43 C110 46 116 46 116 46"
                    fill="none"
                    stroke="#FBBF24"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M164 25 H177 C180 25 181 38 174 43 C170 46 164 46 164 46"
                    fill="none"
                    stroke="#FBBF24"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <rect x="135" y="67" width="10" height="10" fill="#D97706" />
                  <rect x="122" y="76" width="36" height="6" rx="3" fill="#F59E0B" />
                  <polygon
                    points="140,29 143.5,36 151,37 145.5,42 147,49.5 140,46 133,49.5 134.5,42 129,37 136.5,36"
                    fill="#FEF9C3"
                  />

                  {/* A B C D console base */}
                  <path d="M52 84 L228 84 L244 120 L36 120 Z" fill="url(#consolePlate)" />
                  <rect x="54" y="88" width="80" height="13" rx="5" fill="#1E3A8A" />
                  <rect x="146" y="88" width="80" height="13" rx="5" fill="#1E3A8A" />
                  <rect x="46" y="104" width="88" height="13" rx="5" fill="#1E3A8A" />
                  <rect x="146" y="104" width="88" height="13" rx="5" fill="#1E3A8A" />
                  <text x="94" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                    A
                  </text>
                  <text x="186" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                    B
                  </text>
                  <text x="90" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                    C
                  </text>
                  <text x="190" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                    D
                  </text>
                </svg>
              </div>

              {/* Live Selected Match Summary Metrics */}
              <div className="relative grid grid-cols-3 gap-3 pt-5 border-t border-white/10">
                <div>
                  <p className="text-xs text-indigo-200">Cấp độ</p>
                  <p className="font-semibold text-sm text-white mt-0.5 truncate">
                    {activeDifficulty.name}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-indigo-200">Đếm ngược</p>
                  <p className="font-mono tabular-nums font-semibold text-sm text-amber-300 mt-0.5">
                    {activeDifficulty.secondsPerQuestion} giây/câu
                  </p>
                </div>
                <div>
                  <p className="text-xs text-indigo-200">Điểm gốc</p>
                  <p className="font-mono tabular-nums font-semibold text-sm text-emerald-300 mt-0.5">
                    +{activeDifficulty.basePoints}đ
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-COLUMN ARENA PILLARS STRIP */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-3">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-slate-900 text-base">
              Trắc nghiệm theo môn
            </h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              180 câu hỏi chọn lọc cho 6 môn học kèm lời giải thích sau mỗi lượt trả lời.
            </p>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5">
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center mb-3">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-slate-900 text-base">
              Đếm ngược & tính điểm
            </h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Đồng hồ trực quan từng giây, cộng thưởng tốc độ và nhân hệ số khi giữ chuỗi đúng.
            </p>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3">
              <Layers className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-slate-900 text-base">
              Nhiều mức thử thách
            </h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              3 cấp độ Cơ bản, Nâng cao và Siêu thử thách thay đổi độ khó, thời gian và luật trừ điểm.
            </p>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
              <Award className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-slate-900 text-base">
              Xếp hạng trên thiết bị
            </h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              {totalMatches > 0
                ? `Đã ghi nhận ${totalMatches} lượt thi · Kỷ lục hiện tại ${bestScore.toLocaleString('vi-VN')} điểm.`
                : 'Lưu trữ toàn bộ kỷ lục điểm số và độ chính xác ngay trên trình duyệt của bạn.'}
            </p>
          </div>
        </div>
      </section>

      {/* SUBJECT & DIFFICULTY SELECTION SECTION */}
      <section id="subjects-section" className="scroll-mt-24 space-y-10">
        {/* Step 1: Challenge Levels */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-indigo-700">Bước 1 · Chọn nhịp độ</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Mức độ thử thách
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Cấp độ cao hơn tăng hệ số điểm thưởng nhưng rút ngắn đồng hồ đếm ngược.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DIFFICULTIES.map((diff) => {
              const isSelected = diff.id === selectedDifficulty;
              return (
                <button
                  key={diff.id}
                  type="button"
                  onClick={() => onSelectDifficulty(diff.id)}
                  className={`text-left rounded-2xl p-6 border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isSelected
                      ? 'bg-indigo-50/70 border-indigo-600 ring-1 ring-indigo-600'
                      : 'bg-white border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-bold text-slate-900">
                      {diff.name}
                    </span>
                    <span
                      className={`font-mono tabular-nums text-xs font-semibold ${
                        isSelected ? 'text-indigo-700' : 'text-slate-500'
                      }`}
                    >
                      {diff.questionCount} câu · {diff.secondsPerQuestion}s/câu
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-700 mt-1">{diff.subtitle}</p>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {diff.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-mono tabular-nums text-slate-600">
                    <span>+{diff.basePoints}đ gốc (tối đa +{diff.maxSpeedBonus}đ nhanh)</span>
                    <span className="font-semibold text-slate-900">
                      {diff.wrongPenalty > 0 ? `Sai -${diff.wrongPenalty}đ` : 'Không trừ điểm'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Subjects Grid */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-indigo-700">Bước 2 · Chọn lĩnh vực</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Kho đề thi theo môn học
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Nhấn chọn môn hoặc bấm trực tiếp để vào phòng thi ngay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {coreSubjects.map((subj) => {
              const isSelected = subj.id === selectedSubject;
              const qCount = getQuestionCountBySubject(subj.id);
              return (
                <div
                  key={subj.id}
                  onClick={() => onSelectSubject(subj.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectSubject(subj.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  className={`group rounded-2xl p-6 border transition-all duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isSelected
                      ? 'bg-white border-indigo-600 ring-1 ring-indigo-600 shadow-sm'
                      : 'bg-white border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `${subj.accentHex}14`,
                          color: subj.accentHex,
                        }}
                      >
                        <SubjectIcon iconName={subj.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono tabular-nums text-slate-500">
                        {qCount} câu hỏi
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-900 mt-4">
                      {subj.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 mt-1">{subj.topics}</p>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {subj.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span
                      className={`text-xs font-semibold ${
                        isSelected ? 'text-indigo-700' : 'text-slate-500'
                      }`}
                    >
                      {isSelected ? 'Đang được chọn' : 'Chọn môn học'}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectSubject(subj.id);
                        onStartGame(subj.id, selectedDifficulty);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded px-2 py-1"
                    >
                      <span>Thi ngay</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Full-width Featured Mixed Arena Card */}
          <div
            onClick={() => onSelectSubject(mixedSubject.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectSubject(mixedSubject.id);
              }
            }}
            role="button"
            tabIndex={0}
            aria-pressed={selectedSubject === mixedSubject.id}
            className={`rounded-2xl p-6 sm:p-7 border transition-all duration-150 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
              selectedSubject === mixedSubject.id
                ? 'bg-[#14193B] text-white border-[#14193B] shadow-md'
                : 'bg-white border-slate-200/90 hover:border-slate-300 text-slate-900'
            }`}
          >
            <div className="flex items-start sm:items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  selectedSubject === mixedSubject.id
                    ? 'bg-amber-400/20 text-amber-300'
                    : 'bg-amber-50 text-amber-600'
                }`}
              >
                <Trophy className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                  <span
                    className={
                      selectedSubject === mixedSubject.id ? 'text-amber-300' : 'text-amber-700'
                    }
                  >
                    Chế độ đặc biệt
                  </span>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span
                    className={
                      selectedSubject === mixedSubject.id ? 'text-indigo-200' : 'text-slate-500'
                    }
                  >
                    {mixedSubject.topics}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold mt-1">{mixedSubject.name}</h3>
                <p
                  className={`text-sm mt-1 ${
                    selectedSubject === mixedSubject.id ? 'text-indigo-100' : 'text-slate-600'
                  }`}
                >
                  {mixedSubject.shortDesc}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectSubject(mixedSubject.id);
                onStartGame(mixedSubject.id, selectedDifficulty);
              }}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedSubject === mixedSubject.id
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                  : 'bg-indigo-700 hover:bg-indigo-800 text-white'
              }`}
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Thử thách tổng hợp</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
