import { cn } from "@/lib/utils";

interface BadgeProps {
  label: string;
  tone?: "default" | "accent" | "success" | "soft" | "outline";
  className?: string;
}

const toneStyles: Record<NonNullable<BadgeProps["tone"]>, string> = {
  default: "bg-linen text-ink/78 border border-border/70",
  accent: "bg-rose/18 text-ink border border-rose/25",
  success: "bg-sage/18 text-ink border border-sage/30",
  soft: "bg-peach/20 text-ink border border-peach/30",
  outline: "bg-transparent text-ink/72 border border-border"
};

export function Badge({ label, tone = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase",
        toneStyles[tone],
        className
      )}
    >
      {label}
    </span>
  );
}
