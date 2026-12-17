import type { DifficultyId, Question, SubjectId } from '../types/quiz';
import { getDifficultyById } from './subjects';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

export const ALL_QUESTIONS: Question[] = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildRoundQuestions(
  subject: SubjectId,
  difficulty: DifficultyId
): Question[] {
  const config = getDifficultyById(difficulty);
  const count = config.questionCount;

  const matchingDifficulty = ALL_QUESTIONS.filter((q) => {
    const subjectMatch = subject === 'tong-hop' ? true : q.subject === subject;
    return subjectMatch && q.difficulty === difficulty;
  });

  if (matchingDifficulty.length >= count) {
    return shuffleArray(matchingDifficulty).slice(0, count);
  }

  const fallbackPool = ALL_QUESTIONS.filter((q) =>
    subject === 'tong-hop' ? q.difficulty !== difficulty : q.subject === subject && q.difficulty !== difficulty
  );

  return [...shuffleArray(matchingDifficulty), ...shuffleArray(fallbackPool)].slice(0, count);
}

export function getQuestionCountBySubject(subject: SubjectId): number {
  if (subject === 'tong-hop') {
    return ALL_QUESTIONS.length;
  }
  return ALL_QUESTIONS.filter((q) => q.subject === subject).length;
}
