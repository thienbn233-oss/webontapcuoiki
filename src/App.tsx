/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArenaView } from './components/ArenaView';
import { HomeView } from './components/HomeView';
import { LeaderboardView } from './components/LeaderboardView';
import { RoundSummaryView } from './components/RoundSummaryView';
import { RulesView } from './components/RulesView';
import { TopBar } from './components/TopBar';
import { buildRoundQuestions } from './data/questions';
import type {
  AnswerRecord,
  AppView,
  DifficultyId,
  LeaderboardEntry,
  Question,
  SubjectId,
} from './types/quiz';
import {
  clearLeaderboard,
  loadLastConfig,
  loadLeaderboard,
  loadPlayerName,
  loadSoundEnabled,
  saveLastConfig,
  saveLeaderboardEntry,
  savePlayerName,
  saveSoundEnabled,
} from './utils/storage';

export default function App() {
  const initialConfig = loadLastConfig();

  const [view, setView] = useState<AppView>('HOME');
  const [activeHomeSection, setActiveHomeSection] = useState<'hero' | 'subjects'>('hero');

  const [playerName, setPlayerName] = useState<string>(() => loadPlayerName());
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(initialConfig.subject);
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyId>(
    initialConfig.difficulty
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabled());

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => loadLeaderboard());

  // Active Match State
  const [roundKey, setRoundKey] = useState(0);
  const [roundQuestions, setRoundQuestions] = useState<Question[]>([]);
  const [lastRecords, setLastRecords] = useState<AnswerRecord[]>([]);
  const [lastScore, setLastScore] = useState(0);
  const [lastMaxStreak, setLastMaxStreak] = useState(0);
  const [lastRankOnDevice, setLastRankOnDevice] = useState<number | null>(null);

  const handlePlayerNameChange = (name: string) => {
    setPlayerName(name);
    savePlayerName(name);
  };

  const handleSelectSubject = (subject: SubjectId) => {
    setSelectedSubject(subject);
    saveLastConfig(subject, selectedDifficulty);
  };

  const handleSelectDifficulty = (difficulty: DifficultyId) => {
    setSelectedDifficulty(difficulty);
    saveLastConfig(selectedSubject, difficulty);
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundEnabled(next);
      return next;
    });
  };

  const handleNavigate = (targetView: AppView, section?: 'hero' | 'subjects') => {
    setView(targetView);
    if (targetView === 'HOME') {
      const nextSection = section ?? 'hero';
      setActiveHomeSection(nextSection);
      window.setTimeout(() => {
        if (nextSection === 'subjects') {
          document.getElementById('subjects-section')?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 30);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const startRound = (subjectOverride?: SubjectId, difficultyOverride?: DifficultyId) => {
    const subj = subjectOverride ?? selectedSubject;
    const diff = difficultyOverride ?? selectedDifficulty;

    setSelectedSubject(subj);
    setSelectedDifficulty(diff);
    saveLastConfig(subj, diff);

    const questions = buildRoundQuestions(subj, diff);
    setRoundQuestions(questions);
    setRoundKey((k) => k + 1);
    setView('PLAYING');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishRound = (
    records: AnswerRecord[],
    finalScore: number,
    maxStreak: number
  ) => {
    const cleanName = playerName.trim() || 'Thí sinh ẩn danh';
    const totalQuestions = records.length;
    const correctCount = records.filter((r) => r.isCorrect).length;
    const accuracyPercent =
      totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const avgTimeSeconds =
      totalQuestions > 0
        ? Number(
            (records.reduce((s, r) => s + r.timeSpentSeconds, 0) / totalQuestions).toFixed(1)
          )
        : 0;

    const entryId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const newEntry: LeaderboardEntry = {
      id: entryId,
      playerName: cleanName,
      subject: selectedSubject,
      difficulty: selectedDifficulty,
      score: finalScore,
      correctCount,
      totalQuestions,
      accuracyPercent,
      maxStreak,
      avgTimeSeconds,
      createdAt: new Date().toISOString(),
    };

    const updatedBoard = saveLeaderboardEntry(newEntry);
    setLeaderboard(updatedBoard);

    const rankIndex = updatedBoard.findIndex((e) => e.id === entryId);
    setLastRankOnDevice(rankIndex >= 0 ? rankIndex + 1 : null);
    setLastRecords(records);
    setLastScore(finalScore);
    setLastMaxStreak(maxStreak);
    setView('ROUND_SUMMARY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearLeaderboard = () => {
    clearLeaderboard();
    setLeaderboard([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7FB] text-slate-900">
      <TopBar
        activeView={view}
        activeHomeSection={activeHomeSection}
        onNavigate={handleNavigate}
        onQuickStart={() => startRound()}
      />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        {view === 'HOME' && (
          <HomeView
            playerName={playerName}
            onPlayerNameChange={handlePlayerNameChange}
            selectedSubject={selectedSubject}
            onSelectSubject={handleSelectSubject}
            selectedDifficulty={selectedDifficulty}
            onSelectDifficulty={handleSelectDifficulty}
            onStartGame={startRound}
            onOpenLeaderboard={() => handleNavigate('LEADERBOARD')}
            leaderboard={leaderboard}
          />
        )}

        {view === 'PLAYING' && (
          <ArenaView
            key={roundKey}
            playerName={playerName.trim() || 'Thí sinh ẩn danh'}
            subject={selectedSubject}
            difficulty={selectedDifficulty}
            questions={roundQuestions}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onFinishRound={handleFinishRound}
            onAbortRound={() => handleNavigate('HOME', 'hero')}
          />
        )}

        {view === 'ROUND_SUMMARY' && (
          <RoundSummaryView
            playerName={playerName.trim() || 'Thí sinh ẩn danh'}
            subject={selectedSubject}
            difficulty={selectedDifficulty}
            score={lastScore}
            maxStreak={lastMaxStreak}
            records={lastRecords}
            rankOnDevice={lastRankOnDevice}
            onPlayAgain={() => startRound()}
            onGoHome={() => handleNavigate('HOME', 'hero')}
            onViewLeaderboard={() => handleNavigate('LEADERBOARD')}
          />
        )}

        {view === 'LEADERBOARD' && (
          <LeaderboardView
            entries={leaderboard}
            onClearLeaderboard={handleClearLeaderboard}
            onStartChallenge={() => startRound()}
          />
        )}

        {view === 'RULES' && <RulesView onStartChallenge={() => startRound()} />}
      </main>

      <footer className="border-t border-slate-200/80 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <span className="font-medium text-slate-700">
            Exam Challenge · Đấu trường kiến thức
          </span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              disabled={view === 'PLAYING'}
              onClick={() => handleNavigate('HOME', 'subjects')}
              className="hover:text-slate-900 transition-colors cursor-pointer disabled:opacity-50"
            >
              Môn học
            </button>
            <button
              type="button"
              disabled={view === 'PLAYING'}
              onClick={() => handleNavigate('LEADERBOARD')}
              className="hover:text-slate-900 transition-colors cursor-pointer disabled:opacity-50"
            >
              Bảng xếp hạng
            </button>
            <button
              type="button"
              disabled={view === 'PLAYING'}
              onClick={() => handleNavigate('RULES')}
              className="hover:text-slate-900 transition-colors cursor-pointer disabled:opacity-50"
            >
              Thể lệ
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
