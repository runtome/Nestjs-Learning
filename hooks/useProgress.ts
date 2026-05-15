'use client';

import { useEffect, useState, useCallback } from 'react';
import { getProgress, markComplete, saveScore, resetProgress } from '@/lib/progress';
import type { ProgressState } from '@/lib/types';

const defaultState: ProgressState = { completed: [], quizScores: {} };

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(defaultState);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const complete = useCallback((slug: string, score: number) => {
    markComplete(slug);
    saveScore(slug, score);
    setProgress(getProgress());
  }, []);

  const reset = useCallback(() => {
    resetProgress();
    setProgress(defaultState);
  }, []);

  const isCompleted = useCallback(
    (slug: string) => progress.completed.includes(slug),
    [progress]
  );

  const getScore = useCallback(
    (slug: string) => progress.quizScores[slug] ?? null,
    [progress]
  );

  const completedCount = progress.completed.length;
  const totalScore = Object.values(progress.quizScores).reduce((a, b) => a + b, 0);

  return { progress, complete, reset, isCompleted, getScore, completedCount, totalScore };
}
