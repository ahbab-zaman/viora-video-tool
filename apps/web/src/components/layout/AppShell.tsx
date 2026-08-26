"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import Link from "next/link";

type AppShellProps = {
  children: React.ReactNode;
  noPadding?: boolean;
  className?: string;
};

export function AppShell({ children, noPadding = false, className = "" }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col">
      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/[0.06] bg-surface/80 px-4 backdrop-blur-xl shrink-0">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-surface-secondary text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
          aria-label="Open navigation menu"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15 border border-accent/30 text-accent">
            <span className="text-sm">✦</span>
          </div>
          <span className="font-bold text-base tracking-tight text-text-primary">Viora</span>
          <span className="text-[10px] uppercase font-semibold tracking-wider text-accent-soft">AI</span>
        </Link>

        <Link
          href="/create"
          className="flex h-8 items-center gap-1 rounded-lg bg-accent/15 border border-accent/25 px-2.5 text-xs font-semibold text-accent hover:bg-accent/25 transition-colors"
        >
          <span>✦</span>
          <span>New</span>
        </Link>
      </header>

      {/* Sidebar (Desktop fixed & Mobile drawer) */}
      <Sidebar isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Main Content Area */}
      <main
        className={`lg:ml-64 flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          noPadding ? "p-0" : "p-4 sm:p-6 lg:p-8"
        } ${className}`}
      >
        {children}
      </main>
    </div>
  );
}