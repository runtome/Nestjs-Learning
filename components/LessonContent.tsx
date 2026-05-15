import type { ContentSection } from '@/lib/types';
import { CodeBlock } from './CodeBlock';

interface LessonContentProps {
  sections: ContentSection[];
}

export async function LessonContent({ sections }: LessonContentProps) {
  return (
    <div className="prose prose-slate max-w-none">
      {sections.map((section, i) => {
        switch (section.type) {
          case 'heading':
            return (
              <h2 key={i} className="text-xl font-bold text-slate-900 mt-8 mb-3 first:mt-0">
                {section.content}
              </h2>
            );
          case 'paragraph':
            return (
              <p key={i} className="text-slate-700 leading-relaxed mb-4">
                {section.content}
              </p>
            );
          case 'code':
            return <CodeBlock key={i} code={section.content} language={section.language} />;
          case 'list':
            return (
              <ul key={i} className="my-4 space-y-1.5 pl-0">
                {section.items?.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-slate-700">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case 'note':
            return (
              <div key={i} className="my-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                <span className="font-semibold">Note: </span>
                {section.content}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
