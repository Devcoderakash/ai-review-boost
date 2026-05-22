import { createFileRoute } from "@tanstack/react-router";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, LineChart, Line, Legend, AreaChart, Area, PieChart, Pie, Cell
} from "recharts";
import { motion } from "framer-motion";

export const Route = createFileRoute("/dashboard/analytics")({
  component: AnalyticsPage,
});

const funnel = [
  { stage: "QR Scanned", v: 3192 },
  { stage: "Rated", v: 2140 },
  { stage: "Review Drafted", v: 914 },
  { stage: "Posted on Google", v: 612 },
];

const dailyScans = Array.from({ length: 14 }).map((_, i) => ({
  d: `May ${i + 7}`,
  scans: Math.round(60 + i * 6 + Math.random() * 50),
  reviews: Math.round(15 + i * 2 + Math.random() * 18),
}));

const satisfaction = [
  { name: "5★", v: 312, fill: "var(--chart-1)" },
  { name: "4★", v: 98, fill: "var(--chart-2)" },
  { name: "3★", v: 34, fill: "var(--chart-3)" },
  { name: "2★", v: 11, fill: "var(--chart-4)" },
  { name: "1★", v: 6, fill: "var(--chart-5)" },
];

const sentimentData = [
  { name: "Positive (3-5★)", value: 444, fill: "var(--success)" },
  { name: "Negative (1-2★)", value: 17, fill: "var(--destructive)" },
];

const campaignPerf = [
  { name: "Showroom\nEntrance", scans: 1842, reviews: 486, conversion: 26.4 },
  { name: "Billing\nCounter", scans: 932, reviews: 301, conversion: 32.3 },
  { name: "Delivery\nFeedback", scans: 418, reviews: 127, conversion: 30.4 },
];

const conversionTrend = Array.from({ length: 12 }).map((_, i) => ({
  m: `W${i + 1}`,
  rate: Math.round(20 + Math.random() * 12 + i * 0.8),
}));

function AnalyticsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white text-xs font-bold font-serif shadow-soft">
              AF
            </span>
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              Aakash Furniture · Analytics
            </span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">Analytics</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Funnel, satisfaction, and campaign performance for your showroom.
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Scan-to-Review Funnel */}
        <Card title="Review Funnel" subtitle="Full customer journey">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={funnel} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis type="number" stroke="var(--muted-foreground)" fontSize={10} />
              <YAxis dataKey="stage" type="category" stroke="var(--muted-foreground)" fontSize={10} width={110} />
              <Tooltip
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }}
              />
              <Bar dataKey="v" fill="var(--chart-1)" radius={[0, 6, 6, 0]} barSize={28} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-3 grid grid-cols-4 gap-2 text-center text-[10px]">
            {funnel.map((f, i) => (
              <div key={f.stage}>
                <p className="font-bold text-foreground text-sm">{f.v.toLocaleString()}</p>
                <p className="text-muted-foreground leading-tight mt-0.5">{f.stage}</p>
                {i < funnel.length - 1 && (
                  <p className="text-[color:var(--brand)] font-semibold mt-0.5">
                    → {Math.round((funnel[i + 1].v / f.v) * 100)}%
                  </p>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Daily Scans vs Reviews */}
        <Card title="Daily Scans & Reviews" subtitle="Last 14 days">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={dailyScans}>
              <defs>
                <linearGradient id="scanArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="reviewArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={10} />
              <YAxis stroke="var(--muted-foreground)" fontSize={10} />
              <Tooltip
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }}
              />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="scans" stroke="var(--chart-1)" strokeWidth={2} fill="url(#scanArea)" />
              <Area type="monotone" dataKey="reviews" stroke="var(--chart-2)" strokeWidth={2} fill="url(#reviewArea)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Customer Satisfaction */}
        <Card title="Customer Satisfaction" subtitle="Rating breakdown">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={satisfaction}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={11} />
              <YAxis stroke="var(--muted-foreground)" fontSize={10} />
              <Tooltip
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }}
              />
              <Bar dataKey="v" radius={[6, 6, 0, 0]} barSize={36}>
                {satisfaction.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-2 flex items-center justify-center gap-6 text-xs text-muted-foreground">
            <span>Total: <strong className="text-foreground">461</strong> ratings</span>
            <span>Avg: <strong className="text-foreground">4.7★</strong></span>
          </div>
        </Card>

        {/* Positive vs Negative */}
        <Card title="Sentiment Split" subtitle="Positive vs negative reviews">
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="50%" height={220}>
              <PieChart>
                <Pie
                  data={sentimentData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={4}
                >
                  {sentimentData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-4">
              {sentimentData.map((s) => (
                <div key={s.name} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{s.name}</span>
                    <span className="font-bold">{s.value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(s.value / 461) * 100}%`,
                        backgroundColor: s.fill,
                      }}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground">
                    {((s.value / 461) * 100).toFixed(1)}% of all reviews
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Google Conversion Trend */}
        <Card title="Google Conversion Rate" subtitle="Weekly trend" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={conversionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={10} />
              <YAxis stroke="var(--muted-foreground)" fontSize={10} unit="%" />
              <Tooltip
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }}
                formatter={(value: number) => `${value}%`}
              />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="var(--chart-1)"
                strokeWidth={2.5}
                dot={{ fill: "var(--card)", stroke: "var(--chart-1)", strokeWidth: 2, r: 3 }}
                activeDot={{ fill: "var(--chart-1)", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Campaign Performance */}
        <Card title="Campaign Performance" subtitle="Scans & reviews per QR placement" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={campaignPerf}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={10} />
              <YAxis stroke="var(--muted-foreground)" fontSize={10} />
              <Tooltip
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }}
              />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="scans" fill="var(--chart-1)" radius={[6, 6, 0, 0]} barSize={24} />
              <Bar dataKey="reviews" fill="var(--chart-2)" radius={[6, 6, 0, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-3 grid grid-cols-3 gap-3 text-center text-xs border-t pt-3">
            {campaignPerf.map((c) => (
              <div key={c.name}>
                <p className="font-semibold text-foreground">{c.name.replace("\n", " ")}</p>
                <p className="text-[color:var(--brand)] font-bold mt-0.5">{c.conversion}% conversion</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Card({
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
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border bg-card p-5 shadow-soft ${className}`}
    >
      <div className="mb-4">
        <h3 className="font-semibold">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </motion.div>
  );
}
