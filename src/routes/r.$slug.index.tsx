import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QRVerifiedBadge } from "@/components/review-flow/QRVerifiedBadge";

export const Route = createFileRoute("/r/$slug/")({
  component: WelcomeScreen,
});

function WelcomeScreen() {
  const { slug } = Route.useParams();

  // Custom business configuration fallback for Aakash Furniture
  const isAakash = slug === "aakash-furniture";
  const businessName = isAakash
    ? "Aakash Furniture"
    : slug
        .split("-")
        .map((s) => s[0].toUpperCase() + s.slice(1))
        .join(" ");

  return (
    <div className="flex-1 flex flex-col justify-between py-4">
      {/* Top section: badge */}
      <div className="flex justify-center pt-2">
        <QRVerifiedBadge />
      </div>

      {/* Main Content card */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4 my-6">
        {/* Business Monogram Logo - Elegant Gold & Walnut block */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 150, damping: 12, delay: 0.15 }}
          className="h-20 w-20 sm:h-22 sm:w-22 rounded-2xl bg-gradient-brand flex flex-col items-center justify-center text-white shadow-soft mb-4 border border-[color:var(--brand-3)]/30 relative overflow-hidden group"
        >
          {/* Subtle gold inner accent */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[color:var(--brand-2)]/10 to-transparent pointer-events-none" />
          <span className="font-serif text-3xl font-semibold tracking-wider text-[oklch(0.92_0.02_75)] group-hover:scale-105 transition-transform duration-300">
            AF
          </span>
          <span className="text-[9px] uppercase tracking-widest text-[oklch(0.81_0.04_70)] font-sans -mt-0.5">
            Bhopal
          </span>
        </motion.div>

        {/* Brand Header */}
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          className="space-y-1 mb-6"
        >
          <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest text-[color:var(--brand-2)]">
            <Sparkles className="h-3 w-3" /> Premium Furniture Store
          </span>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {businessName}
          </h1>
        </motion.div>

        {/* Premium Furniture Showroom Hero Image - Beautiful Minimal SVG Sofa & Lamp */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
          className="w-full max-w-[280px] aspect-[4/3] rounded-2xl border border-[color:var(--border)]/75 bg-gradient-to-b from-white/80 to-[color:var(--muted)]/40 p-4 shadow-soft flex items-center justify-center relative overflow-hidden mb-6"
        >
          <svg
            className="w-full h-full text-foreground"
            viewBox="0 0 200 150"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Showroom Background Ambient Light */}
            <circle cx="100" cy="50" r="45" fill="oklch(0.72 0.12 75 / 0.12)" filter="blur(8px)" />
            <line x1="10" y1="130" x2="190" y2="130" stroke="var(--border)" strokeWidth="1" />

            {/* Standing Designer Floor Lamp */}
            <path d="M45 130 L45 50" stroke="var(--foreground)" strokeWidth="1.5" />
            <path d="M45 50 L58 50" stroke="var(--foreground)" strokeWidth="1.5" />
            <path d="M58 50 L58 58" stroke="var(--foreground)" strokeWidth="1" />
            <path
              d="M52 58 L64 58 L68 70 L48 70 Z"
              fill="var(--brand-2)"
              stroke="var(--foreground)"
              strokeWidth="1"
            />

            {/* Elegant Mid-Century Modern Sofa */}
            {/* Sofa Base Cushion */}
            <rect
              x="70"
              y="102"
              width="95"
              height="14"
              rx="4"
              fill="var(--brand)"
              stroke="var(--foreground)"
              strokeWidth="1.5"
            />
            {/* Sofa Back Support */}
            <rect
              x="75"
              y="80"
              width="85"
              height="22"
              rx="4"
              fill="var(--brand)"
              stroke="var(--foreground)"
              strokeWidth="1.5"
            />
            {/* Modern Accent Cushions */}
            <path
              d="M82 86 H98 V102 H82 Z"
              fill="var(--brand-3)"
              stroke="var(--foreground)"
              strokeWidth="1"
            />
            <path
              d="M102 89 H118 V102 H102 Z"
              fill="var(--brand-2)"
              stroke="var(--foreground)"
              strokeWidth="1"
            />
            {/* Sofa Wooden/Oak Legs */}
            <line
              x1="78"
              y1="116"
              x2="74"
              y2="129"
              stroke="var(--foreground)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <line
              x1="157"
              y1="116"
              x2="161"
              y2="129"
              stroke="var(--foreground)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Decorative Plant Pot next to Sofa */}
            <path
              d="M172 130 L170 120 H178 L176 130 Z"
              fill="var(--brand)"
              stroke="var(--foreground)"
              strokeWidth="1"
            />
            <path
              d="M174 120 C171 115, 168 116, 168 116 C173 112, 175 116, 175 116 C178 110, 182 114, 182 114 Z"
              fill="var(--success)"
            />
          </svg>
        </motion.div>

        {/* Headline / Subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38 }}
          className="space-y-2 max-w-[320px]"
        >
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            How was your experience at Aakash Furniture?
          </h2>
          <p className="text-sm text-muted-foreground leading-normal px-2">
            We’d love your feedback about our furniture & service.
          </p>
        </motion.div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="w-full"
      >
        <Link to="/r/$slug/rating" params={{ slug }}>
          <Button
            size="lg"
            className="w-full h-14 text-base font-semibold bg-gradient-brand text-white shadow-soft flex items-center justify-center gap-2 rounded-2xl hover:opacity-95 transition"
          >
            Rate Your Experience
            <ArrowRight className="h-5 w-5" />
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
