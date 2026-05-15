export interface LessonMeta {
  id: number;
  slug: string;
  title: string;
  week: number;
  description: string;
  icon: string;
}

export type SectionType = 'heading' | 'paragraph' | 'code' | 'list' | 'note';

export interface ContentSection {
  type: SectionType;
  content: string;
  language?: string;
  items?: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface LessonData {
  meta: LessonMeta;
  sections: ContentSection[];
  quiz: QuizQuestion[];
}

export interface ProgressState {
  completed: string[];
  quizScores: Record<string, number>;
}
