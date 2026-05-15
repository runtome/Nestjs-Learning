import type { LessonData } from '@/lib/types';

const lesson: LessonData = {
  meta: {
    id: 10, slug: 'testing', title: 'Testing',
    week: 4, icon: '🧪',
    description: 'Unit tests with Jest, mocking providers, and e2e tests with Supertest.',
  },
  sections: [
    { type: 'heading', content: 'Testing in NestJS' },
    { type: 'paragraph', content: 'NestJS uses Jest by default and provides @nestjs/testing utilities to create isolated test modules. You can write unit tests for services and controllers, and end-to-end (e2e) tests for full HTTP integration.' },
    { type: 'heading', content: 'Unit Testing a Service' },
    {
      type: 'code', language: 'typescript', content: `// users.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all users', () => {
    const users = service.findAll();
    expect(users).toBeInstanceOf(Array);
  });

  it('should throw NotFoundException for unknown id', () => {
    expect(() => service.findOne(9999)).toThrow();
  });
});`
    },
    { type: 'heading', content: 'Mocking Dependencies' },
    {
      type: 'code', language: 'typescript', content: `// Mocking the repository with a partial mock
const mockUsersRepository = {
  find: jest.fn(),
  findOneBy: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
};

const module = await Test.createTestingModule({
  providers: [
    UsersService,
    {
      provide: getRepositoryToken(User),
      useValue: mockUsersRepository,
    },
  ],
}).compile();

// Then in tests:
mockUsersRepository.find.mockResolvedValue([{ id: 1, name: 'Alice' }]);
const result = await service.findAll();
expect(result).toHaveLength(1);`
    },
    { type: 'heading', content: 'Unit Testing a Controller' },
    {
      type: 'code', language: 'typescript', content: `// users.controller.spec.ts
const mockUsersService = {
  findAll: jest.fn().mockReturnValue([]),
  findOne: jest.fn().mockReturnValue({ id: 1, name: 'Alice' }),
};

const module = await Test.createTestingModule({
  controllers: [UsersController],
  providers: [{ provide: UsersService, useValue: mockUsersService }],
}).compile();

const controller = module.get<UsersController>(UsersController);

it('should return empty array', () => {
  expect(controller.findAll()).toEqual([]);
});`
    },
    { type: 'heading', content: 'End-to-End (e2e) Testing with Supertest' },
    {
      type: 'code', language: 'typescript', content: `// test/app.e2e-spec.ts
import * as request from 'supertest';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';
import { INestApplication, ValidationPipe } from '@nestjs/common';

describe('Users (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  afterAll(async () => await app.close());

  it('GET /users returns 200', () => {
    return request(app.getHttpServer())
      .get('/users')
      .expect(200)
      .expect([]);
  });

  it('POST /users creates a user', () => {
    return request(app.getHttpServer())
      .post('/users')
      .send({ name: 'Alice', email: 'alice@example.com', age: 25 })
      .expect(201);
  });
});`
    },
    { type: 'heading', content: 'Running Tests' },
    {
      type: 'code', language: 'bash', content: `npm run test           # Unit tests
npm run test:watch     # Watch mode
npm run test:cov       # Coverage report
npm run test:e2e       # End-to-end tests`
    },
    { type: 'note', content: 'For e2e tests, use a separate test database. Never run e2e tests against your production database.' },
  ],
  quiz: [
    {
      question: 'What does Test.createTestingModule() create?',
      options: [
        'A full Express application',
        'An isolated NestJS module for testing with only what you provide',
        'A Jest test suite automatically',
        'A mock database connection',
      ],
      correct: 1,
      explanation: 'Test.createTestingModule() creates a minimal NestJS DI context with only the providers and controllers you specify, making tests isolated and fast.',
    },
    {
      question: 'How do you mock a TypeORM repository in a NestJS unit test?',
      options: [
        'Import the real repository from TypeORM',
        'Use provide: getRepositoryToken(Entity) with a mock useValue',
        'Set synchronize: true in test config',
        'Use jest.mock("typeorm")',
      ],
      correct: 1,
      explanation: 'getRepositoryToken(Entity) gives you the injection token NestJS uses for that repository, so you can provide a mock object in its place.',
    },
    {
      question: 'Which library does NestJS use for e2e HTTP testing?',
      options: ['axios', 'fetch', 'supertest', 'httpie'],
      correct: 2,
      explanation: 'Supertest lets you make HTTP requests against the NestJS app\'s HTTP server in tests without it actually listening on a port.',
    },
    {
      question: 'Which command shows Jest\'s code coverage report?',
      options: ['npm run test', 'npm run test:e2e', 'npm run test:cov', 'npm run test:debug'],
      correct: 2,
      explanation: '"npm run test:cov" runs Jest with --coverage, generating a report of which lines/branches are covered by tests.',
    },
  ],
};

export default lesson;
