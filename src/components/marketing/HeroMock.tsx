import { motion } from "framer-motion";
import { Sparkles, Star, QrCode, TrendingUp } from "lucide-react";

export function HeroMock() {
  return (
    <div className="relative">
      {/* Floating QR */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute -left-6 -top-6 z-20 hidden md:block"
      >
        <div className="glass animate-float rounded-2xl p-3 shadow-soft">
          <div className="grid h-20 w-20 grid-cols-7 gap-[2px] rounded-lg bg-white p-2">
            {Array.from({ length: 49 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-[1px]" style={{ background: Math.random() > 0.45 ? "#1a1a2e" : "transparent" }} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Sparkle badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="absolute -right-4 top-10 z-20 hidden md:flex items-center gap-2 glass rounded-full px-3 py-1.5 shadow-soft animate-float-slow"
      >
        <Sparkles className="h-3.5 w-3.5 text-gradient-brand" style={{ color: "var(--brand)" }} />
        <span className="text-xs font-medium">AI generated</span>
      </motion.div>

      {/* Dashboard mock */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="glass rounded-3xl p-3 shadow-glow"
      >
        <div className="rounded-2xl bg-card border overflow-hidden">
          <div className="flex items-center gap-1.5 border-b px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
            <span className="ml-3 text-xs text-muted-foreground">app.reviewqr.ai/dashboard</span>
          </div>

          <div className="grid grid-cols-3 gap-3 p-4">
            {[
              { label: "Scans", value: "12,438", icon: QrCode, trend: "+24%" },
              { label: "Reviews", value: "3,921", icon: Star, trend: "+38%" },
              { label: "Conversion", value: "31.5%", icon: TrendingUp, trend: "+6.2%" },
            ].map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="rounded-xl border bg-background p-3"
              >
                <div className="flex items-center justify-between">
                  <m.icon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-[10px] font-medium text-success">{m.trend}</span>
                </div>
                <div className="mt-2 text-lg font-semibold">{m.value}</div>
                <div className="text-[11px] text-muted-foreground">{m.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="mx-4 mb-4 rounded-xl border bg-background p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Daily scans</span>
              <span className="text-xs text-success">▲ 18%</span>
            </div>
            <div className="mt-3 flex h-24 items-end gap-1.5">
              {[40, 55, 48, 70, 62, 80, 72, 88, 75, 95, 82, 99, 90, 110].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.4 + i * 0.04, type: "spring", stiffness: 120 }}
                  className="flex-1 rounded-t bg-gradient-brand opacity-90"
                />
              ))}
            </div>
          </div>

          <div className="mx-4 mb-4 rounded-xl border bg-background p-4">
            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">Just now • AI suggestion</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed">
              "Incredible coffee and friendly baristas. The oat milk latte was perfect and the space is so cozy — I'll definitely be back!"
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
