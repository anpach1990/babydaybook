"use client";

import Link from "next/link";
import { useState } from "react";
import { SleepForm, SleepFormValue } from "@/components/forms/sleep-form";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";

function formatDuration(startAt: string, endAt: string) {
  const minutes = Math.max(0, Math.round((new Date(endAt).getTime() - new Date(startAt).getTime()) / (1000 * 60)));
  return `${minutes} minutes`;
}

export default function SleepPage() {
  const [saved, setSaved] = useState<SleepFormValue[]>([]);

  return (
    <div className="space-y-5 fade-in-up">
      <section className="rounded-soft bg-white/95 p-5 shadow-soft ring-1 ring-black/5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">Quick log</p>
        <h1 className="mt-1 font-heading text-3xl text-ink">Sleep note</h1>
        <p className="mt-1 text-sm text-ink/70">Just enough detail to keep today&apos;s rhythm easy to read.</p>
      </section>

      <Card title="Add sleep">
        <SleepForm onSaved={(entry) => setSaved((prev) => [entry, ...prev])} />
      </Card>

      <Card title="This session">
        {saved.length ? (
          <div className="space-y-2">
            {saved.map((entry) => (
              <div key={entry.savedAt} className="rounded-xl bg-sky/16 px-3 py-2 text-sm text-ink/84">
                <p className="font-semibold capitalize">{entry.quality} sleep</p>
                <p className="text-xs text-ink/70">
                  {formatDateTime(entry.startAt)} to {formatDateTime(entry.endAt)}
                </p>
                <p className="text-xs text-ink/60">{formatDuration(entry.startAt, entry.endAt)}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink/75">Your newest sleep note will appear here.</p>
        )}
      </Card>

      <Link href="/track" className="inline-block rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white">
        Back to quick log
      </Link>
    </div>
  );
}
