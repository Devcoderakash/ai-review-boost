import { createFileRoute } from "@tanstack/react-router";
import { Check, Sparkles, Sofa, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const Route = createFileRoute("/dashboard/subscription")({ component: SubscriptionPage });

const plans = [
  {
    name: "Starter",
    price: "₹0",
    features: ["1 Active QR placement", "50 AI reviews/mo", "Basic satisfaction analytics"],
  },
  {
    name: "Premium Showroom",
    price: "₹1,499",
    features: [
      "10 QR placements",
      "Unlimited AI reviews",
      "Advanced delivery & quality analytics",
      "Custom showroom branding",
      "ERP / Billing API access",
      "SMS & Email invite automation",
    ],
    featured: true,
    current: true,
  },
  {
    name: "Enterprise Chain",
    price: "₹4,999",
    features: [
      "Unlimited QR codes",
      "Multi-location tracking",
      "Showroom manager permissions",
      "Custom domain (e.g. review.aakashfurniture.com)",
      "24/7 dedicated support representative",
    ],
  },
];

function SubscriptionPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white text-xs font-bold font-serif shadow-soft">
              AF
            </span>
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              Aakash Furniture · Subscription
            </span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">Subscription</h1>
          <p className="text-sm text-muted-foreground">Manage your showroom's growth plan and billing.</p>
        </div>
      </div>

      {/* Current Plan Overview Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border bg-card p-6 shadow-soft flex items-center justify-between flex-wrap gap-4"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-soft">
            <Sofa className="h-5 w-5" />
          </span>
          <div>
            <div className="font-bold text-foreground flex items-center gap-2">
              Premium Showroom Plan
              <span className="rounded-full bg-success/10 text-success px-2 py-0.5 text-[10px] font-semibold">
                ✓ Active
              </span>
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              Next billing: May 28, 2026 · ₹1,499/mo (GST Invoice ready)
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-xl h-10 px-5 text-sm gap-2">
            <CreditCard className="h-4 w-4" /> Manage payment
          </Button>
          <Button className="bg-gradient-brand text-white px-5 rounded-xl h-10 text-sm shadow-glow hover:opacity-95 transition">
            View GST Invoices
          </Button>
        </div>
      </motion.div>

      {/* Plan Comparison Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`relative rounded-3xl border p-6 shadow-soft flex flex-col justify-between ${
              p.featured ? "bg-card border-[color:var(--brand)]/40 shadow-glow" : "bg-card"
            }`}
          >
            {p.current && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand px-3.5 py-1 text-[10px] font-semibold text-white shadow-soft">
                Current active plan
              </span>
            )}
            
            <div className="space-y-4">
              <h3 className="font-bold text-lg text-foreground">{p.name}</h3>
              <div className="text-3xl font-semibold tracking-tight text-foreground flex items-baseline">
                {p.price}
                <span className="text-xs text-muted-foreground font-normal ml-1">/mo</span>
              </div>
              
              <ul className="space-y-2.5 text-xs text-muted-foreground pt-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="grid h-4 w-4 place-items-center rounded-full bg-success/15 text-success shrink-0 mt-0.5">
                      <Check className="h-2.5 w-2.5 stroke-[3px]" />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              className={`w-full mt-8 rounded-xl h-11 text-xs font-semibold ${
                p.featured && !p.current ? "bg-gradient-brand text-white shadow-glow" : ""
              }`}
              variant={p.featured && !p.current ? "default" : "outline"}
              disabled={p.current}
            >
              {p.current ? "Currently Active" : "Upgrade Plan"}
            </Button>
          </motion.div>
        ))}
      </div>
      
      <p className="text-[10px] text-muted-foreground text-center pt-2 leading-relaxed">
        🔒 Payments secured by Stripe & Razorpay. Local 18% GST invoices available on checkout.
      </p>
    </div>
  );
}
