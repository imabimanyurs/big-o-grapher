# Big O Notation Complexity Visualizer

## Overview

An interactive educational web application that visualizes algorithm complexity using Big O notation. The application allows users to explore how different complexity functions (O(1), O(log n), O(√n), O(n), O(n log n), O(n²), O(n³), O(2ⁿ), O(n!)) scale as input size increases from 1 to 100. Built as a single-page dashboard with real-time interactive visualization using chart components and a slider control.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool and development server.

**UI Component System**: Shadcn/ui with Radix UI primitives, providing a comprehensive component library built on Tailwind CSS. The design follows the "new-york" style variant with a neutral color palette and CSS variables for theming.

**Routing**: Wouter for lightweight client-side routing (currently single-page application with Home and NotFound routes).

**State Management**: React hooks (useState, useMemo) for local component state. TanStack Query (React Query) configured for server state management with custom query client configuration (infinite stale time, no automatic refetching).

**Styling**: Tailwind CSS with custom configuration extending the base theme with design tokens for borders, colors (HSL-based with alpha channel support), and custom spacing. Supports light/dark theme via ThemeProvider context with localStorage persistence.

**Chart Visualization**: Recharts library for rendering the line chart visualization of complexity functions. The application dynamically switches between linear and logarithmic scales based on input size.

**Type Safety**: Full TypeScript implementation with path aliases configured for clean imports (@/, @shared/, @assets/).

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js.

**Development Setup**: Custom Vite middleware integration for hot module replacement during development. Production builds serve static assets from dist/public.

**API Structure**: Designed for RESTful endpoints with /api prefix convention. Currently minimal implementation with extensible route registration system.

**Request Logging**: Custom middleware logging API requests with method, path, status code, duration, and truncated JSON responses (80 character limit).

**Build Process**: 
- Client: Vite builds React application to dist/public
- Server: esbuild bundles Express server to dist/index.js with ESM format and external packages

### Data Storage Solutions

**ORM**: Drizzle ORM configured for PostgreSQL with schema definitions in shared/schema.ts.

**Database Provider**: Neon serverless PostgreSQL (@neondatabase/serverless package).

**Schema Management**: 
- Migration output directory: ./migrations
- Schema-to-Zod validation using drizzle-zod
- Current schema includes users table with id (UUID), username (unique), and password fields

**In-Memory Fallback**: MemStorage class implementing IStorage interface for development/testing without database dependency. Uses Map-based storage for users.

**Session Management**: connect-pg-simple package included for PostgreSQL-backed Express sessions (not yet implemented).

### Design System

**Typography**: Multi-font approach with Inter/IBM Plex Sans for UI text, JetBrains Mono/Fira Code for code/notation display. Type scale ranges from text-sm to text-6xl for hierarchical emphasis.

**Component Design**: Material Design-inspired data visualization principles combined with educational platform aesthetics. Emphasis on "Clarity Through Visual Hierarchy" with progressive disclosure.

**Layout Strategy**: 
- Single-page dashboard with two-zone structure
- Control panel (15-20% viewport height) with slider and value display
- Visualization canvas (remaining space) with responsive scaling
- Tailwind spacing system (4, 6, 8, 12, 16 scale)

**Interaction Patterns**: 
- Large touch targets for accessibility
- Real-time value updates as slider moves
- Hover elevation states for interactive elements
- Focus-visible ring styles for keyboard navigation

### External Dependencies

**UI Libraries**:
- Radix UI primitives (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, tooltip)
- cmdk for command palette functionality
- embla-carousel-react for carousel components
- lucide-react for icon system
- vaul for drawer component

**Styling & Utilities**:
- class-variance-authority for component variant management
- clsx and tailwind-merge (via cn utility) for conditional className composition
- date-fns for date manipulation

**Forms & Validation**:
- react-hook-form for form state management
- @hookform/resolvers for validation schema integration
- zod (via drizzle-zod) for schema validation

**Data Visualization**:
- recharts for charting components

**Development Tools**:
- @replit/vite-plugin-runtime-error-modal for error overlays
- @replit/vite-plugin-cartographer and @replit/vite-plugin-dev-banner for Replit-specific development features (development-only)

**Build Dependencies**:
- PostCSS with Tailwind CSS and Autoprefixer
- esbuild for server bundling
- tsx for TypeScript execution in development
- drizzle-kit for database migrations

**Database**:
- PostgreSQL via Neon serverless driver
- Connection via DATABASE_URL environment variable
- Drizzle ORM for query building and schema management