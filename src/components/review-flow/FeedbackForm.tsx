import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useReviewStore } from "@/hooks/useReviewStore";
import { motion } from "framer-motion";
import { Send, Package, Truck, UserX, Lightbulb } from "lucide-react";
import { toast } from "sonner";

interface FeedbackFormProps {
  onSubmitSuccess: () => void;
}

const issueChips = [
  {
    key: "productQualityIssue" as const,
    label: "Product Quality",
    icon: Package,
    desc: "Furniture quality or finish",
  },
  {
    key: "deliveryIssue" as const,
    label: "Delivery Issue",
    icon: Truck,
    desc: "Late or damaged delivery",
  },
  {
    key: "staffBehaviorIssue" as const,
    label: "Staff Behavior",
    icon: UserX,
    desc: "Service or attitude",
  },
];

export function FeedbackForm({ onSubmitSuccess }: FeedbackFormProps) {
  const { feedback, setFeedback } = useReviewStore();
  const [loading, setLoading] = useState(false);

  const handleToggle = (key: (typeof issueChips)[number]["key"]) => {
    setFeedback({ [key]: !feedback[key] });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.comment.trim()) {
      toast.error("Please let us know what went wrong.");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);

    toast.success("Thank you for your feedback!", {
      description: "It has been shared privately with Aakash Furniture's management.",
    });

    onSubmitSuccess();
  };

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-5 flex-1 flex flex-col justify-between"
      onSubmit={handleSubmit}
    >
      <div className="space-y-5">
        {/* Issue Type Chips */}
        <div className="space-y-2">
          <label className="text-sm font-semibold tracking-tight text-foreground">
            What was the issue?
          </label>
          <div className="grid grid-cols-1 gap-2">
            {issueChips.map(({ key, label, icon: Icon, desc }) => {
              const active = feedback[key];
              return (
                <motion.button
                  key={key}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleToggle(key)}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                    active
                      ? "border-[color:var(--brand)] bg-[color:var(--brand)]/8 text-foreground shadow-soft"
                      : "border-border bg-card text-muted-foreground hover:border-[color:var(--brand)]/40 hover:text-foreground"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl transition-colors ${
                      active
                        ? "bg-[color:var(--brand)] text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="block text-xs text-muted-foreground mt-0.5">{desc}</span>
                  </span>
                  <span
                    className={`h-4 w-4 rounded-full border-2 flex-shrink-0 transition-colors ${
                      active
                        ? "border-[color:var(--brand)] bg-[color:var(--brand)]"
                        : "border-border"
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Comment field */}
        <div className="space-y-1.5">
          <label
            htmlFor="fb-comment"
            className="text-sm font-semibold tracking-tight text-foreground flex items-center gap-1.5"
          >
            Tell us what went wrong <span className="text-destructive">*</span>
          </label>
          <Textarea
            id="fb-comment"
            required
            rows={3}
            value={feedback.comment}
            onChange={(e) => setFeedback({ comment: e.target.value })}
            className="w-full rounded-2xl border border-border p-3 focus:ring-1 focus:ring-[color:var(--brand)] text-sm resize-none"
            placeholder="Describe your experience in detail..."
          />
        </div>

        {/* Suggestions field */}
        <div className="space-y-1.5">
          <label
            htmlFor="fb-suggestions"
            className="text-sm font-semibold tracking-tight text-foreground flex items-center gap-1.5"
          >
            <Lightbulb className="h-3.5 w-3.5 text-warning" /> Suggestions for improvement
          </label>
          <Textarea
            id="fb-suggestions"
            rows={2}
            value={feedback.suggestions}
            onChange={(e) => setFeedback({ suggestions: e.target.value })}
            className="w-full rounded-2xl border border-border p-3 focus:ring-1 focus:ring-[color:var(--brand)] text-sm resize-none"
            placeholder="How could Aakash Furniture do better?"
          />
        </div>

        {/* Contact info field */}
        <div className="space-y-1.5">
          <label
            htmlFor="fb-contact"
            className="text-sm font-semibold tracking-tight text-foreground"
          >
            Email or Phone <span className="text-muted-foreground font-normal">(Optional)</span>
          </label>
          <Input
            id="fb-contact"
            type="text"
            value={feedback.contact}
            onChange={(e) => setFeedback({ contact: e.target.value })}
            className="w-full rounded-2xl border border-border px-3 h-11 focus:ring-1 focus:ring-[color:var(--brand)] text-sm"
            placeholder="We'll reach out if you'd like us to"
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <Button
          type="submit"
          disabled={loading}
          className="w-full h-14 rounded-2xl bg-gradient-brand text-white font-semibold text-base shadow-glow flex items-center justify-center gap-2 hover:opacity-95 transition"
        >
          {loading ? (
            <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Send className="h-4 w-4" /> Submit Feedback
            </>
          )}
        </Button>
        <p className="text-center text-xs text-muted-foreground mt-3 leading-relaxed">
          🔒 Your feedback is private and goes directly to management.
        </p>
      </div>
    </motion.form>
  );
}
