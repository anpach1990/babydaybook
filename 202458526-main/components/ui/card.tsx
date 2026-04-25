import { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends ComponentPropsWithoutRef<"section"> {
  title?: string;
  subtitle?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Card({ title, subtitle, right, children, className = "", ...props }: CardProps) {
  return (
    <section
      {...props}
      className={cn(
        "rounded-soft border border-border/70 bg-paper/95 p-5 shadow-card sm:p-6",
        className
      )}
    >
      {(title || subtitle || right) && (
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="space-y-1">
            {title && <h3 className="text-[1.02rem] font-semibold tracking-tight text-ink">{title}</h3>}
            {subtitle && <p className="max-w-xl text-sm leading-6 text-ink/62">{subtitle}</p>}
          </div>
          {right}
        </div>
      )}
      {children}
    </section>
  );
}
