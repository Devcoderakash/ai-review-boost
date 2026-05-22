import { createFileRoute } from "@tanstack/react-router";
import { Star, ExternalLink, Search, Mail, Phone, Package, Truck, UserCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export const Route = createFileRoute("/dashboard/reviews")({ component: ReviewsPage });

const reviews = [
  {
    name: "Ravi K.",
    rating: 5,
    text: "Beautiful furniture collection and very helpful staff. The walnut dining table we purchased is the center of attention in our living room! Delivery was smooth and quality exceeded expectations.",
    time: "1h ago",
    location: "Bhopal Showroom",
    type: "Public Google Review",
    source: "Showroom Entrance QR",
  },
  {
    name: "Priya S.",
    rating: 5,
    text: "Great experience at Aakash Furniture. The showroom has modern designs and pricing was very reasonable. AI suggestion was spot-on. I tweaked one sentence and posted — felt completely authentic.",
    time: "4h ago",
    location: "Arera Colony",
    type: "Public Google Review",
    source: "Billing Counter QR",
  },
  {
    name: "Amit T.",
    rating: 4,
    text: "Very satisfied with the customized sofa set purchased. Staff behavior was professional and finishing quality is excellent. Delivery took a day longer than expected, but the overall product is amazing.",
    time: "1d ago",
    location: "Kolar Road",
    type: "Public Google Review",
    source: "Showroom Entrance QR",
  },
  {
    name: "Sunita R.",
    rating: 1,
    text: "The dining table finish had prominent scratches upon delivery and staff at billing counter was not helpful when we tried calling.",
    time: "5d ago",
    location: "MP Nagar",
    type: "Private Feedback",
    source: "Delivery Feedback QR",
    privateNote: true,
    issues: ["Product Quality", "Staff Behavior"],
    contact: "+91 98765 43210",
  },
  {
    name: "Anonymous",
    rating: 2,
    text: "Delivery arrived 3 days late. Sofa quality is fine but packaging was slightly damaged.",
    time: "2d ago",
    location: "Bhopal",
    type: "Private Feedback",
    source: "Delivery Feedback QR",
    privateNote: true,
    issues: ["Delivery Issue"],
    contact: "customer@gmail.com",
  },
];

const issueIconMap: Record<string, React.ReactNode> = {
  "Delivery Issue": <Truck className="h-3.5 w-3.5" />,
  "Product Quality": <Package className="h-3.5 w-3.5" />,
  "Staff Behavior": <UserCheck className="h-3.5 w-3.5" />,
};

function ReviewsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white text-xs font-bold font-serif shadow-soft">
              AF
            </span>
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              Aakash Furniture · Bhopal
            </span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">Reviews</h1>
          <p className="text-sm text-muted-foreground">Public Google reviews and private feedback channels.</p>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search reviews by customer name, keyword, or location…" className="pl-9 rounded-xl" />
      </div>

      {/* Reviews Grid */}
      <div className="grid gap-4">
        {reviews.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`rounded-2xl border bg-card p-5 shadow-soft hover:shadow-glow transition-shadow relative overflow-hidden ${
              r.privateNote ? "border-destructive/20" : ""
            }`}
          >
            {r.privateNote && (
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-destructive" />
            )}
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-brand grid place-items-center text-white text-sm font-bold font-serif shadow-soft">
                  {r.name === "Anonymous" ? "A" : r.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">{r.name}</span>
                    <span className="text-[10px] text-muted-foreground bg-muted/40 rounded px-1.5 py-0.5">
                      {r.source}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">{r.location} · {r.time}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className={`h-4 w-4 ${
                        j < r.rating ? "fill-warning text-warning" : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                {r.privateNote ? (
                  <span className="rounded-full bg-destructive/10 text-destructive px-2.5 py-0.5 text-xs font-semibold">
                    Private Feedback
                  </span>
                ) : (
                  <a
                    href="https://search.google.com/local/writereview?placeid=ChIJo0Qq7Yt0DDkR3hI9m7f0Z0Y"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-[color:var(--brand)] hover:underline inline-flex items-center gap-1 bg-[color:var(--brand)]/5 px-2.5 py-0.5 rounded-full"
                  >
                    Google <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Private Issue Tags */}
            {r.privateNote && r.issues && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {r.issues.map((issue) => (
                  <span
                    key={issue}
                    className="inline-flex items-center gap-1.5 text-[10px] font-semibold bg-destructive/8 text-destructive px-2.5 py-0.5 rounded-full"
                  >
                    {issueIconMap[issue]} {issue}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-3 text-sm leading-relaxed text-foreground italic">
              "{r.text}"
            </p>

            {/* Contact Info for private feedback */}
            {r.privateNote && r.contact && (
              <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground bg-muted/40 px-3 py-2 rounded-xl w-fit border border-dashed border-border">
                {r.contact.includes("@") ? <Mail className="h-3.5 w-3.5 shrink-0" /> : <Phone className="h-3.5 w-3.5 shrink-0" />}
                <span className="font-semibold">Customer Contact:</span>
                <span>{r.contact}</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
