import type { LessonData } from '@/lib/types';

const lesson: LessonData = {
  meta: {
    id: 2, slug: 'modules', title: 'Modules',
    week: 1, icon: '📦',
    description: 'Feature modules, shared modules, and the @Global() decorator.',
  },
  sections: [
    { type: 'heading', content: 'Modules in NestJS' },
    { type: 'paragraph', content: 'A module is a class decorated with @Module(). Every NestJS application has at least one root module — AppModule — and is organized into feature modules that encapsulate related functionality.' },
    { type: 'heading', content: 'The @Module() Decorator' },
    {
      type: 'code', language: 'typescript', content: `import { Module } from '@nestjs/common';

@Module({
  imports: [],      // Other modules this module depends on
  controllers: [],  // Controllers defined in this module
  providers: [],    // Services/providers defined in this module
  exports: [],      // What this module exposes to other modules
})
export class AppModule {}`
    },
    { type: 'heading', content: 'Creating a Feature Module' },
    {
      type: 'code', language: 'bash', content: `nest generate module users
# Creates src/users/users.module.ts`
    },
    {
      type: 'code', language: 'typescript', content: `// users/users.module.ts
import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // allow other modules to inject UsersService
})
export class UsersModule {}`
    },
    { type: 'heading', content: 'Importing a Feature Module' },
    {
      type: 'code', language: 'typescript', content: `// app.module.ts
import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';

@Module({
  imports: [UsersModule],
})
export class AppModule {}`
    },
    { type: 'heading', content: 'Shared Modules' },
    { type: 'paragraph', content: 'Modules are singletons by default. If you export a provider from a module, any module that imports it can use that provider. This is the standard way to share services.' },
    { type: 'heading', content: 'Global Modules with @Global()' },
    {
      type: 'code', language: 'typescript', content: `import { Global, Module } from '@nestjs/common';

@Global()  // Makes providers available everywhere without importing
@Module({
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigModule {}`
    },
    { type: 'note', content: 'Use @Global() sparingly. It is best for cross-cutting concerns like config, logging, or database connections — not regular feature services.' },
  ],
  quiz: [
    {
      question: 'What property of @Module() makes a provider available to other modules?',
      options: ['providers', 'imports', 'exports', 'controllers'],
      correct: 2,
      explanation: 'The "exports" array lists providers that should be available to any module that imports this module.',
    },
    {
      question: 'How many root modules does a NestJS app have?',
      options: ['As many as needed', 'Exactly one', 'Two (AppModule + CoreModule)', 'Zero'],
      correct: 1,
      explanation: 'Every NestJS app has exactly one root module (usually AppModule) that is passed to NestFactory.create().',
    },
    {
      question: 'What does @Global() do to a module\'s providers?',
      options: [
        'Exports them to every other module automatically',
        'Makes them run in the global Node.js scope',
        'Marks them as singleton services',
        'Prevents them from being overridden',
      ],
      correct: 0,
      explanation: '@Global() makes the module\'s exported providers available application-wide without needing to import the module.',
    },
    {
      question: 'Which array in @Module() lists the controllers that belong to the module?',
      options: ['providers', 'imports', 'exports', 'controllers'],
      correct: 3,
      explanation: 'The "controllers" array registers controllers that handle incoming requests for that module.',
    },
  ],
};

export default lesson;
