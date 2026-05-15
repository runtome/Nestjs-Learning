import type { LessonMeta } from '@/lib/types';

export const lessons: LessonMeta[] = [
  { id: 1, slug: 'what-is-nestjs', title: 'What is NestJS?', week: 1, icon: '🪺', description: 'Architecture overview, CLI setup, and project folder structure.' },
  { id: 2, slug: 'modules', title: 'Modules', week: 1, icon: '📦', description: 'Feature modules, shared modules, and the @Global() decorator.' },
  { id: 3, slug: 'controllers', title: 'Controllers', week: 1, icon: '🎮', description: 'Routing with @Param, @Body, @Query, and @HttpCode decorators.' },
  { id: 4, slug: 'providers-services', title: 'Providers & Services', week: 1, icon: '⚙️', description: 'Dependency injection, @Injectable(), and throwing exceptions.' },
  { id: 5, slug: 'dtos-validation', title: 'DTOs & Validation', week: 2, icon: '✅', description: 'class-validator, ValidationPipe, and PartialType for safe input.' },
  { id: 6, slug: 'typeorm-database', title: 'TypeORM + Database', week: 2, icon: '🗄️', description: 'Entities, Repository pattern, and full CRUD with PostgreSQL.' },
  { id: 7, slug: 'jwt-auth', title: 'JWT Authentication', week: 3, icon: '🔐', description: 'Passport.js, JwtStrategy, and protecting routes with AuthGuard.' },
  { id: 8, slug: 'guards-interceptors', title: 'Guards & Interceptors', week: 3, icon: '🛡️', description: 'RolesGuard, LoggingInterceptor, and the request/response lifecycle.' },
  { id: 9, slug: 'pipes', title: 'Pipes', week: 4, icon: '🔩', description: 'ParseIntPipe, ParseUUIDPipe, and building custom validation pipes.' },
  { id: 10, slug: 'testing', title: 'Testing', week: 4, icon: '🧪', description: 'Unit tests with Jest, mocking providers, and e2e tests with Supertest.' },
];

export function getLessonBySlug(slug: string): LessonMeta | undefined {
  return lessons.find(l => l.slug === slug);
}

export function getAdjacentLessons(slug: string): { prev: LessonMeta | null; next: LessonMeta | null } {
  const idx = lessons.findIndex(l => l.slug === slug);
  return {
    prev: idx > 0 ? lessons[idx - 1] : null,
    next: idx < lessons.length - 1 ? lessons[idx + 1] : null,
  };
}

export const weekGroups: Record<number, LessonMeta[]> = lessons.reduce(
  (acc, lesson) => {
    if (!acc[lesson.week]) acc[lesson.week] = [];
    acc[lesson.week].push(lesson);
    return acc;
  },
  {} as Record<number, LessonMeta[]>
);
