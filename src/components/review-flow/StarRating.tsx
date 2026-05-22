import { useState } from "react";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface StarRatingProps {
  rating: number;
  onChange: (rating: number) => void;
}

const reactions = [
  { text: "Tap a star to rate", emoji: "✨" },
  { text: "Poor quality or service", emoji: "😢" },
  { text: "Could be improved", emoji: "🙁" },
  { text: "Decent collection & service", emoji: "😐" },
  { text: "Great designs & quality", emoji: "🙂" },
  { text: "Stunning furniture & service!", emoji: "😍" },
];

export function StarRating({ rating, onChange }: StarRatingProps) {
  const [hover, setHover] = useState(0);
  const activeRating = hover || rating;

  return (
    <div className="flex flex-col items-center justify-center">
      {/* Stars row */}
      <div className="flex gap-2 justify-center items-center py-4">
        {[1, 2, 3, 4, 5].map((n) => {
          const isFilled = n <= activeRating;
          return (
            <motion.button
              key={n}
              type="button"
              whileHover={{ scale: 1.25, rotate: 6 }}
              whileTap={{ scale: 0.85 }}
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              onClick={() => {
                onChange(n);
              }}
              aria-label={`${n} stars`}
              className="p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand)] rounded-xl"
            >
              <Star
                className={`h-12 w-12 sm:h-14 sm:w-14 transition-all duration-300 ${
                  isFilled
                    ? "fill-warning text-warning drop-shadow-[0_0_15px_oklch(0.78_0.12_75/0.8)] scale-110"
                    : "text-muted-foreground/30 hover:text-muted-foreground/50"
                }`}
              />
            </motion.button>
          );
        })}
      </div>

      {/* Dynamic text and emoji reactions */}
      <div className="mt-8 h-24 flex flex-col items-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRating}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 180, damping: 15 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-4xl filter drop-shadow-md select-none animate-float-slow" role="img" aria-label="Reaction emoji">
              {reactions[activeRating]?.emoji}
            </span>
            <span className="text-base font-semibold tracking-tight text-foreground transition-all duration-300">
              {reactions[activeRating]?.text}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
