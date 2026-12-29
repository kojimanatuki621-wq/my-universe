"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavigation, settingsNavigation } from "@/lib/navigation";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="app-frame">
      <aside className="sidebar">
        <Link className="brand" href="/" aria-label="MY UNIVERSE home">
          <span className="brand-mark">MY UNIVERSE</span>
          <span className="brand-caption">MY PERSONAL SPACE</span>
        </Link>

        <nav className="nav-group" aria-label="Main navigation">
          <span className="nav-label">WORKSPACE</span>
          {mainNavigation.map((item, index) => {
            const active = item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
            return (
              <Link
                className={`nav-link${active ? " active" : ""}`}
                href={item.href}
                key={item.href}
                aria-current={active ? "page" : undefined}
              >
                <span aria-hidden="true" style={{ color: item.color, fontSize: 10 }}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <nav className="nav-group" aria-label="Settings navigation">
          <Link
            className={`nav-link${pathname === settingsNavigation.href ? " active" : ""}`}
            href={settingsNavigation.href}
          >
            <span aria-hidden="true">⌘</span>
            {settingsNavigation.label}
          </Link>
        </nav>

        <div className="sidebar-bottom">A space designed around you.</div>
      </aside>
      <main className="main-area">{children}</main>
    </div>
  );
}
