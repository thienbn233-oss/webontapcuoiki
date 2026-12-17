import { Clock, Flame, Keyboard, Layers, Play, ShieldCheck, Sparkles } from 'lucide-react';
import { DIFFICULTIES } from '../data/subjects';

interface RulesViewProps {
  onStartChallenge: () => void;
}

export function RulesView({ onStartChallenge }: RulesViewProps) {
  return (
    <div className="max-w-4xl mx-auto py-8 pb-16 space-y-8 animate-subtle-pop">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-indigo-700">Hướng dẫn & Công thức tính điểm</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
            Thể lệ đấu trường
          </h1>
        </div>
        <button
          type="button"
          onClick={onStartChallenge}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" aria-hidden="true" />
          <span>Vào đấu trường ngay</span>
        </button>
      </div>

      {/* SCORING & COUNTDOWN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
            <Clock className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Đồng hồ đếm ngược & Thưởng tốc độ
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Mỗi câu hỏi có đồng hồ đếm ngược riêng tùy theo mức độ thử thách. Trả lời càng nhanh, phần trăm thời gian còn lại được quy đổi trực tiếp thành điểm thưởng tốc độ cộng thêm vào điểm gốc.
          </p>
          <p className="text-xs font-mono tabular-nums text-slate-700 bg-slate-50 rounded-xl p-3 border border-slate-200/70">
            Điểm câu = (Điểm gốc + Điểm tốc độ) × Hệ số chuỗi
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Flame className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Hệ số chuỗi trả lời đúng
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Giữ mạch trả lời chính xác liên tiếp để nhân điểm thưởng của câu hiện tại. Nếu trả lời sai hoặc hết giờ, chuỗi sẽ quay về 0.
          </p>
          <div className="grid grid-cols-3 gap-2 pt-1 text-center font-mono tabular-nums text-xs">
            <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5">
              <div className="font-bold text-slate-900">3+ câu</div>
              <div className="text-indigo-700 font-semibold mt-0.5">×1.2</div>
            </div>
            <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5">
              <div className="font-bold text-slate-900">5+ câu</div>
              <div className="text-indigo-700 font-semibold mt-0.5">×1.5</div>
            </div>
            <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5">
              <div className="font-bold text-slate-900">8+ câu</div>
              <div className="text-amber-600 font-semibold mt-0.5">×2.0</div>
            </div>
          </div>
        </div>
      </div>

      {/* CHALLENGE TIERS COMPARISON */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-indigo-700" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-slate-900">
            Chi tiết 3 mức độ thử thách
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-3 pr-4">Cấp độ</th>
                <th className="py-3 px-4">Số câu</th>
                <th className="py-3 px-4">Thời gian/câu</th>
                <th className="py-3 px-4">Điểm gốc</th>
                <th className="py-3 px-4">Thưởng tốc độ tối đa</th>
                <th className="py-3 pl-4">Phạt sai / hết giờ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 font-mono tabular-nums">
              {DIFFICULTIES.map((d) => (
                <tr key={d.id}>
                  <td className="py-3.5 pr-4 font-sans font-bold text-slate-900">{d.name}</td>
                  <td className="py-3.5 px-4 text-slate-700">{d.questionCount} câu</td>
                  <td className="py-3.5 px-4 text-slate-700">{d.secondsPerQuestion} giây</td>
                  <td className="py-3.5 px-4 text-indigo-700 font-semibold">+{d.basePoints}đ</td>
                  <td className="py-3.5 px-4 text-emerald-700 font-semibold">+{d.maxSpeedBonus}đ</td>
                  <td className="py-3.5 pl-4 font-sans text-slate-700">
                    {d.wrongPenalty > 0 ? `-${d.wrongPenalty} điểm` : 'Không trừ'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* LIFELINES & SHORTCUTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-indigo-700" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Quyền trợ giúp trong trận
            </h2>
          </div>
          <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong className="text-slate-900">50:50:</strong> Loại bỏ ngẫu nhiên 2 phương án sai trong câu hỏi hiện tại (dùng 1 lần mỗi lượt thi).
            </li>
            <li>
              <strong className="text-slate-900">+5 giây:</strong> Cộng thêm 5 giây vào đồng hồ đếm ngược của câu hỏi đang trả lời (dùng 1 lần mỗi lượt thi).
            </li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <Keyboard className="w-5 h-5 text-slate-700" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Phím tắt & Lưu trữ thiết bị
            </h2>
          </div>
          <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong className="text-slate-900">Chọn đáp án nhanh:</strong> Nhấn phím A, B, C, D hoặc 1, 2, 3, 4 trên bàn phím.
            </li>
            <li className="flex items-start gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Mọi kỷ lục và lịch sử điểm số được lưu trực tiếp trên thiết bị của bạn mà không cần đăng nhập tài khoản.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
