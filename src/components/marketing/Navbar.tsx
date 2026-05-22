import { Link } from "@tanstack/react-router";
import { Moon, Sun, Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme";

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/#features", label: "Features" },
    { to: "/#how", label: "How it works" },
    { to: "/#pricing", label: "Pricing" },
    { to: "/#faq", label: "FAQ" },
  ];
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-4 pt-4">
        <nav className="glass flex items-center justify-between rounded-2xl px-4 py-2.5 shadow-soft">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-soft">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-semibold tracking-tight">ReviewQR <span className="text-gradient-brand">AI</span></span>
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a key={l.to} href={l.to} className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground">{l.label}</a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggle} aria-label="Toggle theme" className="hidden h-9 w-9 items-center justify-center rounded-lg border bg-card text-muted-foreground transition hover:text-foreground md:flex">
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/login" className="hidden md:block">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <Link to="/signup">
              <Button size="sm" className="bg-gradient-brand text-white shadow-soft hover:opacity-95">Start Free</Button>
            </Link>
            <button className="md:hidden h-9 w-9 grid place-items-center rounded-lg border" onClick={() => setOpen((v) => !v)} aria-label="Menu">
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
        {open && (
          <div className="glass mt-2 rounded-2xl p-3 md:hidden">
            {links.map((l) => (
              <a key={l.to} href={l.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-accent">{l.label}</a>
            ))}
            <div className="mt-2 flex gap-2">
              <Link to="/login" className="flex-1"><Button variant="outline" className="w-full">Sign in</Button></Link>
              <button onClick={toggle} className="h-9 w-9 grid place-items-center rounded-lg border">
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
