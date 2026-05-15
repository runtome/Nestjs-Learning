# 🪺 NestJS Interactive Course

A fully offline, interactive NestJS learning platform built with **Next.js 16**. All lesson content, code examples, and quizzes are embedded — no API key or internet connection required after install.

---

## Features

- **10 structured lessons** organized across 4 weeks
- **Syntax-highlighted code blocks** via Shiki (server-rendered, zero client JS)
- **4-question quiz** per lesson with instant feedback and explanations
- **Progress tracking** saved in `localStorage` — persists across page refreshes
- **Previous / Next navigation** between lessons
- **Dashboard** showing all lessons by week with completion status and scores
- **100% offline** after `npm install` — no external API calls

---

## Curriculum

| Week | # | Lesson |
|------|---|--------|
| 1 | 1 | What is NestJS? — Architecture, CLI, folder structure |
| 1 | 2 | Modules — Feature modules, shared modules, @Global() |
| 1 | 3 | Controllers — @Param, @Body, @Query, @HttpCode |
| 1 | 4 | Providers & Services — DI, @Injectable(), exceptions |
| 2 | 5 | DTOs & Validation — class-validator, ValidationPipe |
| 2 | 6 | TypeORM + Database — Entities, Repository, CRUD |
| 3 | 7 | JWT Authentication — Passport, JwtStrategy, AuthGuard |
| 3 | 8 | Guards & Interceptors — RolesGuard, LoggingInterceptor |
| 4 | 9 | Pipes — ParseIntPipe, ParseUUIDPipe, custom pipes |
| 4 | 10 | Testing — Unit tests, mocks, e2e with Supertest |

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Next.js 16](https://nextjs.org) | Framework (App Router) |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Tailwind CSS v4](https://tailwindcss.com) | Styling |
| [shadcn/ui](https://ui.shadcn.com) | UI components |
| [Shiki](https://shiki.style) | Server-side syntax highlighting |

---

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm

### Installation

```bash
# Clone or download the project
cd nestjs-learning

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Project Structure

```
nestjs-learning/
├── app/
│   ├── layout.tsx              # Root layout with sidebar
│   ├── page.tsx                # Dashboard page
│   └── lessons/[slug]/
│       └── page.tsx            # Dynamic lesson page
├── components/
│   ├── Sidebar.tsx             # Week-grouped navigation
│   ├── LessonContent.tsx       # Renders lesson sections
│   ├── CodeBlock.tsx           # Shiki syntax highlighter
│   ├── Quiz.tsx                # Interactive quiz component
│   ├── LessonQuizWrapper.tsx   # Progress-aware quiz wrapper
│   ├── LessonNav.tsx           # Prev/Next navigation
│   └── Dashboard.tsx           # Home dashboard
├── data/
│   ├── lessons.ts              # Lesson metadata
│   └── content/                # 10 lesson content files
│       ├── 01-what-is-nestjs.ts
│       ├── 02-modules.ts
│       └── ...
├── hooks/
│   └── useProgress.ts          # localStorage progress hook
└── lib/
    ├── types.ts                # Shared TypeScript interfaces
    └── progress.ts             # localStorage read/write helpers
```

---

## How to Use

1. **Start on the dashboard** — see all 10 lessons organized by week
2. **Click any lesson** to open it
3. **Read the content** and study the code examples
4. **Take the quiz** — select answers for all 4 questions and submit
5. **Score 3/4 or higher** to mark the lesson complete (green checkmark)
6. **Navigate** with Prev/Next buttons or the sidebar
7. **Track progress** on the dashboard — resets via the "Reset progress" link

---

## Adding or Editing Lessons

Each lesson is a TypeScript file in `data/content/`. The structure:

```ts
const lesson: LessonData = {
  meta: { id, slug, title, week, icon, description },
  sections: [
    { type: 'heading', content: 'Section Title' },
    { type: 'paragraph', content: 'Explanation text...' },
    { type: 'code', language: 'typescript', content: `// code here` },
    { type: 'list', items: ['item 1', 'item 2'] },
    { type: 'note', content: 'Callout text...' },
  ],
  quiz: [
    {
      question: 'Question text?',
      options: ['A', 'B', 'C', 'D'],
      correct: 2,        // 0-indexed
      explanation: 'Why C is correct...',
    },
  ],
};
```

After adding a new lesson, register it in `data/content/index.ts` and `data/lessons.ts`.
