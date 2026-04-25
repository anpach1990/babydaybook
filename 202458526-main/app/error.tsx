"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-3xl p-4 pb-24 pt-6 sm:px-6">
      <section className="rounded-soft bg-white/95 p-6 shadow-soft ring-1 ring-black/5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">Baby Daybook</p>
        <h1 className="mt-1 font-heading text-3xl text-ink">Something went wrong</h1>
        <p className="mt-2 text-sm text-ink/75">
          We could not load this screen right now. Try again and we will bring you back to the next best action.
        </p>
        <button
          onClick={reset}
          className="mt-4 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Try again
        </button>
      </section>
    </div>
  );
}
