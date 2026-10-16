import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Upload, X, ExternalLink, Copy, Check, Sofa } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/dashboard/settings")({ component: SettingsPage });

function Section({
  title,
  desc,
  children,
}: {
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-soft">
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <h3 className="font-semibold text-base">{title}</h3>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{desc}</p>
        </div>
        <div className="md:col-span-2 space-y-4">{children}</div>
      </div>
    </div>
  );
}

function SettingsPage() {
  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  const [apiKeyCopied, setApiKeyCopied] = useState(false);
  const [googleUrl, setGoogleUrl] = useState(
    "https://search.google.com/local/writereview?placeid=ChIJo0Qq7Yt0DDkR3hI9m7f0Z0Y",
  );
  const [placeId, setPlaceId] = useState("ChIJo0Qq7Yt0DDkR3hI9m7f0Z0Y");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setLogoSrc(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText("rqr_live_sk_aakash_furn_827f3b");
    setApiKeyCopied(true);
    toast.success("API key copied!");
    setTimeout(() => setApiKeyCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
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
          <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Manage your furniture business and review preferences.
          </p>
        </div>
      </div>

      {/* Business Info */}
      <Section title="Business info" desc="Used across customer reviews and QR configurations.">
        <div className="grid gap-3.5 md:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Business name</Label>
            <Input defaultValue="Aakash Furniture" className="rounded-xl" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Phone</Label>
            <Input defaultValue="+91 94250 12345" className="rounded-xl" />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <Label className="text-xs font-semibold">Showroom Address</Label>
            <Input
              defaultValue="Hamidia Road, Bhopal, Madhya Pradesh, 462001, India"
              className="rounded-xl"
            />
          </div>
        </div>
      </Section>

      {/* Branding */}
      <Section
        title="Branding"
        desc="Match the QR welcome screen & rating flow to your showroom identity."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Brand theme color</Label>
            <div className="flex gap-2">
              <Input
                type="color"
                defaultValue="#3b1e0a"
                className="h-10 w-14 p-1 cursor-pointer rounded-xl"
              />
              <Input defaultValue="#3b1e0a" className="font-mono text-xs rounded-xl flex-1" />
            </div>
            <p className="text-[10px] text-muted-foreground">
              Default premium Walnut Dark color theme.
            </p>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Business monogram logo</Label>
            {logoSrc ? (
              <div className="flex items-center gap-3 rounded-xl border bg-muted/30 p-2.5">
                <img
                  src={logoSrc}
                  alt="Business logo"
                  className="h-12 w-12 rounded-xl object-cover border shadow-soft"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">Logo uploaded</p>
                  <p className="text-xs text-muted-foreground">Shown on customer review pages</p>
                </div>
                <button
                  onClick={() => setLogoSrc(null)}
                  className="text-muted-foreground hover:text-destructive transition p-1 rounded-lg hover:bg-destructive/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <div className="h-14 w-14 shrink-0 rounded-2xl bg-gradient-brand text-white font-serif text-lg font-bold flex items-center justify-center border shadow-soft">
                  AF
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 flex flex-col items-center justify-center gap-0.5 rounded-2xl border-2 border-dashed border-border hover:border-[color:var(--brand)] hover:bg-[color:var(--brand)]/5 transition p-3 text-muted-foreground hover:text-[color:var(--brand)] text-xs"
                >
                  <Upload className="h-4 w-4 mb-0.5" />
                  <span className="font-semibold">Replace default AF monogram</span>
                </button>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLogoUpload}
            />
          </div>
        </div>
      </Section>

      {/* Google Integration */}
      <Section
        title="Google integration"
        desc="Configure where reviews are routed after selection."
      >
        <div className="space-y-3.5">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Google Review URL</Label>
            <div className="flex gap-2">
              <Input
                value={googleUrl}
                onChange={(e) => setGoogleUrl(e.target.value)}
                placeholder="https://search.google.com/local/writereview?placeid=..."
                className="flex-1 font-mono text-xs h-10 rounded-xl"
              />
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-xl border hover:bg-accent transition shrink-0"
                aria-label="Open Google review page"
              >
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </a>
            </div>
            <p className="text-[10px] text-muted-foreground">
              Customers are redirected here with review drafted in clipboard.
            </p>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Google Place ID</Label>
            <Input
              value={placeId}
              onChange={(e) => setPlaceId(e.target.value)}
              placeholder="ChIJ…"
              className="font-mono text-xs h-10 rounded-xl"
            />
            <p className="text-[10px] text-muted-foreground">
              For Aakash Furniture Bhopal:{" "}
              <code className="font-mono text-[10px] font-semibold text-[color:var(--brand)]">
                ChIJo0Qq7Yt0DDkR3hI9m7f0Z0Y
              </code>
              . Find yours using the{" "}
              <a
                href="https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[color:var(--brand)] hover:underline font-semibold"
              >
                Google Place ID Finder
              </a>
              .
            </p>
          </div>
        </div>
      </Section>

      {/* Team Members */}
      <Section title="Team members" desc="Manage showroom manager permissions.">
        <div className="space-y-2">
          {[
            { n: "Aakash Lodhi", e: "aakash@aakashfurniture.com", r: "Owner" },
            { n: "Sunil Sharma", e: "sunil@aakashfurniture.com", r: "Showroom Manager" },
          ].map((m) => (
            <div
              key={m.e}
              className="flex items-center justify-between rounded-xl border p-3 bg-card text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-gradient-brand grid place-items-center text-white text-xs font-bold font-serif">
                  {m.n
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{m.n}</div>
                  <div className="text-muted-foreground text-[10px]">{m.e}</div>
                </div>
              </div>
              <span className="text-[10px] text-muted-foreground bg-muted px-2.5 py-1 rounded-lg font-semibold">
                {m.r}
              </span>
            </div>
          ))}
          <Button variant="outline" className="w-full rounded-xl text-xs h-9">
            Invite showroom executive
          </Button>
        </div>
      </Section>

      {/* API Settings */}
      <Section
        title="API settings"
        desc="Connect Aakash Furniture ERP or Billing software to trigger reviews."
      >
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold">API key</Label>
          <div className="flex gap-2">
            <Input
              readOnly
              defaultValue="rqr_live_sk_aakash_furn_827f3b••••"
              className="flex-1 font-mono text-xs text-muted-foreground h-10 rounded-xl"
            />
            <Button
              variant="outline"
              onClick={handleCopyApiKey}
              className="shrink-0 gap-2 h-10 rounded-xl text-xs"
            >
              {apiKeyCopied ? (
                <Check className="h-3.5 w-3.5 text-success" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {apiKeyCopied ? "Copied" : "Copy"}
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground">
            Trigger reviews automatically upon checkout inside the ERP billing flow.
          </p>
        </div>
      </Section>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button variant="outline" className="rounded-xl h-10 px-5 text-sm">
          Discard
        </Button>
        <Button
          onClick={() => toast.success("Settings saved successfully!")}
          className="bg-gradient-brand text-white px-6 rounded-xl h-10 text-sm shadow-soft hover:opacity-95 transition"
        >
          Save changes
        </Button>
      </div>
    </div>
  );
}
