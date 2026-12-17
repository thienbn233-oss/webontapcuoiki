export type SubjectId =
  | 'toan'
  | 'ly'
  | 'hoa'
  | 'sinh'
  | 'su'
  | 'dia'
  | 'tong-hop';

export type CoreSubjectId = Exclude<SubjectId, 'tong-hop'>;

export type DifficultyId = 'co-ban' | 'nang-cao' | 'sieu-thu-thach';

export type AppView = 'HOME' | 'PLAYING' | 'ROUND_SUMMARY' | 'LEADERBOARD' | 'RULES';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortDesc: string;
  topics: string;
  accentHex: string;
  iconName:
    | 'Calculator'
    | 'Atom'
    | 'FlaskConical'
    | 'Dna'
    | 'Landmark'
    | 'Globe2'
    | 'Trophy';
}

export interface DifficultyConfig {
  id: DifficultyId;
  name: string;
  subtitle: string;
  questionCount: number;
  secondsPerQuestion: number;
  basePoints: number;
  maxSpeedBonus: number;
  multiplier: number;
  wrongPenalty: number;
  description: string;
}

export interface Question {
  id: string;
  subject: CoreSubjectId;
  difficulty: DifficultyId;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface AnswerRecord {
  question: Question;
  selectedIndex: number | null;
  isCorrect: boolean;
  isTimeout: boolean;
  timeSpentSeconds: number;
  pointsEarned: number;
  speedBonus: number;
  streakMultiplier: number;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  subject: SubjectId;
  difficulty: DifficultyId;
  score: number;
  correctCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  maxStreak: number;
  avgTimeSeconds: number;
  createdAt: string;
}
