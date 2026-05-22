import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function AIReviewLoader() {
  return (
    <div className="flex-1 flex flex-col justify-center space-y-6 py-8">
      
      {/* Title section with spinning sparkles */}
      <div className="flex flex-col items-center text-center space-y-3">
        <motion.div
          animate={{ rotate: [0, 360], scale: [1, 1.15, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="h-12 w-12 rounded-2xl bg-gradient-brand flex items-center justify-center text-white shadow-glow"
        >
          <Sparkles className="h-6 w-6 animate-pulse" />
        </motion.div>
        
        <h2 className="text-xl font-bold tracking-tight">AI is writing your reviews...</h2>
        <p className="text-xs text-muted-foreground max-w-[280px]">
          Crafting 3 unique suggestion drafts tailored to your rating and business.
        </p>
      </div>

      {/* Loading Skeletons */}
      <div className="space-y-4 pt-4">
        {[0, 1, 2].map((idx) => (
          <div 
            key={idx} 
            className="rounded-2xl border bg-card p-4 shadow-soft relative overflow-hidden"
          >
            {/* Shimmer overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-muted/30 to-transparent -translate-x-full"
              animate={{ x: ["100%", "-100%"] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut", delay: idx * 0.2 }}
            />
            
            <div className="space-y-2.5">
              <div className="h-3.5 bg-muted rounded-full w-11/12" />
              <div className="h-3.5 bg-muted rounded-full w-5/6" />
              <div className="h-3.5 bg-muted rounded-full w-3/4" />
              
              <div className="pt-2 flex justify-between items-center opacity-40">
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <div key={s} className="h-3 w-3 rounded-full bg-muted" />
                  ))}
                </div>
                <div className="h-6 bg-muted rounded-md w-20" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
