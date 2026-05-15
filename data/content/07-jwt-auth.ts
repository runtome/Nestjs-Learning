import type { LessonData } from '@/lib/types';

const lesson: LessonData = {
  meta: {
    id: 7, slug: 'jwt-auth', title: 'JWT Authentication',
    week: 3, icon: '🔐',
    description: 'Passport.js, JwtStrategy, and protecting routes with AuthGuard.',
  },
  sections: [
    { type: 'heading', content: 'JWT Authentication in NestJS' },
    { type: 'paragraph', content: 'NestJS uses Passport.js for authentication strategies. The most common pattern is JWT (JSON Web Token): the client sends credentials, receives a signed token, and includes it in subsequent requests via the Authorization header.' },
    { type: 'heading', content: 'Installation' },
    {
      type: 'code', language: 'bash', content: `npm install @nestjs/passport @nestjs/jwt passport passport-jwt
npm install -D @types/passport-jwt`
    },
    { type: 'heading', content: 'Auth Module Setup' },
    {
      type: 'code', language: 'typescript', content: `// auth.module.ts
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'super-secret',
      signOptions: { expiresIn: '1d' },
    }),
    UsersModule,
  ],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}`
    },
    { type: 'heading', content: 'Auth Service — Login & Token' },
    {
      type: 'code', language: 'typescript', content: `// auth.service.ts
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (user && await bcrypt.compare(password, user.password)) {
      const { password: _, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: { id: number; email: string }) {
    const payload = { sub: user.id, email: user.email };
    return { access_token: this.jwtService.sign(payload) };
  }
}`
    },
    { type: 'heading', content: 'JWT Strategy' },
    {
      type: 'code', language: 'typescript', content: `// jwt.strategy.ts
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'super-secret',
    });
  }

  async validate(payload: { sub: number; email: string }) {
    return { id: payload.sub, email: payload.email };
    // Return value is attached to request.user
  }
}`
    },
    { type: 'heading', content: 'Protecting Routes with AuthGuard' },
    {
      type: 'code', language: 'typescript', content: `import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';

@Controller('profile')
export class ProfileController {
  @Get()
  @UseGuards(AuthGuard('jwt'))  // Requires valid JWT token
  getProfile(@Req() req: Request) {
    return req.user; // Populated by JwtStrategy.validate()
  }
}`
    },
    { type: 'note', content: 'Store your JWT_SECRET in environment variables (.env), never hardcode it. Use @nestjs/config to load it safely.' },
  ],
  quiz: [
    {
      question: 'What does the JwtStrategy.validate() method return?',
      options: [
        'The raw JWT token string',
        'An object that gets attached to request.user',
        'A boolean indicating if the token is valid',
        'The decoded payload only if the user exists in the DB',
      ],
      correct: 1,
      explanation: 'The return value of validate() is attached to the request object as request.user, making it available in controllers.',
    },
    {
      question: 'Which decorator protects a route so only authenticated users can access it?',
      options: ['@Authenticate()', '@Protected()', '@UseGuards(AuthGuard("jwt"))', '@RequireAuth()'],
      correct: 2,
      explanation: '@UseGuards(AuthGuard("jwt")) applies the Passport JWT guard, rejecting requests without a valid token with 401.',
    },
    {
      question: 'Where should a JWT secret key be stored?',
      options: [
        'Hardcoded in auth.module.ts',
        'In the database',
        'In a public config file',
        'In environment variables (.env)',
      ],
      correct: 3,
      explanation: 'Secrets must never be committed to version control. Load them from environment variables using process.env or @nestjs/config.',
    },
    {
      question: 'What does ExtractJwt.fromAuthHeaderAsBearerToken() do?',
      options: [
        'Generates a Bearer token',
        'Extracts the JWT from the "Authorization: Bearer <token>" header',
        'Validates the token against the database',
        'Refreshes an expired token',
      ],
      correct: 1,
      explanation: 'It reads the Authorization header and extracts the token from the "Bearer <token>" format for validation.',
    },
  ],
};

export default lesson;
