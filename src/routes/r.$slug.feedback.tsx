import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useReviewStore } from "@/hooks/useReviewStore";
import { FeedbackForm } from "@/components/review-flow/FeedbackForm";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/r/$slug/feedback")({
  component: FeedbackScreen,
});

function FeedbackScreen() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();
  const { rating } = useReviewStore();

  const businessName = slug
    .split("-")
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join(" ");

  const handleFeedbackSubmitSuccess = () => {
    navigate({ to: "/r/$slug/success", params: { slug } });
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-4">
      {/* Header back button */}
      <div className="flex items-center justify-between">
        <Link to="/r/$slug/rating" params={{ slug }}>
          <button className="h-9 w-9 rounded-xl border flex items-center justify-center hover:bg-accent text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
          </button>
        </Link>
        <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Private Form
        </span>
        <div className="w-9" />
      </div>

      {/* Title & Introduction */}
      <div className="my-6 space-y-4 flex-1 flex flex-col">
        <div>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-warning/10 px-3 py-1 text-xs font-semibold text-warning shadow-soft"
          >
            <span>Feedback Flow</span>
          </motion.div>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground">
            We're sorry your experience wasn't great
          </h2>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Your response will be shared privately with {businessName}'s management to help us
            improve.
          </p>
        </div>

        {/* Feedback form */}
        <div className="pt-2 flex-1 flex flex-col justify-between">
          <FeedbackForm onSubmitSuccess={handleFeedbackSubmitSuccess} />
        </div>
      </div>
    </div>
  );
}
