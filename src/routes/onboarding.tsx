import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import confetti from "canvas-confetti";
import { ArrowLeft, ArrowRight, Check, Download, Sparkles, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export const Route = createFileRoute("/onboarding")({ component: Onboarding });

function Onboarding() {
  const [step, setStep] = useState(0);
  const [biz, setBiz] = useState({ name: "Brewline Coffee", type: "Cafe", address: "12 Main St, Brooklyn NY", placeId: "ChIJexampleId" });
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="relative mx-auto max-w-3xl px-6 py-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back to home</Link>

        <div className="mt-6 flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex-1">
              <div className={`h-1.5 rounded-full transition-all ${i <= step ? "bg-gradient-brand" : "bg-muted"}`} />
              <div className={`mt-2 text-xs ${i === step ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                {["Business", "QR Code", "Done"][i]}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border bg-card p-6 md:p-8 shadow-soft">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-2xl font-semibold tracking-tight">Tell us about your business</h2>
                <p className="text-sm text-muted-foreground mt-1">This helps us personalize the AI reviews.</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="space-y-1.5 md:col-span-2"><Label>Business name</Label><Input value={biz.name} onChange={(e) => setBiz({ ...biz, name: e.target.value })} /></div>
                  <div className="space-y-1.5">
                    <Label>Business type</Label>
                    <Select value={biz.type} onValueChange={(v) => setBiz({ ...biz, type: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["Cafe", "Restaurant", "Salon", "Spa", "Retail", "Service", "Other"].map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5"><Label>Google Place ID</Label><Input value={biz.placeId} onChange={(e) => setBiz({ ...biz, placeId: e.target.value })} /></div>
                  <div className="space-y-1.5 md:col-span-2"><Label>Address</Label><Input value={biz.address} onChange={(e) => setBiz({ ...biz, address: e.target.value })} /></div>
                </div>
                <div className="mt-8 flex justify-end">
                  <Button onClick={() => setStep(1)} className="bg-gradient-brand text-white">Continue <ArrowRight className="ml-1.5 h-4 w-4" /></Button>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-2xl font-semibold tracking-tight">Your QR is ready</h2>
                <p className="text-sm text-muted-foreground mt-1">Print it, place it on tables, receipts — anywhere customers can scan.</p>
                <QRPreview url={`https://reviewqr.ai/r/${encodeURIComponent(biz.name.toLowerCase().replace(/\s+/g, "-"))}`} />
                <div className="mt-8 flex justify-between">
                  <Button variant="outline" onClick={() => setStep(0)}><ArrowLeft className="mr-1.5 h-4 w-4" /> Back</Button>
                  <Button onClick={() => { setStep(2); setTimeout(() => confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } }), 300); }} className="bg-gradient-brand text-white">
                    Finish <Check className="ml-1.5 h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-gradient-brand text-white shadow-glow">
                  <Rocket className="h-10 w-10" />
                </motion.div>
                <h2 className="mt-6 text-3xl font-semibold tracking-tight">Your ReviewQR is ready 🚀</h2>
                <p className="mt-2 text-muted-foreground">Head to your dashboard to start collecting reviews.</p>
                <Button onClick={() => navigate({ to: "/dashboard" })} size="lg" className="mt-7 bg-gradient-brand text-white">Go to dashboard</Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function QRPreview({ url }: { url: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => { if (canvasRef.current) QRCode.toCanvas(canvasRef.current, url, { width: 256, margin: 1, color: { dark: "#111", light: "#fff" } }); }, [url]);
  return (
    <div className="mt-6 grid gap-6 md:grid-cols-2 items-center">
      <div className="glass rounded-3xl p-6 shadow-soft grid place-items-center">
        <div className="rounded-2xl bg-white p-4 shadow-soft"><canvas ref={canvasRef} className="rounded-md" /></div>
      </div>
      <div>
        <Label className="text-xs uppercase tracking-wider text-muted-foreground">Public URL</Label>
        <div className="mt-1 rounded-xl border bg-muted/30 p-3 text-sm font-mono break-all">{url}</div>
        <div className="mt-4 flex gap-2">
          <Button onClick={() => { canvasRef.current?.toBlob((b) => { if (!b) return; const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "reviewqr.png"; a.click(); toast.success("Downloaded PNG"); }); }} className="bg-gradient-brand text-white"><Download className="mr-1.5 h-4 w-4" />PNG</Button>
          <Button variant="outline" onClick={async () => { const svg = await QRCode.toString(url, { type: "svg" }); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })); a.download = "reviewqr.svg"; a.click(); toast.success("Downloaded SVG"); }}><Download className="mr-1.5 h-4 w-4" />SVG</Button>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><Sparkles className="h-3.5 w-3.5" /> AI suggestions are tuned automatically for your business type.</div>
      </div>
    </div>
  );
}
