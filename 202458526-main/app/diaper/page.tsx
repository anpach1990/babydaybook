"use client";

import Link from "next/link";
import { useState } from "react";
import { DiaperForm, DiaperFormValue } from "@/components/forms/diaper-form";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";

export default function DiaperPage() {
  const [saved, setSaved] = useState<DiaperFormValue[]>([]);

  return (
    <div className="space-y-5 fade-in-up">
      <section className="rounded-soft bg-white/95 p-5 shadow-soft ring-1 ring-black/5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">Quick log</p>
        <h1 className="mt-1 font-heading text-3xl text-ink">Nappy note</h1>
        <p className="mt-1 text-sm text-ink/70">A light check-in that helps the app stay grounded in today&apos;s rhythm.</p>
      </section>

      <Card title="Add nappy note">
        <DiaperForm onSaved={(entry) => setSaved((prev) => [entry, ...prev])} />
      </Card>

      <Card title="This session">
        {saved.length ? (
          <div className="space-y-2">
            {saved.map((entry) => (
              <div key={entry.savedAt} className="rounded-xl bg-sky/16 px-3 py-2 text-sm text-ink/84">
                <p className="font-semibold capitalize">{entry.kind} nappy</p>
                <p className="text-xs text-ink/70">{entry.notes ?? "No extra note"}</p>
                <p className="text-xs text-ink/60">{formatDateTime(entry.savedAt)}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink/75">Your newest nappy note will appear here.</p>
        )}
      </Card>

      <Link href="/track" className="inline-block rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white">
        Back to quick log
      </Link>
    </div>
  );
}
