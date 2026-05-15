import type { LessonData } from '@/lib/types';

const lesson: LessonData = {
  meta: {
    id: 1, slug: 'what-is-nestjs', title: 'What is NestJS?',
    week: 1, icon: '🪺',
    description: 'Architecture overview, CLI setup, and project folder structure.',
  },
  sections: [
    { type: 'heading', content: 'What is NestJS?' },
    { type: 'paragraph', content: 'NestJS is a progressive Node.js framework for building efficient, reliable, and scalable server-side applications. It is built with TypeScript and uses decorators heavily — inspired by Angular\'s architecture.' },
    { type: 'paragraph', content: 'Under the hood, NestJS uses Express (or optionally Fastify) as the HTTP layer, but adds a powerful abstraction layer on top for organizing your application into modules, controllers, and providers.' },
    { type: 'heading', content: 'Core Philosophy' },
    {
      type: 'list', content: '', items: [
        'Modules — organize code into cohesive units',
        'Controllers — handle incoming HTTP requests and return responses',
        'Providers / Services — contain business logic, injected via DI',
        'Decorators — metadata-driven configuration (@Module, @Controller, @Get, etc.)',
      ]
    },
    { type: 'heading', content: 'Installing the NestJS CLI' },
    { type: 'code', language: 'bash', content: `npm install -g @nestjs/cli\nnest new my-project` },
    { type: 'heading', content: 'Project Folder Structure' },
    {
      type: 'code', language: 'bash', content: `src/
├── app.module.ts        # Root module
├── app.controller.ts    # Root controller
├── app.service.ts       # Root service
└── main.ts              # Entry point (bootstrap)`
    },
    { type: 'heading', content: 'The Entry Point: main.ts' },
    {
      type: 'code', language: 'typescript', content: `import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
bootstrap();`
    },
    { type: 'note', content: 'NestFactory.create() creates the application instance from the root module. The app listens on port 3000 by default.' },
    { type: 'heading', content: 'Useful CLI Commands' },
    {
      type: 'code', language: 'bash', content: `nest generate module users       # g mo
nest generate controller users   # g co
nest generate service users      # g s
nest generate resource users     # full CRUD scaffold`
    },
  ],
  quiz: [
    {
      question: 'What HTTP library does NestJS use under the hood by default?',
      options: ['Fastify', 'Hapi', 'Express', 'Koa'],
      correct: 2,
      explanation: 'NestJS uses Express by default, though you can swap it for Fastify for better performance.',
    },
    {
      question: 'Which file is the entry point of a NestJS application?',
      options: ['app.module.ts', 'app.controller.ts', 'index.ts', 'main.ts'],
      correct: 3,
      explanation: 'main.ts calls NestFactory.create() with the root AppModule and starts the HTTP listener.',
    },
    {
      question: 'What CLI command generates a full CRUD resource (module + controller + service + DTOs)?',
      options: ['nest g module', 'nest g controller', 'nest g resource', 'nest g service'],
      correct: 2,
      explanation: '"nest generate resource" (or "nest g res") creates a complete CRUD scaffold with all associated files.',
    },
    {
      question: 'NestJS decorators are inspired by which frontend framework?',
      options: ['React', 'Vue', 'Svelte', 'Angular'],
      correct: 3,
      explanation: 'NestJS was heavily inspired by Angular\'s modular architecture and decorator-based approach.',
    },
  ],
};

export default lesson;
