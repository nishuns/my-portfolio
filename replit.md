# Portfolio Website - Replit Configuration

## Overview

This is a personal portfolio website for a Full Stack Developer, built with a modern tech stack featuring React, TypeScript, Express, and Drizzle ORM. The application showcases professional experience, projects, skills, and achievements through an immersive, scroll-driven design with split-screen layouts and atmospheric visuals.

The portfolio follows a reference-based design approach with bold split-screen aesthetics, professional minimalism, and smooth scroll-driven narratives. It features dynamic content loading from a JSON configuration file and supports both light and dark mode themes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server
- **Wouter** for lightweight client-side routing
- **TanStack Query** for server state management
- **Tailwind CSS** with custom design system for styling
- **shadcn/ui** component library with Radix UI primitives

**Design System:**
- Custom color palette supporting light/dark modes via CSS variables
- Typography system with multiple font families (Shadows Into Light, Inter, Poppins, Montserrat, Playfair Display)
- Responsive spacing primitives using Tailwind's spacing scale
- Split-screen layouts with atmospheric depth and scroll-driven animations

**Key Components:**
- **Hero Section**: Fixed split-screen layout with personal introduction and atmospheric workspace imagery
- **Navigation**: Sticky navigation with smooth scroll behavior and mobile menu
- **Content Sections**: Modular components for Projects, Skills, Experience, Achievements, and Contact
- **MouseTrail**: Interactive visual effect following cursor movement
- **FontSwitcher**: User preference for typography customization

**Dynamic Configuration System:**
- **Fully JSON-driven portfolio**: All content (personal info, sections, projects, skills, experience) loaded from `client/src/portfolio-config.ts`
- **Zero-code updates**: Users can edit portfolio-config.ts to change all content without touching component code
- **Dynamic section rendering**: Sections array in config determines which components render and in what order
- **Type-safe configuration**: TypeScript interfaces ensure data consistency between config and components
- **Slide animations**: Sections slide in from opposite sides (700ms) and slide out on back navigation

**State Management:**
- React Query for server data fetching and caching
- Local state with React hooks for UI interactions
- LocalStorage for user preferences (font selection, theme)
- Configuration loaded via TypeScript import with @/ alias resolution

### Backend Architecture

**Server Framework:**
- **Express.js** with TypeScript for API routes
- **Node.js** runtime environment
- Development and production build scripts with esbuild

**Middleware & Features:**
- JSON and URL-encoded body parsing
- Request logging with duration tracking
- Error handling middleware
- Vite integration for development hot reload

**Storage Layer:**
- In-memory storage implementation (MemStorage class)
- Interface-based design for easy database migration
- User CRUD operations with UUID generation

**Development Tools:**
- Hot module replacement via Vite in development
- Static file serving for production builds
- TypeScript type checking across full stack

### Data Storage Solutions

**Current Implementation:**
- **In-Memory Storage**: JavaScript Map-based storage for user data
- UUID-based primary keys using Node's crypto module

**Database Schema (Drizzle ORM):**
- Configured for PostgreSQL via `@neondatabase/serverless`
- User table schema with username/password fields
- Zod schema validation integration via `drizzle-zod`
- Migration support through `drizzle-kit`

**Design Pattern:**
- Storage interface abstraction (`IStorage`) allows swapping implementations
- Currently using `MemStorage` class
- Ready for database implementation (Drizzle ORM configured for PostgreSQL)

### External Dependencies

**UI Component Libraries:**
- **Radix UI**: Comprehensive set of accessible, unstyled components (accordion, dialog, dropdown, tooltip, etc.)
- **shadcn/ui**: Pre-built component system built on Radix UI and Tailwind CSS
- **Lucide React**: Icon library for consistent iconography
- **cmdk**: Command menu component
- **embla-carousel-react**: Carousel/slider functionality

**Form & Validation:**
- **React Hook Form**: Form state management
- **@hookform/resolvers**: Validation resolver utilities
- **Zod**: Schema validation library

**Styling:**
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **tailwind-merge & clsx**: Conditional class name utilities

**Development Tools:**
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling
- **@replit/vite-plugin-dev-banner**: Development environment indicator

**Database & ORM:**
- **Drizzle ORM**: TypeScript ORM for SQL databases
- **@neondatabase/serverless**: Neon serverless PostgreSQL driver
- **connect-pg-simple**: PostgreSQL session store (for future session management)

**Utility Libraries:**
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **vaul**: Drawer component primitives

**Build Tools:**
- **esbuild**: Fast JavaScript bundler for server code
- **tsx**: TypeScript execution for development
- **PostCSS & Autoprefixer**: CSS processing