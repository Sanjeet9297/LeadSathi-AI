"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import {
  BarChart3, ChevronDown, CircleHelp, Columns3, LayoutDashboard, Menu,
  Moon, Settings2, Sun, UsersRound, X, Zap, CalendarDays,
} from "lucide-react";

const navigation = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Leads", href: "/leads", icon: UsersRound },
  { label: "Pipeline", icon: Columns3 },
  { label: "Follow-ups", icon: CalendarDays },
  { label: "Reports", icon: BarChart3 },
];

function subscribeTheme(callback: () => void) {
  try {
    const saved = localStorage.getItem("leadsathi-theme");
    if (saved === "dark" || saved === "light") document.documentElement.dataset.theme = saved;
  } catch { /* Storage may be unavailable. */ }
  window.addEventListener("leadsathi-theme", callback);
  return () => window.removeEventListener("leadsathi-theme", callback);
}
function getTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}
function setTheme(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("leadsathi-theme", theme); } catch { /* Storage may be unavailable. */ }
  window.dispatchEvent(new Event("leadsathi-theme"));
}

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "light" as const);
  const page = pathname === "/leads" ? "Leads" : "Overview";
  return (
    <div className="shell">
      {menuOpen && <button className="scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <span className="brand-mark"><Zap size={23} fill="currentColor" /></span>
          <span>LeadSathi <b>AI</b></span>
          <button className="mobile-close" aria-label="Close navigation" onClick={() => setMenuOpen(false)}><X size={20} /></button>
        </div>
        <div className="workspace-card">
          <span className="workspace-avatar">LS</span>
          <span className="workspace-label"><strong>Workspace</strong><small>Foundation preview</small></span>
          <ChevronDown size={15} aria-hidden />
        </div>
        <div className="nav-caption">WORKSPACE</div>
        <nav aria-label="Workspace navigation" className="nav-list">
          {navigation.map(({ label, href, icon: Icon }) => href ? (
            <Link key={label} href={href} className={`nav-item ${pathname === href ? "active" : ""}`}
              aria-current={pathname === href ? "page" : undefined} onClick={() => setMenuOpen(false)}>
              <Icon size={19} /><span>{label}</span>
            </Link>
          ) : (
            <div key={label} className="nav-item unavailable" aria-label={`${label}, planned`}>
              <Icon size={19} /><span>{label}</span><span className="soon">Soon</span>
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note"><CircleHelp size={18} /><span>Foundation workspace</span></div>
          <div className="sidebar-foot"><Settings2 size={16} /> Settings planned</div>
        </div>
      </aside>
      <div className="main-column">
        <header className="topbar">
          <div className="crumb"><button className="menu-button" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Menu size={20} /></button>
            <span>Workspace</span><span className="crumb-divider">/</span><strong>{page}</strong></div>
          <button className="icon-button" aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
