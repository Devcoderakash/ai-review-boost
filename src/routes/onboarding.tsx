import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import confetti from "canvas-confetti";
import { ArrowLeft, ArrowRight, Check, Download, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export const Route = createFileRoute("/onboarding")({ component: Onboarding });

function Onboarding() {
  const [step, setStep] = useState(0);
  const [biz, setBiz] = useState({
    name: "Aakash Furniture",
    type: "Retail Showroom",
    address: "Hamidia Road, Bhopal, MP 462001, India",
    placeId: "ChIJo0Qq7Yt0DDkR3hI9m7f0Z0Y",
  });
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative bg-background text-foreground">
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-30" />
      <div className="relative mx-auto max-w-2xl px-6 py-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        {/* Stepper Header */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { label: "1. Business Details", desc: "Profile & address" },
            { label: "2. Generate QR", desc: "Preview & download" },
            { label: "3. Complete", desc: "Launch dashboard" },
          ].map((s, i) => (
            <div key={i} className="border-t-2 pt-2 transition-all">
              <div
                className={`text-xs font-semibold ${
                  i <= step ? "text-foreground" : "text-muted-foreground/50"
                }`}
              >
                {s.label}
              </div>
              <div className="text-[10px] text-muted-foreground">{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Step Card */}
        <div className="mt-8 rounded-2xl border bg-card p-6 md:p-8 shadow-soft">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="s0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-foreground">
                    Tell us about your showroom or business
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    This information personalizes AI review suggestions and configures your Google
                    Maps link.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label className="text-xs font-semibold">Business Name</Label>
                    <Input
                      value={biz.name}
                      onChange={(e) => setBiz({ ...biz, name: e.target.value })}
                      className="rounded-xl h-11 text-sm"
                      placeholder="e.g. Aakash Furniture"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Business Category</Label>
                    <Select value={biz.type} onValueChange={(v) => setBiz({ ...biz, type: v })}>
                      <SelectTrigger className="rounded-xl h-11 text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[
                          "Retail Showroom",
                          "Furniture Store",
                          "Cafe & Restaurant",
                          "Salon & Spa",
                          "Healthcare & Clinic",
                          "Automotive & Dealership",
                          "Professional Services",
                          "Other",
                        ].map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold">Google Place ID</Label>
                    <Input
                      value={biz.placeId}
                      onChange={(e) => setBiz({ ...biz, placeId: e.target.value })}
                      className="rounded-xl h-11 text-sm font-mono text-xs"
                      placeholder="ChIJ..."
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <Label className="text-xs font-semibold">Physical Address</Label>
                    <Input
                      value={biz.address}
                      onChange={(e) => setBiz({ ...biz, address: e.target.value })}
                      className="rounded-xl h-11 text-sm"
                      placeholder="Street, City, Postal Code"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t flex justify-end">
                  <Button
                    onClick={() => setStep(1)}
                    className="bg-gradient-brand text-white font-medium h-11 px-6 shadow-soft hover:opacity-95"
                  >
                    Continue to QR Setup <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="s1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-foreground">
                    Your QR Code Placement is Ready
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    Download and test scanning with your phone. You can customize colors and logos
                    in your dashboard anytime.
                  </p>
                </div>

                <QRPreview
                  url={`https://reviewqr.ai/r/${encodeURIComponent(
                    biz.name.toLowerCase().replace(/\s+/g, "-"),
                  )}`}
                  businessName={biz.name}
                />

                <div className="pt-4 border-t flex items-center justify-between">
                  <Button variant="outline" onClick={() => setStep(0)} className="h-11 rounded-xl">
                    <ArrowLeft className="mr-1.5 h-4 w-4" /> Edit Details
                  </Button>
                  <Button
                    onClick={() => {
                      setStep(2);
                      setTimeout(
                        () => confetti({ particleCount: 90, spread: 70, origin: { y: 0.55 } }),
                        200,
                      );
                    }}
                    className="bg-gradient-brand text-white font-medium h-11 px-6 shadow-soft hover:opacity-95"
                  >
                    Confirm & Complete <Check className="ml-1.5 h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="s2"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-5"
              >
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-brand text-white shadow-soft">
                  <Check className="h-8 w-8 stroke-[3px]" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground">
                    Showroom setup complete
                  </h2>
                  <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
                    {biz.name} is configured and ready. Jump into your dashboard to monitor live
                    scan events, customize branded table tents, and track review conversion.
                  </p>
                </div>

                <div className="pt-3">
                  <Button
                    onClick={() => navigate({ to: "/dashboard" })}
                    size="lg"
                    className="bg-gradient-brand text-white font-semibold h-12 px-8 shadow-soft hover:opacity-95"
                  >
                    Go to Showroom Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function QRPreview({ url, businessName }: { url: string; businessName: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, url, {
        width: 220,
        margin: 1,
        color: { dark: "#361c0d", light: "#ffffff" },
      });
    }
  }, [url]);

  return (
    <div className="grid gap-6 md:grid-cols-2 items-center">
      <div className="rounded-2xl border bg-muted/30 p-6 flex flex-col items-center justify-center text-center">
        <div className="rounded-xl bg-white p-3 shadow-soft border">
          <canvas ref={canvasRef} className="rounded-md" />
        </div>
        <div className="mt-3 text-xs font-semibold text-foreground">{businessName}</div>
        <div className="text-[10px] text-muted-foreground">Scan with any smartphone camera</div>
      </div>

      <div className="space-y-4">
        <div>
          <Label className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
            Public Review URL
          </Label>
          <div className="mt-1 rounded-xl border bg-background p-3 text-xs font-mono break-all text-foreground">
            {url}
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => {
              canvasRef.current?.toBlob((b) => {
                if (!b) return;
                const a = document.createElement("a");
                a.href = URL.createObjectURL(b);
                a.download = `${businessName.toLowerCase().replace(/\s+/g, "-")}-qr.png`;
                a.click();
                toast.success("Downloaded high-res PNG");
              });
            }}
            className="bg-gradient-brand text-white flex-1 h-10 text-xs font-semibold shadow-soft"
          >
            <Download className="mr-1.5 h-3.5 w-3.5" /> Download PNG
          </Button>

          <Button
            variant="outline"
            onClick={async () => {
              const svg = await QRCode.toString(url, { type: "svg" });
              const a = document.createElement("a");
              a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
              a.download = `${businessName.toLowerCase().replace(/\s+/g, "-")}-qr.svg`;
              a.click();
              toast.success("Downloaded vector SVG");
            }}
            className="flex-1 h-10 text-xs font-semibold"
          >
            <Download className="mr-1.5 h-3.5 w-3.5" /> Download SVG
          </Button>
        </div>

        <p className="text-[11px] text-muted-foreground leading-relaxed">
          💡 Review options are automatically personalized based on customer rating and your
          business category.
        </p>
      </div>
    </div>
  );
}
