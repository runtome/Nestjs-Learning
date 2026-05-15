import type { LessonData } from '@/lib/types';

const lesson: LessonData = {
  meta: {
    id: 9, slug: 'pipes', title: 'Pipes',
    week: 4, icon: '🔩',
    description: 'ParseIntPipe, ParseUUIDPipe, and building custom validation pipes.',
  },
  sections: [
    { type: 'heading', content: 'What are Pipes?' },
    { type: 'paragraph', content: 'Pipes transform and validate route handler arguments before they reach your handler. They run after middleware and guards but before the handler itself. NestJS ships with several built-in pipes for common type coercions.' },
    { type: 'heading', content: 'Built-in Pipes' },
    {
      type: 'list', content: '', items: [
        'ParseIntPipe — converts string to integer (throws 400 if not numeric)',
        'ParseFloatPipe — converts string to float',
        'ParseBoolPipe — converts "true"/"false" to boolean',
        'ParseUUIDPipe — validates and parses UUID strings',
        'ParseArrayPipe — parses comma-separated strings into arrays',
        'DefaultValuePipe — provides default values for optional params',
        'ValidationPipe — validates DTOs via class-validator (Lesson 5)',
      ]
    },
    { type: 'heading', content: 'Using Built-in Pipes' },
    {
      type: 'code', language: 'typescript', content: `import { ParseIntPipe, ParseUUIDPipe, DefaultValuePipe, ParseBoolPipe } from '@nestjs/common';

@Controller('users')
export class UsersController {

  // Converts :id to number — 400 error if not a valid integer
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  // Validates :uuid is a proper UUID v4
  @Delete(':uuid')
  remove(@Param('uuid', ParseUUIDPipe) uuid: string) {
    return this.usersService.remove(uuid);
  }

  // Query param with default value
  @Get()
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('active', new DefaultValuePipe(true), ParseBoolPipe) active: boolean,
  ) {
    return { page, active };
  }
}`
    },
    { type: 'heading', content: 'Creating a Custom Pipe' },
    {
      type: 'code', language: 'typescript', content: `import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';

@Injectable()
export class PositiveIntPipe implements PipeTransform<string, number> {
  transform(value: string, metadata: ArgumentMetadata): number {
    const val = parseInt(value, 10);
    if (isNaN(val) || val <= 0) {
      throw new BadRequestException(\`\${metadata.data} must be a positive integer\`);
    }
    return val;
  }
}`
    },
    { type: 'heading', content: 'Using Custom Pipes' },
    {
      type: 'code', language: 'typescript', content: `// On a single parameter
@Get(':id')
findOne(@Param('id', PositiveIntPipe) id: number) { ... }

// Global (in main.ts)
app.useGlobalPipes(new ValidationPipe());

// On a controller class
@UsePipes(ValidationPipe)
export class UsersController { ... }`
    },
    { type: 'heading', content: 'ParseIntPipe with Custom Options' },
    {
      type: 'code', language: 'typescript', content: `// Customize error status
@Get(':id')
findOne(
  @Param('id', new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }))
  id: number,
) {
  return this.usersService.findOne(id);
}`
    },
    { type: 'note', content: 'The PipeTransform interface requires a transform(value, metadata) method. "value" is the raw argument, "metadata" includes data (param name), type (body/param/query), and metatype (the expected TypeScript type).' },
  ],
  quiz: [
    {
      question: 'What does ParseIntPipe do when it receives a non-numeric string like "abc"?',
      options: [
        'Returns NaN',
        'Returns 0',
        'Throws a 400 Bad Request exception',
        'Silently ignores and passes undefined',
      ],
      correct: 2,
      explanation: 'ParseIntPipe throws BadRequestException (400) if the value cannot be parsed as an integer.',
    },
    {
      question: 'Which interface must a custom pipe implement?',
      options: ['CanActivate', 'NestPipe', 'PipeTransform', 'ArgumentTransform'],
      correct: 2,
      explanation: 'Custom pipes must implement PipeTransform, which requires a transform(value, metadata) method.',
    },
    {
      question: 'How do you apply a pipe to a specific route parameter?',
      options: [
        '@UsePipes() on the class',
        'Pass it as the second argument to @Param(), @Query(), or @Body()',
        'Register it in the module providers array',
        'Add it in main.ts',
      ],
      correct: 1,
      explanation: 'You pass a pipe as the second argument: @Param("id", ParseIntPipe) or @Body(new ValidationPipe()).',
    },
    {
      question: 'Which built-in pipe provides a fallback when a query parameter is missing?',
      options: ['FallbackPipe', 'OptionalPipe', 'DefaultValuePipe', 'NullablePipe'],
      correct: 2,
      explanation: 'DefaultValuePipe(value) returns the specified default value if the parameter is undefined or null.',
    },
  ],
};

export default lesson;
