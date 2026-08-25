"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Examples", href: "#examples" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { data: session } = useSession();
  const { theme, setTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const user = session?.user;
  const isLoggedIn = !!user;

  function getUserInitial(name: string | null | undefined): string {
    return name?.charAt(0)?.toUpperCase() || "U";
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 border border-accent/30 text-accent transition-transform group-hover:scale-105">
            <span className="text-base">✦</span>
          </div>
          <span className="text-text-primary text-lg font-bold tracking-tight group-hover:text-accent transition-colors">
            Viora
          </span>
        </Link>

        <nav className="hidden md:block" aria-label="Main navigation">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary hover:text-accent-soft"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {/* Theme toggle */}
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-xl border border-white/[0.06] p-2 text-text-secondary transition-all hover:border-white/[0.12] hover:bg-surface-hover hover:text-text-primary"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {isLoggedIn ? (
            /* User dropdown */
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 rounded-full p-0.5 border border-white/[0.08] transition-all hover:border-accent/40"
                aria-expanded={userMenuOpen}
                aria-label="User menu"
              >
                {user?.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "User"}
                    className="h-8 w-8 rounded-full"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 border border-accent/30">
                    <span className="text-accent text-xs font-semibold">
                      {getUserInitial(user?.name)}
                    </span>
                  </div>
                )}
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setUserMenuOpen(false)}
                    />
                    <motion.div
                      className="absolute right-0 top-full z-20 mt-2 w-60 rounded-2xl border border-white/[0.08] bg-surface/90 p-1.5 shadow-2xl backdrop-blur-xl"
                      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: -6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95, y: -6 }}
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    >
                      <div className="border-b border-white/[0.06] px-3.5 py-3">
                        <p className="text-sm font-semibold text-text-primary truncate">
                          {user?.name || "User"}
                        </p>
                        <p className="text-xs text-text-muted truncate">
                          {user?.email}
                        </p>
                      </div>
                      <div className="py-1 space-y-0.5">
                        <Link
                          href="/dashboard"
                          className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-sm text-text-primary transition-colors hover:bg-surface-hover hover:text-accent"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          Dashboard
                        </Link>
                        <Link
                          href="/settings"
                          className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-sm text-text-primary transition-colors hover:bg-surface-hover hover:text-accent"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          Settings
                        </Link>
                      </div>
                      <div className="border-t border-white/[0.06] my-1" />
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          signOut({ callbackUrl: "/" });
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-sm text-error transition-colors hover:bg-error/10"
                      >
                        Sign out
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          ) : (
            /* Login / Start Creating */
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                Login
              </Link>
              <Link
                href="/login?callbackUrl=/dashboard"
                className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground btn-accent-glow transition-all hover:bg-accent-hover active:scale-95"
              >
                Start Creating ✦
              </Link>
            </div>
          )}
        </div>

        <button
          type="button"
          className="flex items-center justify-center rounded-md p-2 text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="border-t border-border bg-background/95 backdrop-blur-md md:hidden"
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="px-6 py-4" aria-label="Mobile navigation">
              <ul className="space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
                {/* Mobile theme toggle */}
                <button
                  type="button"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                >
                  {theme === "dark" ? (
                    <>
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      Light mode
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                      </svg>
                      Dark mode
                    </>
                  )}
                </button>

                {isLoggedIn ? (
                  <>
                    <div className="flex items-center gap-3">
                      {user?.image ? (
                        <img
                          src={user.image}
                          alt={user.name || "User"}
                          className="h-8 w-8 rounded-full"
                        />
                      ) : (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20">
                          <span className="text-accent text-sm font-medium">
                            {getUserInitial(user?.name)}
                          </span>
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-medium text-text-primary">
                          {user?.name || "User"}
                        </p>
                        <p className="text-xs text-text-muted">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/dashboard"
                      className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/settings"
                      className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Settings
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        signOut({ callbackUrl: "/" });
                      }}
                      className="text-left text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      href="/login?callbackUrl=/dashboard"
                      className="rounded-md bg-accent px-4 py-2 text-center text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Start Creating
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
