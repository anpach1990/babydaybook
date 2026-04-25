import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl p-4 pb-24 pt-6 sm:px-6">
      <section className="rounded-soft bg-white/95 p-6 shadow-soft ring-1 ring-black/5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">Baby Daybook</p>
        <h1 className="mt-1 font-heading text-3xl text-ink">Page not found</h1>
        <p className="mt-2 text-sm text-ink/75">
          This page is unavailable. Head back to your next best action to keep the day feeling simple.
        </p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Go home
        </Link>
      </section>
    </div>
  );
}
