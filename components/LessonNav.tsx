import Link from 'next/link';
import type { LessonMeta } from '@/lib/types';

interface LessonNavProps {
  prev: LessonMeta | null;
  next: LessonMeta | null;
}

export function LessonNav({ prev, next }: LessonNavProps) {
  return (
    <div className="mt-10 pt-6 border-t border-slate-200 flex justify-between gap-4">
      {prev ? (
        <Link
          href={`/lessons/${prev.slug}`}
          className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors group"
        >
          <span className="text-lg group-hover:-translate-x-1 transition-transform">←</span>
          <div>
            <p className="text-xs text-slate-400">Previous</p>
            <p className="font-medium">{prev.icon} {prev.title}</p>
          </div>
        </Link>
      ) : <div />}

      {next ? (
        <Link
          href={`/lessons/${next.slug}`}
          className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors group text-right"
        >
          <div>
            <p className="text-xs text-slate-400">Next</p>
            <p className="font-medium">{next.icon} {next.title}</p>
          </div>
          <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      ) : <div />}
    </div>
  );
}
