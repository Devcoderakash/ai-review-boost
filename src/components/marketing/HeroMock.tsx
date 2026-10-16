import { motion } from "framer-motion";
import { Star, QrCode, TrendingUp, ShieldCheck } from "lucide-react";

const QR_DOT_MATRIX = [
  1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1,
  0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1,
];

const SCAN_DATA = [45, 52, 48, 65, 58, 72, 68, 80, 75, 88, 82, 94, 88, 98];

export function HeroMock() {
  return (
    <div className="relative">
      {/* QR preview accent */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute -left-5 -top-5 z-20 hidden md:block"
      >
        <div className="rounded-2xl border bg-card p-3 shadow-soft flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-muted/60 p-1.5 flex items-center justify-center">
            <div className="grid h-full w-full grid-cols-7 gap-[1px]">
              {QR_DOT_MATRIX.map((dot, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-[0.5px]"
                  style={{ background: dot ? "var(--color-brand)" : "transparent" }}
                />
              ))}
            </div>
          </div>
          <div className="pr-2">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-success" /> Verified QR
            </div>
            <div className="text-[10px] text-muted-foreground mt-0.5">Showroom Entrance</div>
          </div>
        </div>
      </motion.div>

      {/* Main dashboard mock window */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="rounded-2xl border bg-card shadow-soft overflow-hidden"
      >
        {/* Window Chrome Header */}
        <div className="flex items-center justify-between border-b px-4 py-3 bg-muted/30">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
          </div>
          <div className="rounded-md bg-background px-3 py-1 text-[11px] font-medium text-muted-foreground border">
            app.reviewqr.ai/dashboard
          </div>
          <div className="text-[10px] font-medium text-success bg-success/10 px-2 py-0.5 rounded-full">
            ● Live
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Total Scans", value: "3,192", icon: QrCode, trend: "+18.4%" },
              { label: "Reviews", value: "914", icon: Star, trend: "+31.2%" },
              { label: "Conversion", value: "28.6%", icon: TrendingUp, trend: "+5.1%" },
            ].map((m) => (
              <div key={m.label} className="rounded-xl border bg-background/50 p-3">
                <div className="flex items-center justify-between">
                  <m.icon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-[10px] font-semibold text-success">{m.trend}</span>
                </div>
                <div className="mt-2 text-lg font-semibold tracking-tight">{m.value}</div>
                <div className="text-[11px] text-muted-foreground">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Activity Bar Chart */}
          <div className="rounded-xl border bg-background/50 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-muted-foreground">Daily Scan Volume</span>
              <span className="text-success font-medium">▲ +24% this week</span>
            </div>
            <div className="mt-3 flex h-20 items-end gap-1.5">
              {SCAN_DATA.map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t bg-[color:var(--brand)] opacity-85 transition-all hover:opacity-100"
                />
              ))}
            </div>
          </div>

          {/* Customer Review Snippet */}
          <div className="rounded-xl border bg-background/50 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-warning text-warning" />
                  ))}
                </div>
                <span className="text-xs font-medium text-foreground">Verified Customer</span>
              </div>
              <span className="text-[11px] text-muted-foreground">Just now · Google Review</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              "The solid teak dining set exceeded expectations. Finish is beautiful, joints are
              seamless, and delivery to our home in Bhopal was on time."
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
