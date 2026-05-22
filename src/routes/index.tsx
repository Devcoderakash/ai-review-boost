import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, QrCode, BarChart3, MessageSquare, Building2, ExternalLink, Star, Check, Play, ArrowRight, ScanLine, MousePointerClick, Wand2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { HeroMock } from "@/components/marketing/HeroMock";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="absolute inset-x-0 -top-20 h-[500px]" style={{ background: "var(--gradient-glow)" }} />
        <div className="relative mx-auto max-w-7xl px-6 pt-16 md:pt-24 pb-20 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-3 py-1 text-xs font-medium backdrop-blur"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
              Now with GPT-powered review drafts
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mt-5 text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]"
            >
              Get more <span className="text-gradient-brand">5-star reviews</span> with AI
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-5 text-lg text-muted-foreground max-w-xl"
            >
              Turn QR scans into high-quality Google reviews in seconds. ReviewQR AI helps your customers write the perfect review with one tap.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Link to="/signup">
                <Button size="lg" className="bg-gradient-brand text-white shadow-glow hover:opacity-95 h-12 px-6">
                  Start Free <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-12 px-6">
                <Play className="mr-1.5 h-4 w-4" /> Watch Demo
              </Button>
            </motion.div>
            <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-warning text-warning" />)}
                <span className="ml-1 font-medium text-foreground">4.9</span> from 2,300+ businesses
              </div>
            </div>
          </div>
          <HeroMock />
        </div>
      </section>

      {/* Social proof */}
      <section className="border-y bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">Trusted by 2,000+ local businesses</p>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-6 gap-6 items-center opacity-70">
            {["Brewline", "Sushi Hub", "GreenLeaf", "Aurora Spa", "PixelBarber", "Maison"].map((n) => (
              <div key={n} className="text-center font-display text-lg md:text-xl font-semibold tracking-tight">{n}</div>
            ))}
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { name: "Maya Patel", role: "Owner, Brewline Coffee", text: "We doubled our Google reviews in 30 days. It just works." },
              { name: "Diego Romero", role: "Manager, Aurora Spa", text: "Customers love it. Reviews are higher quality and far more detailed." },
              { name: "Sara Kim", role: "Founder, PixelBarber", text: "Setup took 2 minutes. The dashboard is gorgeous." },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border bg-card p-5 shadow-soft"
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-warning text-warning" />)}
                </div>
                <p className="mt-3 text-sm">{t.text}</p>
                <div className="mt-4 text-xs text-muted-foreground"><span className="font-medium text-foreground">{t.name}</span> · {t.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[color:var(--brand)]">Everything you need</p>
          <h2 className="mt-2 text-4xl md:text-5xl font-semibold tracking-tight">A complete review system</h2>
          <p className="mt-3 text-muted-foreground">From scan to Google in under 30 seconds — beautifully designed for both businesses and their customers.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Wand2, title: "AI Review Generation", desc: "GPT-tuned drafts personalized to your business and the customer's rating." },
            { icon: QrCode, title: "Custom QR Codes", desc: "Branded QR codes with your colors, logo, and download in PNG/SVG." },
            { icon: BarChart3, title: "Analytics Dashboard", desc: "Track scans, conversions, ratings — and pinpoint top performers." },
            { icon: MessageSquare, title: "Smart Feedback Routing", desc: "Happy customers go to Google. Unhappy ones come privately to you." },
            { icon: Building2, title: "Multi-location Support", desc: "Manage every storefront from one place with team permissions." },
            { icon: ExternalLink, title: "Google Review Redirect", desc: "One tap deep-links into the Google review composer." },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="group rounded-2xl border bg-card p-6 shadow-soft hover:shadow-glow transition"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-soft">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[color:var(--brand)]">How it works</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-semibold tracking-tight">From scan to Google in 4 steps</h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {[
              { icon: ScanLine, title: "Scan QR", desc: "Customer scans the QR on the table or receipt." },
              { icon: MousePointerClick, title: "Pick Rating", desc: "They tap a star rating in one motion." },
              { icon: Sparkles, title: "AI Generates", desc: "We draft 3 review options tuned to your business." },
              { icon: Send, title: "Post on Google", desc: "One tap deep-links them into the Google composer." },
            ].map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative rounded-2xl border bg-card p-6 shadow-soft"
              >
                <span className="absolute -top-3 left-6 rounded-full bg-gradient-brand px-2.5 py-0.5 text-xs font-medium text-white">Step {i + 1}</span>
                <s.icon className="h-6 w-6 text-[color:var(--brand)]" />
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium text-[color:var(--brand)]">Pricing</p>
          <h2 className="mt-2 text-4xl md:text-5xl font-semibold tracking-tight">Simple, transparent pricing</h2>
          <p className="mt-3 text-muted-foreground">Start free. Upgrade when you're ready to scale.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { name: "Free", price: "$0", desc: "For trying things out", features: ["1 QR code", "50 AI reviews/mo", "Basic analytics"], cta: "Start free" },
            { name: "Pro", price: "$29", desc: "Most popular for SMBs", features: ["10 QR codes", "Unlimited AI reviews", "Advanced analytics", "Custom branding", "Priority support"], cta: "Start Pro trial", featured: true },
            { name: "Business", price: "$99", desc: "Multi-location teams", features: ["Unlimited QR codes", "Multi-location", "Team members", "API access", "Dedicated CSM"], cta: "Contact sales" },
          ].map((p) => (
            <div key={p.name} className={`relative rounded-3xl border p-6 shadow-soft ${p.featured ? "bg-card glow border-[color:var(--brand)]/40" : "bg-card"}`}>
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand px-3 py-1 text-xs font-medium text-white">Most popular</span>
              )}
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-5xl font-semibold tracking-tight">{p.price}</span>
                <span className="text-sm text-muted-foreground">/mo</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-success/15 text-success"><Check className="h-3 w-3" /></span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/signup" className="block mt-6">
                <Button className={`w-full ${p.featured ? "bg-gradient-brand text-white" : ""}`} variant={p.featured ? "default" : "outline"}>
                  {p.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t bg-muted/30">
        <div className="mx-auto max-w-3xl px-6 py-24">
          <div className="text-center">
            <p className="text-sm font-medium text-[color:var(--brand)]">FAQ</p>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight">Frequently asked questions</h2>
          </div>
          <Accordion type="single" collapsible className="mt-10 space-y-2">
            {[
              { q: "How does the AI review generation work?", a: "We combine your business details with the customer's rating to draft authentic, varied review options. Customers can edit before posting." },
              { q: "Is this allowed by Google?", a: "Yes. Customers always control what they post and only the customer submits to Google. We never auto-post." },
              { q: "Can I customize the QR code?", a: "Pro includes branded QR codes with custom colors, logo, and downloads in PNG or SVG." },
              { q: "Do you support multiple locations?", a: "Yes, our Business plan supports unlimited locations and team members." },
              { q: "What if a customer leaves a low rating?", a: "Ratings of 1–2 are routed to a private feedback form so you can resolve issues before they go public." },
            ].map((item, i) => (
              <AccordionItem key={i} value={`i${i}`} className="rounded-2xl border bg-card px-5">
                <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-3xl border bg-gradient-brand p-10 md:p-16 text-center text-white shadow-glow">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <Sparkles className="mx-auto h-8 w-8 mb-3 opacity-90" />
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Start collecting better reviews today</h2>
          <p className="mt-3 text-white/85 max-w-xl mx-auto">Free for your first 50 reviews. No credit card required.</p>
          <div className="mt-7 flex justify-center gap-3 flex-wrap">
            <Link to="/signup">
              <Button size="lg" className="bg-white text-[color:var(--brand)] hover:bg-white/95 h-12 px-6 font-semibold">Get started free</Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="h-12 px-6 bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white">Sign in</Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
