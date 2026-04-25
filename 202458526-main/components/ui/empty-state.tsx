import Link from "next/link";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({ title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="rounded-soft border border-border/70 bg-shell/60 px-5 py-5 text-sm text-ink/78">
      <p className="font-semibold text-ink">{title}</p>
      <p className="mt-1 text-sm leading-6 text-ink/68">{description}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-4 inline-flex rounded-full border border-border bg-paper px-4 py-2 text-xs font-semibold text-ink"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
