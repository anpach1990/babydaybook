import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
        {eyebrow}
      </p>
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--ink)]">{title}</h1>
        <p className="max-w-xl text-sm leading-6 text-[var(--muted)]">{description}</p>
      </div>
    </header>
  );
}

export function Surface({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`rounded-[28px] border border-white/70 bg-[var(--panel)] p-5 shadow-[0_18px_50px_rgba(100,93,75,0.08)] ${className}`}
    >
      {children}
    </section>
  );
}

export function SectionTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="space-y-1">
      <h2 className="text-lg font-semibold tracking-tight text-[var(--ink)]">{title}</h2>
      {description ? <p className="text-sm leading-6 text-[var(--muted)]">{description}</p> : null}
    </div>
  );
}

export function EmptyState({
  title,
  detail,
}: {
  title: string;
  detail: string;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-[var(--line)] px-4 py-6 text-center">
      <p className="text-sm font-medium text-[var(--ink)]">{title}</p>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{detail}</p>
    </div>
  );
}
