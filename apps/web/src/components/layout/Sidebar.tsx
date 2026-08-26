"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

type NavItem = {
  label: string;
  href: string;
  icon: string;
};

const mainNavItems: NavItem[] = [
  { label: "Home", href: "/dashboard", icon: "⌂" },
  { label: "Create Video", href: "/create", icon: "✦" },
  { label: "Projects", href: "/projects", icon: "📁" },
  { label: "Videos", href: "/videos", icon: "▶" },
  { label: "Templates", href: "/templates", icon: "☰" },
];

const bottomNavItems: NavItem[] = [
  { label: "Settings", href: "/settings", icon: "⚙" },
  { label: "Help", href: "/help", icon: "?" },
];

type SidebarProps = {
  isOpen?: boolean;
  onClose?: () => void;
};

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  const sidebarContent = (
    <aside className="h-full w-64 bg-surface/95 border-r border-white/[0.06] backdrop-blur-xl flex flex-col justify-between overflow-y-auto">
      <div>
        <div className="p-5 flex items-center justify-between">
          <Link
            href="/dashboard"
            onClick={onClose}
            className="flex items-center gap-2.5 group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 border border-accent/30 text-accent transition-transform group-hover:scale-105">
              <span className="text-lg">✦</span>
            </div>
            <div className="flex flex-col">
              <span className="text-text-primary font-bold text-lg tracking-tight group-hover:text-accent transition-colors">
                Viora
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-accent-soft">
                Studio AI
              </span>
            </div>
          </Link>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <nav className="px-3" aria-label="Main App Navigation">
          <ul className="space-y-1.5">
            {mainNavItems.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-accent/15 text-accent-foreground font-semibold shadow-inner border border-accent/25"
                        : "text-text-secondary hover:bg-surface-hover/70 hover:text-text-primary hover:translate-x-0.5"
                    }`}
                  >
                    <span className={`text-base ${isActive ? "text-accent" : "text-text-muted"}`}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute right-2.5 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#8b5cf6]"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="space-y-3">
        <div className="px-3 py-2 border-t border-white/[0.06]">
          <ul className="space-y-1">
            {bottomNavItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-accent/15 text-accent font-semibold border border-accent/25"
                        : "text-text-secondary hover:bg-surface-hover/70 hover:text-text-primary"
                    }`}
                  >
                    <span className="text-base text-text-muted">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="p-4 border-t border-white/[0.06] bg-surface-secondary/40">
          <div className="flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 border border-accent/30">
              <span className="text-accent text-sm font-semibold">U</span>
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-background" />
            </div>
            <div className="flex flex-col truncate">
              <span className="text-text-primary text-sm font-medium truncate">Workspace</span>
              <span className="text-text-muted text-[11px] truncate">Pro Plan</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <div className="hidden lg:block fixed left-0 top-0 bottom-0 z-40 w-64">
        {sidebarContent}
      </div>

      {/* Mobile drawer with backdrop */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            aria-hidden="true"
          />
          <div className="relative z-10 w-64 max-w-[80vw] h-full shadow-2xl animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
