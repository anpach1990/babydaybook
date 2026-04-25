"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DiaperForm, DiaperFormValue } from "@/components/forms/diaper-form";
import { FeedingForm, FeedingFormValue } from "@/components/forms/feeding-form";
import { SleepForm, SleepFormValue } from "@/components/forms/sleep-form";
import { AccountSaveNotice } from "@/components/ui/account-save-notice";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { diaperLogs, feedingLogs, memoryNotes, parentNotes, sleepLogs } from "@/lib/data/sample-data";
import { pageImages } from "@/lib/page-images";
import { getRoutineTrackingNote } from "@/lib/recommendations";
import { formatDateTime } from "@/lib/utils";

type SessionItem =
  | { id: string; kind: "feed"; label: string; detail: string; savedAt: string }
  | { id: string; kind: "sleep"; label: string; detail: string; savedAt: string }
  | { id: string; kind: "nappy"; label: string; detail: string; savedAt: string }
  | { id: string; kind: "note"; label: string; detail: string; savedAt: string }
  | { id: string; kind: "memory"; label: string; detail: string; savedAt: string };

function sleepLength(startAt: string, endAt: string) {
  const minutes = Math.max(0, Math.round((new Date(endAt).getTime() - new Date(startAt).getTime()) / (1000 * 60)));
  const hours = Math.floor(minutes / 60);
  const remMinutes = minutes % 60;
  if (!hours) return `${remMinutes}m`;
  if (!remMinutes) return `${hours}h`;
  return `${hours}h ${remMinutes}m`;
}

export default function TrackPage() {
  const [sessionItems, setSessionItems] = useState<SessionItem[]>([]);
  const [parentNote, setParentNote] = useState("");
  const [memoryNote, setMemoryNote] = useState("");

  const recentLogs = useMemo(() => {
    const combined: SessionItem[] = [
      ...feedingLogs.map((item) => ({
        id: item.id,
        kind: "feed" as const,
        label: `${item.type} feed`,
        detail: item.amountMl ? `${item.amountMl} ml logged` : "Quick feed note",
        savedAt: item.timestamp
      })),
      ...sleepLogs.map((item) => ({
        id: item.id,
        kind: "sleep" as const,
        label: `${item.quality} nap`,
        detail: sleepLength(item.startAt, item.endAt),
        savedAt: item.endAt
      })),
      ...diaperLogs.map((item) => ({
        id: item.id,
        kind: "nappy" as const,
        label: `${item.kind} diaper`,
        detail: item.notes ?? "Quick diaper update",
        savedAt: item.timestamp
      })),
      ...parentNotes.map((item) => ({
        id: item.id,
        kind: "note" as const,
        label: "parent note",
        detail: item.text,
        savedAt: item.createdAt
      })),
      ...memoryNotes.map((item) => ({
        id: item.id,
        kind: "memory" as const,
        label: "memory note",
        detail: item.text,
        savedAt: item.createdAt
      }))
    ];

    return combined.sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()).slice(0, 8);
  }, []);

  const routineTimeline = useMemo(
    () =>
      [...sessionItems, ...recentLogs]
        .sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime())
        .slice(0, 8),
    [recentLogs, sessionItems]
  );

  const recentMemories = useMemo(
    () =>
      [...sessionItems.filter((item) => item.kind === "memory"), ...recentLogs.filter((item) => item.kind === "memory")]
        .sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime())
        .slice(0, 4),
    [recentLogs, sessionItems]
  );

  const saveFeed = (entry: FeedingFormValue) => {
    setSessionItems((prev) => [
      {
        id: entry.savedAt,
        kind: "feed",
        label: `${entry.type} feed`,
        detail: entry.amountMl ? `${entry.amountMl} ml` : entry.notes ?? "Saved without extra detail",
        savedAt: entry.savedAt
      },
      ...prev
    ]);
  };

  const saveSleep = (entry: SleepFormValue) => {
    setSessionItems((prev) => [
      {
        id: entry.savedAt,
        kind: "sleep",
        label: `${entry.quality} nap`,
        detail: sleepLength(entry.startAt, entry.endAt),
        savedAt: entry.savedAt
      },
      ...prev
    ]);
  };

  const saveNappy = (entry: DiaperFormValue) => {
    setSessionItems((prev) => [
      {
        id: entry.savedAt,
        kind: "nappy",
        label: `${entry.kind} diaper`,
        detail: entry.notes ?? "Saved without extra detail",
        savedAt: entry.savedAt
      },
      ...prev
    ]);
  };

  const saveParentNote = () => {
    const trimmed = parentNote.trim();
    if (!trimmed) return;
    const savedAt = new Date().toISOString();
    setSessionItems((prev) => [
      {
        id: `note-${savedAt}`,
        kind: "note",
        label: "parent note",
        detail: trimmed,
        savedAt
      },
      ...prev
    ]);
    setParentNote("");
  };

  const saveMemoryNote = () => {
    const trimmed = memoryNote.trim();
    if (!trimmed) return;
    const savedAt = new Date().toISOString();
    setSessionItems((prev) => [
      {
        id: `memory-${savedAt}`,
        kind: "memory",
        label: "memory note",
        detail: trimmed,
        savedAt
      },
      ...prev
    ]);
    setMemoryNote("");
  };

  return (
    <div className="space-y-6 fade-in-up">
      <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
          <div className="space-y-4">
            <Badge label="Quick log" tone="soft" />
            <SectionHeading
              title="Log care, notes, and memories in one place."
              description="Fast log cards, recent entries, and a warm timeline make it easy to keep the day clear for yourself and everyone else."
            />
            <div className="grid gap-3 sm:grid-cols-3">
              {["Feed", "Nap", "Diaper"].map((item) => (
                <div key={item} className="rounded-[1.25rem] bg-shell/70 px-4 py-3 text-sm font-semibold text-ink/78">
                  {item} entry
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
          <PagePhotoCard {...pageImages.track} className="w-full max-w-[18rem]" />
          <Card className="bg-gradient-to-br from-shell/95 via-paper to-sage/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/46">Fast capture</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href="#feed-log" className="rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft">
                Feed
              </a>
              <a href="#sleep-log" className="rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft">
                Nap
              </a>
              <a href="#diaper-log" className="rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft">
                Diaper
              </a>
              <a href="#parent-note" className="rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft">
                Parent note
              </a>
              <a href="#memory-note" className="rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft">
                Memory note
              </a>
            </div>
          </Card>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-3">
        <div id="feed-log">
          <Card title="Feed" subtitle="Short, clear, and easy to save" className="warm-panel">
            <AccountSaveNotice />
            <FeedingForm onSaved={saveFeed} />
          </Card>
        </div>
        <div id="sleep-log">
          <Card title="Nap" subtitle="Only the details you want to remember">
            <AccountSaveNotice />
            <SleepForm onSaved={saveSleep} />
          </Card>
        </div>
        <div id="diaper-log">
          <Card title="Diaper" subtitle="A quick entry for family handoffs" className="bg-gradient-to-br from-paper to-shell/85">
            <AccountSaveNotice />
            <DiaperForm onSaved={saveNappy} />
          </Card>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div id="parent-note">
          <Card title="Parent note" subtitle="A warm little note for today" className="warm-panel">
            <textarea
              rows={4}
              value={parentNote}
              onChange={(event) => setParentNote(event.target.value)}
              placeholder="Loved the blue blanket today."
              className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
            />
            <button
              type="button"
              onClick={saveParentNote}
              className="mt-3 inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft"
            >
              Add parent note
            </button>
          </Card>
        </div>

        <div id="memory-note">
          <Card title="Memory note" subtitle="Save a sweet little moment">
            <textarea
              rows={4}
              value={memoryNote}
              onChange={(event) => setMemoryNote(event.target.value)}
              placeholder="Smiled when dad sang softly."
              className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
            />
            <button
              type="button"
              onClick={saveMemoryNote}
              className="mt-3 inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft"
            >
              Add memory note
            </button>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <Card title="Recent logs" subtitle="Fresh notes you just added">
          {sessionItems.length ? (
            <div className="space-y-3">
              {sessionItems.map((item) => (
                <div key={item.id} className="rounded-[1.3rem] bg-shell/70 px-4 py-3 text-sm text-ink/84">
                  <p className="font-semibold capitalize">{item.label}</p>
                  <p className="mt-1 text-xs text-ink/66">{item.detail}</p>
                  <p className="mt-1 text-xs text-ink/52">Saved {formatDateTime(item.savedAt)}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm leading-7 text-ink/70">The next log, note, or memory you save will appear here.</p>
          )}
        </Card>

        <Card title="Routine timeline" subtitle="A simple timeline for the day and the little moments around it">
          <div className="space-y-3">
            {routineTimeline.map((item) => (
              <div key={`${item.id}-${item.savedAt}`} className="rounded-[1.3rem] border border-border/70 bg-paper px-4 py-3 text-sm text-ink/84">
                <p className="font-semibold capitalize">{item.label}</p>
                <p className="mt-1 text-xs text-ink/66">{item.detail}</p>
                <p className="mt-1 text-xs text-ink/52">{formatDateTime(item.savedAt)}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/"
              className="inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft"
            >
              Back to home
            </Link>
            <Link
              href="/memory-map"
              className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
            >
              Open Memory Map
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <Card title="Recent memories" subtitle="The sweet notes tucked into today’s timeline">
          <div className="space-y-3">
            {recentMemories.length ? (
              recentMemories.map((item) => (
                <div key={`${item.id}-memory`} className="rounded-[1.3rem] bg-shell/70 px-4 py-3 text-sm text-ink/84">
                  <p className="font-semibold">{item.detail}</p>
                  <p className="mt-1 text-xs text-ink/52">{formatDateTime(item.savedAt)}</p>
                </div>
              ))
            ) : (
              <p className="text-sm leading-7 text-ink/70">Add a memory note when something little feels worth keeping.</p>
            )}
          </div>
        </Card>

        <Card title="Voice memory" subtitle="A soft placeholder for little sounds and spoken keepsakes">
          <div className="rounded-[1.35rem] border border-dashed border-border/80 bg-paper px-4 py-8 text-center text-sm leading-7 text-ink/62">
            Voice memory recording is coming soon. For now, add a memory note like “She laughed when dad sneezed.”
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/memories"
              className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft"
            >
              Open Time Capsule
            </Link>
            <Link
              href="/memory-map"
              className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft"
            >
              Save a memory note
            </Link>
          </div>
        </Card>
      </div>

      <Card title="App note" subtitle="A simple boundary for what this app does">
        <p className="text-sm leading-7 text-ink/78">{getRoutineTrackingNote()}</p>
      </Card>
    </div>
  );
}
