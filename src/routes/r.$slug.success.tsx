import { useEffect } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useReviewStore } from "@/hooks/useReviewStore";
import { Button } from "@/components/ui/button";
import { Check, Copy, ExternalLink, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import confetti from "canvas-confetti";

export const Route = createFileRoute("/r/$slug/success")({
  component: SuccessScreen,
});

function SuccessScreen() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();
  const { rating, reviews, selectedReviewIndex, resetStore } = useReviewStore();

  const businessName = slug
    .split("-")
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join(" ");

  const isPositive = rating >= 3;
  const activeReviewText = reviews[selectedReviewIndex] || "";

  useEffect(() => {
    // Fire confetti on load for a premium celebration
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.55 },
    });
  }, []);

  const handleCopyReview = async () => {
    if (!activeReviewText) return;
    try {
      await navigator.clipboard.writeText(activeReviewText);
      toast.success("Review copied again ✨", {
        description: "Ready to paste on Google!",
      });
    } catch (err) {
      toast.error("Failed to copy review text");
    }
  };

  const handleOpenGoogle = () => {
    const googleReviewUrl =
      slug === "aakash-furniture"
        ? "https://search.google.com/local/writereview?placeid=ChIJo0Qq7Yt0DDkR3hI9m7f0Z0Y"
        : `https://www.google.com/search?q=${encodeURIComponent(businessName)}+reviews`;
    window.open(googleReviewUrl, "_blank");
  };

  const handleRestart = () => {
    resetStore();
    navigate({ to: "/r/$slug", params: { slug } });
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-6 text-center">
      {/* Spacer */}
      <div className="h-6" />

      {/* Main Success Message */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 my-8 max-w-sm mx-auto">
        {/* Animated Check Container */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 15, delay: 0.1 }}
          className="h-20 w-20 rounded-[24px] bg-gradient-brand flex items-center justify-center text-white shadow-soft mb-6"
        >
          <Check className="h-10 w-10 stroke-[3px]" />
        </motion.div>

        {/* Dynamic Header */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
        >
          {isPositive ? "Your review is ready" : "Thank you for your feedback"}
        </motion.h2>

        {/* Dynamic Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-3 text-sm text-muted-foreground leading-relaxed"
        >
          {isPositive
            ? `We've copied your review draft to your clipboard. If Google Reviews didn't open automatically, tap below.`
            : `Your feedback has been delivered securely to ${businessName}'s management. We value your honesty.`}
        </motion.p>

        {/* Selected Review Preview box (if positive) */}
        {isPositive && activeReviewText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-6 w-full p-4 rounded-2xl border bg-muted/30 text-left text-xs text-muted-foreground relative"
          >
            <p className="line-clamp-3 italic pr-4">"{activeReviewText}"</p>
            <button
              onClick={handleCopyReview}
              className="absolute top-3.5 right-3.5 text-muted-foreground/60 hover:text-foreground transition-colors"
              aria-label="Copy review again"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full space-y-2.5 pt-4 border-t border-muted/30"
      >
        {isPositive && (
          <>
            <Button
              onClick={handleOpenGoogle}
              className="w-full h-14 bg-gradient-brand text-white font-semibold text-base shadow-soft flex items-center justify-center gap-2 rounded-2xl hover:opacity-95 transition"
            >
              <ExternalLink className="h-5 w-5" /> Open Google Reviews
            </Button>

            <Button
              variant="outline"
              onClick={handleCopyReview}
              className="w-full h-12 font-semibold text-sm flex items-center justify-center gap-2 rounded-2xl"
            >
              <Copy className="h-4 w-4" /> Copy Review Again
            </Button>
          </>
        )}

        <Button
          variant={isPositive ? "ghost" : "default"}
          onClick={handleRestart}
          className={`w-full h-12 font-semibold text-sm rounded-2xl flex items-center justify-center gap-2 ${
            !isPositive ? "bg-gradient-brand text-white shadow-soft" : ""
          }`}
        >
          <RefreshCw className="h-4 w-4" /> Done
        </Button>
      </motion.div>
    </div>
  );
}
