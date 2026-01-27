# Quiz Application

## Overview

A full-stack quiz application built with React frontend and Express backend. Users can take quizzes on HTML and DBMS topics, answer multiple-choice questions, and receive scored results with celebratory animations for high scores. The app features an anime-inspired visual design with dark/light theme support.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state, local React state for UI
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for page transitions and interactions
- **Build Tool**: Vite with custom plugins for Replit integration

The frontend follows a pages-based structure under `client/src/pages/` with reusable components in `client/src/components/`. Custom anime-styled components (AnimeButton, AnimeCard) wrap shadcn/ui primitives with additional styling.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod validation
- **Build**: esbuild for production bundling with dependency optimization

The backend uses a storage abstraction pattern (`server/storage.ts`) for database operations, making it easy to swap implementations. Routes are registered in `server/routes.ts` with shared type definitions.

### Shared Code
- **Location**: `shared/` directory
- **Schema**: Drizzle schema definitions with Zod validation schemas (`shared/schema.ts`)
- **Routes**: API route definitions with type-safe input/output schemas (`shared/routes.ts`)

This shared approach ensures type safety between frontend and backend.

### Data Flow
1. Frontend fetches questions via GET `/api/questions` (excludes correct answers)
2. User selects answers stored in local state
3. Submission via POST `/api/quiz/submit` returns score results
4. Results stored in localStorage and displayed on Score page

### Development vs Production
- **Development**: Vite dev server with HMR, served through Express middleware
- **Production**: Static files built to `dist/public`, served by Express static middleware

## External Dependencies

### Database
- **PostgreSQL**: Primary database via `DATABASE_URL` environment variable
- **Drizzle ORM**: Schema management and type-safe queries
- **connect-pg-simple**: Session storage (available but not currently used for auth)

### Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **framer-motion**: Animation library for UI transitions
- **canvas-confetti**: Celebration effects for high scores
- **shadcn/ui**: Component library built on Radix UI primitives
- **lucide-react**: Icon library

### Build Tools
- **Vite**: Frontend bundler with React plugin
- **esbuild**: Server-side bundler for production
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type checking across entire codebase

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Error overlay in development
- **@replit/vite-plugin-cartographer**: Development tooling
- **@replit/vite-plugin-dev-banner**: Development environment indicator