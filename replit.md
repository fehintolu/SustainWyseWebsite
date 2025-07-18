# replit.md

## Overview

SustainWyse is a modern full-stack web application built as an AI-powered ESG (Environmental, Social, and Governance) compliance platform. The application helps startups and SMEs in emerging markets measure, report, and improve their sustainability performance. It features a marketing landing page with contact forms, demo booking, and comprehensive information about the platform's capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Components**: Radix UI primitives with custom styled components

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints for contact forms and demo bookings
- **Development**: Hot module replacement via Vite integration in development mode

### Data Storage
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured via Neon Database)
- **Schema**: Centralized schema definitions in shared directory
- **Development Storage**: In-memory storage implementation for development/testing

## Key Components

### Frontend Components
1. **Landing Page Sections**: Hero, product features, pricing, testimonials, about
2. **Interactive Forms**: Contact forms with validation using React Hook Form and Zod
3. **UI Components**: Comprehensive set of reusable components (buttons, dialogs, forms, etc.)
4. **Responsive Design**: Mobile-first approach with Tailwind CSS

### Backend Components
1. **API Routes**: Contact form submission and demo booking endpoints
2. **Storage Layer**: Abstracted storage interface with memory and database implementations
3. **Middleware**: Request logging, JSON parsing, and error handling
4. **Development Server**: Integrated Vite development server for hot reloading

### Shared Components
1. **Database Schema**: Shared TypeScript definitions for users and contacts
2. **Validation Schemas**: Zod schemas for form validation and API data validation
3. **Type Definitions**: Shared TypeScript types across frontend and backend

## Data Flow

1. **User Interaction**: Users interact with the landing page and fill out contact/demo forms
2. **Form Validation**: Client-side validation using React Hook Form with Zod schemas
3. **API Requests**: Form submissions sent to Express.js API endpoints
4. **Data Processing**: Backend validates data and stores in database via Drizzle ORM
5. **Response Handling**: Success/error responses handled by TanStack Query
6. **UI Updates**: Toast notifications and form state updates provide user feedback

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React, React DOM, React Hook Form
- **UI Library**: Radix UI components, Lucide React icons
- **Styling**: Tailwind CSS, class-variance-authority for component variants
- **Database**: Drizzle ORM, Neon Database serverless PostgreSQL
- **Validation**: Zod for schema validation
- **State Management**: TanStack Query for server state

### Development Dependencies
- **Build Tools**: Vite, TypeScript, ESBuild
- **Development**: tsx for TypeScript execution, Replit-specific plugins

### Database Schema
- **Users Table**: Basic user authentication structure (id, username, password)
- **Contacts Table**: Contact form submissions (name, email, company, message, type, timestamp)

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React application to `dist/public`
2. **Backend Build**: ESBuild bundles Express server to `dist/index.js`
3. **Database**: Drizzle migrations applied via `drizzle-kit push`

### Environment Configuration
- **Development**: Local development with Vite dev server and tsx
- **Production**: Node.js server serving built React app and API
- **Database**: PostgreSQL connection via environment variable `DATABASE_URL`

### File Structure
- **Client**: React application in `client/` directory
- **Server**: Express.js backend in `server/` directory  
- **Shared**: Common schemas and types in `shared/` directory
- **Configuration**: Build and development configs in root directory

The application is designed to be easily deployable on platforms like Replit, with proper environment variable configuration for the PostgreSQL database connection.