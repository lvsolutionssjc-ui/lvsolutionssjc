# LV Solutions - Drywall & Steel Frame Web Application

## Overview

LV Solutions is a comprehensive web application for a construction company specializing in Drywall and Steel Frame services. The application features a modern marketing website with lead generation capabilities and an administrative dashboard for managing customer inquiries and quotes.

The system is built with a full-stack architecture using React for the frontend, Node.js/Express for the backend, and is designed to handle quote requests, file uploads, and lead management efficiently.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: TailwindCSS with shadcn/ui component library for consistent UI elements
- **Animations**: Framer Motion for smooth page transitions and component animations
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation schemas
- **Theme**: Dark mode enabled by default with custom color schemes

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **File Upload**: Multer middleware for handling file uploads (PDF, images)
- **API Design**: RESTful endpoints for lead management and admin operations
- **Session Management**: In-memory storage with planned database persistence
- **Validation**: Shared Zod schemas between frontend and backend

### Database Design
- **Users Table**: Admin authentication with username/password
- **Leads Table**: Customer inquiries with contact info, service type, project details, and file attachments
- **Schema Location**: Shared schema definitions in `/shared/schema.ts`
- **Migration Strategy**: Drizzle Kit for database migrations

### Component Structure
- **Page Components**: Home (marketing site) and Admin (dashboard)
- **UI Components**: Comprehensive shadcn/ui component library
- **Business Components**: Hero section, Services showcase, Quote form, Admin dashboard
- **Utility Components**: Navigation, Footer, and specialized form components

### Key Features
1. **Marketing Website**: Hero section with video backgrounds, service cards, about section
2. **Quote System**: Multi-field form with file upload capability and phone number formatting
3. **Admin Dashboard**: Lead management with filtering, status updates, and CSV export
4. **File Management**: Secure file upload with type and size validation
5. **Responsive Design**: Mobile-first approach with adaptive layouts

### Development Configuration
- **Hot Module Replacement**: Vite development server with fast refresh
- **TypeScript**: Strict type checking across the entire codebase
- **Path Aliases**: Configured for clean imports (@/ for client, @shared for shared code)
- **Code Quality**: ESLint and TypeScript compiler checks

## External Dependencies

### Core Framework Dependencies
- **React 18**: Frontend library with hooks and modern features
- **Vite**: Fast build tool and development server
- **Express.js**: Backend web application framework
- **TypeScript**: Static type checking for both frontend and backend

### Database & ORM
- **Drizzle ORM**: Type-safe database ORM for PostgreSQL
- **@neondatabase/serverless**: PostgreSQL client optimized for serverless environments
- **Drizzle Kit**: Database migration and schema management tool

### UI & Styling
- **TailwindCSS**: Utility-first CSS framework
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **Framer Motion**: Animation library for React components
- **class-variance-authority**: Utility for creating variant-based component APIs

### Form & Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **Zod**: Schema validation library for TypeScript

### State Management & API
- **TanStack React Query**: Server state management and data fetching
- **Wouter**: Lightweight routing library for React

### File & Data Handling
- **Multer**: Middleware for handling multipart/form-data (file uploads)
- **date-fns**: Modern JavaScript date utility library

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment

### Styling Utilities
- **clsx**: Utility for constructing className strings conditionally
- **tailwind-merge**: Utility for merging Tailwind CSS classes