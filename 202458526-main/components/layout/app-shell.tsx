"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { AuthProvider, useAuth } from "@/components/providers/auth-provider";
import { BabyNameProvider } from "@/components/providers/baby-name-provider";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/memories", label: "Memories" },
  { href: "/track", label: "Quick log" },
  { href: "/pricing", label: "Pricing" },
  { href: "/assistant", label: "Assistant" },
  { href: "/settings", label: "Settings" }
];

function AppShellInner({ children, initialBabyName }: { children: ReactNode; initialBabyName?: string }) {
  const pathname = usePathname();
  const { mounted, isSignedIn, signOut } = useAuth();
  const isLanding = pathname === "/";
  const sectionMap: Record<string, string> = {
    "/patterns": "Today’s rhythm",
    "/memories": "Baby Time Capsule",
    "/track": "Quick log",
    "/feeding": "Quick log",
    "/sleep": "Quick log",
    "/diaper": "Quick log",
    "/growth": "Growth notes",
    "/reminders": "Gentle reminders",
    "/assistant": "Supportive assistant",
    "/pricing": "Pricing",
    "/memory-map": "Little Things Memory Map",
    "/monthly-photos": "Monthly Photos",
    "/dictionary": "Baby’s Little Dictionary",
    "/letters": "Time Capsule Letters",
    "/love-map": "Family Love Map",
    "/traditions": "Tiny Traditions",
    "/yearbook": "Monthly Yearbook",
    "/profile": "Settings",
    "/settings": "Settings",
    "/terms": "Terms",
    "/privacy": "Privacy",
    "/medical-disclaimer": "Medical disclaimer"
  };

  const sectionLabel = sectionMap[pathname] ?? "Today’s story";

  return (
    <BabyNameProvider initialBabyName={initialBabyName}>
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 pb-28 pt-4 sm:px-6 sm:pt-6">
        <header className="glass-panel mb-6 rounded-soft border border-white/60 px-4 py-4 shadow-soft sm:px-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <Link href="/" className="font-heading text-[1.55rem] leading-none tracking-tight text-ink">
                Baby Daybook
              </Link>
              <p className="mt-1 text-xs tracking-[0.16em] text-ink/46 uppercase">
                {isLanding ? "A private time capsule for your baby’s first year" : sectionLabel}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/reminders"
                className="hidden rounded-full border border-border bg-paper/85 px-4 py-2 text-xs font-semibold text-ink/78 sm:inline-flex"
              >
                Reminders
              </Link>
              <Link
                href="/memories"
                className="hidden rounded-full border border-border bg-paper/85 px-4 py-2 text-xs font-semibold text-ink/78 md:inline-flex"
              >
                Time Capsule
              </Link>
              <Link
                href="/pricing"
                className="hidden rounded-full border border-border bg-paper/85 px-4 py-2 text-xs font-semibold text-ink/78 lg:inline-flex"
              >
                Pricing
              </Link>
              {mounted && isSignedIn ? (
                <>
                  <Link
                    href="/settings#account"
                    className="hidden rounded-full border border-border bg-paper/85 px-4 py-2 text-xs font-semibold text-ink/78 sm:inline-flex"
                  >
                    Account
                  </Link>
                  <button
                    type="button"
                    onClick={signOut}
                    className="hidden rounded-full border border-border bg-paper/85 px-4 py-2 text-xs font-semibold text-ink/78 md:inline-flex"
                  >
                    Sign out
                  </button>
                </>
              ) : mounted ? (
                <>
                  <Link
                    href="/login"
                    className="hidden rounded-full border border-border bg-paper/85 px-4 py-2 text-xs font-semibold text-ink/78 sm:inline-flex"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="hidden rounded-full border border-border bg-paper/85 px-4 py-2 text-xs font-semibold text-ink/78 md:inline-flex"
                  >
                    Sign up
                  </Link>
                </>
              ) : null}
              <Link
                href="/track"
                className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper shadow-soft"
              >
                Quick log
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="pb-4 pt-6">
          <div className="rounded-soft border border-white/60 bg-paper/78 px-4 py-4 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-2xl text-xs leading-6 text-ink/62">
                Baby Daybook is a private baby time capsule and routine tracker. It does not provide baby care advice.
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-semibold text-ink/68">
                <Link href="/terms" className="hover:text-ink">
                  Terms
                </Link>
                <Link href="/privacy" className="hover:text-ink">
                  Privacy
                </Link>
                <Link href="/medical-disclaimer" className="hover:text-ink">
                  Medical disclaimer
                </Link>
                <Link href="/pricing" className="hover:text-ink">
                  Pricing
                </Link>
              </div>
            </div>
          </div>
        </footer>

        {!isLanding && (
          <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-5xl px-4 pb-4 sm:px-6">
            <div className="glass-panel rounded-[1.7rem] border border-white/60 px-3 py-3 shadow-card">
              <ul className="grid grid-cols-6 gap-1.5">
                {navItems.map((item) => {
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
        )}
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
