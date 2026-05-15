import type { LessonData } from '@/lib/types';

const lesson: LessonData = {
  meta: {
    id: 8, slug: 'guards-interceptors', title: 'Guards & Interceptors',
    week: 3, icon: '🛡️',
    description: 'RolesGuard, LoggingInterceptor, and the request/response lifecycle.',
  },
  sections: [
    { type: 'heading', content: 'The NestJS Request Lifecycle' },
    {
      type: 'list', content: '', items: [
        '1. Middleware — runs first, same as Express middleware',
        '2. Guards — decide if the request should proceed (auth, roles)',
        '3. Interceptors (before) — transform request before handler',
        '4. Pipes — validate/transform route parameters and body',
        '5. Route Handler — your @Get()/@Post() method',
        '6. Interceptors (after) — transform the response',
        '7. Exception Filters — catch thrown exceptions',
      ]
    },
    { type: 'heading', content: 'Creating a Guard' },
    {
      type: 'code', language: 'typescript', content: `import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles) return true; // No roles required

    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.some(role => user?.roles?.includes(role));
  }
}`
    },
    { type: 'heading', content: 'Custom @Roles() Decorator' },
    {
      type: 'code', language: 'typescript', content: `import { SetMetadata } from '@nestjs/common';

export const Roles = (...roles: string[]) => SetMetadata('roles', roles);

// Usage:
@Get('admin')
@UseGuards(RolesGuard)
@Roles('admin')
getAdminData() { ... }`
    },
    { type: 'heading', content: 'Creating an Interceptor' },
    {
      type: 'code', language: 'typescript', content: `import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const req = context.switchToHttp().getRequest();
    const start = Date.now();

    return next.handle().pipe(
      tap(() => {
        const ms = Date.now() - start;
        console.log(\`\${req.method} \${req.url} - \${ms}ms\`);
      }),
    );
  }
}`
    },
    { type: 'heading', content: 'Applying Interceptors' },
    {
      type: 'code', language: 'typescript', content: `// On a single route
@Get()
@UseInterceptors(LoggingInterceptor)
findAll() { ... }

// Globally in main.ts
app.useGlobalInterceptors(new LoggingInterceptor());

// On a controller
@Controller('users')
@UseInterceptors(LoggingInterceptor)
export class UsersController { ... }`
    },
    { type: 'note', content: 'Interceptors use RxJS Observables, giving you access to both the request (before next.handle()) and the response stream (pipe after next.handle()).' },
  ],
  quiz: [
    {
      question: 'In the NestJS lifecycle, what runs BEFORE guards?',
      options: ['Pipes', 'Interceptors', 'Middleware', 'Exception Filters'],
      correct: 2,
      explanation: 'Middleware runs first (Express layer), then guards determine if the request can proceed at all.',
    },
    {
      question: 'What interface must a guard implement?',
      options: ['NestGuard', 'CanActivate', 'UseGuards', 'IsAllowed'],
      correct: 1,
      explanation: 'Guards must implement the CanActivate interface, which requires a canActivate() method returning boolean or Promise<boolean>.',
    },
    {
      question: 'What does Reflector allow a guard to read?',
      options: [
        'Request headers',
        'Database records',
        'Metadata set with @SetMetadata() / custom decorators',
        'Environment variables',
      ],
      correct: 2,
      explanation: 'Reflector reads metadata attached to route handlers or controllers via SetMetadata() or custom decorators like @Roles().',
    },
    {
      question: 'Where in an interceptor\'s pipe() do you handle the RESPONSE?',
      options: [
        'Before next.handle()',
        'In the catch() operator',
        'After next.handle() using tap(), map(), etc.',
        'In the constructor',
      ],
      correct: 2,
      explanation: 'next.handle() returns an Observable. Operators like tap() or map() after it process the response before it is sent to the client.',
    },
  ],
};

export default lesson;
