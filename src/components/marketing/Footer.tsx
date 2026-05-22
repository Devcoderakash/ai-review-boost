import { Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t mt-24">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white"><Sparkles className="h-4 w-4" /></span>
            <span className="font-semibold">ReviewQR <span className="text-gradient-brand">AI</span></span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">Turn every scan into a 5-star Google review with AI-crafted suggestions.</p>
        </div>
        {[
          { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
          { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
          { title: "Legal", links: ["Privacy", "Terms", "Security", "DPA"] },
        ].map((c) => (
          <div key={c.title}>
            <h4 className="text-sm font-semibold">{c.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {c.links.map((l) => (<li key={l}><a className="hover:text-foreground" href="#">{l}</a></li>))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} ReviewQR AI. All rights reserved.</p>
          <p>Made for local businesses ✦ <Link to="/dashboard" className="hover:text-foreground">Dashboard</Link></p>
        </div>
      </div>
    </footer>
  );
}
