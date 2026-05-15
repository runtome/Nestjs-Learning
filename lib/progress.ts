'use client';

import type { ProgressState } from './types';

const KEY = 'nestjs-learning-progress';

const defaultState: ProgressState = { completed: [], quizScores: {} };

export function getProgress(): ProgressState {
  if (typeof window === 'undefined') return defaultState;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : defaultState;
  } catch {
    return defaultState;
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function markComplete(slug: string): void {
  const state = getProgress();
  if (!state.completed.includes(slug)) {
    state.completed.push(slug);
    saveProgress(state);
  }
}

export function saveScore(slug: string, score: number): void {
  const state = getProgress();
  state.quizScores[slug] = score;
  saveProgress(state);
}

export function resetProgress(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(KEY);
}
