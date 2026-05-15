import type { LessonData } from '@/lib/types';

import lesson1 from './01-what-is-nestjs';
import lesson2 from './02-modules';
import lesson3 from './03-controllers';
import lesson4 from './04-providers-services';
import lesson5 from './05-dtos-validation';
import lesson6 from './06-typeorm-database';
import lesson7 from './07-jwt-auth';
import lesson8 from './08-guards-interceptors';
import lesson9 from './09-pipes';
import lesson10 from './10-testing';

const allLessons: Record<string, LessonData> = {
  'what-is-nestjs': lesson1,
  'modules': lesson2,
  'controllers': lesson3,
  'providers-services': lesson4,
  'dtos-validation': lesson5,
  'typeorm-database': lesson6,
  'jwt-auth': lesson7,
  'guards-interceptors': lesson8,
  'pipes': lesson9,
  'testing': lesson10,
};

export function getLessonData(slug: string): LessonData | null {
  return allLessons[slug] ?? null;
}
