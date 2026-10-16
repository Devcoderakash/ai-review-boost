import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  QrCode,
  Star,
  TrendingUp,
  MessageSquare,
  ArrowUpRight,
  AlertCircle,
  Smartphone,
  Mail,
  Truck,
  Package,
  UserCheck,
  Sofa,
} from "lucide-react";

export const Route = createFileRoute("/dashboard/")({ component: DashboardHome });

const scans = [
  { d: "May 7", v: 142 },
  { d: "May 8", v: 168 },
  { d: "May 9", v: 155 },
  { d: "May 10", v: 184 },
  { d: "May 11", v: 210 },
  { d: "May 12", v: 228 },
  { d: "May 13", v: 195 },
  { d: "May 14", v: 245 },
  { d: "May 15", v: 260 },
  { d: "May 16", v: 278 },
  { d: "May 17", v: 252 },
  { d: "May 18", v: 298 },
  { d: "May 19", v: 315 },
  { d: "May 20", v: 342 },
];

const weeklyReviews = [
  { w: "W1", v: 52 },
  { w: "W2", v: 68 },
  { w: "W3", v: 84 },
  { w: "W4", v: 95 },
  { w: "W5", v: 110 },
  { w: "W6", v: 128 },
  { w: "W7", v: 135 },
  { w: "W8", v: 154 },
];

const ratings = [
  { name: "5★", v: 312 },
  { name: "4★", v: 98 },
  { name: "3★", v: 34 },
  { name: "2★", v: 11 },
  { name: "1★", v: 6 },
];

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

const metrics = [
  { label: "Total QR Scans", value: "3,192", trend: "+18.4%", icon: QrCode },
  { label: "Reviews Generated", value: "914", trend: "+31.2%", icon: Star },
  { label: "Avg Satisfaction", value: "4.7★", trend: "+0.3", icon: MessageSquare },
  { label: "Google Conversion", value: "28.6%", trend: "+5.1%", icon: TrendingUp },
];

const latestScans = [
  { campaign: "Showroom Entrance QR", device: "iPhone 15 · Safari", time: "Just now" },
  { campaign: "Billing Counter QR", device: "Android · Chrome", time: "6m ago" },
  { campaign: "Showroom Entrance QR", device: "iPhone 14 · Safari", time: "22m ago" },
  { campaign: "Delivery Feedback QR", device: "Android · Samsung", time: "1h ago" },
];

const latestReviews = [
  {
    name: "Ravi K.",
    rating: 5,
    text: "Beautiful furniture collection and very helpful staff. Delivery was smooth and quality exceeded expectations.",
    time: "1h ago",
    location: "Showroom",
  },
  {
    name: "Priya S.",
    rating: 5,
    text: "Great experience at Aakash Furniture. The showroom has modern designs and pricing was very reasonable.",
    time: "4h ago",
    location: "Billing Counter",
  },
  {
    name: "Amit T.",
    rating: 4,
    text: "Very satisfied with the sofa set purchased. Staff behavior was professional and finishing quality is excellent.",
    time: "1d ago",
    location: "Showroom",
  },
];

const feedbackSubmissions = [
  {
    name: "Anonymous",
    rating: 2,
    issues: ["Delivery Issue"],
    suggestions:
      "Delivery arrived 3 days late. Sofa quality is fine but packaging was slightly damaged.",
    time: "2d ago",
    contact: "customer@gmail.com",
  },
  {
    name: "Sunita R.",
    rating: 1,
    issues: ["Product Quality", "Staff Behavior"],
    suggestions:
      "The dining table finish had scratches and staff at billing counter was not helpful.",
    time: "5d ago",
    contact: "+91 98765 43210",
  },
];

const issueIconMap: Record<string, React.ReactNode> = {
  "Delivery Issue": <Truck className="h-3 w-3" />,
  "Product Quality": <Package className="h-3 w-3" />,
  "Staff Behavior": <UserCheck className="h-3 w-3" />,
};

function DashboardHome() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-end justify-between flex-wrap gap-3 pb-2 border-b">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-brand text-white text-[10px] font-bold font-serif shadow-soft">
              AF
            </span>
            <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
              Aakash Furniture · Bhopal, MP
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Showroom Overview
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Real-time performance across your showroom floor and delivery QR placements.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-card border px-3.5 py-2 text-xs shadow-soft">
          <Sofa className="h-4 w-4 text-[color:var(--brand)]" />
          <span className="font-semibold text-foreground">Aakash Furniture</span>
          <span className="text-muted-foreground">· Main Showroom</span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border bg-card p-5 shadow-soft transition-colors hover:border-[color:var(--brand)]/30"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-foreground">
                <m.icon className="h-4 w-4 text-[color:var(--brand)]" />
              </span>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
                <ArrowUpRight className="h-3 w-3" />
                {m.trend}
              </span>
            </div>
            <div className="mt-4 text-2xl font-bold tracking-tight text-foreground">{m.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5 font-medium">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-5 lg:grid-cols-3">
        <ChartCard title="Daily QR Scan Volume" subtitle="Last 14 days" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={scans}>
              <defs>
                <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} />
              <YAxis
                stroke="var(--muted-foreground)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--card)",
                  borderColor: "var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                  boxShadow: "var(--shadow-soft)",
                  color: "var(--foreground)",
                }}
              />
              <Area
                type="monotone"
                dataKey="v"
                name="Scans"
                stroke="var(--chart-1)"
                strokeWidth={2}
                fill="url(#scanGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Rating Breakdown" subtitle="All-time customer ratings">
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie
                data={ratings}
                dataKey="v"
                nameKey="name"
                innerRadius={46}
                outerRadius={80}
                paddingAngle={3}
              >
                {ratings.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "var(--card)",
                  borderColor: "var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                  boxShadow: "var(--shadow-soft)",
                  color: "var(--foreground)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-5 gap-1 text-center text-[11px] mt-1 pt-2 border-t">
            {ratings.map((r, i) => (
              <div key={r.name}>
                <div
                  className="h-1.5 rounded-full mx-auto w-6"
                  style={{ background: COLORS[i % COLORS.length] }}
                />
                <div className="mt-1 font-semibold text-foreground">{r.name}</div>
                <div className="text-muted-foreground text-[10px]">{r.v}</div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard
          title="Weekly Review Submissions"
          subtitle="New verified Google reviews"
          className="lg:col-span-3"
        >
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyReviews}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="w" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} />
              <YAxis
                stroke="var(--muted-foreground)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--card)",
                  borderColor: "var(--border)",
                  borderRadius: 8,
                  fontSize: 12,
                  boxShadow: "var(--shadow-soft)",
                  color: "var(--foreground)",
                }}
              />
              <Bar
                dataKey="v"
                name="Reviews"
                fill="var(--chart-2)"
                radius={[4, 4, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Activity Feed */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            Recent Showroom Events
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Live scan interactions, verified public reviews, and private feedback.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {/* Latest Scans */}
          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <h3 className="font-semibold text-sm flex items-center gap-2 mb-4 text-foreground">
              <QrCode className="h-4 w-4 text-[color:var(--brand)]" />
              Latest Scans
            </h3>
            <div className="space-y-3">
              {latestScans.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between text-xs border-b last:border-0 pb-3 last:pb-0"
                >
                  <div className="space-y-0.5">
                    <p className="font-medium text-foreground leading-tight">{s.campaign}</p>
                    <div className="flex items-center gap-1 text-muted-foreground text-[11px]">
                      <Smartphone className="h-3 w-3 flex-shrink-0" />
                      <span>{s.device}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <span className="text-muted-foreground text-[11px]">{s.time}</span>
                    <p className="text-[10px] text-success font-semibold bg-success/10 rounded px-1.5 mt-0.5 inline-block">
                      Scanned
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Reviews */}
          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <h3 className="font-semibold text-sm flex items-center gap-2 mb-4 text-foreground">
              <Star className="h-4 w-4 fill-warning text-warning" />
              Recent Public Reviews
            </h3>
            <div className="space-y-3.5">
              {latestReviews.map((r, idx) => (
                <div
                  key={idx}
                  className="space-y-1.5 border-b last:border-0 pb-3 last:pb-0 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">{r.name}</span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < r.rating ? "fill-warning text-warning" : "text-muted"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">"{r.text}"</p>
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-0.5">
                    <span className="bg-muted px-1.5 py-0.5 rounded text-[10px] font-medium">
                      {r.location}
                    </span>
                    <span>{r.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Negative Feedback */}
          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <h3 className="font-semibold text-sm flex items-center gap-2 mb-4 text-foreground">
              <AlertCircle className="h-4 w-4 text-destructive" />
              Private Triage Feedback
            </h3>
            <div className="space-y-3.5">
              {feedbackSubmissions.map((f, idx) => (
                <div key={idx} className="space-y-2 border-b last:border-0 pb-3 last:pb-0 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">{f.name}</span>
                    <span className="text-muted-foreground text-[11px]">{f.time}</span>
                  </div>
                  {/* Issue Chips */}
                  <div className="flex flex-wrap gap-1">
                    {f.issues.map((issue) => (
                      <span
                        key={issue}
                        className="inline-flex items-center gap-1 text-[10px] font-semibold bg-destructive/10 text-destructive px-2 py-0.5 rounded-md"
                      >
                        {issueIconMap[issue]} {issue}
                      </span>
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">"{f.suggestions}"</p>
                  {f.contact && (
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground bg-muted px-2 py-1.5 rounded-lg">
                      <Mail className="h-3 w-3 flex-shrink-0" />
                      <span className="truncate">{f.contact}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border bg-card p-5 shadow-soft ${className}`}>
      <div className="mb-4">
        <h3 className="font-bold text-sm text-foreground">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
