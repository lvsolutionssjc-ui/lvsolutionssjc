# LV Solutions - Drywall & Steel Frame Web Application

## Overview

LV Solutions is a comprehensive web application for a construction company specializing in Drywall and Steel Frame services. The application features a modern marketing website with real video backgrounds, advanced logo effects, and a WhatsApp-integrated quote system that generates pre-formatted messages for direct client communication.

The system is built with React for the frontend and uses a WhatsApp integration approach instead of traditional database storage for lead management.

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
- **Runtime**: Node.js with Express.js framework (minimal backend for serving static assets)
- **Communication**: WhatsApp API integration for client communication
- **No Database**: System uses WhatsApp pre-formatted messages instead of traditional data storage
- **Validation**: Zod schemas for form validation before WhatsApp message generation

### WhatsApp Integration
- **Company Number**: 12987098089
- **Message Format**: Professional pre-formatted messages with emoji icons
- **Data Included**: Name, WhatsApp, service type, project location, square footage, urgency level, additional details
- **Urgency Levels**: Portuguese translations (URGENTE, EMERGENCIAL, etc.)
- **Direct Opening**: Opens WhatsApp app directly on user's device

### Component Structure
- **Page Components**: Home (marketing site with integrated WhatsApp system)
- **UI Components**: Comprehensive shadcn/ui component library
- **Business Components**: Hero section with video backgrounds, Services showcase with corresponding videos, WhatsApp quote form
- **Utility Components**: Navigation, Footer with developer credits, and specialized form components
- **Video Assets**: Real drywall and steel frame videos integrated throughout the site

### Key Features
1. **Marketing Website**: Hero section with real video backgrounds, service cards with corresponding videos, about section
2. **WhatsApp Quote System**: Form generates pre-formatted WhatsApp messages with all project details
3. **Video Integration**: Real drywall and steel frame videos used as backgrounds throughout the site
4. **Advanced Logo Effects**: 150% size increase with glow effects following transparent shapes
5. **Portuguese Localization**: Complete Portuguese interface with proper urgency translations
6. **Developer Credits**: Professional footer with Arckane Codex branding and website link
7. **Responsive Design**: Mobile-first approach with adaptive layouts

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