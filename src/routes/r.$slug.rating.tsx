import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useReviewStore } from "@/hooks/useReviewStore";
import { StarRating } from "@/components/review-flow/StarRating";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/r/$slug/rating")({
  component: RatingScreen,
});

function RatingScreen() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();
  const { rating, setRating } = useReviewStore();

  const businessName = slug
    .split("-")
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join(" ");

  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
    
    // Smooth delay to appreciate star selection animation and reactions
    setTimeout(() => {
      if (newRating >= 3) {
        navigate({ to: "/r/$slug/ai-review", params: { slug } });
      } else {
        navigate({ to: "/r/$slug/feedback", params: { slug } });
      }
    }, 450);
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-4">
      {/* Header back button & title */}
      <div className="flex items-center justify-between">
        <Link to="/r/$slug" params={{ slug }}>
          <button className="h-9 w-9 rounded-xl border flex items-center justify-center hover:bg-accent text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
          </button>
        </Link>
        <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Step 1 of 2
        </span>
        <div className="w-9" /> {/* spacer */}
      </div>

      {/* Main rating area */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 my-8 text-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          className="text-xs font-semibold tracking-wider text-muted-foreground uppercase"
        >
          {businessName}
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1 mb-10"
        >
          How would you rate your experience?
        </motion.h2>

        <StarRating rating={rating} onChange={handleRatingChange} />
      </div>

      {/* Footer spacer */}
      <div className="h-10" />
    </div>
  );
}
