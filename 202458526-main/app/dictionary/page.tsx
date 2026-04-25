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

const entries = [
  { sound: "Eh-eh", meaning: "Wants attention", date: "24 Apr", note: "Usually with a little side-eye." },
  { sound: "Kicks both legs", meaning: "Excited", date: "22 Apr", note: "Happens most during morning cuddles." },
  { sound: "Turns head to window", meaning: "Likes sunlight", date: "21 Apr", note: "Especially after the first bottle." },
  { sound: "No-No", meaning: "Family nickname", date: "20 Apr", note: "Grandma started saying it first." },
  { sound: "Big stretch", meaning: "Morning wakeup moment", date: "19 Apr", note: "Usually followed by a smile." }
];

const STORAGE_KEY = "babydaybook-little-dictionary";

type DictionaryEntry = {
  id: string;
  sound: string;
  meaning: string;
  note: string;
  date: string;
};

export default function DictionaryPage() {
  const { mounted, canPersist, value: customEntries, setValue: setCustomEntries } = useLocalStorageState<DictionaryEntry[]>(
    STORAGE_KEY,
    []
  );
  const [sound, setSound] = useState("");
  const [meaning, setMeaning] = useState("");
  const [note, setNote] = useState("");

  function addEntry() {
    if (!canPersist) return;
    if (!sound.trim() || !meaning.trim()) return;
    setCustomEntries((prev) => [
      {
        id: `${Date.now()}`,
        sound: sound.trim(),
        meaning: meaning.trim(),
        note: note.trim(),
        date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
      },
      ...prev
    ]);
    setSound("");
    setMeaning("");
    setNote("");
  }

  function removeEntry(id: string) {
    setCustomEntries((prev) => prev.filter((entry) => entry.id !== id));
  }

  return (
    <div className="space-y-6 fade-in-up">
      <PremiumFeatureNotice />
      <section className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="grid items-center gap-5 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge label="Baby’s Little Dictionary" tone="soft" />
              <Badge label="Premium" tone="outline" />
            </div>
            <SectionHeading
              title="Playful notes for the sounds and meanings your family knows by heart."
              description="These are family memories and observations only, not developmental or medical guidance."
            />
          </div>
          <div className="flex justify-center lg:justify-end">
            <PagePhotoCard {...pageImages.dictionary} className="w-full max-w-[18rem]" />
          </div>
        </div>
      </section>

      <Card title="Add a dictionary entry" subtitle="Save the little sounds, gestures, and nicknames your family knows">
        <AccountSaveNotice />
        <div className="grid gap-3 lg:grid-cols-2">
          <input
            value={sound}
            onChange={(event) => setSound(event.target.value)}
            placeholder="Sound / gesture / nickname"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <input
            value={meaning}
            onChange={(event) => setMeaning(event.target.value)}
            placeholder="What our family thinks it means"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <textarea
            rows={3}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Optional note"
            className="lg:col-span-2 w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <button
            type="button"
            onClick={addEntry}
            disabled={!canPersist}
            className="inline-flex w-full justify-center rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft lg:w-auto"
          >
            Save entry
          </button>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {entries.map((entry) => (
          <Card key={entry.sound} className="bg-gradient-to-br from-paper via-shell/70 to-peach/12">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-rose/12 px-3 py-1 text-xs font-semibold text-ink/78">{entry.date}</span>
              <span className="rounded-full bg-sage/12 px-3 py-1 text-xs font-semibold text-ink/78">Example</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-ink">{entry.sound}</h3>
            <p className="mt-2 text-sm leading-7 text-ink/80">What our family thinks it means: {entry.meaning}</p>
            <p className="mt-3 text-sm leading-7 text-ink/66">{entry.note}</p>
          </Card>
        ))}
        {mounted &&
          customEntries.map((entry) => (
            <Card key={entry.id} className="bg-gradient-to-br from-paper via-shell/70 to-peach/12">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-rose/12 px-3 py-1 text-xs font-semibold text-ink/78">{entry.date}</span>
                  <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink/78">Saved by you</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeEntry(entry.id)}
                  className="rounded-full border border-border bg-paper px-3 py-1.5 text-xs font-semibold text-ink"
                >
                  Delete
                </button>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">{entry.sound}</h3>
              <p className="mt-2 text-sm leading-7 text-ink/80">What our family thinks it means: {entry.meaning}</p>
              {entry.note ? <p className="mt-3 text-sm leading-7 text-ink/66">{entry.note}</p> : null}
            </Card>
          ))}
      </div>
    </div>
  );
}
