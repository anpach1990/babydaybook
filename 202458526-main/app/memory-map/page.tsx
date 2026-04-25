"use client";

import { useState } from "react";
import { useBabyName } from "@/components/providers/baby-name-provider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CopyTextButton } from "@/components/ui/copy-text-button";
import { AccountSaveNotice } from "@/components/ui/account-save-notice";
import { PremiumFeatureNotice } from "@/components/ui/premium-feature-notice";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLocalStorageState } from "@/lib/use-local-storage-state";
import { getLittleThingsMemoryMap, getPersonalityTimeline, getWeeklyKeepsake } from "@/lib/recommendations";

const memoryCategories = [
  "Things baby loves",
  "Things that comfort baby",
  "Funny little moments",
  "Favorite sounds",
  "Favorite people",
  "Favorite places",
  "Sweet patterns this week",
  "New little discoveries",
  "Parent memories"
];

const STORAGE_KEY = "babydaybook-custom-memories";

type CustomMemory = {
  id: string;
  title: string;
  note: string;
  category: string;
  createdAt: string;
};

export default function MemoryMapPage() {
  const { babyName } = useBabyName();
  const initialMap = getLittleThingsMemoryMap();
  const timeline = getPersonalityTimeline();
  const keepsake = getWeeklyKeepsake(babyName);
  const { mounted, canPersist, value: localMemories, setValue: setLocalMemories } = useLocalStorageState<CustomMemory[]>(
    STORAGE_KEY,
    []
  );
  const [category, setCategory] = useState(memoryCategories[0]);
  const [memoryTitle, setMemoryTitle] = useState("");
  const [memory, setMemory] = useState("");

  function addMemory() {
    if (!canPersist) return;
    const trimmed = memory.trim();
    const trimmedTitle = memoryTitle.trim();
    if (!trimmed || !trimmedTitle) return;
    setLocalMemories((prev) => [
      {
        id: `${Date.now()}`,
        title: trimmedTitle,
        note: trimmed,
        category,
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);
    setMemoryTitle("");
    setMemory("");
  }

  function removeMemory(id: string) {
    setLocalMemories((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-6 fade-in-up">
      <PremiumFeatureNotice />
      <section className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge label="Little Things Memory Map" tone="soft" />
            <Badge label="Premium" tone="outline" />
          </div>
          <SectionHeading
            title="A private memory map of your baby’s first year."
            description="Keep the lovely little details close: favorite sounds, comfort tricks, funny moments, and the family memories you never want to lose."
          />
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <Card title="Add a memory note" subtitle="A simple space for the little things">
          <AccountSaveNotice />
          <div className="space-y-3">
            <input
              value={memoryTitle}
              onChange={(event) => setMemoryTitle(event.target.value)}
              placeholder="Memory title"
              className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
            />
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
            >
              {memoryCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <textarea
              rows={4}
              value={memory}
              onChange={(event) => setMemory(event.target.value)}
              placeholder="Reached for the toy elephant."
              className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
            />
            <button
              type="button"
              onClick={addMemory}
              disabled={!canPersist}
              className="inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft"
            >
              Add memory
            </button>
          </div>
        </Card>

        <Card title="Weekly Keepsake" subtitle="A polished weekly memory summary">
          <p className="text-sm leading-7 text-ink/82">{keepsake.summary}</p>
          <p className="mt-4 rounded-[1.25rem] bg-rose/10 px-4 py-3 text-sm leading-7 text-ink/80">
            Favorite memory: {keepsake.favoriteMemory}
          </p>
          <p className="mt-3 rounded-[1.25rem] bg-shell/68 px-4 py-3 text-sm leading-7 text-ink/80">
            Parent note: {keepsake.parentNote}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <CopyTextButton text={keepsake.summary} label="Copy keepsake" />
            <span className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink/68">
              Save keepsake coming soon
            </span>
          </div>
        </Card>
      </div>

      <Card title="Memory categories" subtitle="Everyday preferences, comfort, and personality notes">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {initialMap.map((section) => (
            <div key={section.title} className="rounded-[1.45rem] border border-border/70 bg-paper px-4 py-4 shadow-soft">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-ink">{section.title}</p>
                <span className="rounded-full bg-shell px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/56">
                  Example
                </span>
              </div>
              <div className="mt-2 space-y-2">
                {section.notes.map((note) => (
                  <p key={note} className="text-sm leading-7 text-ink/72">
                    {note}
                  </p>
                ))}
              </div>
            </div>
          ))}
          {mounted &&
            localMemories.map((item) => (
              <div key={item.id} className="rounded-[1.45rem] border border-border/70 bg-paper px-4 py-4 shadow-soft">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-ink/48">{item.category}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeMemory(item.id)}
                    className="rounded-full border border-border bg-paper px-3 py-1.5 text-xs font-semibold text-ink"
                  >
                    Delete
                  </button>
                </div>
                <p className="mt-2 text-sm leading-7 text-ink/72">{item.note}</p>
              </div>
            ))}
        </div>
      </Card>

      <Card title="Baby Personality Timeline" subtitle="Parent-entered moments over time">
        <div className="space-y-3">
          {timeline.map((item) => (
            <div key={item.id} className="rounded-[1.35rem] bg-shell/68 px-4 py-3">
              <p className="text-sm font-semibold text-ink">{item.title}</p>
              <p className="mt-1 text-xs text-ink/56">{item.dateLabel}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
