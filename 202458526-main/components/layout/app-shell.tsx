"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AuthProvider, useAuth } from "@/components/providers/auth-provider";
import { BabyNameProvider } from "@/components/providers/baby-name-provider";
import { BABYBRIEF_PRIMARY_NAV } from "@/lib/babybrief/navigation";
import { cn } from "@/lib/utils";

const primaryNav = BABYBRIEF_PRIMARY_NAV;

const bottomNav = [
  { href: "/dashboard", label: "Home" },
  { href: "/track", label: "Track" },
  { href: "/night", label: "Night" },
  { href: "/handoff", label: "Handoff" },
  { href: "/moments", label: "Moments" },
  { href: "/settings", label: "Settings" }
];

function AppShellInner({ children, initialBabyName }: { children: ReactNode; initialBabyName?: string }) {
  const pathname = usePathname();
  const { mounted, isSignedIn, signOut } = useAuth();
  const isNightPage = pathname.startsWith("/night");

  return (
    <BabyNameProvider initialBabyName={initialBabyName}>
      <div
        className={cn(
          "mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-28 pt-4 sm:px-6 sm:pt-6",
          isNightPage && "max-w-5xl"
        )}
      >
        <header
          className={cn(
            "mb-6 rounded-soft border px-4 py-4 shadow-soft sm:px-5",
            isNightPage ? "border-white/12 bg-[#171312]/92 text-paper" : "glass-panel border-white/60"
          )}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <Link href="/" className={cn("font-heading text-[1.7rem] leading-none tracking-tight", isNightPage ? "text-paper" : "text-ink")}>
                BabyBrief
              </Link>
              <p className={cn("mt-1 text-xs uppercase tracking-[0.18em]", isNightPage ? "text-paper/50" : "text-ink/48")}>
                Couple-focused newborn operations for nights, handoffs, and family logistics
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold",
                    pathname === item.href
                      ? isNightPage
                        ? "bg-paper text-ink"
                        : "bg-ink text-paper"
                      : isNightPage
                        ? "border border-white/14 bg-white/6 text-paper/75"
                        : "border border-border bg-paper/85 text-ink/76"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              {mounted && isSignedIn ? (
                <>
                  <Link
                    href="/settings#account"
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-semibold",
                      isNightPage ? "border border-white/14 bg-white/6 text-paper/75" : "border border-border bg-paper/85 text-ink/76"
                    )}
                  >
                    Account
                  </Link>
                  <button
                    type="button"
                    onClick={signOut}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-semibold",
                      isNightPage ? "border border-white/14 bg-white/6 text-paper/75" : "border border-border bg-paper/85 text-ink/76"
                    )}
                  >
                    Sign out
                  </button>
                </>
              ) : mounted ? (
                <>
                  <Link
                    href="/login"
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-semibold",
                      isNightPage ? "border border-white/14 bg-white/6 text-paper/75" : "border border-border bg-paper/85 text-ink/76"
                    )}
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-semibold",
                      isNightPage ? "bg-paper text-ink" : "bg-ink text-paper"
                    )}
                  >
                    Sign up
                  </Link>
                </>
              ) : null}
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="pb-4 pt-8">
          <div className="rounded-soft border border-white/60 bg-paper/82 px-4 py-4 shadow-soft">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <p className="max-w-3xl text-xs leading-6 text-ink/62">
                BabyBrief is a couple-focused newborn operations system for shared care logging, handoffs, invisible work, support requests, baby admin, and pediatrician prep. It does not provide medical advice, diagnosis, treatment, or medication dosing.
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-semibold text-ink/68">
                <Link href="/pricing" className="hover:text-ink">
                  Pricing
                </Link>
                <Link href="/privacy" className="hover:text-ink">
                  Privacy
                </Link>
                <Link href="/settings/privacy" className="hover:text-ink">
                  Data controls
                </Link>
                <Link href="/settings/safety" className="hover:text-ink">
                  Safety
                </Link>
              </div>
            </div>
          </div>
        </footer>

        {!pathname.startsWith("/login") && !pathname.startsWith("/signup") && !pathname.startsWith("/onboarding") ? (
          <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-6xl px-4 pb-4 sm:px-6">
            <div className="glass-panel rounded-[1.7rem] border border-white/60 px-3 py-3 shadow-card">
              <ul className="grid grid-cols-6 gap-1.5">
                {bottomNav.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "block rounded-full px-2 py-2.5 text-center text-[11px] font-semibold tracking-[0.08em] transition",
                          active ? "bg-ink text-paper shadow-soft" : "text-ink/58 hover:bg-paper/90"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>
        ) : null}
      </div>
    </BabyNameProvider>
  );
}

export function AppShell({ children, initialBabyName }: { children: ReactNode; initialBabyName?: string }) {
  return (
    <AuthProvider>
      <AppShellInner initialBabyName={initialBabyName}>{children}</AppShellInner>
    </AuthProvider>
  );
}
