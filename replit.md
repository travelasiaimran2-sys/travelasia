# Overview

This is a full-stack travel agency website built with React, Express, and PostgreSQL. The application serves as a professional travel service platform where users can browse travel information and submit contact inquiries. The frontend features a modern, responsive design using shadcn/ui components with Tailwind CSS, while the backend provides a REST API for handling contact form submissions. The application uses Drizzle ORM for database management and includes comprehensive form validation using Zod schemas.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript running in a Vite development environment
- **UI Library**: shadcn/ui components providing a comprehensive set of accessible, customizable components
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Routing**: Wouter for client-side routing with simple route definitions
- **State Management**: React Hook Form for form state with Zod validation, TanStack Query for server state management
- **Design System**: Consistent component library with variants using class-variance-authority

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for contact form operations (POST /api/contact, GET /api/contact)
- **Data Storage**: In-memory storage implementation with interface for easy database migration
- **Validation**: Shared Zod schemas between frontend and backend for type safety
- **Development**: Hot reload with Vite integration for full-stack development

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe queries
- **Schema**: Two main tables - users (for authentication) and contact_submissions (for form data)
- **Migrations**: Drizzle Kit handles schema migrations with SQL generation
- **Validation**: Database schema validation using drizzle-zod for runtime type checking

## Build System
- **Frontend Build**: Vite for fast development and optimized production builds
- **Backend Build**: esbuild for server-side TypeScript compilation
- **Development**: Unified development server with Vite middleware integration
- **TypeScript**: Shared configuration across client, server, and shared modules

# External Dependencies

## UI and Styling
- **Radix UI**: Headless component primitives for accessibility and behavior
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Consistent icon library for UI elements
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind

## Data Management
- **TanStack React Query**: Server state management with caching and synchronization
- **React Hook Form**: Form state management with performance optimization
- **Zod**: Runtime type validation for forms and API data

## Database and ORM
- **Drizzle ORM**: Type-safe SQL query builder and schema management
- **PostgreSQL**: Primary database (configured via Neon serverless)
- **Drizzle Kit**: Migration tool and schema management

## Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking across the entire stack
- **esbuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment optimization with error overlay and cartographer