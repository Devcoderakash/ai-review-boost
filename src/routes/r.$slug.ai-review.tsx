import { useEffect } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useReviewStore } from "@/hooks/useReviewStore";
import { AIReviewLoader } from "@/components/review-flow/AIReviewLoader";
import { ReviewCard } from "@/components/review-flow/ReviewCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import confetti from "canvas-confetti";

export const Route = createFileRoute("/r/$slug/ai-review")({
  component: AIReviewScreen,
});

function AIReviewScreen() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();

  const {
    rating,
    reviews,
    selectedReviewIndex,
    isGenerating,
    generateMockReviews,
    updateReviewText,
    regenerateReviewCard,
    setSelectedReviewIndex,
  } = useReviewStore();

  const businessName = slug
    .split("-")
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join(" ");

  // Generate reviews on mount if empty or if rating changes
  useEffect(() => {
    // If rating is 0 (direct access), redirect back to rating
    if (rating === 0) {
      navigate({ to: "/r/$slug/rating", params: { slug } });
      return;
    }

    generateMockReviews(businessName, rating);
  }, [slug, rating, generateMockReviews, businessName, navigate]);

  const handlePostOnGoogle = async () => {
    const selectedText = reviews[selectedReviewIndex];
    if (!selectedText) {
      toast.error("Please select a review draft first.");
      return;
    }

    try {
      await navigator.clipboard.writeText(selectedText);
      toast.success("Review copied to clipboard ✨", {
        description: "Redirecting you to Google...",
      });
    } catch (err) {
      console.warn("Clipboard access failed", err);
    }

    // Trigger confetti
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.65 },
    });

    // Simulate opening Google Reviews link
    const googleReviewUrl =
      slug === "aakash-furniture"
        ? "https://search.google.com/local/writereview?placeid=ChIJo0Qq7Yt0DDkR3hI9m7f0Z0Y"
        : `https://www.google.com/search?q=${encodeURIComponent(businessName)}+reviews`;

    window.open(googleReviewUrl, "_blank");

    // Navigate to success screen
    setTimeout(() => {
      navigate({ to: "/r/$slug/success", params: { slug } });
    }, 400);
  };

  const handleRegenCard = async (idx: number) => {
    await regenerateReviewCard(businessName, rating, idx);
  };

  if (isGenerating || reviews.length === 0) {
    return <AIReviewLoader />;
  }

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
          Step 2 of 2
        </span>
        <div className="w-9" />
      </div>

      {/* Main card list */}
      <div className="flex-1 my-6 space-y-4">
        <div>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--brand)]/10 px-3 py-1 text-xs font-semibold text-[color:var(--brand)] shadow-soft"
          >
            <Sparkles className="h-3 w-3" />
            <span>AI Review Suggestions</span>
          </motion.div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground">
            Pick a review you love
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Select one. You can edit or regenerate individual options.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          {reviews.map((text, idx) => (
            <ReviewCard
              key={idx}
              text={text}
              index={idx}
              selected={selectedReviewIndex === idx}
              onSelect={() => setSelectedReviewIndex(idx)}
              onUpdate={(newText) => updateReviewText(idx, newText)}
              onRegenerate={() => handleRegenCard(idx)}
            />
          ))}
        </div>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="pt-4 border-t border-muted/30">
        <Button
          size="lg"
          onClick={handlePostOnGoogle}
          className="w-full h-14 text-base font-semibold bg-gradient-brand text-white shadow-soft flex items-center justify-center gap-2 rounded-2xl hover:opacity-95 transition"
        >
          Post Review on Google
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
