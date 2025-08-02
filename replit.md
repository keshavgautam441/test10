# Portfolio Website

## Overview

This is a professional portfolio website for Keshav Gautam, an HR Manager and AI Innovator. The application is built as a single-page React application with a Node.js/Express backend, featuring a clean, modern design with multiple sections including home, about, resume, projects, gallery, testimonials, and contact.

The portfolio showcases professional achievements, educational background, and expertise in HR management, AI technologies, and content creation. It includes a functional contact form that allows visitors to reach out directly through the website.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for robust form management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture  
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API endpoints for contact form submission and data retrieval
- **Database Layer**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Storage**: Currently uses in-memory storage with interfaces designed for easy database integration
- **Session Management**: Prepared for session handling with connect-pg-simple

### Database Schema
The application defines two main entities:
- **Users**: For potential authentication with username/password fields
- **Contacts**: For storing contact form submissions with name, email, subject, message, and timestamp

### Component Structure
- **Sidebar Navigation**: Fixed sidebar with profile section and navigation menu
- **Section-based Layout**: Modular sections (Home, About, Resume, Projects, Gallery, Testimonials, Contact)
- **Responsive Design**: Mobile-first approach with collapsible sidebar and touch-friendly interactions
- **UI Components**: Extensive use of Radix UI primitives through shadcn/ui for accessibility

### Development Configuration
- **Module System**: ESM modules throughout the stack
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)
- **TypeScript**: Strict mode enabled with comprehensive type checking
- **CSS Processing**: PostCSS with Tailwind CSS and Autoprefixer

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React with React DOM for rendering
- **Component Library**: Radix UI primitives via shadcn/ui for accessible components
- **Styling**: Tailwind CSS with class-variance-authority for component variants
- **State Management**: TanStack React Query for server state
- **Form Management**: React Hook Form with Hookform Resolvers
- **Validation**: Zod for schema validation
- **Icons**: Lucide React for consistent iconography
- **Carousel**: Embla Carousel React for image galleries
- **Utilities**: clsx, date-fns for date formatting, cmdk for command interfaces

### Backend Dependencies
- **Server Framework**: Express.js for HTTP server
- **Database**: Neon Database serverless PostgreSQL
- **ORM**: Drizzle ORM with Drizzle Zod for schema validation
- **Session Storage**: connect-pg-simple for PostgreSQL session storage
- **Development**: tsx for TypeScript execution, esbuild for production builds

### Development Tools
- **Build Tool**: Vite with React plugin and runtime error overlay
- **Replit Integration**: Vite plugin cartographer for Replit environment
- **TypeScript**: Full-stack TypeScript configuration
- **Database Migrations**: Drizzle Kit for database schema management

### Hosting & Infrastructure
- **Database**: Neon Database (serverless PostgreSQL)
- **Environment**: Configured for Replit deployment with development banner
- **Build Process**: Vite for frontend, esbuild for backend bundling