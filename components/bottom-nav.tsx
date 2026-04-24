"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Baby,
  Bell,
  BotMessageSquare,
  House,
  PlusSquare,
  Settings,
} from "lucide-react";

const items = [
  { href: "/", label: "Home", icon: House },
  { href: "/baby", label: "Baby", icon: Baby },
  { href: "/track", label: "Track", icon: PlusSquare },
  { href: "/assistant", label: "Assistant", icon: BotMessageSquare },
  { href: "/reminders", label: "Reminders", icon: Bell },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky bottom-0 z-20 border-t border-white/80 bg-[rgba(248,246,241,0.94)] backdrop-blur supports-[backdrop-filter]:bg-[rgba(248,246,241,0.78)]">
      <div className="mx-auto grid max-w-3xl grid-cols-6 gap-1 px-2 py-2">
        {items.map(item => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 text-[11px] font-medium transition ${
                active
                  ? "bg-[var(--panel-strong)] text-[var(--ink)] shadow-sm"
                  : "text-[var(--muted)] hover:bg-white/70 hover:text-[var(--ink)]"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={2} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
