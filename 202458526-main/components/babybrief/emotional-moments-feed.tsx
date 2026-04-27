"use client";

import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { useEmotionalMoments } from "@/components/babybrief/use-emotional-moments";
import { demoCaregivers } from "@/lib/babybrief/demo-data";
import { getVisibleMoments } from "@/lib/babybrief/emotional-moments";

export function EmotionalMomentsFeed({ timeline = false }: { timeline?: boolean }) {
  const { moments, setValue } = useEmotionalMoments();
  const visibleMoments = useMemo(() => getVisibleMoments(moments, demoCaregivers[0]?.id || ""), [moments]);

  function removeMoment(id: string) {
    setValue((current) => current.filter((moment) => moment.id !== id));
  }

  function toggleFavorite(id: string) {
    setValue((current) =>
      current.map((moment) =>
        moment.id === id ? { ...moment, isFavorite: !moment.isFavorite, updatedAt: new Date().toISOString() } : moment
      )
    );
  }

  return (
    <Card title={timeline ? "Moments timeline" : "Recent Emotional Moments"} subtitle="Private notes and shared family memories live together here.">
      <div className="space-y-4">
        {visibleMoments.map((moment) => (
          <article key={moment.id} className="rounded-[1.4rem] border border-border/70 bg-paper/90 p-4 shadow-soft">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">{moment.title}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ink/48">
                  {moment.momentType} · {moment.visibility === "PRIVATE" ? "Private note" : "Share with partner"} ·{" "}
                  {new Date(moment.occurredAt).toLocaleString()}
                </p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => toggleFavorite(moment.id)} className="rounded-full border border-border bg-shell/60 px-3 py-1.5 text-xs font-semibold text-ink/68">
                  {moment.isFavorite ? "Favorited" : "Favorite"}
                </button>
                <button type="button" onClick={() => removeMoment(moment.id)} className="rounded-full border border-border bg-shell/60 px-3 py-1.5 text-xs font-semibold text-ink/68">
                  Remove
                </button>
              </div>
            </div>
            <p className="mt-3 text-sm leading-7 text-ink/76">{moment.body}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {moment.tags.map((tag) => (
                <span key={tag.id} className="rounded-full border border-border bg-shell/60 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/56">
                  {tag.value}
                </span>
              ))}
            </div>
            <div className="mt-3 text-xs leading-6 text-ink/56">
              {moment.includeInExport ? "Add to baby journal" : "Exclude from exports"}
              {moment.linkedLogId ? ` · Linked log: ${moment.linkedLogId}` : ""}
              {moment.linkedShiftId ? ` · Linked shift: ${moment.linkedShiftId}` : ""}
              {moment.attachments.length ? ` · ${moment.attachments.length} attachment${moment.attachments.length > 1 ? "s" : ""}` : ""}
            </div>
          </article>
        ))}
        {!visibleMoments.length ? (
          <p className="rounded-[1.3rem] bg-shell/60 px-4 py-4 text-sm leading-7 text-ink/68">
            Nothing saved yet. One note is enough.
          </p>
        ) : null}
      </div>
    </Card>
  );
}

