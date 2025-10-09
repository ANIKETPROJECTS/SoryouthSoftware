# Soryouth Renewable Energy - Solar EPC CRM System

## Overview

This is a comprehensive Customer Relationship Management (CRM) system designed for Soryouth Renewable Energy Pvt Ltd, a Solar EPC (Engineering, Procurement, and Construction) company operating across India. The application is currently a fully functional frontend prototype with 19 distinct modules covering the entire solar project lifecycle - from lead generation through installation, maintenance, and performance monitoring.

The system features a modern, enterprise-grade UI built with React and TypeScript, implementing a solar energy-themed design with green/white color schemes and comprehensive data visualization capabilities. Currently using in-memory storage for demonstration purposes, the application is architected to support future PostgreSQL database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Core Framework**: React 18.3.1 with TypeScript, using Vite 5.4.20 for build tooling and development server. The application follows a component-based architecture with client-side routing handled by Wouter 3.3.5.

**State Management**: TanStack Query 5.60.5 manages server state and data fetching, with queries configured for manual refetching to optimize performance. The query client is configured with custom fetch functions that handle authentication (401 responses) and error states consistently across the application.

**Design System**: Built on shadcn/ui component library (Radix UI primitives) with Tailwind CSS 3.4.17 for styling. The design follows Material Design principles adapted for enterprise use, with:
- Custom theme system supporting light/dark modes
- Green color palette (primary: `142 76% 36%`) reflecting solar energy branding
- Responsive layouts with collapsible sidebar navigation
- Consistent spacing, typography (Inter font family), and component patterns

**UI Component Structure**: 
- Centralized layout with `SidebarProvider` wrapping the application
- Reusable components in `@/components/ui/` following atomic design principles
- Custom business components like `StatCard` for dashboard metrics
- Theme persistence using localStorage with `ThemeProvider` context

**Routing Strategy**: Flat routing structure with 19 main routes covering all CRM modules (Dashboard, Leads, Proposals, Projects, Surveys, Communications, Tasks, Documents, Tickets, Inventory, Invoicing, Subsidies, Performance, Vendors, Users, Analytics, Expenses, Feedback, Settings). Each route maps to a dedicated page component with isolated state and functionality.

**Data Visualization**: Recharts 2.15.2 for charts and graphs, with custom styling to match the application theme. Used extensively across Dashboard, Analytics, and Performance modules.

**Animation**: Framer Motion 11.13.1 for smooth transitions and micro-interactions, enhancing user experience without impacting performance.

### Backend Architecture

**Server Framework**: Express 4.21.2 with TypeScript 5.6.3 running on Node.js. Minimal implementation currently in place as the application uses in-memory storage for prototyping.

**Storage Layer**: Currently using `MemStorage` class implementing `IStorage` interface for CRUD operations. This abstraction allows seamless migration to database-backed storage without changing application logic. The storage interface includes methods for user management (getUser, getUserByUsername, createUser).

**API Design**: RESTful API structure with `/api` prefix for all endpoints. Middleware includes JSON parsing, URL encoding, request logging with timing, and centralized error handling. Response times and payloads are logged for debugging (truncated to 80 characters).

**Development Tools**: Custom Vite middleware for HMR (Hot Module Replacement) during development, with SSR template serving for production builds.

### Database Schema (Configured, Not Active)

**ORM**: Drizzle ORM 0.39.1 configured with PostgreSQL dialect, though currently not connected to an active database. Schema defined in `shared/schema.ts` with Zod validation integration via drizzle-zod.

**Current Schema**: 
- Users table with UUID primary keys, username (unique), and password fields
- Schema uses PostgreSQL-specific features (gen_random_uuid())
- Insert schemas generated with Zod for runtime validation

**Migration Strategy**: Drizzle Kit configured with migrations output to `./migrations` directory, ready for database provisioning. The `db:push` script is available for schema synchronization when database is added.

**Database Provider**: Neon Database serverless driver (@neondatabase/serverless) included but awaits DATABASE_URL environment variable for activation.

### Path Aliases and Module Resolution

TypeScript configured with path aliases for cleaner imports:
- `@/*` → `./client/src/*` (frontend components, pages, utilities)
- `@shared/*` → `./shared/*` (shared types, schemas)
- `@assets/*` → `./attached_assets/*` (static assets)

Module resolution set to "bundler" mode for optimal Vite compatibility.

## External Dependencies

### UI Component Libraries
- **Radix UI**: Complete set of unstyled, accessible component primitives (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, popover, select, slider, switch, tabs, toast, tooltip, and more)
- **shadcn/ui**: Pre-built components using Radix UI with Tailwind styling, configured in New York style variant
- **cmdk**: Command palette component for search functionality
- **Lucide React**: Icon library providing consistent iconography across the application

### Data Visualization
- **Recharts**: Charting library used for line charts, bar charts, area charts displaying revenue trends, installation progress, performance metrics, and analytics

### Form Management
- **React Hook Form**: Implied dependency via @hookform/resolvers for form state management
- **Zod**: Schema validation integrated with Drizzle ORM for type-safe data handling

### Styling
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins
- **class-variance-authority**: Creating variant-based component APIs
- **clsx & tailwind-merge**: Utility for conditional class merging

### Date Handling
- **date-fns**: Date manipulation and formatting library

### Development Tools
- **Vite Plugins**: Runtime error modal, cartographer (development only), dev banner (development only)
- **TypeScript**: Type checking with strict mode enabled
- **ESBuild**: Production server bundling

### Future Database Integration
- **Neon Database**: Serverless PostgreSQL provider (configured, awaiting provisioning)
- **Drizzle ORM**: Type-safe ORM with PostgreSQL dialect
- **connect-pg-simple**: PostgreSQL session store for Express (included but not active)

### Font Resources
- **Google Fonts**: Inter (UI text), JetBrains Mono (monospace/code) loaded via CDN