# System Architecture & Technical Specifications

## 1. Architectural Philosophy

ReviewQR AI is designed around two distinct user groups with distinct technical and UX requirements:

1. **In-Store Customers (`/r/$slug/*`)**:
   - High urgency, low tolerance for friction.
   - Accessed from mobile browsers (iOS Safari, Android Chrome/Samsung) via camera QR scan.
   - Must load instantly without auth, external heavy dependencies, or layout shifts.
   - State must persist reliably across step navigation via lightweight in-memory Zustand store.

2. **Showroom Managers (`/dashboard/*`)**:
   - Desktop and tablet productivity interface.
   - Density-calibrated metrics, interactive SVG QR customization, real-time analytics, and customer triage review management.

---

## 2. Component & Data Flow Hierarchy

```
[ Root Provider Layer: __root.tsx ]
   ├── QueryClientProvider (TanStack Query)
   ├── ThemeProvider (Dark / Light CSS Class Injection)
   └── Toaster (Sonner Notification System)

         │
         ├──► Marketing & Auth Flow
         │      ├── / (Landing Page: Navbar, HeroMock, Features, Pricing, FAQ, Footer)
         │      ├── /login (Showroom Manager Auth)
         │      ├── /signup (New Merchant Registration)
         │      └── /onboarding (3-step initial setup wizard)
         │
         ├──► Showroom Dashboard (/dashboard)
         │      └── AppShell.tsx (Persistent Header, Theme Toggle, Profile, Mobile Nav)
         │            ├── /dashboard/index.tsx (Metrics Overview, Charts, Recent Activity)
         │            ├── /dashboard/analytics.tsx (Funnel Breakdown, Trends, Placement Matrix)
         │            ├── /dashboard/qr.tsx (Interactive Canvas QR Studio & Active Campaigns)
         │            ├── /dashboard/reviews.tsx (Tabbed Public/Private Customer Review Inbox)
         │            ├── /dashboard/settings.tsx (Showroom Identity & Google Place ID Config)
         │            └── /dashboard/subscription.tsx (Subscription Tier & GST Invoicing)
         │
         └──► Customer Mobile Flow (/r/$slug)
                └── MobileScreenWrapper.tsx (Centered mobile viewport with architectural texture)
                      ├── /r/$slug/index.tsx (Welcome card, Showroom Monogram, Hero Illustration)
                      ├── /r/$slug/rating.tsx (Star rating selection with tactile reaction feedback)
                      ├── /r/$slug/ai-review.tsx (3 Review drafts, Edit/Regenerate, Copy + Google Link)
                      ├── /r/$slug/feedback.tsx (Private triage form for < 3 star ratings)
                      └── /r/$slug/success.tsx (Confirmation screen with clipboard copy backup)
```

---

## 3. State Management (`useReviewStore.ts`)

The customer review state is isolated in a modular Zustand store (`src/hooks/useReviewStore.ts`) with the following shape:

```typescript
interface ReviewState {
  rating: number;                   // 1 - 5 star rating
  reviews: string[];                // Generated review drafts
  selectedReviewIndex: number;      // Currently active selection (0 - 2)
  isGenerating: boolean;            // Generation simulation status
  feedback: {                       // Private triage data
    comment: string;
    suggestions: string;
    contact: string;
    productQualityIssue: boolean;
    deliveryIssue: boolean;
    staffBehaviorIssue: boolean;
  };
  setRating: (rating: number) => void;
  setReviews: (reviews: string[]) => void;
  setSelectedReviewIndex: (index: number) => void;
  updateReviewText: (index: number, text: string) => void;
  setFeedback: (feedback: Partial<FeedbackData>) => void;
  generateMockReviews: (businessName: string, rating: number) => Promise<void>;
  regenerateReviewCard: (businessName: string, rating: number, index: number) => Promise<void>;
  resetStore: () => void;
}
```

### Store Reset Strategy
When a customer scans a new QR code and enters `/r/$slug`, `useEffect` in `r.$slug.tsx` detects the entry route and triggers `resetStore()`, ensuring previous feedback or draft choices do not leak into a new customer session.

---

## 4. Design System & Theme Architecture

The styling system is implemented with Tailwind CSS v4 and standard CSS Custom Properties in `src/styles.css`:

- **OKLCH Color Spaces**: All colors use modern OKLCH tokens for perceptual uniformity, high-contrast legibility, and seamless transitions between light and dark modes.
- **Brand Identity**:
  - **Light Mode**: Warm off-white background (`oklch(0.985 0.005 75)`), deep walnut brand accent (`oklch(0.36 0.07 50)`), warm terracotta secondary (`oklch(0.51 0.1 60)`), and crisp white card surfaces.
  - **Dark Mode**: Rich espresso charcoal background (`oklch(0.16 0.01 55)`), warm amber brass brand accent (`oklch(0.78 0.09 65)`), and dark slate card surfaces.
- **Elevation System**: Eliminated neon artificial glowing boxes in favor of natural multi-layer elevation (`--shadow-soft` and clean borders).

---

## 5. SSR & Cloudflare Worker Compatibility

- **Dynamic Canvas Elements**: QR code generation on `<canvas>` elements uses standard React `useRef` with client-side execution in `useEffect` to prevent SSR hydration mismatches.
- **Worker Entrypoint**: Server rendering is handled via `src/server.ts` utilizing TanStack Start's Cloudflare Worker adapter.
