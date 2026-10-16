import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Download,
  Plus,
  MoreHorizontal,
  Copy,
  Check,
  Sparkles,
  Image,
  X,
  QrCode,
  TrendingUp,
  Star,
  Sofa,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

export const Route = createFileRoute("/dashboard/qr")({ component: QRPage });

type LogoMode = "none" | "sparkle" | "custom";

function drawFurnitureOverlay(ctx: CanvasRenderingContext2D, size: number) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.11;
  ctx.save();
  // White ring
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  // Warm walnut fill
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "#5c3a1e";
  ctx.fill();
  // AF monogram
  ctx.font = `bold ${Math.round(r * 1.0)}px Georgia, serif`;
  ctx.fillStyle = "#f5ece2";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("AF", cx, cy + 1);
  ctx.restore();
}

function drawImageOverlay(ctx: CanvasRenderingContext2D, img: HTMLImageElement, size: number) {
  const r = size * 0.11;
  const cx = size / 2;
  const cy = size / 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(img, cx - r, cy - r, r * 2, r * 2);
  ctx.restore();
}

const campaigns = [
  {
    name: "Showroom Entrance QR",
    location: "Main Entrance, Bhopal",
    scans: 1842,
    reviews: 486,
    conversion: "26.4%",
    status: "Active",
  },
  {
    name: "Billing Counter QR",
    location: "Checkout Desk",
    scans: 932,
    reviews: 301,
    conversion: "32.3%",
    status: "Active",
  },
  {
    name: "Delivery Feedback QR",
    location: "Packaging / Home Delivery",
    scans: 418,
    reviews: 127,
    conversion: "30.4%",
    status: "Paused",
  },
];

const qrStats = [
  { label: "Total Scans", value: "3,192", trend: "+18.4%", icon: QrCode },
  { label: "Reviews Generated", value: "914", trend: "+31.2%", icon: Star },
  { label: "Avg Conversion", value: "28.7%", trend: "+4.5%", icon: TrendingUp },
];

function QRPage() {
  const [color, setColor] = useState("#3b1e0a");
  const [bg, setBg] = useState("#faf7f2");
  const [url, setUrl] = useState("https://reviewqr.ai/r/aakash-furniture");
  const [logoMode, setLogoMode] = useState<LogoMode>("sparkle");
  const [customLogoSrc, setCustomLogoSrc] = useState<string | null>(null);
  const [customLogoImg, setCustomLogoImg] = useState<HTMLImageElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [isRendering, setIsRendering] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const renderQR = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setIsRendering(true);
    try {
      await QRCode.toCanvas(canvas, url || "https://reviewqr.ai/r/aakash-furniture", {
        width: 280,
        margin: 2,
        color: { dark: color, light: bg },
        errorCorrectionLevel: "H",
      });
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      if (logoMode === "sparkle") {
        drawFurnitureOverlay(ctx, canvas.width);
      } else if (logoMode === "custom" && customLogoImg) {
        drawImageOverlay(ctx, customLogoImg, canvas.width);
      }
    } finally {
      setIsRendering(false);
    }
  }, [url, color, bg, logoMode, customLogoImg]);

  useEffect(() => {
    renderQR();
  }, [renderQR]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const src = ev.target?.result as string;
      setCustomLogoSrc(src);
      const img = new window.Image();
      img.onload = () => {
        setCustomLogoImg(img);
        setLogoMode("custom");
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      toast.success("Review link copied!");
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownloadPng = () => {
    canvasRef.current?.toBlob((b) => {
      if (!b) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = "aakash-furniture-qr.png";
      a.click();
      toast.success("Downloaded as PNG");
    });
  };

  const handleDownloadSvg = async () => {
    const svg = await QRCode.toString(url, {
      type: "svg",
      color: { dark: color, light: bg },
      errorCorrectionLevel: "H",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    a.download = "aakash-furniture-qr.svg";
    a.click();
    toast.success("Downloaded as SVG");
  };

  const logoOptions: { mode: LogoMode; label: string; icon: React.ReactNode }[] = [
    { mode: "none", label: "None", icon: <X className="h-3.5 w-3.5" /> },
    {
      mode: "sparkle",
      label: "AF Badge",
      icon: <span className="text-xs font-bold font-serif">AF</span>,
    },
    { mode: "custom", label: "Custom", icon: <Image className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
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
          <h1 className="text-3xl font-semibold tracking-tight">QR Codes</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Generate and customize branded QR codes for your furniture showroom.
          </p>
        </div>
        <Button className="bg-gradient-brand text-white rounded-xl shadow-soft hover:opacity-90 transition h-10 px-5 gap-2 font-medium">
          <Plus className="h-4 w-4" /> New Campaign
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        {qrStats.map((s, i) => (
          <div
            key={s.label}
            className="rounded-2xl border bg-card p-5 shadow-soft transition-colors hover:border-[color:var(--brand)]/30"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-muted text-foreground">
                <s.icon className="h-4 w-4 text-[color:var(--brand)]" />
              </span>
              <span className="text-xs font-semibold text-success bg-success/10 px-2 py-0.5 rounded-full">
                {s.trend}
              </span>
            </div>
            <div className="text-2xl font-bold tracking-tight text-foreground">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-0.5 font-medium">{s.label}</div>
          </div>
        ))}
      </div>

      {/* QR Builder */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Left: QR Preview */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 rounded-2xl border bg-card p-6 shadow-soft flex flex-col items-center gap-5"
        >
          {/* Store Showroom Illustration */}
          <div
            className="w-full rounded-2xl bg-gradient-to-b from-[oklch(0.96_0.018_75)] to-[oklch(0.93_0.02_75)] border border-border/50 p-4 flex items-center justify-center overflow-hidden relative"
            style={{ height: 120 }}
          >
            <svg
              viewBox="0 0 240 100"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="240" height="100" fill="oklch(0.96 0.018 75)" />
              {/* floor */}
              <line x1="0" y1="82" x2="240" y2="82" stroke="var(--border)" strokeWidth="1" />
              {/* Large sofa */}
              <rect x="55" y="58" width="130" height="18" rx="5" fill="var(--brand)" />
              <rect x="60" y="44" width="120" height="16" rx="5" fill="var(--brand)" />
              <rect x="62" y="48" width="32" height="12" rx="3" fill="var(--brand-3)" />
              <rect x="100" y="50" width="32" height="10" rx="3" fill="var(--brand-2)" />
              <line
                x1="65"
                y1="76"
                x2="62"
                y2="82"
                stroke="var(--foreground)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line
                x1="175"
                y1="76"
                x2="178"
                y2="82"
                stroke="var(--foreground)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Floor lamp */}
              <line x1="38" y1="82" x2="38" y2="30" stroke="var(--foreground)" strokeWidth="1.5" />
              <path d="M38 30 L52 30 L52 36" stroke="var(--foreground)" strokeWidth="1.5" />
              <path
                d="M46 36 L58 36 L62 46 L42 46 Z"
                fill="var(--brand-2)"
                stroke="var(--foreground)"
                strokeWidth="1"
              />
              {/* Small table */}
              <rect x="192" y="68" width="32" height="4" rx="2" fill="var(--brand)" />
              <line
                x1="196"
                y1="72"
                x2="194"
                y2="82"
                stroke="var(--foreground)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="220"
                y1="72"
                x2="222"
                y2="82"
                stroke="var(--foreground)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Plant */}
              <path d="M208 68 L206 60 H210 L208 68 Z" fill="var(--brand)" />
              <path
                d="M208 60 C205 54 201 56 201 56 C206 51 208 56 208 56 C211 48 215 52 215 52 Z"
                fill="var(--success)"
              />
              {/* Window/light effect */}
              <rect
                x="160"
                y="20"
                width="40"
                height="30"
                rx="3"
                fill="oklch(0.98 0.01 75)"
                stroke="var(--border)"
                strokeWidth="1"
              />
              <line x1="180" y1="20" x2="180" y2="50" stroke="var(--border)" strokeWidth="0.5" />
              <line x1="160" y1="35" x2="200" y2="35" stroke="var(--border)" strokeWidth="0.5" />
            </svg>
            <div className="absolute bottom-2 right-3 text-[10px] font-semibold text-muted-foreground tracking-wide uppercase">
              Aakash Furniture · Bhopal
            </div>
          </div>

          {/* QR Canvas */}
          <div
            className={`rounded-2xl bg-white p-4 shadow-soft border border-border/50 transition-opacity duration-300 ${isRendering ? "opacity-60" : "opacity-100"}`}
          >
            <canvas ref={canvasRef} className="rounded-xl" />
            {isRendering && (
              <div className="absolute inset-0 flex items-center justify-center">
                <RefreshCw className="h-5 w-5 animate-spin text-[color:var(--brand)]" />
              </div>
            )}
          </div>

          {/* Preview Label */}
          <div className="w-full text-center">
            <p className="text-xs text-muted-foreground">Scans open</p>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[color:var(--brand)] hover:underline mt-0.5"
            >
              {url.replace("https://", "")} <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Download Buttons */}
          <div className="flex gap-2 w-full">
            <Button
              onClick={handleDownloadPng}
              className="flex-1 bg-gradient-brand text-white rounded-xl h-10 gap-1.5 hover:opacity-90 transition shadow-glow text-sm"
            >
              <Download className="h-3.5 w-3.5" /> PNG
            </Button>
            <Button
              variant="outline"
              className="flex-1 rounded-xl h-10 gap-1.5 text-sm"
              onClick={handleDownloadSvg}
            >
              <Download className="h-3.5 w-3.5" /> SVG
            </Button>
          </div>
        </motion.div>

        {/* Right: Customization */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 }}
          className="lg:col-span-3 rounded-2xl border bg-card p-6 shadow-soft space-y-6"
        >
          <div>
            <h3 className="font-semibold text-base">Customize QR Code</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Real-time preview updates as you edit.
            </p>
          </div>

          {/* Destination URL */}
          <div className="space-y-1.5">
            <Label className="text-sm font-semibold">Destination URL</Label>
            <div className="flex gap-2">
              <Input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 font-mono text-xs h-10 rounded-xl"
                placeholder="https://reviewqr.ai/r/your-business"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopyLink}
                className="shrink-0 w-10 h-10 rounded-xl"
                aria-label="Copy review link"
              >
                {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Customers who scan this QR will land on the mobile review page.
            </p>
          </div>

          {/* Colors */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-sm font-semibold">QR Color</Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="h-9 w-12 rounded-lg border bg-card cursor-pointer"
                />
                <Input
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="font-mono text-xs h-9 rounded-xl"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-semibold">Background Color</Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={bg}
                  onChange={(e) => setBg(e.target.value)}
                  className="h-9 w-12 rounded-lg border bg-card cursor-pointer"
                />
                <Input
                  value={bg}
                  onChange={(e) => setBg(e.target.value)}
                  className="font-mono text-xs h-9 rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Logo Overlay */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold">Center Logo</Label>
            <div className="flex flex-wrap gap-2">
              {logoOptions.map(({ mode, label, icon }) => (
                <button
                  key={mode}
                  onClick={() => {
                    if (mode === "custom") {
                      fileInputRef.current?.click();
                    } else {
                      setLogoMode(mode);
                    }
                  }}
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all duration-150 ${
                    logoMode === mode
                      ? "border-[color:var(--brand)] bg-[color:var(--brand)]/10 text-[color:var(--brand)]"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  {icon} {label}
                </button>
              ))}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleLogoUpload}
              />
            </div>

            {logoMode === "custom" && customLogoSrc && (
              <div className="flex items-center gap-3 mt-2 rounded-2xl border bg-muted/30 p-2.5">
                <img
                  src={customLogoSrc}
                  alt="Logo preview"
                  className="h-9 w-9 rounded-lg object-cover border"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium">Custom logo applied</p>
                  <p className="text-xs text-muted-foreground">Centered inside QR</p>
                </div>
                <button
                  onClick={() => {
                    setLogoMode("none");
                    setCustomLogoSrc(null);
                    setCustomLogoImg(null);
                  }}
                  className="text-muted-foreground hover:text-destructive transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {logoMode === "sparkle" && (
              <div className="flex items-center gap-2 rounded-2xl border bg-[color:var(--brand)]/5 px-3 py-2 text-xs text-[color:var(--brand)] font-medium">
                <Sparkles className="h-3.5 w-3.5 flex-shrink-0" />
                <span>AF monogram badge — branded for Aakash Furniture</span>
              </div>
            )}
          </div>

          {/* Quick Presets */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold">Quick Presets</Label>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Walnut Dark", fg: "#3b1e0a", bg: "#faf7f2" },
                { label: "Warm Beige", fg: "#5c3a1e", bg: "#fff8ef" },
                { label: "Classic Black", fg: "#1a1a1a", bg: "#ffffff" },
              ].map((p) => (
                <button
                  key={p.label}
                  onClick={() => {
                    setColor(p.fg);
                    setBg(p.bg);
                  }}
                  className="flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition"
                >
                  <span className="h-3 w-3 rounded-full border" style={{ background: p.fg }} />
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Campaigns Table */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        className="rounded-2xl border bg-card shadow-soft overflow-hidden"
      >
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Active Campaigns</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              QR code placements across Aakash Furniture showroom
            </p>
          </div>
          <span className="text-xs font-medium text-muted-foreground bg-muted/40 rounded-full px-3 py-1">
            {campaigns.length} campaigns
          </span>
        </div>

        {/* Desktop Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/30 text-muted-foreground border-b">
              <tr>
                <th className="text-left px-6 py-3 font-medium">Campaign</th>
                <th className="text-left px-4 py-3 font-medium">Scans</th>
                <th className="text-left px-4 py-3 font-medium">Reviews</th>
                <th className="text-left px-4 py-3 font-medium">Conversion</th>
                <th className="text-left px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c, idx) => (
                <motion.tr
                  key={c.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.08 * idx }}
                  className="border-t hover:bg-muted/20 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white flex-shrink-0">
                        <QrCode className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-medium text-foreground">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.location}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-medium">{c.scans.toLocaleString()}</td>
                  <td className="px-4 py-4 font-medium">{c.reviews.toLocaleString()}</td>
                  <td className="px-4 py-4">
                    <span className="text-success font-semibold">{c.conversion}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        c.status === "Active"
                          ? "bg-success/10 text-success"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button className="text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t bg-muted/10 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Total: <span className="font-semibold text-foreground">3,192</span> scans ·{" "}
            <span className="font-semibold text-foreground">914</span> reviews
          </p>
          <a
            href="/r/aakash-furniture"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[color:var(--brand)] hover:underline"
          >
            Preview customer flow <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
