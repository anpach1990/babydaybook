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

const traditions = {
  Morning: [
    { name: "Morning window time", why: "The day starts gently with light and a little stretch.", note: "Best just after the first feed." },
    { name: "Family breakfast cuddle", why: "Everyone slows down together for a few minutes.", note: "Usually ends with a sleepy blink." }
  ],
  Daytime: [
    { name: "Sunday stroller walk", why: "A little family reset with fresh air.", note: "The trees are the favorite part." },
    { name: "Story before nap", why: "A soft repeatable ritual during the day.", note: "Usually the cloth animal book." }
  ],
  Bedtime: [
    { name: "Bath song", why: "A familiar cue that always feels like home.", note: "Dad sings it every night." },
    { name: "Goodnight phrase", why: "A tiny family signature for bedtime.", note: "\"See you in dreamland, little one.\"" }
  ]
};

const STORAGE_KEY = "babydaybook-traditions";

type TraditionCategory = "Morning" | "Daytime" | "Bedtime";

type SavedTradition = {
  id: string;
  name: string;
  category: TraditionCategory;
  why: string;
  note: string;
};

export default function TraditionsPage() {
  const { mounted, canPersist, value: savedTraditions, setValue: setSavedTraditions } = useLocalStorageState<SavedTradition[]>(
    STORAGE_KEY,
    []
  );
  const [name, setName] = useState("");
  const [category, setCategory] = useState<TraditionCategory>("Morning");
  const [why, setWhy] = useState("");
  const [note, setNote] = useState("");

  function saveTradition() {
    if (!canPersist) return;
    if (!name.trim() || !why.trim()) return;
    setSavedTraditions((prev) => [
      {
        id: `${Date.now()}`,
        name: name.trim(),
        category,
        why: why.trim(),
        note: note.trim()
      },
      ...prev
    ]);
    setName("");
    setCategory("Morning");
    setWhy("");
    setNote("");
  }

  function removeTradition(id: string) {
    setSavedTraditions((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-6 fade-in-up">
      <PremiumFeatureNotice />
      <section className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="grid items-center gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge label="Tiny Traditions" tone="soft" />
              <Badge label="Premium" tone="outline" />
            </div>
            <SectionHeading
              title="Little rituals that make the year feel like yours."
              description="A cozy place to save stroller walks, lullabies, bedtime sayings, and the repeating moments that become family culture."
            />
          </div>
          <div className="flex justify-center lg:justify-end">
            <PagePhotoCard {...pageImages.traditions} className="w-full max-w-[19rem]" />
          </div>
        </div>
      </section>

      <Card title="Add a tradition" subtitle="Save the rituals that make your family rhythm feel like yours">
        <AccountSaveNotice />
        <div className="grid gap-3 lg:grid-cols-2">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Tradition name"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as TraditionCategory)}
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          >
            <option value="Morning">Morning</option>
            <option value="Daytime">Daytime</option>
            <option value="Bedtime">Bedtime</option>
          </select>
          <textarea
            rows={3}
            value={why}
            onChange={(event) => setWhy(event.target.value)}
            placeholder="Why it matters"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <textarea
            rows={3}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Optional note"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <button
            type="button"
            onClick={saveTradition}
            disabled={!canPersist}
            className="inline-flex w-full justify-center rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft lg:w-auto"
          >
            Save tradition
          </button>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        {Object.entries(traditions).map(([timeOfDay, items]) => (
          <Card key={timeOfDay} className="bg-gradient-to-br from-paper via-shell/70 to-sage/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/46">{timeOfDay}</p>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div key={item.name} className="rounded-[1.25rem] border border-border/70 bg-paper px-4 py-3">
                  <span className="rounded-full bg-shell px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/56">
                    Example
                  </span>
                  <p className="text-sm font-semibold text-ink">{item.name}</p>
                  <p className="mt-2 text-sm leading-7 text-ink/76">Why it matters: {item.why}</p>
                  <p className="mt-2 text-xs leading-6 text-ink/58">{item.note}</p>
                </div>
              ))}
              {mounted &&
                savedTraditions
                  .filter((item) => item.category === timeOfDay)
                  .map((item) => (
                    <div key={item.id} className="rounded-[1.25rem] border border-border/70 bg-[#fffaf5] px-4 py-3">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold text-ink">{item.name}</p>
                        <button
                          type="button"
                          onClick={() => removeTradition(item.id)}
                          className="rounded-full border border-border bg-paper px-3 py-1.5 text-xs font-semibold text-ink"
                        >
                          Delete
                        </button>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-ink/76">Why it matters: {item.why}</p>
                      {item.note ? <p className="mt-2 text-xs leading-6 text-ink/58">{item.note}</p> : null}
                    </div>
                  ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
