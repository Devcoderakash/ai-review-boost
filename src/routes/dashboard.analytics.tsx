import { createFileRoute } from "@tanstack/react-router";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  Legend,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export const Route = createFileRoute("/dashboard/analytics")({
  component: AnalyticsPage,
});

const funnel = [
  { stage: "QR Scanned", v: 3192 },
  { stage: "Rated In Flow", v: 2140 },
  { stage: "Review Drafted", v: 914 },
  { stage: "Posted on Google", v: 612 },
];

const dailyScans = [
  { d: "May 7", scans: 142, reviews: 38 },
  { d: "May 8", scans: 168, reviews: 45 },
  { d: "May 9", scans: 155, reviews: 40 },
  { d: "May 10", scans: 184, reviews: 52 },
  { d: "May 11", scans: 210, reviews: 65 },
  { d: "May 12", scans: 228, reviews: 71 },
  { d: "May 13", scans: 195, reviews: 58 },
  { d: "May 14", scans: 245, reviews: 78 },
  { d: "May 15", scans: 260, reviews: 82 },
  { d: "May 16", scans: 278, reviews: 89 },
  { d: "May 17", scans: 252, reviews: 76 },
  { d: "May 18", scans: 298, reviews: 94 },
  { d: "May 19", scans: 315, reviews: 102 },
  { d: "May 20", scans: 342, reviews: 110 },
];

const satisfaction = [
  { name: "5★ Excellent", v: 312, fill: "var(--chart-1)" },
  { name: "4★ Good", v: 98, fill: "var(--chart-2)" },
  { name: "3★ Average", v: 34, fill: "var(--chart-3)" },
  { name: "2★ Below Avg", v: 11, fill: "var(--chart-4)" },
  { name: "1★ Poor", v: 6, fill: "var(--chart-5)" },
];

const sentimentData = [
  { name: "Positive (3–5★)", value: 444, fill: "var(--success)" },
  { name: "Negative (1–2★)", value: 17, fill: "var(--destructive)" },
];

const campaignPerf = [
  { name: "Showroom Entrance", scans: 1842, reviews: 486, conversion: 26.4 },
  { name: "Billing Counter", scans: 932, reviews: 301, conversion: 32.3 },
  { name: "Delivery Packaging", scans: 418, reviews: 127, conversion: 30.4 },
];

const conversionTrend = [
  { m: "W1", rate: 22.4 },
  { m: "W2", rate: 23.8 },
  { m: "W3", rate: 25.1 },
  { m: "W4", rate: 26.0 },
  { m: "W5", rate: 27.2 },
  { m: "W6", rate: 28.1 },
  { m: "W7", rate: 27.9 },
  { m: "W8", rate: 28.7 },
  { m: "W9", rate: 29.4 },
  { m: "W10", rate: 30.2 },
  { m: "W11", rate: 31.0 },
  { m: "W12", rate: 31.5 },
];

function AnalyticsPage() {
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
              Aakash Furniture · Analytics
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Review Performance Analytics
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Funnel metrics, scan-to-review conversion rates, and campaign performance breakdown.
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Scan-to-Review Funnel */}
        <Card
          title="Customer Conversion Funnel"
          subtitle="From in-store QR scan to published Google review"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={funnel} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis
                type="number"
                stroke="var(--muted-foreground)"
                fontSize={11}
                tickLine={false}
              />
              <YAxis
                dataKey="stage"
                type="category"
                stroke="var(--muted-foreground)"
                fontSize={11}
                width={120}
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
                name="Customers"
                fill="var(--chart-1)"
                radius={[0, 6, 6, 0]}
                barSize={26}
              />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs pt-3 border-t">
            {funnel.map((f, i) => (
              <div key={f.stage}>
                <p className="font-bold text-foreground text-sm">{f.v.toLocaleString()}</p>
                <p className="text-muted-foreground text-[11px] leading-tight mt-0.5">{f.stage}</p>
                {i < funnel.length - 1 && (
                  <p className="text-[color:var(--brand)] font-semibold text-[11px] mt-0.5">
                    → {Math.round((funnel[i + 1].v / f.v) * 100)}%
                  </p>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Daily Scans vs Reviews */}
        <Card title="Daily Scans vs Reviews" subtitle="14-day scan events and submitted reviews">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dailyScans}>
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
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
              <Line
                type="monotone"
                dataKey="scans"
                name="QR Scans"
                stroke="var(--chart-1)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="reviews"
                name="Google Reviews"
                stroke="var(--chart-2)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Conversion Rate Trend */}
        <Card
          title="Conversion Rate Trend"
          subtitle="Percentage of scans that result in submitted reviews"
        >
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={conversionTrend}>
              <defs>
                <linearGradient id="rateGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} />
              <YAxis
                stroke="var(--muted-foreground)"
                fontSize={11}
                unit="%"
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
                dataKey="rate"
                name="Conversion Rate"
                stroke="var(--chart-2)"
                strokeWidth={2}
                fill="url(#rateGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Sentiment Triage */}
        <Card
          title="Sentiment & Routing Triage"
          subtitle="Public Google routing vs private negative triage"
        >
          <div className="grid grid-cols-2 gap-4 items-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={sentimentData}
                  dataKey="value"
                  innerRadius={42}
                  outerRadius={72}
                  paddingAngle={4}
                >
                  {sentimentData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.fill} />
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
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl border bg-success/5 border-success/20">
                <div className="font-semibold text-success flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-success" /> 444 Happy Customers
                </div>
                <p className="text-muted-foreground mt-1 text-[11px] leading-relaxed">
                  Rated 3–5★ and guided to leave public Google reviews.
                </p>
              </div>
              <div className="p-3 rounded-xl border bg-destructive/5 border-destructive/20">
                <div className="font-semibold text-destructive flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-destructive" /> 17 Unhappy Triage
                </div>
                <p className="text-muted-foreground mt-1 text-[11px] leading-relaxed">
                  Routed privately to showroom management for internal resolution.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Campaign Placement Performance Table */}
      <div className="rounded-2xl border bg-card p-6 shadow-soft">
        <h3 className="font-bold text-sm text-foreground">Campaign Placement Comparison</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Detailed metrics for each physical QR placement across your showroom.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-muted-foreground font-semibold">
                <th className="py-2.5 px-3">Placement</th>
                <th className="py-2.5 px-3">QR Scans</th>
                <th className="py-2.5 px-3">Reviews Generated</th>
                <th className="py-2.5 px-3">Conversion Rate</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y text-foreground">
              {campaignPerf.map((c) => (
                <tr key={c.name} className="hover:bg-muted/40 transition-colors">
                  <td className="py-3 px-3 font-semibold">{c.name}</td>
                  <td className="py-3 px-3 font-mono">{c.scans.toLocaleString()}</td>
                  <td className="py-3 px-3 font-mono">{c.reviews.toLocaleString()}</td>
                  <td className="py-3 px-3 font-mono font-semibold text-success">
                    {c.conversion}%
                  </td>
                  <td className="py-3 px-3">
                    <span className="rounded-full bg-success/10 text-success px-2 py-0.5 text-[10px] font-semibold">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Card({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-soft">
      <div className="mb-4">
        <h3 className="font-bold text-sm text-foreground">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
