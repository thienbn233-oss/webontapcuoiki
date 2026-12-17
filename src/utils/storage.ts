import type { DifficultyId, LeaderboardEntry, SubjectId } from '../types/quiz';

const LEADERBOARD_KEY = 'exam_challenge_leaderboard_v1';
const PLAYER_NAME_KEY = 'exam_challenge_player_name_v1';
const SOUND_ENABLED_KEY = 'exam_challenge_sound_enabled_v1';
const LAST_CONFIG_KEY = 'exam_challenge_last_config_v1';

export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveLeaderboardEntry(entry: LeaderboardEntry): LeaderboardEntry[] {
  const existing = loadLeaderboard();
  const updated = [...existing, entry]
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.accuracyPercent !== a.accuracyPercent) return b.accuracyPercent - a.accuracyPercent;
      return a.avgTimeSeconds - b.avgTimeSeconds;
    })
    .slice(0, 100);

  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota errors
  }
  return updated;
}

export function clearLeaderboard(): void {
  try {
    localStorage.removeItem(LEADERBOARD_KEY);
  } catch {
    // Ignore
  }
}

export function loadPlayerName(): string {
  try {
    return localStorage.getItem(PLAYER_NAME_KEY) || '';
  } catch {
    return '';
  }
}

export function savePlayerName(name: string): void {
  try {
    localStorage.setItem(PLAYER_NAME_KEY, name);
  } catch {
    // Ignore
  }
}

export function loadSoundEnabled(): boolean {
  try {
    const val = localStorage.getItem(SOUND_ENABLED_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_ENABLED_KEY, String(enabled));
  } catch {
    // Ignore
  }
}

export function loadLastConfig(): { subject: SubjectId; difficulty: DifficultyId } {
  try {
    const raw = localStorage.getItem(LAST_CONFIG_KEY);
    if (!raw) return { subject: 'toan', difficulty: 'nang-cao' };
    const parsed = JSON.parse(raw);
    return {
      subject: parsed.subject || 'toan',
      difficulty: parsed.difficulty || 'nang-cao',
    };
  } catch {
    return { subject: 'toan', difficulty: 'nang-cao' };
  }
}

export function saveLastConfig(subject: SubjectId, difficulty: DifficultyId): void {
  try {
    localStorage.setItem(LAST_CONFIG_KEY, JSON.stringify({ subject, difficulty }));
  } catch {
    // Ignore
  }
}
