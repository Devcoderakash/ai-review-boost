import { Link } from "@tanstack/react-router";
import { Moon, Sun, QrCode, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme";

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/#features", label: "Features" },
    { to: "/#how", label: "How It Works" },
    { to: "/#pricing", label: "Pricing" },
    { to: "/#faq", label: "FAQ" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-4 pt-4">
        <nav className="glass flex items-center justify-between rounded-2xl px-4 py-2.5 shadow-soft">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-soft">
              <QrCode className="h-4 w-4" />
            </span>
            <span className="font-semibold tracking-tight text-foreground">
              ReviewQR{" "}
              <span className="font-normal text-muted-foreground text-xs uppercase tracking-wider ml-0.5">
                AI
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.to}
                href={l.to}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="hidden h-9 w-9 items-center justify-center rounded-xl border bg-card text-muted-foreground transition hover:text-foreground md:flex"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/login" className="hidden md:block">
              <Button variant="ghost" size="sm" className="font-medium">
                Sign in
              </Button>
            </Link>
            <Link to="/signup">
              <Button
                size="sm"
                className="bg-gradient-brand text-white shadow-soft hover:opacity-95 font-medium px-4"
              >
                Start Free
              </Button>
            </Link>
            <button
              className="md:hidden h-9 w-9 grid place-items-center rounded-xl border bg-card text-muted-foreground"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="glass mt-2 rounded-2xl p-4 md:hidden space-y-3 shadow-soft">
            <div className="space-y-1">
              {links.map((l) => (
                <a
                  key={l.to}
                  href={l.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="pt-2 border-t flex items-center gap-2">
              <Link to="/login" className="flex-1" onClick={() => setOpen(false)}>
                <Button variant="outline" className="w-full text-xs font-semibold">
                  Sign in
                </Button>
              </Link>
              <button
                onClick={toggle}
                className="h-9 w-9 grid place-items-center rounded-xl border bg-card text-muted-foreground"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
