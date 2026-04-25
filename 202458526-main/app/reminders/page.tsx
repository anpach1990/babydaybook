"use client";

import { FormEvent, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageImages } from "@/lib/page-images";
import { reminders as initialReminders } from "@/lib/data/sample-data";
import { Reminder } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";

interface ReminderInput {
  title: string;
  date: string;
  category: Reminder["category"];
}

export default function RemindersPage() {
  const [items, setItems] = useState<Reminder[]>(initialReminders);
  const [showPendingOnly, setShowPendingOnly] = useState(true);
  const [input, setInput] = useState<ReminderInput>({
    title: "",
    date: "",
    category: "checkup"
  });

  const filtered = useMemo(() => {
    const sorted = items.slice().sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return showPendingOnly ? sorted.filter((item) => !item.done) : sorted;
  }, [items, showPendingOnly]);

  const toggleDone = (id: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  };

  const addReminder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setItems((prev) => [
      ...prev,
      {
        id: `local-rem-${Date.now()}`,
        title: input.title,
        date: new Date(input.date).toISOString(),
        category: input.category,
        done: false
      }
    ]);
    setInput({ title: "", date: "", category: "checkup" });
  };

  return (
    <div className="space-y-6 fade-in-up">
      <section className="grid gap-4 lg:grid-cols-[0.96fr_1.04fr]">
        <div className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
          <div className="space-y-4">
            <Badge label="Family reminders" tone="soft" />
            <SectionHeading
              title="Keep family reminders easy to find."
              description="A polished place for parent-created reminders, appointments, and practical notes that keep handoffs and planning simple."
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[0.92fr_1.08fr]">
          <PagePhotoCard {...pageImages.reminders} className="w-full max-w-[18rem]" />
          <Card className="bg-gradient-to-br from-shell/95 via-paper to-peach/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/46">Created by you</p>
            <p className="mt-3 text-sm leading-7 text-ink/80">
              Keep reminders focused on family plans, practical tasks, and the little admin details you want to remember.
            </p>
          </Card>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <Card title="Create a reminder" subtitle="A clean, low-friction note for later" className="warm-panel">
          <form onSubmit={addReminder} className="space-y-4">
            <label className="space-y-1 text-sm">
              <span className="text-ink/70">Reminder created by you</span>
              <input
                required
                value={input.title}
                onChange={(event) => setInput((prev) => ({ ...prev, title: event.target.value }))}
                placeholder="e.g. 6-month vaccine visit"
                className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 shadow-sm"
              />
            </label>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-ink/70">Date and time</span>
                <input
                  type="datetime-local"
                  required
                  value={input.date}
                  onChange={(event) => setInput((prev) => ({ ...prev, date: event.target.value }))}
                  className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 shadow-sm"
                />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-ink/70">Category</span>
                <select
                  value={input.category}
                  onChange={(event) =>
                    setInput((prev) => ({ ...prev, category: event.target.value as Reminder["category"] }))
                  }
                  className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 shadow-sm"
                >
                  <option value="checkup">Checkup</option>
                  <option value="vaccine">Vaccine</option>
                  <option value="routine">Routine</option>
                </select>
              </label>
            </div>

            <button className="w-full rounded-full bg-ink px-4 py-3 text-sm font-semibold text-paper shadow-soft hover:-translate-y-0.5">
              Save reminder
            </button>
          </form>
        </Card>

        <Card
          title="Upcoming reminders"
          subtitle="A calm view of what is coming up"
          right={
            <button
              type="button"
              onClick={() => setShowPendingOnly((prev) => !prev)}
              className="rounded-full border border-border bg-paper px-3 py-1.5 text-xs font-semibold text-ink/76"
            >
              {showPendingOnly ? "Pending only" : "Show all"}
            </button>
          }
        >
          {filtered.length === 0 ? (
            <EmptyState
              title="No reminders in this view"
              description="Add a reminder above or switch the filter to see completed items too."
            />
          ) : (
            <ul className="space-y-3">
              {filtered.map((item) => (
                <li key={item.id} className="rounded-soft border border-border/70 bg-paper px-4 py-4 shadow-soft">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="mt-0.5 h-2.5 w-2.5 rounded-full bg-rose/60" />
                        <p className="font-semibold text-ink">{item.title}</p>
                      </div>
                      <p className="text-sm text-ink/64">{formatDateTime(item.date)}</p>
                      <Badge
                        label={item.category === "routine" ? "routine reminder" : `${item.category} reminder`}
                        tone={item.category === "routine" ? "default" : "soft"}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleDone(item.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                        item.done ? "bg-sage/20 text-ink" : "border border-border bg-shell/60 text-ink"
                      }`}
                    >
                      {item.done ? "Done" : "Mark done"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
