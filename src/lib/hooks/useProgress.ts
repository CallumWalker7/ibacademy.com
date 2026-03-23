'use client';

import { useState, useEffect, useCallback } from 'react';

export interface QuestionResult {
  correct: boolean;
  attempts: number;
  lastAnswered: string;
}

export interface ProgressData {
  completedLessons: string[];
  questionResults: Record<string, QuestionResult>;
  xp: number;
  streak: number;
  lastActive: string;
  startDate: string;
  weakTopics: string[];
}

const STORAGE_KEY = 'ib_progress';

const defaultProgress: ProgressData = {
  completedLessons: [],
  questionResults: {},
  xp: 0,
  streak: 0,
  lastActive: new Date().toISOString().split('T')[0],
  startDate: new Date().toISOString().split('T')[0],
  weakTopics: [],
};

function loadProgress(): ProgressData {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return defaultProgress;
  }
}

function saveProgress(data: ProgressData) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressData>(defaultProgress);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const data = loadProgress();
    // Update streak
    const today = new Date().toISOString().split('T')[0];
    const lastActive = data.lastActive;
    const diffDays = Math.floor(
      (new Date(today).getTime() - new Date(lastActive).getTime()) / 86400000
    );
    if (diffDays === 1) {
      data.streak = (data.streak || 0) + 1;
    } else if (diffDays > 1) {
      data.streak = 1;
    }
    data.lastActive = today;
    saveProgress(data);
    setProgress(data);
    setLoaded(true);
  }, []);

  const completeLesson = useCallback(
    (lessonId: string, xpReward: number) => {
      setProgress((prev) => {
        if (prev.completedLessons.includes(lessonId)) return prev;
        const next: ProgressData = {
          ...prev,
          completedLessons: [...prev.completedLessons, lessonId],
          xp: prev.xp + xpReward,
        };
        saveProgress(next);
        return next;
      });
    },
    []
  );

  const recordQuestion = useCallback(
    (questionId: string, correct: boolean, xpReward: number, topic: string) => {
      setProgress((prev) => {
        const existing = prev.questionResults[questionId];
        const newResult: QuestionResult = {
          correct,
          attempts: (existing?.attempts || 0) + 1,
          lastAnswered: new Date().toISOString().split('T')[0],
        };
        const newResults = { ...prev.questionResults, [questionId]: newResult };

        // Update weak topics
        const incorrectTopics = Object.entries(newResults)
          .filter(([, r]) => !r.correct)
          .map(([id]) => id);
        // Simple: track topic if wrong
        let weakTopics = [...prev.weakTopics];
        if (!correct && !weakTopics.includes(topic)) {
          weakTopics.push(topic);
        } else if (correct) {
          weakTopics = weakTopics.filter((t) => t !== topic);
        }

        const next: ProgressData = {
          ...prev,
          questionResults: newResults,
          xp: correct ? prev.xp + xpReward : prev.xp,
          weakTopics,
        };
        saveProgress(next);
        return next;
      });
    },
    []
  );

  const getModuleProgress = useCallback(
    (moduleId: string, totalLessons: number, totalQuestions: number) => {
      const completedLessons = progress.completedLessons.filter((id) =>
        id.startsWith(moduleId)
      ).length;
      const answeredQuestions = Object.keys(progress.questionResults).filter((id) =>
        id.startsWith(moduleId)
      ).length;
      const correctQuestions = Object.entries(progress.questionResults).filter(
        ([id, r]) => id.startsWith(moduleId) && r.correct
      ).length;
      const lessonPct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
      const accuracy =
        answeredQuestions > 0 ? Math.round((correctQuestions / answeredQuestions) * 100) : 0;
      return { completedLessons, lessonPct, answeredQuestions, correctQuestions, accuracy };
    },
    [progress]
  );

  const resetProgress = useCallback(() => {
    const fresh = { ...defaultProgress, startDate: new Date().toISOString().split('T')[0] };
    saveProgress(fresh);
    setProgress(fresh);
  }, []);

  return { progress, loaded, completeLesson, recordQuestion, getModuleProgress, resetProgress };
}
