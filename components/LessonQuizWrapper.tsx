'use client';

import { useRouter } from 'next/navigation';
import { Quiz } from './Quiz';
import { useProgress } from '@/hooks/useProgress';
import type { QuizQuestion } from '@/lib/types';

interface LessonQuizWrapperProps {
  questions: QuizQuestion[];
  lessonSlug: string;
  nextSlug?: string;
}

export function LessonQuizWrapper({ questions, lessonSlug, nextSlug }: LessonQuizWrapperProps) {
  const router = useRouter();
  const { complete } = useProgress();

  function handleComplete(score: number) {
    if (score >= 3) {
      complete(lessonSlug, score);
    }
  }

  return (
    <Quiz
      questions={questions}
      lessonSlug={lessonSlug}
      onComplete={handleComplete}
    />
  );
}
