import Link from "next/link";

const corePages = [
  { href: "/patterns", label: "Today’s rhythm" },
  { href: "/track", label: "Quick track" },
  { href: "/reminders", label: "Gentle reminders" },
  { href: "/assistant", label: "Supportive assistant" },
  { href: "/settings", label: "Settings" },
  { href: "/growth", label: "Growth notes" }
];

export function CorePagesGrid() {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {corePages.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-xl bg-linen px-3 py-2.5 text-center text-sm font-semibold text-ink transition hover:bg-linen/80"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
