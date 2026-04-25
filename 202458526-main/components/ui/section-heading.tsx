import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  right?: ReactNode;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, right, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="space-y-2">
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/46">{eyebrow}</p>
        )}
        <div className="space-y-1">
          <h2 className="font-heading text-3xl leading-tight text-ink sm:text-[2.25rem]">{title}</h2>
          {description && <p className="max-w-2xl text-sm leading-6 text-ink/64">{description}</p>}
        </div>
      </div>
      {right}
    </div>
  );
}
