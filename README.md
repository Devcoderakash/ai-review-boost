# ReviewQR AI — In-Store QR Review Acceleration Platform

> Turn in-store showroom visits and QR scans into verified 5-star Google reviews in seconds with context-aware draft suggestions and private triage for unhappy experiences.

---

## 1. Project Overview

**ReviewQR AI** (`ai-review-boost`) is a full-stack web application designed for independent showrooms, retail stores, cafes, and multi-location businesses. 

Customers in physical stores often want to leave a positive review, but face friction: staring at a blank text box, finding the right Google Maps link, or feeling unsure what to write. **ReviewQR AI** removes that friction with an intuitive scan-to-review journey:

1. **Scan**: Customer scans a physical QR code placed on a table tent, billing counter, or delivery package.
2. **Rate**: Customer selects their star rating (1–5★) on a mobile-first welcome screen.
3. **Draft**: For positive experiences (3–5★), personalized AI review suggestions are generated based on the business type and products. Customers can select, customize, or regenerate any draft with one tap.
4. **Publish**: The review is automatically copied to the customer's clipboard, and the browser deep-links directly into the official Google Review composer modal.
5. **Private Triage**: Sub-3 star ratings are automatically routed to a confidential internal feedback form, allowing management to resolve customer dissatisfaction privately before a public negative review is posted.

---

## 2. Key Features

- **Mobile-First Customer Review Journey (`/r/$slug`)**:
  - Responsive, fast-loading mobile web app requiring zero customer app downloads or account logins.
  - Interactive star rating with real-time feedback labels.
  - Multi-option draft suggestions tailored to the business category.
  - In-place draft editing, instant clipboard copy, and direct Google Maps deep-linking.
  - Private triage workflow capturing specific operational issues (Product Quality, Delivery Delay, Staff Behavior) and customer contact info.

- **Showroom Dashboard (`/dashboard`)**:
  - **Overview**: Real-time metrics tracking Total QR Scans, Reviews Generated, Average Satisfaction, and Google Conversion Rate, with daily scan volume and rating breakdown charts.
  - **Analytics (`/dashboard/analytics`)**: Detailed funnel visualization (Scanned → Rated → Drafted → Posted), 14-day scan trends, conversion trends, and campaign placement performance tables.
  - **QR Code Studio (`/dashboard/qr`)**: Interactive live QR designer with custom foreground/background color pickers, AF monogram badge overlay, custom logo upload, live SVG/PNG rendering, and high-resolution export.
  - **Review Manager (`/dashboard/reviews`)**: Tabbed inbox allowing managers to filter between Public Google Reviews and Private Triage submissions, search by customer name/keywords, and view tagged operational issues.
  - **Showroom Settings (`/dashboard/settings`)**: Configurable business name, showroom address, Google Place ID, Google Review URL, brand theme colors, team permissions, and ERP billing API keys.
  - **Subscription & Billing (`/dashboard/subscription`)**: Tier comparison (Starter, Premium Showroom, Enterprise Chain) with GST-compliant invoice management.

- **Onboarding Wizard (`/onboarding`)**:
  - 3-step setup guiding new business owners through company profile configuration, Google Place ID lookup, and instant QR generation.

---

## 3. Technology Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) & [TanStack Router](https://tanstack.com/router) (Full-stack TypeScript framework with file-based routing and SSR)
- **Frontend Library**: [React 19](https://react.dev) & TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) with `@tailwindcss/vite`
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) (`useReviewStore.ts`)
- **Data Fetching / Query**: [TanStack Query v5](https://tanstack.com/query)
- **Data Visualization**: [Recharts](https://recharts.org) (Area, Bar, Line, and Pie charts)
- **Animation**: [Framer Motion 12](https://www.framer.com/motion)
- **QR Code Generation**: [qrcode](https://www.npmjs.com/package/qrcode) (Canvas & SVG vector rendering)
- **Icons**: [Lucide React](https://lucide.dev)
- **UI Primitives**: [Radix UI](https://www.radix-ui.com) & [Sonner](https://sonner.emilkowal.ski) (Toasts)
- **Build Tool**: [Vite 7](https://vitejs.dev)
- **Runtime & Deployment**: Node.js / Bun, configured for Cloudflare Workers via `@cloudflare/vite-plugin` and Wrangler.

---

## 4. Project Folder Structure

```
ai-review-boost-1/
├── src/
│   ├── components/
│   │   ├── marketing/           # Landing page Navbar, Hero preview, Footer
│   │   │   ├── Footer.tsx
│   │   │   ├── HeroMock.tsx
│   │   │   └── Navbar.tsx
│   │   ├── review-flow/         # Customer mobile review experience
│   │   │   ├── AIReviewLoader.tsx
│   │   │   ├── FeedbackForm.tsx
│   │   │   ├── FloatingParticles.tsx
│   │   │   ├── MobileScreenWrapper.tsx
│   │   │   ├── QRVerifiedBadge.tsx
│   │   │   ├── ReviewCard.tsx
│   │   │   └── StarRating.tsx
│   │   ├── ui/                  # Radix-backed UI primitives (Button, Input, Accordion, etc.)
│   │   └── AppShell.tsx         # Dashboard layout, top bar navigation, theme switcher
│   ├── hooks/
│   │   ├── use-mobile.tsx       # Viewport width detection hook
│   │   └── useReviewStore.ts    # Zustand store managing rating, drafts, feedback, selection
│   ├── lib/
│   │   ├── theme.tsx            # ThemeProvider (Dark / Light mode toggle & persistence)
│   │   └── utils.ts             # Tailwind class merging utility (cn)
│   ├── routes/                  # TanStack Router file-based route definitions
│   │   ├── __root.tsx           # Root route with ThemeProvider, Toaster, and QueryClient
│   │   ├── index.tsx            # Marketing landing page
│   │   ├── login.tsx            # Showroom manager sign-in
│   │   ├── signup.tsx           # New showroom registration
│   │   ├── onboarding.tsx       # 3-step showroom onboarding wizard
│   │   ├── dashboard.tsx        # Dashboard layout boundary
│   │   ├── dashboard.index.tsx  # Dashboard overview metrics & recent activity
│   │   ├── dashboard.analytics.tsx # Funnel charts, daily scan trends & placement comparison
│   │   ├── dashboard.qr.tsx     # Custom QR studio & active campaign management
│   │   ├── dashboard.reviews.tsx# Public reviews & private triage feedback inbox
│   │   ├── dashboard.settings.tsx # Store settings, Google Place ID, and team members
│   │   ├── dashboard.subscription.tsx # Subscription plans & billing overview
│   │   ├── r.$slug.tsx          # Customer review layout wrapper
│   │   ├── r.$slug.index.tsx    # Customer welcome screen
│   │   ├── r.$slug.rating.tsx   # Step 1: Star rating selection
│   │   ├── r.$slug.ai-review.tsx# Step 2A: AI review draft selection & Google redirect
│   │   ├── r.$slug.feedback.tsx # Step 2B: Private issue triage form (< 3 stars)
│   │   └── r.$slug.success.tsx  # Completion screen with clipboard copy backup
│   ├── routeTree.gen.ts         # Automatically generated TanStack route tree
│   ├── router.tsx               # Router instance instantiation
│   ├── server.ts                # Cloudflare Worker / SSR server entrypoint
│   └── styles.css               # Design system tokens, color definitions, and utility classes
├── docs/
│   └── ARCHITECTURE.md          # Architectural deep-dive and component data flow
├── bun.lock                     # Bun dependency lockfile
├── components.json              # Shadcn component configuration
├── eslint.config.js             # ESLint 9 configuration with Prettier integration
├── package.json                 # Project dependencies and npm scripts
├── tsconfig.json                # TypeScript compiler configuration
├── vite.config.ts               # Vite configuration with TanStack Start & Cloudflare plugin
└── wrangler.jsonc               # Cloudflare Workers configuration
```

---

## 5. Prerequisites & Installation

### Prerequisites

- **Bun** (v1.1+ recommended) or **Node.js** (v18.0+)
- **Git**

### Installation

Clone the repository and install dependencies using Bun or npm:

```bash
# Using Bun (Recommended)
bun install

# Or using npm
npm install
```

---

## 6. Available Scripts

| Command | Description |
| :--- | :--- |
| `bun run dev` (or `npm run dev`) | Starts local development server on `http://localhost:8080/` |
| `bun run build` (or `npm run build`) | Builds the client and SSR server bundles for production |
| `bun run preview` (or `npm run preview`) | Previews the production build locally |
| `bun run lint` (or `npm run lint`) | Runs ESLint across the codebase |
| `bun run format` (or `npm run format`) | Formats code with Prettier |

---

## 7. Local Development Instructions

1. Start the development server:
   ```bash
   bun run dev
   ```
2. Open your browser and navigate to the local server URL (default: `http://localhost:8080/`).
3. Primary routes to explore:
   - **Landing Page**: `http://localhost:8080/`
   - **Showroom Dashboard**: `http://localhost:8080/dashboard`
   - **QR Studio**: `http://localhost:8080/dashboard/qr`
   - **Analytics**: `http://localhost:8080/dashboard/analytics`
   - **Review Manager**: `http://localhost:8080/dashboard/reviews`
   - **Customer Flow (Aakash Furniture)**: `http://localhost:8080/r/aakash-furniture`
   - **Onboarding Wizard**: `http://localhost:8080/onboarding`

---

## 8. Environment Variables

The project operates cleanly out of the box with default showroom configurations. For production deployments integrating external services, configure the following variables in a `.env` file or within your Cloudflare Workers environment:

```bash
# Google Places & Reviews Configuration
VITE_GOOGLE_PLACE_ID="ChIJo0Qq7Yt0DDkR3hI9m7f0Z0Y"
VITE_GOOGLE_REVIEW_URL="https://search.google.com/local/writereview?placeid=ChIJo0Qq7Yt0DDkR3hI9m7f0Z0Y"

# Optional AI Suggestion API Integration (OpenAI / Gemini)
# AI_API_KEY="sk_live_placeholder"

# Base Application URL
VITE_APP_URL="https://reviewqr.ai"
```

---

## 9. Deployment

The application is bundled with `@cloudflare/vite-plugin` and configured for Cloudflare Workers / Pages deployment:

```bash
# 1. Build the production application
bun run build

# 2. Deploy using Wrangler
npx wrangler deploy
```

---

## 10. Customer Journey & Routing Architecture

```mermaid
graph TD
    A["Customer Scans QR Code"] --> B["/r/$slug (Welcome Screen)"]
    B --> C["/r/$slug/rating (Step 1: Star Rating)"]
    C -->|Rating >= 3 Stars| D["/r/$slug/ai-review (Step 2A: Pick/Edit Draft)"]
    C -->|Rating < 3 Stars| E["/r/$slug/feedback (Step 2B: Private Triage)"]
    D -->|Post to Google| F["Clipboard Copied + Opens Google Reviews"]
    F --> G["/r/$slug/success (Confirmation Screen)"]
    E -->|Submit Feedback| G
```

---

## 11. License

Private & proprietary repository for **Aakash Furniture** / **ReviewQR AI**. All rights reserved.
