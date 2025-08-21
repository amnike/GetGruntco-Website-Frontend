# replit.md

## Overview

This is a full-stack web application for a dental practice AI agent demo platform. The application allows users to experience conversational AI scenarios for dental services, including both inbound inquiries and outbound marketing campaigns. It features a React frontend with TypeScript, an Express.js backend, and uses Drizzle ORM with PostgreSQL for persistent data storage.

## Recent Changes (August 21, 2025)
- ✓ Added PostgreSQL database integration with Neon Database
- ✓ Replaced in-memory storage with DatabaseStorage class
- ✓ Applied database schema with demo scenarios and leads tables
- ✓ Maintained all existing functionality with persistent data storage
- ✓ Implemented complete Stripe subscription billing system
- ✓ Setup fee charged immediately ($19.99 "DUE TODAY")
- ✓ Automatic monthly billing starts 7 days after initial payment
- ✓ Real Stripe Elements integration for secure payment processing
- ✓ Customer and subscription data saved to database upon payment
- ✓ Updated content: trial period changed from 30-day to 7-day
- ✓ Updated copyright year to 2025 in footer
- ✓ Updated final guarantee text from "No setup fees" to "Setup assistance included"
- ✓ Added proper navigation links: Enterprise plan now opens consultation modal
- ✓ Fixed "Start Your Free Trial" button to scroll to pricing section
- ✓ Added FAQ navigation functionality in footer links
- ✓ Added new FAQ question explaining difference between AI agent and WhatsApp Business API
- ✓ Enhanced setup FAQ to include clinic system integration and patient data analysis for training
- ✓ Updated problem statement to reflect reality: patients don't show up/cancel vs choosing cheaper alternatives
- ✓ Updated dormant patients problem to focus on database utilization vs appointment booking rates
- ✓ Added FAQ about voice message capabilities - AI can listen to and respond with voice notes  
- ✓ Added proper payment method logos (Visa, Mastercard, AMEX, Discover) to checkout page for customer trust
- ✓ Updated testimonials: Dr. Sarah Ahmed → Jeff Clarke (Executive Director), Dr. Michael Chen → Dr Cathy (Clinical Director)
- ✓ Added Dr. Harper (Willow Creek Dental) and Dr. Walker (Dental Specialist) testimonials before Dr. Cathy
- ✓ Added video thumbnails to prevent blank screens on mobile - fast loading with immediate visual feedback
- ✓ Fixed logo to keep brand text consistent across both English and Arabic versions
- ✓ Kept navbar layout LTR for both languages - only content text changes to Arabic
- ✓ Fixed chat bubbles and icons to stay LTR layout while only text inside changes to RTL for Arabic
- ✓ Updated contact information from Dubai office to USA office with new address and phone number
- ✓ Changed copyright to "© 2025 DentalSales AI by Grunt. All rights reserved." for both languages
- ✓ Fixed footer logo and copyright to stay LTR in both English and Arabic versions
- ✓ Implemented live API integration for Outbound Demo section
- ✓ Wired up real API calls to https://app.getgrunt.co/api/demo/trigger-scenario
- ✓ Added two live scenario options: Crown Treatment Follow-up, Root Canal Follow-up
- ✓ Real WhatsApp messages now sent to user's phone number upon scenario trigger
- ✓ Removed old database-based outbound scenarios in favor of live API integration
- ✓ Fixed CORS issues by creating backend proxy route for external API calls
- ✓ Eliminated chat interface from outbound demos - now shows only toast notifications
- ✓ Clean separation: inbound demos show chat simulation, outbound demos trigger live API only
- ✓ Created comprehensive resellers/white-label partner landing page at /resellers
- ✓ Added interactive profit calculator showing 60/40 revenue split
- ✓ Built conversion-focused page with success stories, FAQ, and partner benefits
- ✓ Extracted navbar component for consistent navigation across pages
- ✓ Added "Partners" link in main navigation for easy access to resellers page
- ✓ Completed 100% Arabic translation infrastructure for resellers page
- ✓ Added 80+ translation keys covering all content sections (testimonials, FAQ, CTA)
- ✓ All hardcoded English text replaced with t() function calls for full bilingual support
- ✓ Language picker hidden on resellers page per user preference
- ✓ Created complete real estate landing page at /real-estate route
- ✓ Real estate-specific branding: "SalesAgent AI" logo and "Win More Commission With AI" headline
- ✓ Industry-focused content: property inquiries, viewing conversions, lead reactivation
- ✓ Real estate demo scenarios: property inquiry, viewing requests, price negotiation
- ✓ Commission-based ROI calculator with $15k average commission
- ✓ Real estate testimonials from agents, brokers, and property specialists
- ✓ Real estate FAQ covering CRM integration, compliance, and market customization
- ✓ WhatsApp integration with real estate-specific message templates
- ✓ Real estate consultation modal for agency onboarding
- ✓ Fixed main landing page to show only 3 original dental plans (Starter, Professional, Enterprise)
- ✓ Improved button text visibility on real estate pricing section
- ✓ Added proper plan names (Basic, Growth, Custom) above pricing on real estate page
- ✓ Implemented clean URLs for checkout (/re-checkout?plan=basic instead of long database IDs)
- ✓ Fixed page titles for all pages: proper HTML titles instead of database IDs
- ✓ Added dynamic page titles: Landing, Real Estate, Resellers, and Checkout pages
- ✓ Fixed real estate page header spacing to match dental page exactly
- ✓ Added "Trusted by Leading Real Estate Agencies" section with scrolling logos
- ✓ Replicated exact structure and spacing from dental landing page
- ✓ Updated real estate page logos with authentic industry leaders: Knight Frank, RE/MAX, Royal LePage, Keller Williams
- ✓ Replaced consultation modal with full multi-step experience: contact validation → calendar picker → time selection → confirmation
- ✓ Added comprehensive form validation with real-time error messages and proper input format checking
- ✓ Mobile-optimized modal design with responsive sizing and touch-friendly interface
- ✓ Updated real estate page content: changed headline to "Tired of being glued to your phone to close a deal?"
- ✓ Added missing "Ready to capture leads wherever they reach out?" CTA section with "See It In Action Below" button
- ✓ Updated contact information: new phone number (+1 647 849 2962) and USA office address (Suite 200 - 651 North Broadway, Middletown, DE, 19709)
- ✓ Enhanced real estate consultation modal with multi-step process, form validation, and mobile optimization
- ✓ Fixed desktop testimonials visual balance by switching to 2-column centered layout (removed 5th testimonial)
- ✓ Implemented comprehensive form validation with real-time error messages and input format checking
- ✓ Mobile-optimized modal sizing and responsive design for better user experience
- ✓ CRITICAL: Fixed broken email system by rebuilding routes.ts from scratch after syntax errors
- ✓ Updated customer receipt email to simple, elegant format focusing on payment breakdown and next steps
- ✓ Removed colorful elements from receipt email - now clean, professional business receipt format
- ✓ Receipt shows: setup fee charged today, monthly subscription amount/date, and 12-hour setup call timeline
- ✓ Founder welcome emails completely redesigned with Nick's personal touch and LinkedIn hyperlink integration
- ✓ Admin notification emails working properly to nick@getgrunt.co with complete customer details for immediate follow-up
- ✓ All email flows tested and confirmed working for both dental and real estate checkout pages
- ✓ Universal email system now supports unlimited landing page variations without modification
- ✓ LinkedIn profile (https://www.linkedin.com/in/amnike) properly hyperlinked in founder welcome emails

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for development and building
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack React Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **Internationalization**: Custom language context supporting English and Arabic with RTL support

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Style**: RESTful API endpoints
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Build Tool**: esbuild for production bundling
- **Development**: tsx for TypeScript execution in development

### Data Storage Solutions
- **Database**: PostgreSQL (active with Neon Database connection)
- **ORM**: Drizzle ORM with automatic migrations
- **Schema Location**: Shared schema definitions in `/shared/schema.ts`
- **Storage Implementation**: DatabaseStorage class using PostgreSQL for persistent data

## Key Components

### Database Schema
The application uses three main tables:
- **users**: User authentication and management
- **demo_scenarios**: Predefined conversation scenarios for dental services
- **leads**: Customer lead information captured from demo interactions

### API Endpoints
- `GET /api/demo-scenarios` - Retrieve inbound demo scenarios only (outbound uses live API)
- `POST /api/demo-scenarios` - Create new demo scenarios
- `POST /api/leads` - Create new leads from demo interactions
- `GET /api/leads` - Retrieve lead information
- `POST /api/create-payment-intent` - Create Stripe payment intent and customer for setup fee
- `POST /api/confirm-payment` - Confirm payment and create subscription with 7-day trial

### External Live API Integration
- **Outbound Demo API**: `https://app.getgrunt.co/api/demo/trigger-scenario`
- **Method**: POST with `patientName`, `patientPhone`, `scenario` parameters
- **Scenarios**: `crown-treatment-followup`, `root-canal-followup`, `cleaning-preventive`
- **Functionality**: Triggers real WhatsApp messages to users, creates case records in external system

### Frontend Features
- **Landing Page**: Multi-section marketing page with hero, benefits, testimonials, pricing, and FAQ
- **Demo Interface**: Interactive chat simulation for inbound scenarios + live API integration for outbound scenarios
- **Live Outbound Demo**: Real-time API integration that sends actual WhatsApp messages to users
- **Resellers Page**: Comprehensive white-label partner program page with profit calculator and conversion elements
- **Language Support**: English and Arabic with automatic RTL layout switching
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Navigation**: Unified navbar component with Partners link for resellers program

### UI Components
- Comprehensive component library using shadcn/ui
- Custom components for demo interface, language switching, and marketing sections
- Consistent design system with CSS custom properties for theming

## Data Flow

1. **Inbound Demo Scenarios**: Pre-populated scenarios are loaded from the database
2. **Outbound Demo Integration**: Live API calls to external system for real scenario triggers
3. **User Interaction**: Users select demo type and scenarios (inbound: simulated, outbound: live API)
4. **Live API Processing**: For outbound demos, real case records created and WhatsApp messages sent
5. **Chat Simulation**: Inbound demos use frontend simulation with conversation flow
6. **Lead Capture**: User information is collected and sent to the backend
7. **Data Persistence**: Leads are stored in the database for follow-up
8. **Payment Processing**: Stripe handles setup fee payment and creates subscription
9. **Subscription Management**: Automatic monthly billing begins 7 days after setup fee payment

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React with TypeScript support
- **Component Libraries**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS, class-variance-authority for component variants
- **Data Fetching**: TanStack React Query for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React icon library

### Backend Dependencies
- **Web Framework**: Express.js for API server
- **Database**: Neon Database (PostgreSQL) with connection pooling
- **ORM**: Drizzle ORM with Zod schema validation
- **Development Tools**: tsx for TypeScript execution, esbuild for building

### Development Tools
- **Build System**: Vite for frontend, esbuild for backend
- **Type Checking**: TypeScript with strict configuration
- **Linting/Formatting**: Configured for TypeScript and React
- **Database Migrations**: Drizzle Kit for schema management

## Deployment Strategy

### Development Mode
- Frontend served by Vite dev server with HMR
- Backend runs with tsx for TypeScript execution
- Database migrations applied with `npm run db:push`

### Production Build
- Frontend built to static assets in `dist/public`
- Backend bundled with esbuild to `dist/index.js`
- Static files served by Express in production
- Environment variables required: `DATABASE_URL`, `NODE_ENV`

### Environment Configuration
- **Development**: Uses Vite dev server with proxy to backend
- **Production**: Single server serves both API and static files
- **Database**: PostgreSQL connection via environment variable
- **Port**: Configurable via environment or defaults to appropriate ports

The application is designed to be deployed on platforms that support Node.js applications with PostgreSQL databases, such as Railway, Vercel, or similar PaaS providers.