export function StatPill({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-[1.5rem] border border-border/70 bg-paper/90 px-4 py-3 shadow-soft">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/46">{label}</p>
      <p className="mt-1 text-lg font-semibold tracking-tight text-ink">{value}</p>
    </div>
  );
}

