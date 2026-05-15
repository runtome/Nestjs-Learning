import { notFound } from 'next/navigation';
import { getLessonData } from '@/data/content/index';
import { getAdjacentLessons } from '@/data/lessons';
import { LessonContent } from '@/components/LessonContent';
import { LessonNav } from '@/components/LessonNav';
import { LessonQuizWrapper } from '@/components/LessonQuizWrapper';
import { Badge } from '@/components/ui/badge';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function LessonPage({ params }: PageProps) {
  const { slug } = await params;
  const lessonData = getLessonData(slug);
  if (!lessonData) notFound();

  const { meta, sections, quiz } = lessonData;
  const { prev, next } = getAdjacentLessons(slug);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="outline" className="text-xs text-slate-500">
            Week {meta.week}
          </Badge>
          <Badge variant="outline" className="text-xs text-slate-500">
            Lesson {meta.id} of 10
          </Badge>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <span>{meta.icon}</span>
          {meta.title}
        </h1>
        <p className="mt-2 text-slate-500">{meta.description}</p>
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
        <LessonContent sections={sections} />
      </div>

      {/* Quiz */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm mt-6">
        <LessonQuizWrapper
          questions={quiz}
          lessonSlug={slug}
          nextSlug={next?.slug}
        />
      </div>

      {/* Navigation */}
      <LessonNav prev={prev} next={next} />
    </div>
  );
}

export async function generateStaticParams() {
  const { lessons } = await import('@/data/lessons');
  return lessons.map(l => ({ slug: l.slug }));
}
