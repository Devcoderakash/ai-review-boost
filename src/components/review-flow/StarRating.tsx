import { useState } from "react";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface StarRatingProps {
  rating: number;
  onChange: (rating: number) => void;
}

const reactions = [
  { text: "Tap a star to share your rating", label: "Select rating" },
  { text: "Poor quality or service", label: "1 Star" },
  { text: "Could be improved", label: "2 Stars" },
  { text: "Decent collection & service", label: "3 Stars" },
  { text: "Great designs & quality", label: "4 Stars" },
  { text: "Exceptional furniture & experience!", label: "5 Stars" },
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
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              onClick={() => {
                onChange(n);
              }}
              aria-label={`${n} of 5 stars`}
              className="p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand)] rounded-xl transition-transform"
            >
              <Star
                className={`h-11 w-11 sm:h-13 sm:w-13 transition-colors duration-200 ${
                  isFilled
                    ? "fill-warning text-warning"
                    : "text-muted-foreground/30 hover:text-muted-foreground/60"
                }`}
              />
            </motion.button>
          );
        })}
      </div>

      {/* Dynamic reaction label */}
      <div className="mt-6 h-16 flex flex-col items-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRating}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col items-center gap-1"
          >
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {reactions[activeRating]?.label}
            </span>
            <span className="text-base font-semibold tracking-tight text-foreground">
              {reactions[activeRating]?.text}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
