import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  QrCode,
  BarChart3,
  MessageSquare,
  Building2,
  ExternalLink,
  Star,
  Check,
  ArrowRight,
  ScanLine,
  MousePointerClick,
  Wand2,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { HeroMock } from "@/components/marketing/HeroMock";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 grid-bg pointer-events-none opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6 pt-12 md:pt-20 pb-16 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Verified In-Store Review Assistant
            </div>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1] text-foreground">
              Turn showroom visits into authentic 5-star Google reviews.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              Place custom QR codes at checkout counters, tables, or delivery boxes. Customers scan,
              choose a rating, and get personalized review drafts ready for Google in seconds.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/signup">
                <Button
                  size="lg"
                  className="bg-gradient-brand text-white shadow-soft hover:opacity-95 h-12 px-6 font-semibold"
                >
                  Get Started Free <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="h-12 px-6 font-medium">
                  Explore Live Dashboard
                </Button>
              </Link>
            </div>

            <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-warning text-warning" />
                ))}
                <span className="ml-1 font-semibold text-foreground">4.9 / 5</span>
                <span className="text-muted-foreground ml-1">
                  · Trusted by local showrooms & retailers
                </span>
              </div>
            </div>
          </div>

          <HeroMock />
        </div>
      </section>

      {/* Proof & Business Showcase */}
      <section className="border-y bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Trusted by independent showrooms, cafes, and service businesses
          </p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center text-center opacity-75">
            {[
              "Aakash Furniture",
              "Brewline Coffee",
              "Stone & Timber",
              "Royal Interiors",
              "Aurora Salon",
              "Apex Living",
            ].map((name) => (
              <div
                key={name}
                className="font-serif text-sm md:text-base font-semibold tracking-tight text-foreground"
              >
                {name}
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                name: "Aakash Lodhi",
                role: "Managing Director, Aakash Furniture",
                text: "Placing the QR at our billing counter transformed our Google presence. Customers tap, pick their star rating, and post without staring at a blank screen.",
              },
              {
                name: "Maya Patel",
                role: "Founder, Brewline Coffee",
                text: "The private feedback filter is priceless. If someone had a slow delivery, they tell us directly rather than writing a 1-star public rant.",
              },
              {
                name: "Vikram Sharma",
                role: "Owner, Stone & Timber",
                text: "Setup took under three minutes. The analytics show exactly which salesperson or counter QR generates the highest conversion.",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border bg-card p-5 shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-foreground leading-relaxed">"{t.text}"</p>
                </div>
                <div className="mt-4 pt-3 border-t text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">{t.name}</span> · {t.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--brand)]">
            Platform Capabilities
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Everything needed to capture real customer advocacy
          </h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            From QR scan to confirmed Google review in under 30 seconds. Built with respect for
            customer privacy and your brand's reputation.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Wand2,
              title: "Context-Aware Review Drafts",
              desc: "Generates varied, high-quality draft options reflecting your specific business, products, and customer rating.",
            },
            {
              icon: QrCode,
              title: "Custom Branded QR Generator",
              desc: "Generate print-ready QR codes tailored with your brand color palette, monogram logo, and high-res vector downloads.",
            },
            {
              icon: MessageSquare,
              title: "Private Negative Feedback Routing",
              desc: "1 to 2-star ratings are seamlessly directed to an internal manager form so you can resolve complaints before they go public.",
            },
            {
              icon: BarChart3,
              title: "Granular Scan Analytics",
              desc: "Monitor scans, rating distributions, weekly volume trends, and compare conversion performance between multiple tables or counters.",
            },
            {
              icon: ExternalLink,
              title: "1-Tap Google Review Deep Linking",
              desc: "One click automatically copies the customer's chosen draft and deep-links directly into the Google review modal on iOS and Android.",
            },
            {
              icon: Building2,
              title: "Multi-Campaign Management",
              desc: "Track distinct QR codes across showroom floors, delivery packaging, billing counters, and seasonal exhibitions.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border bg-card p-6 shadow-soft transition-all hover:border-[color:var(--brand)]/40"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-soft">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-base text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--brand)]">
              Customer Experience
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
              From in-store scan to Google in four steps
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {[
              {
                step: "01",
                icon: ScanLine,
                title: "Scan In Store",
                desc: "The customer points their camera at the table tent, bill folder, or packaging QR code.",
              },
              {
                step: "02",
                icon: MousePointerClick,
                title: "Tap Star Rating",
                desc: "A clean mobile welcome screen lets them submit their rating in a single comfortable tap.",
              },
              {
                step: "03",
                icon: Wand2,
                title: "Select or Edit Draft",
                desc: "Customers choose from 3 authentic review suggestions tailored to their experience.",
              },
              {
                step: "04",
                icon: ExternalLink,
                title: "Post on Google",
                desc: "The review is copied to their clipboard and Google Reviews opens ready to paste and submit.",
              },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl border bg-card p-6 shadow-soft relative">
                <span className="text-xs font-mono font-bold text-muted-foreground block mb-3">
                  STEP {s.step}
                </span>
                <s.icon className="h-6 w-6 text-[color:var(--brand)]" />
                <h3 className="mt-3 font-semibold text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--brand)]">
            Transparent Plans
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Simple, honest pricing for growing businesses
          </h2>
          <p className="mt-3 text-muted-foreground">
            Start free for your first showroom. Upgrade whenever you need additional placements or
            advanced integrations.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          {[
            {
              name: "Starter",
              price: "₹0",
              desc: "For small boutiques and initial testing",
              features: [
                "1 Active QR placement",
                "50 AI review drafts/month",
                "Basic scan analytics",
                "Standard redirect link",
              ],
              cta: "Start Free",
            },
            {
              name: "Premium Showroom",
              price: "₹1,499",
              desc: "Our most popular plan for retail stores",
              features: [
                "10 Active QR placements",
                "Unlimited AI review drafts",
                "Custom monogram & brand colors",
                "Private feedback triage form",
                "High-res PNG & SVG downloads",
                "GST-compliant monthly invoice",
              ],
              cta: "Start 14-Day Free Trial",
              featured: true,
            },
            {
              name: "Enterprise Chain",
              price: "₹4,999",
              desc: "Multi-location showrooms & franchises",
              features: [
                "Unlimited QR placements",
                "Multi-storefront dashboard",
                "Team permissions & roles",
                "ERP & Billing webhook API",
                "Dedicated account manager",
              ],
              cta: "Contact Enterprise Sales",
            },
          ].map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl border p-6 shadow-soft flex flex-col justify-between ${
                p.featured
                  ? "bg-card border-[color:var(--brand)]/50 ring-1 ring-[color:var(--brand)]/20"
                  : "bg-card"
              }`}
            >
              <div>
                {p.featured && (
                  <div className="inline-block rounded-full bg-gradient-brand text-white px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase mb-3">
                    Most Popular
                  </div>
                )}
                <h3 className="font-semibold text-lg text-foreground">{p.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{p.desc}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight text-foreground">
                    {p.price}
                  </span>
                  <span className="text-xs text-muted-foreground">/month</span>
                </div>

                <ul className="mt-6 space-y-2.5 text-xs text-muted-foreground">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 leading-relaxed">
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-success/15 text-success shrink-0 mt-0.5">
                        <Check className="h-2.5 w-2.5 stroke-[3px]" />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link to="/signup" className="block mt-8">
                <Button
                  className={`w-full h-11 text-xs font-semibold ${
                    p.featured ? "bg-gradient-brand text-white shadow-soft" : ""
                  }`}
                  variant={p.featured ? "default" : "outline"}
                >
                  {p.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="border-t bg-muted/20">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--brand)]">
              Common Questions
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
              Frequently asked questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {[
              {
                q: "Is this compliant with Google Review policies?",
                a: "Yes. Customers retain full control over what they submit. The app merely provides convenient draft suggestions and deep-links directly into the official Google review form. No reviews are ever submitted automatically.",
              },
              {
                q: "What happens when a customer gives a 1 or 2-star rating?",
                a: "Ratings of 1 and 2 stars are routed to a private feedback form. Customers can detail what went wrong (product finish, delivery delay, or staff conduct), and that information is delivered directly to management without reaching Google publicly.",
              },
              {
                q: "Can I download print-ready QR codes for table tents and flyers?",
                a: "Yes. From your dashboard, you can configure colors, add your business monogram, and download high-resolution PNG or vector SVG files ready for commercial printing.",
              },
              {
                q: "Can I track multiple branches or counters?",
                a: "Yes. You can generate separate QR campaigns for your showroom entrance, billing desk, and delivery packages to see which placement yields the highest review conversion.",
              },
              {
                q: "Do customers need to download an app or create an account?",
                a: "No app download is needed. The review flow opens instantly in any mobile browser (Safari, Chrome, Samsung Internet) when the customer points their phone camera at the QR code.",
              },
            ].map((item, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="rounded-xl border bg-card px-5 shadow-soft"
              >
                <AccordionTrigger className="text-left text-sm font-semibold text-foreground py-4 hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-xs text-muted-foreground leading-relaxed pb-4">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-2xl border bg-card p-10 md:p-14 text-center shadow-soft relative overflow-hidden">
          <div className="mx-auto max-w-2xl">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-soft mb-4">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Ready to double your showroom's 5-star Google reviews?
            </h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Start with your first placement today. No credit card required. Free for your first 50
              customer reviews.
            </p>
            <div className="mt-6 flex justify-center gap-3 flex-wrap">
              <Link to="/signup">
                <Button
                  size="lg"
                  className="bg-gradient-brand text-white shadow-soft hover:opacity-95 h-12 px-6 font-semibold"
                >
                  Create Free Account
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="h-12 px-6 font-medium">
                  View Demo Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
