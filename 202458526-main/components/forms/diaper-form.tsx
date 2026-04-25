"use client";

import { FormEvent, useState } from "react";

export interface DiaperFormValue {
  kind: "wet" | "dirty" | "mixed";
  notes?: string;
  savedAt: string;
}

interface DiaperFormProps {
  onSaved?: (value: DiaperFormValue) => void;
}

export function DiaperForm({ onSaved }: DiaperFormProps) {
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const notesRaw = (formData.get("notes") as string | null)?.trim() ?? "";

    const payload: DiaperFormValue = {
      kind: (formData.get("kind") as DiaperFormValue["kind"]) ?? "wet",
      notes: notesRaw || undefined,
      savedAt: new Date().toISOString()
    };

    onSaved?.(payload);
    setMessage("Nappy note saved in demo mode.");
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <label className="space-y-1 text-sm">
        <span className="text-ink/70">Type</span>
        <select
          required
          className="w-full rounded-2xl border border-border bg-paper px-3 py-3 text-sm shadow-sm"
          name="kind"
          defaultValue="wet"
        >
          <option value="wet">Wet</option>
          <option value="dirty">Dirty</option>
          <option value="mixed">Mixed</option>
        </select>
      </label>

      <label className="space-y-1 text-sm">
        <span className="text-ink/70">Quick note</span>
        <textarea
          name="notes"
          rows={3}
          placeholder="Anything gentle to remember?"
          className="w-full rounded-2xl border border-border bg-paper px-3 py-3 text-sm shadow-sm"
        />
      </label>

      <button
        type="submit"
        className="w-full rounded-full bg-ink px-4 py-3 text-sm font-semibold text-paper shadow-soft hover:-translate-y-0.5"
      >
        Save nappy note
      </button>

      {message && <p className="text-sm text-ink/62">{message}</p>}
    </form>
  );
}
