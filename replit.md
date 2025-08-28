# Overview

QR Scanner Pro is a professional QR code scanning application that combines camera-based QR code detection with scan history management and in-app browsing capabilities. The app is built as a full-stack web application featuring a React frontend with a modern UI (using Shadcn/UI components) and an Express.js backend for scan data management. The application provides real-time QR code scanning through device cameras, stores scan history locally and on the server, and includes an integrated browser for viewing scanned URLs without leaving the app.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built using React with TypeScript and follows a component-based architecture. The UI is styled using Tailwind CSS with the Shadcn/UI design system for consistent, modern components. The app uses Wouter for client-side routing and React Query (TanStack Query) for server state management.

**Key architectural decisions:**
- **Component Structure**: Organized into pages (`/pages`), reusable components (`/components`), and UI primitives (`/components/ui`)
- **State Management**: Hybrid approach using local state for UI interactions and React Query for server data synchronization
- **Styling**: Tailwind CSS with CSS variables for theming support and consistent design tokens
- **Build System**: Vite for fast development and optimized production builds

## Backend Architecture
The server follows a REST API pattern built with Express.js and includes a pluggable storage abstraction. Currently implemented with in-memory storage but designed to support database integration.

**Key architectural decisions:**
- **Storage Abstraction**: Interface-based storage system (`IStorage`) allows switching between memory storage and database implementations
- **API Design**: RESTful endpoints for CRUD operations on scan data (`/api/scans`)
- **Validation**: Zod schema validation for type-safe API requests and responses
- **Development Setup**: Vite integration for seamless full-stack development with hot module replacement

## Data Layer
The application uses a dual storage approach for scan data persistence:

**Local Storage**: Browser localStorage for offline access and immediate response
**Server Storage**: Currently in-memory storage with plans for PostgreSQL integration using Drizzle ORM

**Schema Design**: 
- Scans include content, type (URL, text, contact, etc.), title, and timestamp
- Shared TypeScript types between client and server ensure type safety
- Drizzle schema definition prepared for PostgreSQL migration

## Camera Integration
QR code scanning utilizes the Web MediaDevices API for camera access with a custom scanner implementation:

**Scanner Features**:
- Environment-facing camera preference for better QR code detection
- Canvas-based frame processing for QR code recognition
- Error handling for camera permissions and device compatibility
- Flash control and auto-focus capabilities

## UI/UX Design Patterns
The interface follows mobile-first responsive design principles:

**Navigation**: Bottom tab navigation for mobile-optimized experience
**Modals**: Full-screen overlays for camera scanning and in-app browsing
**Progressive Enhancement**: Graceful fallbacks for devices without camera support
**Accessibility**: ARIA labels and keyboard navigation support throughout

# External Dependencies

## Frontend Dependencies
- **React & TypeScript**: Core framework with type safety
- **Vite**: Build tool and development server with HMR support
- **Wouter**: Lightweight client-side router
- **TanStack React Query**: Server state management and caching
- **Tailwind CSS**: Utility-first CSS framework
- **Shadcn/UI**: Pre-built accessible component library using Radix UI primitives
- **React Hook Form**: Form handling with validation support

## Backend Dependencies
- **Express.js**: Web server framework
- **Drizzle ORM**: Type-safe PostgreSQL ORM (configured but not yet implemented)
- **Neon Database**: PostgreSQL database service integration
- **Zod**: Runtime type validation and schema definition
- **ESBuild**: Fast JavaScript bundler for production builds

## Development Tools
- **TypeScript**: Static type checking across the entire stack
- **PostCSS**: CSS processing with Tailwind CSS integration
- **Replit Integration**: Development environment optimizations for Replit platform

## Planned Integrations
- **PostgreSQL Database**: Migration from memory storage to persistent database using Drizzle ORM
- **Additional QR Types**: Extended support for WiFi networks, contact cards, and other QR code formats
- **PWA Capabilities**: Service worker integration for offline functionality