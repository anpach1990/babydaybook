"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AccountSaveNotice } from "@/components/ui/account-save-notice";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { PremiumFeatureNotice } from "@/components/ui/premium-feature-notice";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageImages } from "@/lib/page-images";
import { useLocalStorageState } from "@/lib/use-local-storage-state";

const clusters = [
  { title: "Mom moments", notes: ["Morning cuddle on the armchair.", "Instant smile during the first hello."] },
  { title: "Dad moments", notes: ["Calms when dad hums softly.", "Big grin after the bath-time towel wrap."] },
  { title: "Grandma moments", notes: ["Giggled at grandma’s sing-song voice.", "Looked for her when the call ended."] },
  { title: "Morning cuddle memories", notes: ["Best stretch just after sunrise.", "Loved the window light today."] },
  { title: "Bedtime memories", notes: ["Settled during the lullaby.", "Held the corner of the blanket to fall asleep."] },
  { title: "Travel memories", notes: ["Quietly watched the trees on the stroller walk.", "Fell asleep in the carrier after lunch."] }
];

const STORAGE_KEY = "babydaybook-love-map";

type LoveMapEntry = {
  id: string;
  category: string;
  title: string;
  note: string;
};

export default function LoveMapPage() {
  const { mounted, canPersist, value: customEntries, setValue: setCustomEntries } = useLocalStorageState<LoveMapEntry[]>(
    STORAGE_KEY,
    []
  );
  const [category, setCategory] = useState(clusters[0].title);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  function addEntry() {
    if (!canPersist) return;
    if (!title.trim() || !note.trim()) return;
    setCustomEntries((prev) => [
      {
        id: `${Date.now()}`,
        category,
        title: title.trim(),
        note: note.trim()
      },
      ...prev
    ]);
    setTitle("");
    setNote("");
  }

  function removeEntry(id: string) {
    setCustomEntries((prev) => prev.filter((entry) => entry.id !== id));
  }

  return (
    <div className="space-y-6 fade-in-up">
      <PremiumFeatureNotice />
      <section className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="grid items-center gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="flex justify-center lg:justify-start">
            <PagePhotoCard {...pageImages.loveMap} className="w-full max-w-[19rem]" />
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge label="Family Love Map" tone="soft" />
              <Badge label="Premium" tone="outline" />
            </div>
            <SectionHeading
              title="Connected hearts, grouped by the people and rituals that shape the day."
              description="A warm family-centered map of memories, cuddle moments, travel notes, and the little relationships around your baby."
            />
          </div>
        </div>
      </section>

      <Card title="Add a family memory" subtitle="Group a little moment by person, ritual, or kind of connection">
        <AccountSaveNotice />
        <div className="grid gap-3 lg:grid-cols-2">
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          >
            {clusters.map((cluster) => (
              <option key={cluster.title} value={cluster.title}>
                {cluster.title}
              </option>
            ))}
          </select>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Memory title"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <textarea
            rows={4}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Memory note"
            className="lg:col-span-2 w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <button
            type="button"
            onClick={addEntry}
            disabled={!canPersist}
            className="inline-flex w-full justify-center rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft lg:w-auto"
          >
            Save memory
          </button>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {clusters.map((cluster) => (
          <Card key={cluster.title} className="bg-gradient-to-br from-paper via-rose/8 to-shell/80">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-ink">{cluster.title}</h3>
              <span className="rounded-full bg-paper px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/56">
                Examples
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {cluster.notes.map((note) => (
                <p key={note} className="rounded-[1.2rem] bg-paper/85 px-4 py-3 text-sm leading-7 text-ink/78">
                  {note}
                </p>
              ))}
              {mounted &&
                customEntries
                  .filter((entry) => entry.category === cluster.title)
                  .map((entry) => (
                    <div key={entry.id} className="rounded-[1.2rem] border border-border/70 bg-[#fffaf5] px-4 py-3 text-sm leading-7 text-ink/78">
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-semibold text-ink">{entry.title}</p>
                        <button
                          type="button"
                          onClick={() => removeEntry(entry.id)}
                          className="rounded-full border border-border bg-paper px-3 py-1.5 text-xs font-semibold text-ink"
                        >
                          Delete
                        </button>
                      </div>
                      <p className="mt-2">{entry.note}</p>
                    </div>
                  ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
