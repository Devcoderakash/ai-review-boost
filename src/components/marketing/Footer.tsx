import { QrCode } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t mt-16 bg-muted/10">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-soft">
              <QrCode className="h-4 w-4" />
            </span>
            <span className="font-semibold text-foreground">
              ReviewQR{" "}
              <span className="font-normal text-muted-foreground text-xs uppercase tracking-wider ml-0.5">
                AI
              </span>
            </span>
          </div>
          <p className="mt-3 text-xs text-muted-foreground max-w-xs leading-relaxed">
            Turn every customer visit into a verified 5-star Google review with personalized
            suggestions and private feedback triage.
          </p>
        </div>
        {[
          { title: "Product", links: ["Features", "Pricing", "QR Generator", "Analytics"] },
          {
            title: "Showrooms",
            links: ["Aakash Furniture", "Retail Case Studies", "Table Tents", "Print Guides"],
          },
          {
            title: "Compliance & Trust",
            links: ["Google Policy FAQ", "Privacy Notice", "Terms of Service", "Security"],
          },
        ].map((c) => (
          <div key={c.title}>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              {c.title}
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              {c.links.map((l) => (
                <li key={l}>
                  <a className="hover:text-foreground transition-colors" href="#">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} ReviewQR AI. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="hover:text-foreground transition-colors">
              Showroom Dashboard
            </Link>
            <Link to="/r/aakash-furniture" className="hover:text-foreground transition-colors">
              Customer Flow Preview
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
