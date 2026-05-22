import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Sparkles, Check } from "lucide-react";
import { motion } from "framer-motion";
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
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="flex items-center justify-center p-6 order-2 md:order-1">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
          <div className="mb-8 md:hidden">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white"><Sparkles className="h-4 w-4" /></span>
              <span className="font-semibold">ReviewQR AI</span>
            </Link>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">Create your account</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">Free forever. No credit card required.</p>

          <form className="mt-7 space-y-4" onSubmit={(e) => {
            e.preventDefault(); setLoading(true);
            setTimeout(() => { toast.success("Welcome aboard"); navigate({ to: "/onboarding" }); }, 600);
          }}>
            <div className="space-y-1.5"><Label htmlFor="name">Full name</Label><Input id="name" placeholder="Alex Johnson" required /></div>
            <div className="space-y-1.5"><Label htmlFor="email">Work email</Label><Input id="email" type="email" placeholder="you@business.com" required /></div>
            <div className="space-y-1.5"><Label htmlFor="password">Password</Label><Input id="password" type="password" placeholder="At least 8 characters" required /></div>
            <Button disabled={loading} className="w-full h-11 bg-gradient-brand text-white">{loading ? "Creating…" : "Create account"}</Button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground"><div className="h-px flex-1 bg-border" />OR<div className="h-px flex-1 bg-border" /></div>
          <Button variant="outline" className="w-full h-11">
            <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09a6.96 6.96 0 010-4.18V7.07H2.18a11 11 0 000 9.86l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>
            Continue with Google
          </Button>

          <p className="mt-7 text-center text-sm text-muted-foreground">Already have an account? <Link to="/login" className="font-medium text-foreground hover:text-[color:var(--brand)]">Sign in</Link></p>
        </motion.div>
      </div>

      <div className="hidden md:flex relative overflow-hidden bg-gradient-brand text-white p-12 flex-col justify-between order-1 md:order-2">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 backdrop-blur"><Sparkles className="h-4 w-4" /></span>
          <span className="font-semibold">ReviewQR AI</span>
        </Link>
        <div className="space-y-3">
          {["AI-crafted review drafts", "Branded QR codes", "Smart feedback routing", "Beautiful analytics"].map((f) => (
            <div key={f} className="flex items-center gap-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-white/15"><Check className="h-3 w-3" /></span>{f}</div>
          ))}
        </div>
        <div className="text-xs text-white/70">Trusted by 2,000+ businesses</div>
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      </div>
    </div>
  );
}
