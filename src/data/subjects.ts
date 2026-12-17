import type { DifficultyConfig, DifficultyId, SubjectId, SubjectMeta } from '../types/quiz';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'toan',
    name: 'Toán học',
    shortDesc: 'Đại số, hình học phẳng, xác suất và tư duy logic.',
    topics: 'Phương trình · Hình học · Tổ hợp',
    accentHex: '#4338CA',
    iconName: 'Calculator',
  },
  {
    id: 'ly',
    name: 'Vật lý',
    shortDesc: 'Cơ học, điện từ trường, quang học và vật lý hiện đại.',
    topics: 'Động lực học · Điện học · Quang học',
    accentHex: '#0284C7',
    iconName: 'Atom',
  },
  {
    id: 'hoa',
    name: 'Hóa học',
    shortDesc: 'Bảng tuần hoàn, phản ứng oxi hóa - khử và hóa hữu cơ.',
    topics: 'Nguyên tố · Phản ứng · Hữu cơ',
    accentHex: '#059669',
    iconName: 'FlaskConical',
  },
  {
    id: 'sinh',
    name: 'Sinh học',
    shortDesc: 'Tế bào, di truyền học, sinh thái và cơ thể người.',
    topics: 'Di truyền · Tế bào · Sinh thái',
    accentHex: '#16A34A',
    iconName: 'Dna',
  },
  {
    id: 'su',
    name: 'Lịch sử',
    shortDesc: 'Lịch sử dựng nước, giữ nước Việt Nam và văn minh thế giới.',
    topics: 'Việt Nam · Cổ đại · Cận hiện đại',
    accentHex: '#B45309',
    iconName: 'Landmark',
  },
  {
    id: 'dia',
    name: 'Địa lý',
    shortDesc: 'Địa lý tự nhiên, kinh tế Việt Nam và bản đồ thế giới.',
    topics: 'Tự nhiên · Kinh tế · Châu lục',
    accentHex: '#0D9488',
    iconName: 'Globe2',
  },
  {
    id: 'tong-hop',
    name: 'Đấu trường tổng hợp',
    shortDesc: 'Thử thách kiến thức toàn diện kết hợp ngẫu nhiên cả 6 môn.',
    topics: 'Toàn diện · 6 lĩnh vực · Đa dạng',
    accentHex: '#D97706',
    iconName: 'Trophy',
  },
];

export const DIFFICULTIES: DifficultyConfig[] = [
  {
    id: 'co-ban',
    name: 'Cơ bản',
    subtitle: 'Khởi động nền tảng',
    questionCount: 8,
    secondsPerQuestion: 20,
    basePoints: 100,
    maxSpeedBonus: 50,
    multiplier: 1.0,
    wrongPenalty: 0,
    description: 'Kiến thức cốt lõi, nhịp độ thoải mái để làm quen đấu trường.',
  },
  {
    id: 'nang-cao',
    name: 'Nâng cao',
    subtitle: 'Tăng tốc tư duy',
    questionCount: 10,
    secondsPerQuestion: 15,
    basePoints: 150,
    maxSpeedBonus: 75,
    multiplier: 1.5,
    wrongPenalty: 0,
    description: 'Câu hỏi vận dụng và suy luận nhanh với hệ số nhân điểm cao.',
  },
  {
    id: 'sieu-thu-thach',
    name: 'Siêu thử thách',
    subtitle: 'Đỉnh cao bản lĩnh',
    questionCount: 12,
    secondsPerQuestion: 10,
    basePoints: 200,
    maxSpeedBonus: 100,
    multiplier: 2.0,
    wrongPenalty: 30,
    description: 'Áp lực 10 giây mỗi câu, trừ 30 điểm nếu sai, hệ số thưởng ×2.0.',
  },
];

export function getSubjectById(id: SubjectId): SubjectMeta {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}

export function getDifficultyById(id: DifficultyId): DifficultyConfig {
  return DIFFICULTIES.find((d) => d.id === id) ?? DIFFICULTIES[0];
}
