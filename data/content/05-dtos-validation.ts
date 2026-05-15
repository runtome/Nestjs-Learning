import type { LessonData } from '@/lib/types';

const lesson: LessonData = {
  meta: {
    id: 5, slug: 'dtos-validation', title: 'DTOs & Validation',
    week: 2, icon: '✅',
    description: 'class-validator, ValidationPipe, and PartialType for safe input.',
  },
  sections: [
    { type: 'heading', content: 'What is a DTO?' },
    { type: 'paragraph', content: 'A Data Transfer Object (DTO) defines the shape of data coming into your API. In NestJS, DTOs are plain TypeScript classes decorated with validation rules from the class-validator library.' },
    { type: 'heading', content: 'Installing Dependencies' },
    { type: 'code', language: 'bash', content: `npm install class-validator class-transformer` },
    { type: 'heading', content: 'Enabling ValidationPipe Globally' },
    {
      type: 'code', language: 'typescript', content: `// main.ts
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,      // Strip properties not in DTO
    forbidNonWhitelisted: true, // Throw error for extra properties
    transform: true,      // Auto-transform payloads to DTO instances
  }));
  await app.listen(3000);
}
bootstrap();`
    },
    { type: 'heading', content: 'Creating a DTO with Validation' },
    {
      type: 'code', language: 'typescript', content: `// create-user.dto.ts
import { IsString, IsEmail, IsInt, Min, Max, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsInt()
  @Min(18)
  @Max(120)
  age: number;

  @IsString()
  @IsOptional()
  bio?: string;
}`
    },
    { type: 'heading', content: 'Using the DTO in a Controller' },
    {
      type: 'code', language: 'typescript', content: `@Post()
create(@Body() createUserDto: CreateUserDto) {
  // If validation fails, NestJS automatically returns 400 Bad Request
  // with detailed error messages — before this method is even called
  return this.usersService.create(createUserDto);
}`
    },
    { type: 'heading', content: 'PartialType for Update DTOs' },
    {
      type: 'code', language: 'typescript', content: `// update-user.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// All fields from CreateUserDto become optional — no duplication!
export class UpdateUserDto extends PartialType(CreateUserDto) {}`
    },
    { type: 'heading', content: 'Common class-validator Decorators' },
    {
      type: 'list', content: '', items: [
        '@IsString() — must be a string',
        '@IsNumber() — must be a number',
        '@IsEmail() — valid email format',
        '@IsBoolean() — must be true/false',
        '@IsOptional() — field can be omitted',
        '@MinLength(n) / @MaxLength(n) — string length bounds',
        '@IsEnum(MyEnum) — must be a valid enum value',
        '@IsArray() / @ArrayMinSize(n) — array validation',
      ]
    },
    { type: 'note', content: 'With whitelist: true, any property NOT in the DTO is silently stripped. With forbidNonWhitelisted: true, extra properties cause a 400 error instead.' },
  ],
  quiz: [
    {
      question: 'What does ValidationPipe\'s "whitelist: true" option do?',
      options: [
        'Only allows requests from whitelisted IPs',
        'Strips properties from the request body that are not in the DTO',
        'Requires all DTO fields to be present',
        'Logs validation errors to a whitelist file',
      ],
      correct: 1,
      explanation: '"whitelist: true" removes any properties from the incoming request body that are not defined in the DTO class.',
    },
    {
      question: 'Which utility creates an update DTO where all fields are optional?',
      options: ['OmitType()', 'PickType()', 'PartialType()', 'IntersectionType()'],
      correct: 2,
      explanation: 'PartialType(CreateUserDto) generates a new class where every property from CreateUserDto becomes optional.',
    },
    {
      question: 'What HTTP status does ValidationPipe return when validation fails?',
      options: ['500 Internal Server Error', '422 Unprocessable Entity', '400 Bad Request', '401 Unauthorized'],
      correct: 2,
      explanation: 'When class-validator rules fail, NestJS ValidationPipe automatically returns 400 Bad Request with field-level error messages.',
    },
    {
      question: 'Which decorator from class-validator validates email format?',
      options: ['@IsString()', '@IsUrl()', '@IsEmail()', '@Matches()'],
      correct: 2,
      explanation: '@IsEmail() checks that the string is a valid email address format.',
    },
  ],
};

export default lesson;
