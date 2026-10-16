import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { QrCode, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background text-foreground">
      {/* Brand & Editorial Column */}
      <div className="hidden md:flex relative overflow-hidden bg-gradient-brand text-white p-12 flex-col justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 backdrop-blur text-white">
            <QrCode className="h-4 w-4" />
          </span>
          <span className="font-semibold tracking-tight text-white">ReviewQR AI</span>
        </Link>

        <div className="max-w-md space-y-4">
          <div className="flex gap-1 text-warning">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold leading-snug">
            "Placing the QR at our billing counter doubled our Google reviews in under 30 days."
          </h2>
          <p className="text-sm text-white/80">
            Aakash Lodhi · Managing Director, Aakash Furniture
          </p>
        </div>

        <div className="text-xs text-white/60">
          © {new Date().getFullYear()} ReviewQR AI · Designed for local showrooms & retail
        </div>
      </div>

      {/* Form Column */}
      <div className="flex items-center justify-center p-6 sm:p-12">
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
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Welcome back</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Sign in to manage your showroom's QR codes and reviews.
            </p>
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setLoading(true);
              setTimeout(() => {
                toast.success("Signed in successfully");
                navigate({ to: "/dashboard" });
              }, 400);
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-semibold">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="manager@aakashfurniture.com"
                defaultValue="manager@aakashfurniture.com"
                className="rounded-xl h-11 text-sm"
                required
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <Label htmlFor="password" className="text-xs font-semibold">
                  Password
                </Label>
                <a href="#" className="text-xs text-muted-foreground hover:text-foreground">
                  Forgot password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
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
              {loading ? "Signing in…" : "Sign in to Dashboard"}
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
              toast.success("Signed in with Google");
              navigate({ to: "/dashboard" });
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
            Continue with Google Workspace
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Don't have an account yet?{" "}
            <Link to="/signup" className="font-semibold text-foreground hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
