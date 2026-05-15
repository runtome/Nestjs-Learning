import type { LessonData } from '@/lib/types';

const lesson: LessonData = {
  meta: {
    id: 3, slug: 'controllers', title: 'Controllers',
    week: 1, icon: '🎮',
    description: 'Routing with @Param, @Body, @Query, and @HttpCode decorators.',
  },
  sections: [
    { type: 'heading', content: 'What is a Controller?' },
    { type: 'paragraph', content: 'Controllers are responsible for handling incoming HTTP requests and returning responses. Each controller handles a specific route prefix (e.g., /users) and methods within it map to HTTP verbs via decorators.' },
    { type: 'heading', content: 'Basic Controller' },
    {
      type: 'code', language: 'typescript', content: `import { Controller, Get, Post, Body, Param, Query, Delete, Put, HttpCode } from '@nestjs/common';

@Controller('users')  // Route prefix: /users
export class UsersController {

  @Get()             // GET /users
  findAll() {
    return [];
  }

  @Get(':id')        // GET /users/:id
  findOne(@Param('id') id: string) {
    return { id };
  }

  @Post()            // POST /users
  @HttpCode(201)
  create(@Body() createUserDto: CreateUserDto) {
    return createUserDto;
  }

  @Put(':id')        // PUT /users/:id
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return { id, ...updateUserDto };
  }

  @Delete(':id')     // DELETE /users/:id
  @HttpCode(204)
  remove(@Param('id') id: string) {
    return null;
  }
}`
    },
    { type: 'heading', content: 'Route Parameters — @Param()' },
    {
      type: 'code', language: 'typescript', content: `@Get(':id')
findOne(@Param('id') id: string) {
  return this.usersService.findOne(+id); // + converts string to number
}

// Multiple params
@Get(':userId/posts/:postId')
getPost(
  @Param('userId') userId: string,
  @Param('postId') postId: string,
) { ... }`
    },
    { type: 'heading', content: 'Query Parameters — @Query()' },
    {
      type: 'code', language: 'typescript', content: `// GET /users?page=1&limit=10
@Get()
findAll(
  @Query('page') page: string = '1',
  @Query('limit') limit: string = '10',
) {
  return { page: +page, limit: +limit };
}`
    },
    { type: 'heading', content: 'Request Body — @Body()' },
    {
      type: 'code', language: 'typescript', content: `@Post()
create(@Body() createUserDto: CreateUserDto) {
  return this.usersService.create(createUserDto);
}

// Destructure a specific field
@Post()
createName(@Body('name') name: string) { ... }`
    },
    { type: 'heading', content: 'HTTP Status Codes — @HttpCode()' },
    {
      type: 'code', language: 'typescript', content: `import { HttpCode, HttpStatus } from '@nestjs/common';

@Post()
@HttpCode(HttpStatus.CREATED)   // 201
create() { ... }

@Delete(':id')
@HttpCode(HttpStatus.NO_CONTENT) // 204
remove() { ... }`
    },
    { type: 'note', content: 'By default, POST returns 201 and all other methods return 200. Use @HttpCode() to override this.' },
  ],
  quiz: [
    {
      question: 'What decorator defines the route prefix for all routes in a controller?',
      options: ['@Route()', '@Path()', '@Controller()', '@Prefix()'],
      correct: 2,
      explanation: '@Controller("users") sets the prefix so all routes in that class start with /users.',
    },
    {
      question: 'Which decorator extracts a URL segment like /users/:id?',
      options: ['@Query()', '@Body()', '@Header()', '@Param()'],
      correct: 3,
      explanation: '@Param("id") extracts the :id segment from the URL path.',
    },
    {
      question: 'What is the default HTTP status code for a POST handler in NestJS?',
      options: ['200', '201', '204', '202'],
      correct: 1,
      explanation: 'NestJS automatically returns 201 Created for POST handlers. All other methods default to 200 OK.',
    },
    {
      question: 'How do you extract ?search=hello from the query string?',
      options: ['@Body("search")', '@Param("search")', '@Query("search")', '@Header("search")'],
      correct: 2,
      explanation: '@Query("search") extracts the "search" query parameter from the URL query string.',
    },
  ],
};

export default lesson;
