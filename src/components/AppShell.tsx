import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  BarChart3,
  QrCode,
  Star,
  CreditCard,
  Settings,
  Menu,
  X,
  Moon,
  Sun,
  Bell,
} from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/lib/theme";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/dashboard/qr", label: "QR Codes", icon: QrCode },
  { to: "/dashboard/reviews", label: "Reviews", icon: Star },
  { to: "/dashboard/subscription", label: "Subscription", icon: CreditCard },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function AppShell() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Header Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b bg-card/90 px-4 backdrop-blur-md md:px-6">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
          {/* Left section: Logo & Desktop Links */}
          <div className="flex items-center gap-6 flex-1 md:flex-none">
            <Link to="/dashboard" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-soft font-serif text-xs font-bold">
                AF
              </span>
              <span className="font-semibold tracking-tight whitespace-nowrap text-foreground">
                Aakash <span className="font-normal text-muted-foreground">Furniture</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              {nav.map((n) => {
                const active = path === n.to || (n.to !== "/dashboard" && path.startsWith(n.to));
                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "bg-accent text-accent-foreground font-semibold"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <n.icon className={`h-4 w-4 ${active ? "text-[color:var(--brand)]" : ""}`} />
                    {n.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right section: Plan indicator, Controls, and Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            {/* Showroom Plan Indicator */}
            <Link
              to="/dashboard/subscription"
              className="hidden lg:flex items-center gap-2 bg-muted/50 hover:bg-muted rounded-xl px-3 py-1.5 border text-xs transition-colors"
            >
              <span className="font-medium text-foreground">Premium Showroom</span>
              <span className="rounded-md bg-success/15 text-success px-1.5 py-0.5 text-[10px] font-semibold">
                Active
              </span>
            </Link>

            {/* Public Review Flow Link */}
            <Link
              to="/r/aakash-furniture"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground border rounded-xl px-3 py-1.5 hover:bg-muted transition-colors"
            >
              <QrCode className="h-3.5 w-3.5 text-[color:var(--brand)]" />
              <span>Customer Flow</span>
            </Link>

            {/* Theme Toggle */}
            <button
              onClick={toggle}
              className="h-9 w-9 grid place-items-center rounded-xl border bg-card hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Notifications */}
            <button
              className="h-9 w-9 grid place-items-center rounded-xl border bg-card hover:bg-muted relative transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-[color:var(--brand)]" />
            </button>

            {/* Profile Avatar */}
            <div className="h-9 w-9 rounded-xl bg-gradient-brand grid place-items-center text-white text-xs font-bold font-serif shadow-soft select-none">
              AF
            </div>

            {/* Mobile Menu Burger Icon */}
            <button
              className="md:hidden h-9 w-9 grid place-items-center rounded-xl border bg-card hover:bg-muted transition-colors text-muted-foreground"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Dropdown */}
      {open && (
        <div className="md:hidden border-b bg-card/95 backdrop-blur-md px-4 py-3 space-y-3 animate-in slide-in-from-top-2 duration-150">
          <nav className="space-y-1">
            {nav.map((n) => {
              const active = path === n.to || (n.to !== "/dashboard" && path.startsWith(n.to));
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-accent text-accent-foreground font-semibold"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <n.icon className={`h-4 w-4 ${active ? "text-[color:var(--brand)]" : ""}`} />
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-3 border-t flex items-center justify-between">
            <div className="text-xs">
              <p className="font-semibold text-foreground">Premium Showroom Plan</p>
              <p className="text-muted-foreground text-[11px]">10 Active QR Placements</p>
            </div>
            <Link to="/dashboard/subscription" onClick={() => setOpen(false)}>
              <button className="rounded-lg border px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted">
                Manage
              </button>
            </Link>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
