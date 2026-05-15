import type { LessonData } from '@/lib/types';

const lesson: LessonData = {
  meta: {
    id: 6, slug: 'typeorm-database', title: 'TypeORM + Database',
    week: 2, icon: '🗄️',
    description: 'Entities, Repository pattern, and full CRUD with PostgreSQL.',
  },
  sections: [
    { type: 'heading', content: 'TypeORM in NestJS' },
    { type: 'paragraph', content: 'TypeORM is the most popular ORM for NestJS. It supports PostgreSQL, MySQL, SQLite, and more. NestJS provides @nestjs/typeorm to integrate it cleanly with the module system.' },
    { type: 'heading', content: 'Installation' },
    { type: 'code', language: 'bash', content: `npm install @nestjs/typeorm typeorm pg` },
    { type: 'heading', content: 'Connecting to the Database' },
    {
      type: 'code', language: 'typescript', content: `// app.module.ts
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'password',
      database: 'mydb',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Auto-create tables (dev only!)
    }),
  ],
})
export class AppModule {}`
    },
    { type: 'heading', content: 'Defining an Entity' },
    {
      type: 'code', language: 'typescript', content: `// user.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  bio: string;

  @CreateDateColumn()
  createdAt: Date;
}`
    },
    { type: 'heading', content: 'Registering Entity in a Feature Module' },
    {
      type: 'code', language: 'typescript', content: `// users.module.ts
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}`
    },
    { type: 'heading', content: 'Using the Repository in a Service' },
    {
      type: 'code', language: 'typescript', content: `import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  findOne(id: number): Promise<User | null> {
    return this.usersRepository.findOneBy({ id });
  }

  async create(dto: CreateUserDto): Promise<User> {
    const user = this.usersRepository.create(dto);
    return this.usersRepository.save(user);
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    await this.usersRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.usersRepository.delete(id);
  }
}`
    },
    { type: 'note', content: 'Never use synchronize: true in production. Use TypeORM migrations instead to safely evolve the database schema.' },
  ],
  quiz: [
    {
      question: 'Which decorator marks a TypeScript class as a database table in TypeORM?',
      options: ['@Table()', '@Model()', '@Entity()', '@Schema()'],
      correct: 2,
      explanation: '@Entity() marks a class as a TypeORM entity that maps to a database table.',
    },
    {
      question: 'How do you inject a TypeORM repository into a NestJS service?',
      options: [
        '@Inject(Repository)',
        '@InjectRepository(Entity)',
        'new Repository(Entity)',
        'TypeOrmModule.getRepository()',
      ],
      correct: 1,
      explanation: '@InjectRepository(User) injects the TypeORM Repository<User> for the given entity into the service.',
    },
    {
      question: 'Why should synchronize: true NOT be used in production?',
      options: [
        'It is too slow for production',
        'It automatically drops and recreates tables on changes, risking data loss',
        'It only works with SQLite',
        'It requires root database access',
      ],
      correct: 1,
      explanation: 'synchronize: true can automatically drop columns or tables when your entity changes, leading to data loss in production.',
    },
    {
      question: 'Which method in a TypeORM repository saves a new entity to the database?',
      options: ['insert()', 'push()', 'save()', 'create()'],
      correct: 2,
      explanation: 'save() persists the entity. Note that create() only instantiates the entity object — you must call save() to write it to the database.',
    },
  ],
};

export default lesson;
