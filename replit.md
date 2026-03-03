# replit.md

## Overview
This full-stack web application serves as a dental practice AI agent demo platform, enabling users to experience conversational AI for dental services, including inbound inquiries and outbound marketing. The platform integrates a React frontend, an Express.js backend, and a PostgreSQL database via Drizzle ORM. It supports a comprehensive Stripe subscription billing system, live API integrations for real-time WhatsApp messaging, and dedicated landing pages for various industries like real estate and white-label resellers. The vision is to provide a versatile AI sales agent solution for businesses.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Library**: shadcn/ui (built on Radix UI)
- **Styling**: Tailwind CSS with custom CSS variables
- **State Management**: TanStack React Query for server state
- **Routing**: Wouter
- **Internationalization**: Custom language context for English and Arabic (with RTL support)
- **Design Principles**: Mobile-first, responsive design, consistent branding across industry-specific landing pages (dental, real estate, resellers). UI elements like navigation and chat bubbles maintain LTR layout, while text inside changes for RTL.

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript (ES modules)
- **API Style**: RESTful API
- **Database ORM**: Drizzle ORM
- **Build Tool**: esbuild for production, tsx for development

### Data Storage Solutions
- **Database**: PostgreSQL (Neon Database)
- **ORM**: Drizzle ORM with automatic migrations
- **Schema**: Shared definitions in `/shared/schema.ts`
- **Storage Implementation**: `DatabaseStorage` class for persistent data

### Key Components
- **Database Schema**: `users`, `demo_scenarios`, `leads` tables.
- **API Endpoints**: CRUD operations for demo scenarios and leads; Stripe payment intent and subscription management; proxy for external API calls.
- **External Live API Integration**: Integration with `https://app.getgrunt.co/api/demo/trigger-scenario` for live outbound WhatsApp messages, supporting scenarios like `crown-treatment-followup`, `root-canal-followup`.
- **Frontend Features**:
    - **Landing Pages**: Multi-section marketing pages (dental, real estate, resellers, e-commerce, market research) with hero, benefits, testimonials, pricing, and FAQ.
    - **Demo Interface**: Interactive chat simulation for inbound scenarios and live API integration for outbound.
    - **Language Support**: English and Arabic with automatic RTL layout switching.
    - **Payment Flow**: Secure Stripe integration for one-time setup fees and recurring subscriptions, including a multi-step consultation modal with form validation.
    - **Email System**: Redesigned founder welcome emails, customer receipts, and admin notifications.

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React
- **Component Libraries**: Radix UI, shadcn/ui
- **Styling**: Tailwind CSS, class-variance-authority
- **Data Fetching**: TanStack React Query
- **Form Handling**: React Hook Form, Zod
- **Icons**: Lucide React
- **Payment Processing**: Stripe Elements (client-side)

### Backend Dependencies
- **Web Framework**: Express.js
- **Database**: Neon Database (PostgreSQL)
- **ORM**: Drizzle ORM
- **Payment Processing**: Stripe API (server-side)
- **External API**: `app.getgrunt.co` for outbound demo scenarios
- **Email Service**: For sending transactional and marketing emails.

### Development Tools
- **Build System**: Vite (frontend), esbuild (backend)
- **Type Checking**: TypeScript
- **Linting/Formatting**: Configured for TypeScript and React
- **Database Migrations**: Drizzle Kit