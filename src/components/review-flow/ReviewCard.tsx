import { useState, useRef, useEffect } from "react";
import { Star, Copy, Edit3, RefreshCw, Check, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface ReviewCardProps {
  text: string;
  index: number;
  selected: boolean;
  onSelect: () => void;
  onUpdate: (text: string) => void;
  onRegenerate: () => Promise<void>;
}

export function ReviewCard({
  text,
  index,
  selected,
  onSelect,
  onUpdate,
  onRegenerate,
}: ReviewCardProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(text);
  const [localRegenerating, setLocalRegenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Sync state if text changes from outside
  useEffect(() => {
    setEditText(text);
  }, [text]);

  // Handle auto-resizing textarea
  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  useEffect(() => {
    if (editing) {
      adjustHeight();
    }
  }, [editing, editText]);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("Review copied to clipboard ✨", {
        description: "Ready to paste on Google Reviews!",
        duration: 2000,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy review");
    }
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditing(true);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (editText.trim()) {
      onUpdate(editText);
      setEditing(false);
      toast.success("Review updated!");
    } else {
      toast.error("Review cannot be empty");
    }
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditText(text);
    setEditing(false);
  };

  const handleRegenClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setLocalRegenerating(true);
    try {
      await onRegenerate();
      toast.success("Regenerated review draft ✨");
    } catch (err) {
      toast.error("Failed to regenerate review");
    } finally {
      setLocalRegenerating(false);
    }
  };

  return (
    <motion.div
      whileTap={!editing ? { scale: 0.98 } : undefined}
      onClick={!editing ? onSelect : undefined}
      className={`rounded-2xl border bg-card p-4 shadow-soft cursor-pointer transition-all duration-300 relative overflow-hidden ${
        selected && !editing
          ? "border-[color:var(--brand)] shadow-glow ring-1 ring-[color:var(--brand)]/20"
          : "border-border hover:border-border/80"
      }`}
    >
      <AnimatePresence mode="wait">
        {localRegenerating ? (
          <motion.div
            key="regen-loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-6 flex flex-col items-center justify-center space-y-3"
          >
            <RefreshCw className="h-6 w-6 text-[color:var(--brand)] animate-spin" />
            <span className="text-xs text-muted-foreground animate-pulse font-medium">
              Generating new draft...
            </span>
          </motion.div>
        ) : editing ? (
          <motion.div
            key="editing-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3 w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Textarea
              ref={textareaRef}
              value={editText}
              onChange={(e) => {
                setEditText(e.target.value);
                adjustHeight();
              }}
              className="w-full bg-background border-border text-sm p-3 rounded-xl focus:ring-1 focus:ring-[color:var(--brand)] resize-none"
              placeholder="Edit your review here..."
              rows={4}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={handleCancel}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-semibold hover:bg-accent transition"
              >
                <X className="h-3.5 w-3.5" /> Cancel
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-brand text-white text-xs font-semibold shadow-soft hover:opacity-95 transition"
              >
                <Check className="h-3.5 w-3.5" /> Save
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="display-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col h-full justify-between"
          >
            {/* Review text */}
            <div className="relative">
              <span className="absolute -top-1 -left-1 text-[color:var(--brand)]/10 font-serif text-3xl pointer-events-none select-none">
                “
              </span>
              <p className="text-sm text-foreground leading-relaxed pl-3 font-medium">
                {text}
              </p>
            </div>

            {/* Bottom metadata and action buttons */}
            <div className="mt-4 pt-3 border-t border-muted/50 flex items-center justify-between">
              {/* Star visuals */}
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-warning text-warning" />
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-1">
                {/* Copy */}
                <button
                  onClick={handleCopy}
                  className="h-8 w-8 flex items-center justify-center rounded-lg border bg-card text-muted-foreground hover:text-foreground transition-all hover:bg-accent relative"
                  aria-label="Copy review"
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.div
                        key="copied"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      >
                        <Check className="h-3.5 w-3.5 text-success" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="copy"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>

                {/* Edit */}
                <button
                  onClick={handleEditClick}
                  className="h-8 w-8 flex items-center justify-center rounded-lg border bg-card text-muted-foreground hover:text-foreground transition-all hover:bg-accent"
                  aria-label="Edit review"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>

                {/* Regenerate */}
                <button
                  onClick={handleRegenClick}
                  className="h-8 w-8 flex items-center justify-center rounded-lg border bg-card text-muted-foreground hover:text-foreground transition-all hover:bg-accent"
                  aria-label="Regenerate review"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
