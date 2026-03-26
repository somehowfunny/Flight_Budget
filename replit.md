# FlightFinder - Travel Deal Discovery Application

## Overview

FlightFinder is a modern web application that helps users discover amazing flight deals based on their budget and travel dates. The application searches multiple platforms and presents flight options in a visually appealing, discovery-first interface inspired by travel industry leaders like Airbnb, Google Flights, and Skyscanner.

The application transforms flight searching from a utility into an engaging discovery experience, emphasizing the thrill of finding unexpected destinations at great prices with clear pricing, direct booking links, and transparent information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and caching

**UI Component System:**
- Shadcn UI component library with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theming system supporting light/dark modes via ThemeProvider
- Design system based on "New York" style variant with neutral color palette

**State Management:**
- React Query for asynchronous server state with optimistic updates
- React hooks for local component state
- Context API for theme state management

**Styling Architecture:**
- CSS custom properties for theming (HSL color space)
- Responsive design using Tailwind breakpoints (md, lg)
- Typography system using Inter and Plus Jakarta Sans fonts
- Consistent spacing scale using Tailwind units (2, 4, 6, 8, 12, 16, 20, 24)

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server and API routing
- Node.js runtime with ES modules
- TypeScript for type safety across the stack

**API Design:**
- RESTful API endpoints under `/api` prefix
- JSON request/response format
- Centralized error handling middleware
- Request/response logging middleware for debugging

**Development Setup:**
- Vite middleware integration for HMR in development
- Separate build processes for client and server
- Static file serving in production

### Data Layer

**Schema Definition:**
- Drizzle ORM for type-safe database operations
- PostgreSQL as the primary database (via Neon serverless)
- Zod schemas for runtime validation aligned with database schema
- Shared schema definitions between client and server

**Data Models:**
- Users table with authentication credentials
- Flight search request/response schemas
- Flight result schema with comprehensive flight details

**Storage Strategy:**
- In-memory storage implementation (MemStorage) for user data
- Can be swapped with database-backed storage without API changes
- UUID-based primary keys for distributed system compatibility

### External Dependencies

**Third-Party APIs:**
- Amadeus Flight API for real-time flight data
  - OAuth2 authentication with token caching
  - Flight offers search endpoint
  - Location/airport data lookup
  - Credentials managed via environment variables (AMADEUS_CLIENT_ID, AMADEUS_CLIENT_SECRET)
  - Searches all selected departure airports × popular destinations in parallel
  - Deduplicates results by destination keeping the cheapest offer across origins

**Database Services:**
- Neon Serverless PostgreSQL
  - Connection via DATABASE_URL environment variable
  - Drizzle ORM integration for migrations and queries
  - Connection pooling handled by @neondatabase/serverless

**UI Component Libraries:**
- Radix UI primitives for accessible, unstyled components
- Lucide React for consistent iconography
- date-fns for date formatting and manipulation
- Embla Carousel for carousel functionality

**Development Tools:**
- Replit-specific plugins for development environment
  - Runtime error overlay
  - Cartographer for code navigation
  - Development banner

**Form Handling:**
- React Hook Form with Zod resolvers for form validation
- Type-safe form schemas using Zod

**Build & Deployment:**
- esbuild for server bundling (ESM format)
- Vite for client bundling with code splitting
- Environment-based configuration (development/production)