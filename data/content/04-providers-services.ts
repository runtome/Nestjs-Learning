import type { LessonData } from '@/lib/types';

const lesson: LessonData = {
  meta: {
    id: 4, slug: 'providers-services', title: 'Providers & Services',
    week: 1, icon: '⚙️',
    description: 'Dependency injection, @Injectable(), and throwing exceptions.',
  },
  sections: [
    { type: 'heading', content: 'What are Providers?' },
    { type: 'paragraph', content: 'Providers are classes that can be injected as dependencies. The most common provider is a service. Providers are decorated with @Injectable() to signal to NestJS\'s DI system that they can be instantiated and injected.' },
    { type: 'heading', content: 'Creating a Service' },
    {
      type: 'code', language: 'typescript', content: `import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
  ];

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find(u => u.id === id);
    if (!user) {
      throw new NotFoundException(\`User #\${id} not found\`);
    }
    return user;
  }

  create(dto: { name: string }) {
    const user = { id: Date.now(), ...dto };
    this.users.push(user);
    return user;
  }
}`
    },
    { type: 'heading', content: 'Injecting a Service into a Controller' },
    {
      type: 'code', language: 'typescript', content: `import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  // NestJS injects UsersService automatically via the constructor
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }
}`
    },
    { type: 'heading', content: 'Built-in HTTP Exceptions' },
    {
      type: 'code', language: 'typescript', content: `import {
  NotFoundException,
  BadRequestException,
  UnauthorizedException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';

// These automatically produce correct HTTP status codes:
throw new NotFoundException('User not found');        // 404
throw new BadRequestException('Invalid input');       // 400
throw new UnauthorizedException('Not logged in');     // 401
throw new ForbiddenException('No permission');        // 403
throw new ConflictException('Email already exists'); // 409`
    },
    { type: 'heading', content: 'Custom Providers' },
    {
      type: 'code', language: 'typescript', content: `// Register a provider with a custom token
@Module({
  providers: [
    {
      provide: 'CONFIG',
      useValue: { apiKey: 'abc123' },
    },
    UsersService,
  ],
})
export class UsersModule {}

// Inject with @Inject()
@Injectable()
export class UsersService {
  constructor(@Inject('CONFIG') private config: { apiKey: string }) {}
}`
    },
    { type: 'note', content: 'The private readonly pattern in the constructor is TypeScript shorthand for declaring a class property and assigning the injected value in one step.' },
  ],
  quiz: [
    {
      question: 'What decorator marks a class as injectable into NestJS\'s DI system?',
      options: ['@Provider()', '@Service()', '@Injectable()', '@Inject()'],
      correct: 2,
      explanation: '@Injectable() tells the NestJS IoC container that this class can be instantiated and injected as a dependency.',
    },
    {
      question: 'How do you inject a service into a controller?',
      options: [
        'Use @Inject() on each method',
        'Import it with require()',
        'Declare it in the constructor with its type',
        'Add it to the @Controller() imports array',
      ],
      correct: 2,
      explanation: 'NestJS uses constructor injection: declaring a parameter with the service type in the constructor automatically injects it.',
    },
    {
      question: 'Which exception automatically returns a 404 HTTP response?',
      options: ['BadRequestException', 'ForbiddenException', 'NotFoundException', 'ConflictException'],
      correct: 2,
      explanation: 'NotFoundException maps to HTTP 404. NestJS has built-in exceptions for all common HTTP error codes.',
    },
    {
      question: 'Where must a provider be listed for NestJS to be able to inject it?',
      options: ['In tsconfig.json', 'In the @Module() providers array', 'In the @Controller() providers array', 'In main.ts'],
      correct: 1,
      explanation: 'Providers must be registered in the "providers" array of a @Module() decorator to participate in dependency injection.',
    },
  ],
};

export default lesson;
