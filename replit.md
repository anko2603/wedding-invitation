# replit.md

## Overview

This is a birthday wish/greeting card web application built with a romantic theme. The app allows users to view personalized birthday messages with an interactive gift box opening experience, confetti animations, and background music. It features AI-powered poem generation using OpenAI integration and stores wishes in a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom romantic color palette (pink/rose tones)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for page transitions and card animations
- **Special Effects**: canvas-confetti for celebration effects, Howler.js for audio playback
- **Build Tool**: Vite with path aliases (@/ for client/src, @shared/ for shared)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints under /api prefix
- **AI Integration**: OpenAI via Replit AI Integrations for poem generation
- **Development**: tsx for TypeScript execution, Vite dev server with HMR

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: shared/schema.ts
- **Migrations**: Drizzle Kit (drizzle-kit push for schema sync)
- **Tables**: 
  - `wishes` - stores birthday messages with recipient info and open status
  - `conversations` and `messages` - for AI chat functionality

### API Structure
- Routes defined in shared/routes.ts with Zod validation
- `/api/wishes/:id` - GET wish by ID
- `/api/wishes/:id/open` - POST mark wish as opened
- `/api/ai/generate-poem` - POST generate romantic poem via AI

### Build Process
- Frontend: Vite builds to dist/public
- Backend: esbuild bundles server to dist/index.cjs
- Shared code in /shared accessible to both client and server

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via DATABASE_URL environment variable
- **Drizzle ORM**: Type-safe database queries with automatic schema inference

### AI Services
- **OpenAI API**: Used via Replit AI Integrations
  - Environment variables: AI_INTEGRATIONS_OPENAI_API_KEY, AI_INTEGRATIONS_OPENAI_BASE_URL
  - Features: Poem generation, chat completions, image generation (gpt-image-1)

### Key NPM Packages
- **UI**: @radix-ui/* primitives, class-variance-authority, tailwind-merge
- **Forms**: react-hook-form with @hookform/resolvers, zod validation
- **Audio**: howler for cross-browser audio playback
- **Effects**: canvas-confetti for celebration animations
- **Data**: @tanstack/react-query for async state management
- **Dates**: date-fns for date formatting

### Fonts (External)
- Google Fonts: 'Architects Daughter' (handwritten style), 'Outfit' (UI text), 'DM Sans', 'Fira Code', 'Geist Mono'