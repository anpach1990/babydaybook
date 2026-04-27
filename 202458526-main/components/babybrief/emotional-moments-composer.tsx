"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useEmotionalMoments } from "@/components/babybrief/use-emotional-moments";
import { demoBaby, demoCaregivers, demoFamily, demoLogs, demoShifts } from "@/lib/babybrief/demo-data";
import { createAttachment, createEmotionalMoment, EMOTIONAL_MOMENT_PROMPTS, EMOTIONAL_MOMENT_TYPES } from "@/lib/babybrief/emotional-moments";
import type { EmotionalMomentAttachment, EmotionalMomentVisibility } from "@/lib/babybrief/types";

export function EmotionalMomentsComposer({
  redirectToMoments = false,
  compact = false
}: {
  redirectToMoments?: boolean;
  compact?: boolean;
}) {
  const router = useRouter();
  const { setValue, canPersist } = useEmotionalMoments();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [momentType, setMomentType] = useState<(typeof EMOTIONAL_MOMENT_TYPES)[number]>("Sweet moment");
  const [visibility, setVisibility] = useState<EmotionalMomentVisibility>("PRIVATE");
  const [includeInExport, setIncludeInExport] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [caregiverId, setCaregiverId] = useState(demoCaregivers[0]?.id || "");
  const [linkedLogId, setLinkedLogId] = useState("");
  const [linkedShiftId, setLinkedShiftId] = useState("");
  const [occurredAt, setOccurredAt] = useState(new Date().toISOString().slice(0, 16));
  const [tagText, setTagText] = useState("");
  const [attachments, setAttachments] = useState<EmotionalMomentAttachment[]>([]);
  const [status, setStatus] = useState("");

  const recentLogs = useMemo(() => demoLogs.slice(0, 8), []);

  async function handlePhotoUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      if (!result) return;
      setAttachments((current) => [...current, createAttachment("PHOTO", result, file.name)]);
    };
    reader.readAsDataURL(file);
  }

  function addVoicePlaceholder() {
    setAttachments((current) => [...current, createAttachment("AUDIO", "voice-note-placeholder", "Voice note placeholder")]);
  }

  function removeAttachment(id: string) {
    setAttachments((current) => current.filter((attachment) => attachment.id !== id));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const moment = createEmotionalMoment({
      familyId: demoFamily.id,
      babyId: demoBaby.id,
      caregiverId,
      title,
      body,
      momentType,
      occurredAt: new Date(occurredAt).toISOString(),
      visibility,
      includeInExport,
      linkedLogId: linkedLogId || undefined,
      linkedShiftId: linkedShiftId || undefined,
      isFavorite,
      tags: tagText
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      attachments
    });

    setValue((current) => [moment, ...current]);
    setStatus(
      canPersist
        ? "Saved. This is for remembering, not for judging."
        : "Saved in local demo mode for this browser."
    );
    setTitle("");
    setBody("");
    setTagText("");
    setAttachments([]);
    setLinkedLogId("");
    setLinkedShiftId("");
    setIsFavorite(false);
    setVisibility("PRIVATE");
    setIncludeInExport(true);
    if (redirectToMoments) {
      router.push("/moments");
    }
  }

  return (
    <Card title={compact ? "Save this moment" : "Record an Emotional Moment"} subtitle="A small memory from today. Private note, shared note, or future baby journal entry.">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1 text-sm">
            <span className="text-ink/70">Title</span>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Save this moment"
              className="w-full rounded-[1.25rem] border border-border bg-paper px-4 py-3"
            />
          </label>
          <label className="space-y-1 text-sm">
            <span className="text-ink/70">Moment type</span>
            <select
              value={momentType}
              onChange={(event) => setMomentType(event.target.value as (typeof EMOTIONAL_MOMENT_TYPES)[number])}
              className="w-full rounded-[1.25rem] border border-border bg-paper px-4 py-3"
            >
              {EMOTIONAL_MOMENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="space-y-1 text-sm">
          <span className="text-ink/70">What happened?</span>
          <textarea
            rows={compact ? 4 : 6}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="This is for remembering, not for judging."
            className="w-full rounded-[1.25rem] border border-border bg-paper px-4 py-3"
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1 text-sm">
            <span className="text-ink/70">Date and time</span>
            <input
              type="datetime-local"
              value={occurredAt}
              onChange={(event) => setOccurredAt(event.target.value)}
              className="w-full rounded-[1.25rem] border border-border bg-paper px-4 py-3"
            />
          </label>
          <label className="space-y-1 text-sm">
            <span className="text-ink/70">Caregiver</span>
            <select
              value={caregiverId}
              onChange={(event) => setCaregiverId(event.target.value)}
              className="w-full rounded-[1.25rem] border border-border bg-paper px-4 py-3"
            >
              {demoCaregivers.map((caregiver) => (
                <option key={caregiver.id} value={caregiver.id}>
                  {caregiver.displayName}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1 text-sm">
            <span className="text-ink/70">Visibility</span>
            <select
              value={visibility}
              onChange={(event) => setVisibility(event.target.value as EmotionalMomentVisibility)}
              className="w-full rounded-[1.25rem] border border-border bg-paper px-4 py-3"
            >
              <option value="PRIVATE">Private to me</option>
              <option value="FAMILY">Shared with partner/caregivers</option>
            </select>
          </label>
          <label className="space-y-1 text-sm">
            <span className="text-ink/70">Tags</span>
            <input
              value={tagText}
              onChange={(event) => setTagText(event.target.value)}
              placeholder="tiny win, night shift, gratitude"
              className="w-full rounded-[1.25rem] border border-border bg-paper px-4 py-3"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1 text-sm">
            <span className="text-ink/70">Link to baby log</span>
            <select
              value={linkedLogId}
              onChange={(event) => setLinkedLogId(event.target.value)}
              className="w-full rounded-[1.25rem] border border-border bg-paper px-4 py-3"
            >
              <option value="">No linked log</option>
              {recentLogs.map((log) => (
                <option key={log.id} value={log.id}>
                  {log.type} · {new Date(log.loggedAt).toLocaleString()}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1 text-sm">
            <span className="text-ink/70">Link to night shift</span>
            <select
              value={linkedShiftId}
              onChange={(event) => setLinkedShiftId(event.target.value)}
              className="w-full rounded-[1.25rem] border border-border bg-paper px-4 py-3"
            >
              <option value="">No linked shift</option>
              {demoShifts.map((shift) => (
                <option key={shift.id} value={shift.id}>
                  {new Date(shift.startAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}–
                  {new Date(shift.endAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex items-center gap-3 rounded-[1.2rem] border border-border bg-shell/50 px-4 py-3 text-sm text-ink/72">
            <input type="checkbox" checked={includeInExport} onChange={(event) => setIncludeInExport(event.target.checked)} />
            Add to baby journal
          </label>
          <label className="flex items-center gap-3 rounded-[1.2rem] border border-border bg-shell/50 px-4 py-3 text-sm text-ink/72">
            <input type="checkbox" checked={isFavorite} onChange={(event) => setIsFavorite(event.target.checked)} />
            Favorite this moment
          </label>
        </div>

        <div className="rounded-[1.2rem] border border-border bg-shell/50 p-4">
          <p className="text-sm font-semibold text-ink">Optional attachments</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <label className="inline-flex cursor-pointer rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink">
              Add photo
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
            </label>
            <Button type="button" variant="secondary" onClick={addVoicePlaceholder}>
              Add voice note placeholder
            </Button>
          </div>
          {attachments.length ? (
            <ul className="mt-4 space-y-2 text-sm text-ink/72">
              {attachments.map((attachment) => (
                <li key={attachment.id} className="flex items-center justify-between rounded-[1rem] bg-paper px-3 py-2">
                  <span>
                    {attachment.type} · {attachment.filename || "Attachment"}
                  </span>
                  <button type="button" onClick={() => removeAttachment(attachment.id)} className="font-semibold text-ink/60">
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="rounded-[1.2rem] bg-paper/80 px-4 py-3 text-sm leading-7 text-ink/72">
          {EMOTIONAL_MOMENT_PROMPTS[0]} This is for remembering, not for judging.
        </div>

        <div className="flex flex-wrap gap-3">
          <Button type="submit">{compact ? "Save this moment" : "Record moment"}</Button>
          {status ? <p className="text-sm leading-7 text-ink/62">{status}</p> : null}
        </div>
      </form>
    </Card>
  );
}

