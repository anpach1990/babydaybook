"use client";

import { Button } from "@/components/ui/button";
import { getOneHandAccessibilityCopy } from "@/lib/babybrief/one-hand";

export type OneHandAction = {
  label: string;
  onClick?: () => void;
};

export function OneHandActionBar({
  actions,
  title = "One-hand mode"
}: {
  actions: OneHandAction[];
  title?: string;
}) {
  const accessibility = getOneHandAccessibilityCopy(title);

  return (
    <section
      aria-label={accessibility.ariaLabel}
      className="rounded-[1.8rem] border border-border/70 bg-[#211c1b] p-4 text-paper shadow-card"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/55">{title}</p>
          <p className="mt-1 text-sm text-paper/72">{accessibility.supportText}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {actions.map((action) => (
          <Button
            key={action.label}
            onClick={action.onClick}
            className={`${accessibility.minTargetClass} w-full rounded-[1.4rem] bg-paper/10 px-4 text-left text-paper hover:bg-paper/18`}
            variant="ghost"
          >
            <span className="w-full text-sm font-semibold">{action.label}</span>
          </Button>
        ))}
      </div>
    </section>
  );
}
