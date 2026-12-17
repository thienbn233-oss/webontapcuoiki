import type { DifficultyConfig } from '../types/quiz';

export function getStreakMultiplier(streakCount: number): number {
  if (streakCount >= 8) return 2.0;
  if (streakCount >= 5) return 1.5;
  if (streakCount >= 3) return 1.2;
  return 1.0;
}

export function calculateQuestionPoints(
  config: DifficultyConfig,
  timeLeftSeconds: number,
  totalSeconds: number,
  newStreakCount: number,
  isCorrect: boolean
): { pointsDelta: number; speedBonus: number; streakMultiplier: number } {
  if (!isCorrect) {
    return {
      pointsDelta: config.wrongPenalty > 0 ? -config.wrongPenalty : 0,
      speedBonus: 0,
      streakMultiplier: 1.0,
    };
  }

  const ratio = Math.max(0, Math.min(1, timeLeftSeconds / totalSeconds));
  const speedBonus = Math.round(config.maxSpeedBonus * ratio);
  const streakMultiplier = getStreakMultiplier(newStreakCount);
  const pointsDelta = Math.round((config.basePoints + speedBonus) * streakMultiplier);

  return {
    pointsDelta,
    speedBonus,
    streakMultiplier,
  };
}
