'use client';

import { useState, useEffect, useCallback } from 'react';

export interface InterviewSessionRecord {
  id: string;
  date: string;
  firmType: 'bb' | 'eb' | 'mm';
  mode: 'full' | 'technical' | 'behavioral';
  overallScore: number;
  technicalScore: number;
  behavioralScore: number;
  questionsAttempted: number;
  durationSeconds: number;
  weakCategories: string[];
  strongCategories: string[];
  questionScores: { questionId: string; score: number; category: string }[];
}

export interface InterviewProgress {
  sessions: InterviewSessionRecord[];
  totalSessions: number;
  averageScore: number;
  bestScore: number;
  totalQuestionsAnswered: number;
  categoryAverages: Record<string, number>;
  lastSessionDate: string | null;
}

const KEY = 'ib-academy-interview-progress';

const defaultProgress: InterviewProgress = {
  sessions: [],
  totalSessions: 0,
  averageScore: 0,
  bestScore: 0,
  totalQuestionsAnswered: 0,
  categoryAverages: {},
  lastSessionDate: null,
};

function computeProgress(sessions: InterviewSessionRecord[]): InterviewProgress {
  if (sessions.length === 0) return defaultProgress;

  const scores = sessions.map(s => s.overallScore);
  const averageScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  const bestScore = Math.max(...scores);
  const totalQuestionsAnswered = sessions.reduce((a, s) => a + s.questionsAttempted, 0);

  // Category averages
  const categoryTotals: Record<string, { total: number; count: number }> = {};
  sessions.forEach(session => {
    session.questionScores.forEach(qs => {
      if (!categoryTotals[qs.category]) categoryTotals[qs.category] = { total: 0, count: 0 };
      categoryTotals[qs.category].total += qs.score;
      categoryTotals[qs.category].count++;
    });
  });

  const categoryAverages: Record<string, number> = {};
  Object.entries(categoryTotals).forEach(([cat, { total, count }]) => {
    categoryAverages[cat] = Math.round(total / count);
  });

  const lastSession = sessions[sessions.length - 1];

  return {
    sessions,
    totalSessions: sessions.length,
    averageScore,
    bestScore,
    totalQuestionsAnswered,
    categoryAverages,
    lastSessionDate: lastSession?.date ?? null,
  };
}

export function useInterviewProgress() {
  const [progress, setProgress] = useState<InterviewProgress>(defaultProgress);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const sessions: InterviewSessionRecord[] = JSON.parse(raw);
        setProgress(computeProgress(sessions));
      }
    } catch {}
    setLoaded(true);
  }, []);

  const saveSession = useCallback((session: Omit<InterviewSessionRecord, 'id' | 'date'>) => {
    const newSession: InterviewSessionRecord = {
      ...session,
      id: `session-${Date.now()}`,
      date: new Date().toISOString(),
    };
    setProgress(prev => {
      const sessions = [...prev.sessions, newSession];
      try {
        localStorage.setItem(KEY, JSON.stringify(sessions));
      } catch {}
      return computeProgress(sessions);
    });
    return newSession.id;
  }, []);

  const clearHistory = useCallback(() => {
    try { localStorage.removeItem(KEY); } catch {}
    setProgress(defaultProgress);
  }, []);

  return { progress, loaded, saveSession, clearHistory };
}
