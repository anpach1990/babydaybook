"use client";

import { useState } from "react";
import { useBabyName } from "@/components/providers/baby-name-provider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AccountSaveNotice } from "@/components/ui/account-save-notice";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { PremiumFeatureNotice } from "@/components/ui/premium-feature-notice";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageImages } from "@/lib/page-images";
import { useLocalStorageState } from "@/lib/use-local-storage-state";

const STORAGE_KEY = "babydaybook-time-capsule-letters";

type SavedLetter = {
  id: string;
  title: string;
  body: string;
  date: string;
  unlock: string;
};

export default function LettersPage() {
  const { babyName } = useBabyName();
  const letterName = babyName || "little one";
  const { mounted, canPersist, value: savedLetters, setValue: setSavedLetters } = useLocalStorageState<SavedLetter[]>(
    STORAGE_KEY,
    []
  );
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [label, setLabel] = useState("");
  const letters = [
    {
      title: `Dear ${letterName}, today you smiled at grandma and everyone melted.`,
      body: "Something I never want to forget is how quickly the whole room softened when you looked up and grinned.",
      date: "24 Apr 2026",
      unlock: "Month 5"
    },
    {
      title: "A little tradition we started",
      body: "Every evening we carry you to the window, point out the sky, and say goodnight together.",
      date: "22 Apr 2026",
      unlock: "Bedtime keepsake"
    }
  ];

  function addLetter() {
    if (!canPersist) return;
    if (!title.trim() || !body.trim()) return;
    setSavedLetters((prev) => [
      {
        id: `${Date.now()}`,
        title: title.trim(),
        body: body.trim(),
        date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
        unlock: label.trim() || "Private keepsake"
      },
      ...prev
    ]);
    setTitle("");
    setBody("");
    setLabel("");
  }

  function removeLetter(id: string) {
    setSavedLetters((prev) => prev.filter((letter) => letter.id !== id));
  }

  return (
    <div className="space-y-6 fade-in-up">
      <PremiumFeatureNotice />
      <section className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="grid items-center gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge label="Time Capsule Letters" tone="soft" />
              <Badge label="Premium" tone="outline" />
            </div>
            <SectionHeading
              title="Tender little letters for the moments you want to keep close."
              description="A soft paper-like space for private notes, future keepsakes, and the things you never want to forget."
            />
          </div>
          <div className="flex justify-center lg:justify-end">
            <PagePhotoCard {...pageImages.letters} className="w-full max-w-[18rem]" />
          </div>
        </div>
      </section>

      <Card title="Write a new letter" subtitle="A private note for this stage, this month, or this little memory">
        <AccountSaveNotice />
        <div className="space-y-3">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Letter title"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <textarea
            rows={5}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Letter body"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <input
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            placeholder="Date or month label"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <button
            type="button"
            onClick={addLetter}
            disabled={!canPersist}
            className="inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft"
          >
            Save letter
          </button>
        </div>
      </Card>

      <div className="space-y-4">
        {letters.map((letter) => (
          <Card key={letter.title} className="bg-gradient-to-b from-[#fffdf9] to-[#f9f1e8]">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-shell px-3 py-1 text-xs font-semibold text-ink/76">{letter.date}</span>
              <span className="rounded-full bg-peach/14 px-3 py-1 text-xs font-semibold text-ink/76">{letter.unlock}</span>
              <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink/76">Example</span>
            </div>
            <h3 className="mt-4 font-heading text-3xl text-ink">{letter.title}</h3>
            <p className="mt-4 text-sm leading-8 text-ink/82">{letter.body}</p>
          </Card>
        ))}
        {mounted &&
          savedLetters.map((letter) => (
            <Card key={letter.id} className="bg-gradient-to-b from-[#fffdf9] to-[#f9f1e8]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-shell px-3 py-1 text-xs font-semibold text-ink/76">{letter.date}</span>
                  <span className="rounded-full bg-peach/14 px-3 py-1 text-xs font-semibold text-ink/76">{letter.unlock}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeLetter(letter.id)}
                  className="rounded-full border border-border bg-paper px-3 py-1.5 text-xs font-semibold text-ink"
                >
                  Delete
                </button>
              </div>
              <h3 className="mt-4 font-heading text-3xl text-ink">{letter.title}</h3>
              <p className="mt-4 text-sm leading-8 text-ink/82">{letter.body}</p>
            </Card>
          ))}
      </div>
    </div>
  );
}
