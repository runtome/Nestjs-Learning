'use client';

import Link from 'next/link';
import { useProgress } from '@/hooks/useProgress';
import { lessons, weekGroups } from '@/data/lessons';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

export function Dashboard() {
  const { isCompleted, getScore, completedCount, reset } = useProgress();
  const totalPossibleScore = lessons.length * 4;
  const earnedScore = lessons.reduce((acc, l) => acc + (getScore(l.slug) ?? 0), 0);
  const progressPct = Math.round((completedCount / lessons.length) * 100);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Hero */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-1">
          🪺 NestJS Interactive Course
        </h1>
        <p className="text-slate-500 text-sm">
          10 lessons · 4 weeks · All content built-in · No internet required
        </p>
      </div>

      {/* Progress card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 mb-8 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-2xl font-bold text-slate-900">{completedCount}<span className="text-slate-400 text-base font-normal">/{lessons.length}</span></p>
            <p className="text-sm text-slate-500">lessons completed</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-slate-900">{earnedScore}<span className="text-slate-400 text-base font-normal">/{totalPossibleScore}</span></p>
            <p className="text-sm text-slate-500">total score</p>
          </div>
        </div>
        <Progress value={progressPct} className="h-2 mb-1" />
        <p className="text-xs text-right text-slate-400">{progressPct}%</p>
        {completedCount > 0 && (
          <button onClick={reset} className="mt-3 text-xs text-slate-400 hover:text-red-500 transition-colors">
            Reset progress
          </button>
        )}
      </div>

      {/* Start button if not started */}
      {completedCount === 0 && (
        <Link
          href="/lessons/what-is-nestjs"
          className="block w-full text-center bg-[#E0234E] hover:bg-[#c01e43] text-white font-semibold py-3 rounded-xl mb-8 transition-colors"
        >
          Start Lesson 1 →
        </Link>
      )}

      {/* Lessons by week */}
      {[1, 2, 3, 4].map(week => (
        <div key={week} className="mb-6">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
            Week {week}
          </h2>
          <div className="grid gap-3">
            {(weekGroups[week] ?? []).map(lesson => {
              const done = isCompleted(lesson.slug);
              const score = getScore(lesson.slug);
              return (
                <Link
                  key={lesson.slug}
                  href={`/lessons/${lesson.slug}`}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 hover:border-[#E0234E] hover:shadow-sm transition-all group"
                >
                  <span className="text-2xl shrink-0">{lesson.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800 group-hover:text-[#E0234E] transition-colors">
                      {lesson.title}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{lesson.description}</p>
                  </div>
                  <div className="shrink-0 flex items-center gap-2">
                    {done ? (
                      <>
                        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                          ✓ {score}/4
                        </Badge>
                      </>
                    ) : (
                      <span className="text-slate-300 text-sm group-hover:text-[#E0234E] transition-colors">→</span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ))}

      {completedCount === lessons.length && (
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#E0234E] to-[#ff6b8a] p-6 text-white text-center">
          <p className="text-2xl mb-1">🎉 Course Complete!</p>
          <p className="text-sm opacity-90">You&apos;ve finished all 10 NestJS lessons. Total score: {earnedScore}/{totalPossibleScore}</p>
        </div>
      )}
    </div>
  );
}
