"use client";

import { useEffect, useState } from "react";
import { useBabyName } from "@/components/providers/baby-name-provider";
import { Badge } from "@/components/ui/badge";
import { AccountSaveNotice } from "@/components/ui/account-save-notice";
import { Card } from "@/components/ui/card";
import { CopyTextButton } from "@/components/ui/copy-text-button";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { PremiumFeatureNotice } from "@/components/ui/premium-feature-notice";
import { SectionHeading } from "@/components/ui/section-heading";
import { MonthlyPhotoAlbum } from "@/components/time-capsule/monthly-photo-album";
import { getBabyDisplayName } from "@/lib/baby-name";
import { pageImages } from "@/lib/page-images";
import { useLocalStorageState } from "@/lib/use-local-storage-state";
import { getWeeklyKeepsake } from "@/lib/recommendations";
import { diaperLogs, feedingLogs, memoryNotes, parentNotes, sleepLogs } from "@/lib/data/sample-data";

const STORAGE_KEY = "babydaybook-yearbook-notes";

type YearbookNotes = {
  favoriteMemory: string;
  favoriteComfort: string;
  favoriteSound: string;
  familyTradition: string;
  letterExcerpt: string;
  parentNote: string;
};

const initialNotes: YearbookNotes = {
  favoriteMemory: "",
  favoriteComfort: "",
  favoriteSound: "",
  familyTradition: "",
  letterExcerpt: "",
  parentNote: ""
};

export default function YearbookPage() {
  const { babyName } = useBabyName();
  const keepsake = getWeeklyKeepsake(babyName);
  const { mounted, canPersist, value: savedNotes, setValue: setSavedNotes } = useLocalStorageState<YearbookNotes>(
    STORAGE_KEY,
    initialNotes
  );
  const [draftNotes, setDraftNotes] = useState<YearbookNotes>(initialNotes);
  const displayNotes = mounted ? savedNotes : initialNotes;
  const copyText = `${getBabyDisplayName(babyName, true)} at 5 months. Favorite memory: ${
    displayNotes.favoriteMemory || keepsake.favoriteMemory
  }. Favorite parent note: ${displayNotes.parentNote || keepsake.parentNote}.`;

  function saveYearbookNotes() {
    if (!canPersist) return;
    setSavedNotes({
      favoriteMemory: draftNotes.favoriteMemory.trim(),
      favoriteComfort: draftNotes.favoriteComfort.trim(),
      favoriteSound: draftNotes.favoriteSound.trim(),
      familyTradition: draftNotes.familyTradition.trim(),
      letterExcerpt: draftNotes.letterExcerpt.trim(),
      parentNote: draftNotes.parentNote.trim()
    });
  }

  function clearYearbookNotes() {
    if (!canPersist) return;
    setSavedNotes(initialNotes);
    setDraftNotes(initialNotes);
  }

  useEffect(() => {
    if (mounted) {
      setDraftNotes(savedNotes);
    }
  }, [mounted, savedNotes]);

  return (
    <div className="space-y-6 fade-in-up">
      <PremiumFeatureNotice />
      <section className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="grid items-center gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge label="Monthly Yearbook" tone="soft" />
              <Badge label="Premium" tone="outline" />
            </div>
            <SectionHeading
              title={`${getBabyDisplayName(babyName, true)} at 5 months`}
              description="A keepsake album page that brings together logs, memory notes, family rituals, and favorite monthly photos."
            />
          </div>
          <div className="flex justify-center lg:justify-end">
            <PagePhotoCard {...pageImages.yearbook} className="w-full max-w-[19rem]" />
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <Card title="Keepsake summary" subtitle="This month in one private page" className="bg-gradient-to-br from-paper via-shell/65 to-rose/10">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1.25rem] bg-paper/85 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.16em] text-ink/45">Feeds logged</p>
              <p className="mt-2 text-2xl font-semibold text-ink">{feedingLogs.length}</p>
            </div>
            <div className="rounded-[1.25rem] bg-paper/85 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.16em] text-ink/45">Naps logged</p>
              <p className="mt-2 text-2xl font-semibold text-ink">{sleepLogs.length}</p>
            </div>
            <div className="rounded-[1.25rem] bg-paper/85 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.16em] text-ink/45">Diapers logged</p>
              <p className="mt-2 text-2xl font-semibold text-ink">{diaperLogs.length}</p>
            </div>
            <div className="rounded-[1.25rem] bg-paper/85 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.16em] text-ink/45">Memories saved</p>
              <p className="mt-2 text-2xl font-semibold text-ink">{memoryNotes.length}</p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <p className="rounded-[1.25rem] bg-rose/10 px-4 py-3 text-sm leading-7 text-ink/80">
              Favorite memory: {displayNotes.favoriteMemory || keepsake.favoriteMemory}
            </p>
            <p className="rounded-[1.25rem] bg-shell/68 px-4 py-3 text-sm leading-7 text-ink/80">
              Favorite comfort: {displayNotes.favoriteComfort || "blue blanket"}
            </p>
            <p className="rounded-[1.25rem] bg-shell/68 px-4 py-3 text-sm leading-7 text-ink/80">
              Favorite sound: {displayNotes.favoriteSound || "dad’s kitchen song"}
            </p>
            <p className="rounded-[1.25rem] bg-shell/68 px-4 py-3 text-sm leading-7 text-ink/80">
              Family tradition: {displayNotes.familyTradition || "evening window goodnight"}
            </p>
            <p className="rounded-[1.25rem] bg-shell/68 px-4 py-3 text-sm leading-7 text-ink/80">
              Letter excerpt: {displayNotes.letterExcerpt || "“Today you smiled at grandma and everyone melted.”"}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <CopyTextButton text={copyText} label="Copy yearbook page" />
          </div>
        </Card>

        <Card title="This month’s photo memories" subtitle="Favorite photos, grouped into the time capsule">
          <MonthlyPhotoAlbum compact previewMonth="Month 5" />
        </Card>
      </div>

      <Card title="Yearbook notes" subtitle="Add your own little details for this month’s keepsake page">
        <AccountSaveNotice />
        <div className="grid gap-3 lg:grid-cols-2">
          <input
            value={draftNotes.favoriteMemory}
            onChange={(event) => setDraftNotes((prev) => ({ ...prev, favoriteMemory: event.target.value }))}
            placeholder="Favorite memory"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <input
            value={draftNotes.favoriteComfort}
            onChange={(event) => setDraftNotes((prev) => ({ ...prev, favoriteComfort: event.target.value }))}
            placeholder="Favorite comfort"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <input
            value={draftNotes.favoriteSound}
            onChange={(event) => setDraftNotes((prev) => ({ ...prev, favoriteSound: event.target.value }))}
            placeholder="Favorite sound"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <input
            value={draftNotes.familyTradition}
            onChange={(event) => setDraftNotes((prev) => ({ ...prev, familyTradition: event.target.value }))}
            placeholder="Family tradition"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <textarea
            rows={3}
            value={draftNotes.letterExcerpt}
            onChange={(event) => setDraftNotes((prev) => ({ ...prev, letterExcerpt: event.target.value }))}
            placeholder="Letter excerpt"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <textarea
            rows={3}
            value={draftNotes.parentNote}
            onChange={(event) => setDraftNotes((prev) => ({ ...prev, parentNote: event.target.value }))}
            placeholder="Parent note"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={saveYearbookNotes}
            disabled={!canPersist}
            className="inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft"
          >
            Save yearbook notes
          </button>
          <button
            type="button"
            onClick={clearYearbookNotes}
            disabled={!canPersist}
            className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
          >
            Clear saved notes
          </button>
        </div>
      </Card>

      <Card title="Parent note" subtitle="A little line from this month">
        <p className="text-sm leading-7 text-ink/80">{displayNotes.parentNote || parentNotes[0]?.text || "No monthly note yet."}</p>
      </Card>
    </div>
  );
}
