# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run setup          # First-time setup: install deps, generate Prisma client, run migrations
npm run dev            # Start dev server (Next.js + Turbopack) on localhost:3000
npm run dev:daemon     # Start dev server in background, logs to logs.txt
npm run build          # Production build
npm run lint           # ESLint
npm run test           # Run vitest (all tests)
npx vitest run src/lib/__tests__/file.test.ts  # Run a single test file
npm run db:reset       # Reset database (destructive)
npx prisma migrate dev # Run pending migrations
npx prisma generate    # Regenerate Prisma client after schema changes
```

Note: Dev/build/start commands use `NODE_OPTIONS='--require ./node-compat.cjs'` for Node compatibility shims.

## Architecture

**AI-powered React component generator** — users describe components in chat, Claude generates them, and they render in a live iframe preview.

### Data Flow

User message → `/api/chat` (POST) → Vercel AI SDK `streamText()` with Claude → AI calls tools (`str_replace_editor`, `file_manager`) → tool results update VirtualFileSystem → FileTree/CodeEditor/PreviewFrame re-render → on finish, project saved to DB.

### Key Layers

- **AI Provider** (`src/lib/provider.ts`): Returns Anthropic Claude (claude-haiku-4-5) if `ANTHROPIC_API_KEY` is set, otherwise a `MockLanguageModel` that returns static sample components.
- **Chat API** (`src/app/api/chat/route.ts`): Streaming endpoint. Receives messages + serialized VFS. System prompt from `src/lib/prompts/generation.tsx`. Registers two tools with up to 40 steps.
- **Virtual File System** (`src/lib/file-system.ts`): In-memory tree-based VFS. Files never written to disk. Serializable for persistence as JSON in the database.
- **AI Tools** (`src/lib/tools/`): `str_replace_editor` (view/create/str_replace/insert) and `file_manager` (rename/delete). Zod-validated schemas.
- **JSX Transform & Preview** (`src/lib/transform/jsx-transformer.ts`): Babel standalone transpiles JSX/TSX → JS. Creates import maps using esm.sh CDN URLs + blob URLs for local files. Preview renders in a sandboxed iframe.
- **State Management**: Two React contexts — `FileSystemContext` (VFS state + tool call handler) and `ChatContext` (wraps Vercel AI SDK `useChat`). Tool calls from chat bridge through `FileSystemContext.handleToolCall()`.

### Auth

JWT-based (jose library) with bcrypt passwords. Session stored in HTTP-only cookie (7-day expiry). Middleware protects API routes. Anonymous users can use the app with localStorage persistence; authenticated users get DB persistence.

### Database

Prisma + SQLite (`prisma/dev.db`). Two models: `User` and `Project`. Projects store `messages` and `data` (VFS snapshot) as JSON strings. Prisma client output is `src/generated/prisma`. Always reference `prisma/schema.prisma` when you need to understand the data structure.

### UI Structure

Three-panel layout in `src/app/main-content.tsx` using react-resizable-panels:
- **Left (35%)**: Chat interface (`src/components/chat/`)
- **Right (65%)**: Tabs for Preview (`src/components/preview/PreviewFrame.tsx`) and Code (FileTree + Monaco editor from `src/components/editor/`)

### Routing

- `/` — Home: redirects authenticated users to most recent project or creates one; anonymous users get inline MainContent
- `/[projectId]` — Project page (requires auth)
- `/api/chat` — Streaming chat endpoint

### UI Components

shadcn/ui (new-york style) with Radix primitives. Path alias `@/` maps to `src/`. Icon library: lucide-react.

## Code Style

- **Variables**: Use camelCase for all variable names, parameters, and object properties.
- **Comments**: Use sparingly. Only comment complex, non-obvious logic. Do not add boilerplate doc comments or explain self-documenting code.
