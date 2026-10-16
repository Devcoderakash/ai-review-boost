import { createFileRoute } from "@tanstack/react-router";
import {
  Star,
  ExternalLink,
  Search,
  Mail,
  Phone,
  Package,
  Truck,
  UserCheck,
  ShieldCheck,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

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
  const [filter, setFilter] = useState<"all" | "public" | "private">("all");
  const [search, setSearch] = useState("");

  const filtered = reviews.filter((r) => {
    if (filter === "public" && r.privateNote) return false;
    if (filter === "private" && !r.privateNote) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        r.name.toLowerCase().includes(q) ||
        r.text.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.source.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between flex-wrap gap-3 pb-2 border-b">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-brand text-white text-[10px] font-bold font-serif shadow-soft">
              AF
            </span>
            <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
              Aakash Furniture · Customer Reviews
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Customer Feedback & Reviews
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Monitor verified public Google reviews alongside confidential customer triage forms.
          </p>
        </div>
      </div>

      {/* Filter Tabs and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 bg-muted/60 p-1 rounded-xl border">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filter === "all"
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All Feedback ({reviews.length})
          </button>
          <button
            onClick={() => setFilter("public")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filter === "public"
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Public Google ({reviews.filter((r) => !r.privateNote).length})
          </button>
          <button
            onClick={() => setFilter("private")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              filter === "private"
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Private Triage ({reviews.filter((r) => r.privateNote).length})
          </button>
        </div>

        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer name, keyword, or branch…"
            className="pl-9 rounded-xl h-10 text-xs"
          />
        </div>
      </div>

      {/* Reviews List */}
      <div className="grid gap-4">
        {filtered.map((r, i) => (
          <div
            key={i}
            className={`rounded-2xl border bg-card p-5 shadow-soft transition-colors hover:border-[color:var(--brand)]/30 relative overflow-hidden ${
              r.privateNote ? "border-destructive/25" : ""
            }`}
          >
            {r.privateNote && (
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-destructive" />
            )}
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-muted grid place-items-center text-foreground text-xs font-bold font-serif border">
                  {r.name === "Anonymous"
                    ? "A"
                    : r.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground text-sm">{r.name}</span>
                    <span className="text-[10px] text-muted-foreground bg-muted rounded px-1.5 py-0.5">
                      {r.source}
                    </span>
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">
                    {r.location} · {r.time}
                  </div>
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
                    Private Triage
                  </span>
                ) : (
                  <a
                    href="https://search.google.com/local/writereview?placeid=ChIJo0Qq7Yt0DDkR3hI9m7f0Z0Y"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-[color:var(--brand)] hover:underline inline-flex items-center gap-1 bg-muted px-2.5 py-0.5 rounded-full"
                  >
                    Google Review <ExternalLink className="h-3 w-3" />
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
                    className="inline-flex items-center gap-1.5 text-[10px] font-semibold bg-destructive/10 text-destructive px-2.5 py-0.5 rounded-md"
                  >
                    {issueIconMap[issue]} {issue}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-foreground">"{r.text}"</p>

            {/* Contact Info for private feedback */}
            {r.privateNote && r.contact && (
              <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground bg-muted px-3 py-2 rounded-xl w-fit border border-border">
                {r.contact.includes("@") ? (
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                )}
                <span className="font-semibold text-foreground">Customer Contact:</span>
                <span>{r.contact}</span>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-12 rounded-2xl border bg-card text-muted-foreground text-xs">
            No reviews match your current filter or search criteria.
          </div>
        )}
      </div>
    </div>
  );
}
