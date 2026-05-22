import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, BarChart3, QrCode, Star, CreditCard, Settings, Sparkles, Menu, X, Moon, Sun, Bell } from "lucide-react";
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
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Header Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/85 px-4 backdrop-blur-md md:px-6">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
          
          {/* Left section: Logo & Desktop Links */}
          <div className="flex items-center gap-6 flex-1 md:flex-none">
            <Link to="/dashboard" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-soft font-serif text-xs font-bold">
                AF
              </span>
              <span className="font-semibold tracking-tight whitespace-nowrap">
                Aakash <span className="text-gradient-brand">Furniture</span>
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
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                    }`}
                  >
                    <n.icon className={`h-4 w-4 ${active ? "text-[color:var(--brand)]" : ""}`} />
                    {n.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right section: Info/CTA, Controls, and Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            {/* Pro Trial Badge and Upgrade CTA */}
            <div className="hidden lg:flex items-center gap-2 bg-sidebar-accent/40 rounded-xl px-3 py-1.5 border border-dashed text-xs">
              <span className="font-medium text-muted-foreground">Premium Plan · Active</span>
              <span className="rounded-lg bg-success/10 text-success px-2.5 py-1 text-xs font-semibold">✓ Active</span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggle}
              className="h-9 w-9 grid place-items-center rounded-lg border hover:bg-accent transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Notifications */}
            <button
              className="h-9 w-9 grid place-items-center rounded-lg border hover:bg-accent relative transition-colors"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-[color:var(--brand)]" />
            </button>

            {/* Profile Avatar */}
            <div className="h-9 w-9 rounded-full bg-gradient-brand grid place-items-center text-white text-xs font-bold font-serif shadow-soft">
              AF
            </div>

            {/* Mobile Menu Burger Icon */}
            <button
              className="md:hidden h-9 w-9 grid place-items-center rounded-lg border hover:bg-accent transition-colors"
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
        <div className="md:hidden border-b bg-background/95 backdrop-blur-md px-4 py-3 space-y-3 animate-in slide-in-from-top duration-200">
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
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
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
              <p className="font-semibold">Pro trial • 7 days left</p>
            </div>
            <Link to="/dashboard/subscription" onClick={() => setOpen(false)}>
              <button className="rounded-lg bg-gradient-brand px-3 py-1.5 text-xs font-semibold text-white shadow-soft">
                Upgrade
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
