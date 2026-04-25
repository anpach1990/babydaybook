"use client";

import { FormEvent, useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { Card } from "@/components/ui/card";
import { growthHistory } from "@/lib/data/sample-data";
import { formatDate } from "@/lib/utils";

interface GrowthInput {
  date: string;
  weightKg: string;
  heightCm: string;
  headCm: string;
}

export default function GrowthPage() {
  const [entries, setEntries] = useState(growthHistory);
  const [sessionAdds, setSessionAdds] = useState<string[]>([]);
  const [input, setInput] = useState<GrowthInput>({
    date: "",
    weightKg: "",
    heightCm: "",
    headCm: ""
  });

  const latest = entries[entries.length - 1];

  const sortedEntries = useMemo(
    () => entries.slice().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [entries]
  );

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextId = `growth-local-${Date.now()}`;

    setEntries((prev) => [
      ...prev,
      {
        id: nextId,
        date: input.date,
        weightKg: Number(input.weightKg),
        heightCm: Number(input.heightCm),
        headCm: Number(input.headCm)
      }
    ]);
    setSessionAdds((prev) => [nextId, ...prev]);
    setInput({ date: "", weightKg: "", heightCm: "", headCm: "" });
  };

  return (
    <div className="space-y-5 fade-in-up">
      <section className="rounded-soft bg-white/95 p-5 shadow-soft ring-1 ring-black/5 sm:p-6">
        <h1 className="font-heading text-3xl text-ink">Growth notes</h1>
        <p className="mt-1 text-sm text-ink/70">
          Keep growth snapshots easy to review before checkups, without pulling focus from today&apos;s rhythm.
        </p>
      </section>

      <Card title="Add growth entry" subtitle="Mock save for MVP demo">
        <form onSubmit={onSubmit} className="space-y-3">
          <label className="space-y-1 text-sm">
            <span className="text-ink/80">Measurement date</span>
            <input
              type="date"
              required
              value={input.date}
              onChange={(event) => setInput((prev) => ({ ...prev, date: event.target.value }))}
              className="w-full rounded-xl border border-black/10 bg-white px-3 py-2"
            />
          </label>

          <div className="grid grid-cols-3 gap-2">
            <label className="space-y-1 text-sm">
              <span className="text-ink/80">Weight (kg)</span>
              <input
                type="number"
                min="0"
                step="0.01"
                required
                value={input.weightKg}
                onChange={(event) => setInput((prev) => ({ ...prev, weightKg: event.target.value }))}
                className="w-full rounded-xl border border-black/10 bg-white px-3 py-2"
              />
            </label>

            <label className="space-y-1 text-sm">
              <span className="text-ink/80">Height (cm)</span>
              <input
                type="number"
                min="0"
                step="0.1"
                required
                value={input.heightCm}
                onChange={(event) => setInput((prev) => ({ ...prev, heightCm: event.target.value }))}
                className="w-full rounded-xl border border-black/10 bg-white px-3 py-2"
              />
            </label>

            <label className="space-y-1 text-sm">
              <span className="text-ink/80">Head (cm)</span>
              <input
                type="number"
                min="0"
                step="0.1"
                required
                value={input.headCm}
                onChange={(event) => setInput((prev) => ({ ...prev, headCm: event.target.value }))}
                className="w-full rounded-xl border border-black/10 bg-white px-3 py-2"
              />
            </label>
          </div>

          <button className="w-full rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90">
            Save growth entry
          </button>
        </form>
      </Card>

      <section className="grid grid-cols-3 gap-3">
        <Card title="Weight">
          <p className="text-xl font-bold text-ink">{latest ? `${latest.weightKg} kg` : "-"}</p>
        </Card>
        <Card title="Height">
          <p className="text-xl font-bold text-ink">{latest ? `${latest.heightCm} cm` : "-"}</p>
        </Card>
        <Card title="Head">
          <p className="text-xl font-bold text-ink">{latest ? `${latest.headCm} cm` : "-"}</p>
        </Card>
      </section>

      <Card title="Entries added this session" subtitle="Newly captured measurements">
        {sessionAdds.length === 0 ? (
          <EmptyState
            title="No growth entries added yet"
            description="Add one measurement above and it will appear instantly here."
          />
        ) : (
          <p className="text-sm text-ink/80">{sessionAdds.length} new growth entr{sessionAdds.length === 1 ? "y" : "ies"} captured this session.</p>
        )}
      </Card>

      <Card title="Growth timeline" subtitle="Sample + session data">
        {sortedEntries.length === 0 ? (
          <EmptyState
            title="No growth data available"
            description="Add your first entry to start a simple growth timeline."
          />
        ) : (
          <div className="space-y-3">
            {sortedEntries.map((entry) => (
              <div key={entry.id} className="space-y-1">
                <p className="text-xs text-ink/65">{formatDate(entry.date)}</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-linen px-2 py-2 text-xs text-ink/80">{entry.weightKg} kg</div>
                  <div className="rounded-lg bg-linen px-2 py-2 text-xs text-ink/80">{entry.heightCm} cm</div>
                  <div className="rounded-lg bg-linen px-2 py-2 text-xs text-ink/80">{entry.headCm} cm</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
