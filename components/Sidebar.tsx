'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useProgress } from '@/hooks/useProgress';
import { weekGroups, lessons } from '@/data/lessons';

export function Sidebar() {
  const pathname = usePathname();
  const { isCompleted, getScore, completedCount } = useProgress();

  return (
    <aside className="w-72 shrink-0 bg-slate-900 text-white flex flex-col h-screen sticky top-0 overflow-y-auto">
      {/* Header */}
      <div className="px-5 py-5 border-b border-slate-700">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="text-2xl">🪺</span>
          <div>
            <p className="font-bold text-white leading-tight">NestJS Learning</p>
            <p className="text-xs text-slate-400">Interactive Course</p>
          </div>
        </Link>
      </div>

      {/* Progress summary */}
      <div className="px-5 py-3 border-b border-slate-700">
        <div className="flex justify-between text-xs text-slate-400 mb-1.5">
          <span>Progress</span>
          <span>{completedCount}/{lessons.length} lessons</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-1.5">
          <div
            className="bg-[#E0234E] h-1.5 rounded-full transition-all"
            style={{ width: `${(completedCount / lessons.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Lessons by week */}
      <nav className="flex-1 px-3 py-4 space-y-5">
        {[1, 2, 3, 4].map(week => (
          <div key={week}>
            <p className="px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Week {week}
            </p>
            <ul className="space-y-0.5">
              {(weekGroups[week] ?? []).map(lesson => {
                const active = pathname === `/lessons/${lesson.slug}`;
                const done = isCompleted(lesson.slug);
                const score = getScore(lesson.slug);
                return (
                  <li key={lesson.slug}>
                    <Link
                      href={`/lessons/${lesson.slug}`}
                      className={`flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm transition-colors ${
                        active
                          ? 'bg-[#E0234E] text-white'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <span className="text-base shrink-0">{lesson.icon}</span>
                      <span className="flex-1 leading-tight">{lesson.title}</span>
                      {done && (
                        <span className="shrink-0 text-xs font-medium text-green-400">
                          ✓ {score}/4
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-700 text-xs text-slate-500">
        Built with Next.js 16 + NestJS
      </div>
    </aside>
  );
}
