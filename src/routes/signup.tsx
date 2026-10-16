import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { QrCode, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/signup")({ component: SignupPage });

function SignupPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background text-foreground">
      {/* Form Column */}
      <div className="flex items-center justify-center p-6 sm:p-12 order-2 md:order-1">
        <div className="w-full max-w-sm space-y-6">
          <div className="md:hidden">
            <Link to="/" className="flex items-center gap-2.5 mb-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-soft">
                <QrCode className="h-4 w-4" />
              </span>
              <span className="font-semibold tracking-tight">ReviewQR AI</span>
            </Link>
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Create your account
            </h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Get started with 50 free customer reviews. No credit card required.
            </p>
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setLoading(true);
              setTimeout(() => {
                toast.success("Welcome aboard! Let's set up your showroom.");
                navigate({ to: "/onboarding" });
              }, 400);
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-xs font-semibold">
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="Aakash Lodhi"
                defaultValue="Aakash Lodhi"
                className="rounded-xl h-11 text-sm"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-semibold">
                Work Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="aakash@aakashfurniture.com"
                defaultValue="aakash@aakashfurniture.com"
                className="rounded-xl h-11 text-sm"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-xs font-semibold">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="At least 8 characters"
                defaultValue="password123"
                className="rounded-xl h-11 text-sm"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-gradient-brand text-white font-medium shadow-soft hover:opacity-95"
            >
              {loading ? "Creating account…" : "Create Showroom Account"}
            </Button>
          </form>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            <span>OR</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <Button
            variant="outline"
            className="w-full h-11 rounded-xl text-xs font-semibold"
            onClick={() => {
              toast.success("Signed up with Google");
              navigate({ to: "/onboarding" });
            }}
          >
            <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09a6.96 6.96 0 010-4.18V7.07H2.18a11 11 0 000 9.86l3.66-2.84z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
              />
            </svg>
            Sign up with Google Workspace
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-foreground hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Brand & Editorial Column */}
      <div className="hidden md:flex relative overflow-hidden bg-gradient-brand text-white p-12 flex-col justify-between order-1 md:order-2">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 backdrop-blur text-white">
            <QrCode className="h-4 w-4" />
          </span>
          <span className="font-semibold tracking-tight text-white">ReviewQR AI</span>
        </Link>

        <div className="max-w-md space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold leading-snug">
            Designed for showrooms that take customer reputation seriously.
          </h2>
          <div className="space-y-2.5 pt-2 text-sm text-white/90">
            {[
              "Personalized review draft suggestions tuned to your business",
              "Print-ready QR codes with your business monogram",
              "Private triage flow for sub-3 star experiences",
              "Real-time scan volume and review conversion analytics",
            ].map((f) => (
              <div key={f} className="flex items-center gap-2.5">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-white/20 text-white shrink-0">
                  <Check className="h-2.5 w-2.5 stroke-[3px]" />
                </span>
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-xs text-white/60">
          Trusted by over 2,000 independent retailers & showrooms
        </div>
      </div>
    </div>
  );
}
