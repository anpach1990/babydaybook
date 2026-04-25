"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AccountSaveNotice } from "@/components/ui/account-save-notice";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { PremiumFeatureLink } from "@/components/ui/premium-feature-link";
import { PremiumFeatureNotice } from "@/components/ui/premium-feature-notice";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageImages } from "@/lib/page-images";
import { useLocalStorageState } from "@/lib/use-local-storage-state";

const memoryAreas = [
  {
    href: "/memory-map",
    title: "Little Things Memory Map",
    description: "Scrapbook-style notes for personality, comfort, and all the sweet little discoveries."
  },
  {
    href: "/monthly-photos",
    title: "Monthly Photos",
    description: "A month-by-month photo album for favorite pictures, captions, and little notes."
  },
  {
    href: "/dictionary",
    title: "Baby’s Little Dictionary",
    description: "Family meanings for sounds, gestures, nicknames, and those tiny familiar moments."
  },
  {
    href: "/letters",
    title: "Time Capsule Letters",
    description: "Private letters to your baby with prompts for the moments you never want to lose."
  },
  {
    href: "/love-map",
    title: "Family Love Map",
    description: "Warm memory clusters for mom moments, dad moments, bedtime, travel, and more."
  },
  {
    href: "/traditions",
    title: "Tiny Traditions",
    description: "A home for family rituals, favorite lullabies, stroller walks, and bedtime sayings."
  },
  {
    href: "/yearbook",
    title: "Monthly Yearbook",
    description: "Editorial-style monthly pages for favorite photos, memories, comforts, and family notes."
  }
];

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

export default function MemoriesPage() {
  const { mounted, canPersist, value: customMemories, setValue: setCustomMemories } = useLocalStorageState<CustomMemory[]>(
    STORAGE_KEY,
    []
  );
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [category, setCategory] = useState(memoryCategories[0]);

  function addMemory() {
    if (!canPersist) return;
    if (!title.trim() || !note.trim()) return;
    setCustomMemories((prev) => [
      {
        id: `${Date.now()}`,
        title: title.trim(),
        note: note.trim(),
        category,
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);
    setTitle("");
    setNote("");
  }

  function removeMemory(id: string) {
    setCustomMemories((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-6 fade-in-up">
      <PremiumFeatureNotice />
      <section className="relative overflow-hidden rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="absolute -left-10 top-0 h-32 w-32 rounded-full bg-rose/14 blur-3xl" />
        <div className="absolute right-0 top-6 h-24 w-24 rounded-full bg-sage/12 blur-3xl" />
        <div className="grid items-center gap-5 lg:grid-cols-[1.04fr_0.96fr]">
          <div className="space-y-4">
            <Badge label="Baby Time Capsule" tone="soft" />
            <SectionHeading
              title="A private time capsule for your baby’s first year."
              description="Not just what you tracked. What you’ll want to remember. Explore photos, memory cards, little dictionaries, letters, rituals, and keepsake pages."
            />
          </div>
          <div className="flex justify-center lg:justify-end">
            <PagePhotoCard {...pageImages.memories} className="w-full max-w-[19rem]" />
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {memoryAreas.map((area, index) => (
          <PremiumFeatureLink key={area.href} href={area.href} className="group">
            <Card
              className={`h-full transition group-hover:-translate-y-1 ${
                index % 3 === 0
                  ? "bg-gradient-to-br from-paper via-shell/70 to-rose/10"
                  : index % 3 === 1
                    ? "bg-gradient-to-br from-paper via-peach/12 to-linen/80"
                    : "bg-gradient-to-br from-paper via-sage/10 to-shell/80"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/46">Time capsule area</p>
                <Badge label="Premium" tone="outline" />
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">{area.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ink/76">{area.description}</p>
            </Card>
          </PremiumFeatureLink>
        ))}
      </div>

      <Card title="Quick memory card" subtitle="Save a little moment straight into the time capsule" className="bg-gradient-to-br from-paper via-shell/80 to-rose/10">
        <AccountSaveNotice />
        <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-3">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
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
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="What tiny thing do you want to remember?"
              className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
            />
            <button
              type="button"
              onClick={addMemory}
              disabled={!canPersist}
              className="inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft"
            >
              Save memory
            </button>
          </div>

          <div className="space-y-3">
            {mounted && customMemories.length ? (
              customMemories.slice(0, 3).map((memory) => (
                <div key={memory.id} className="rounded-[1.35rem] border border-border/70 bg-paper px-4 py-4 shadow-soft">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-ink">{memory.title}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-ink/52">{memory.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeMemory(memory.id)}
                      className="rounded-full border border-border bg-paper px-3 py-1.5 text-xs font-semibold text-ink"
                    >
                      Delete
                    </button>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-ink/76">{memory.note}</p>
                </div>
              ))
            ) : (
              <div className="rounded-[1.45rem] border border-dashed border-border/80 bg-paper px-4 py-10 text-center text-sm leading-7 text-ink/62">
                Add a first memory card and it will appear here.
              </div>
            )}
          </div>
        </div>
      </Card>

      <Card title="Voice Memory Notes" subtitle="A soft landing place for the sounds and moments you want to keep">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[1.35rem] bg-shell/70 px-4 py-4">
            <p className="text-sm leading-7 text-ink/78">
              Voice memories are coming soon. For now, you can save text memories such as:
            </p>
            <div className="mt-3 space-y-2">
              <p className="rounded-[1.1rem] bg-paper/85 px-4 py-3 text-sm text-ink/74">“She laughed when dad sneezed.”</p>
              <p className="rounded-[1.1rem] bg-paper/85 px-4 py-3 text-sm text-ink/74">“He made the sweetest sound after bath.”</p>
              <p className="rounded-[1.1rem] bg-paper/85 px-4 py-3 text-sm text-ink/74">“Grandma sang and he smiled.”</p>
            </div>
          </div>
          <div className="rounded-[1.35rem] border border-dashed border-border/80 bg-paper px-4 py-8 text-center text-sm leading-7 text-ink/62">
            Voice recorder UI coming soon. Use memory notes today to keep the same little moments safe.
          </div>
        </div>
      </Card>

      <Card title="Memory prompts" subtitle="Gentle little prompts for the moments you want to save">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {[
            "What made your baby smile today?",
            "What sound did they love?",
            "What tiny thing do you never want to forget?",
            "Who made them laugh?",
            "What comforted them today?",
            "What was your favorite little moment?",
            "What nickname did you use today?",
            "What family ritual happened today?",
            "Which photo from this month do you want to remember?",
            "What changed from last month?"
          ].map((prompt) => (
            <p key={prompt} className="rounded-[1.25rem] border border-border/70 bg-paper px-4 py-3 text-sm leading-7 text-ink/76">
              {prompt}
            </p>
          ))}
        </div>
      </Card>
    </div>
  );
}
