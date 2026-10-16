import { Sparkles } from "lucide-react";

export function AIReviewLoader() {
  return (
    <div className="flex-1 flex flex-col justify-center space-y-6 py-8">
      {/* Title section with clean icon */}
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="h-12 w-12 rounded-2xl bg-gradient-brand flex items-center justify-center text-white shadow-soft">
          <Sparkles className="h-5 w-5" />
        </div>

        <h2 className="text-xl font-bold tracking-tight text-foreground">
          Preparing review drafts…
        </h2>
        <p className="text-xs text-muted-foreground max-w-[280px] leading-relaxed">
          Creating 3 personalized review suggestions based on your rating. You can edit any draft
          before posting.
        </p>
      </div>

      {/* Loading Skeletons */}
      <div className="space-y-3 pt-2">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="rounded-2xl border bg-card p-4 shadow-soft space-y-2.5 animate-pulse"
          >
            <div className="h-3.5 bg-muted rounded-full w-11/12" />
            <div className="h-3.5 bg-muted rounded-full w-4/5" />
            <div className="h-3.5 bg-muted rounded-full w-3/4" />

            <div className="pt-2 flex justify-between items-center opacity-40">
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((s) => (
                  <div key={s} className="h-3 w-3 rounded-full bg-muted" />
                ))}
              </div>
              <div className="h-5 bg-muted rounded-md w-16" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
