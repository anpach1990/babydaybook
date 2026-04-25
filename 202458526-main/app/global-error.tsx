"use client";

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <div className="mx-auto max-w-3xl p-4 pb-24 pt-6 sm:px-6">
          <section className="rounded-soft bg-white/95 p-6 shadow-soft ring-1 ring-black/5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">Baby Daybook</p>
            <h1 className="mt-1 font-heading text-3xl text-ink">Critical app error</h1>
            <p className="mt-2 text-sm text-ink/75">
              The app hit an unexpected issue. Try again to recover your daily rhythm view.
            </p>
            <p className="mt-2 text-xs text-ink/60">{error?.message || "Unknown error"}</p>
            <button
              onClick={reset}
              className="mt-4 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Reload app state
            </button>
          </section>
        </div>
      </body>
    </html>
  );
}
