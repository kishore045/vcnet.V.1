"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Search, Send } from "lucide-react";
import { navItems } from "@/lib/data";

export function AppShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link href="/" className="brand">
          <div className="brand-mark">VC</div>
          <div>
            <h1>VCNet</h1>
            <span>WhatsApp OS</span>
          </div>
        </Link>
        <nav className="nav" aria-label="Primary navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : ""}>
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="page-title">
            <h2>{title}</h2>
            <span className="muted">{subtitle}</span>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <button className="button secondary" aria-label="Search">
              <Search size={17} />
            </button>
            <button className="button secondary" aria-label="Notifications">
              <Bell size={17} />
            </button>
            <Link className="button" href="/quick-blast">
              <Send size={17} />
              Quick Blast
            </Link>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
