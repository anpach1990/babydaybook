"use client";

import { FormEvent, useState } from "react";

export interface FeedingFormValue {
  type: "breast" | "bottle" | "solid";
  amountMl?: number;
  notes?: string;
  savedAt: string;
}

interface FeedingFormProps {
  onSaved?: (value: FeedingFormValue) => void;
}

export function FeedingForm({ onSaved }: FeedingFormProps) {
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const amountRaw = (formData.get("amount") as string | null)?.trim() ?? "";
    const notesRaw = (formData.get("notes") as string | null)?.trim() ?? "";
    const payload: FeedingFormValue = {
      type: (formData.get("type") as FeedingFormValue["type"]) ?? "bottle",
      amountMl: amountRaw ? Number(amountRaw) : undefined,
      notes: notesRaw || undefined,
      savedAt: new Date().toISOString()
    };

    onSaved?.(payload);
    setMessage("Feed note saved in demo mode.");
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <label className="space-y-1 text-sm">
          <span className="text-ink/70">Type</span>
          <select
            required
            className="w-full rounded-2xl border border-border bg-paper px-3 py-3 text-sm shadow-sm"
            name="type"
            defaultValue="bottle"
          >
            <option value="breast">Breast</option>
            <option value="bottle">Bottle</option>
            <option value="solid">Solid</option>
          </select>
        </label>

        <label className="space-y-1 text-sm">
          <span className="text-ink/70">Amount (ml)</span>
          <input
            type="number"
            min="0"
            placeholder="120"
            className="w-full rounded-2xl border border-border bg-paper px-3 py-3 text-sm shadow-sm"
            name="amount"
          />
        </label>
      </div>

      <label className="space-y-1 text-sm">
        <span className="text-ink/70">Quick note</span>
        <textarea
          name="notes"
          rows={3}
          placeholder="Anything useful to remember?"
          className="w-full rounded-2xl border border-border bg-paper px-3 py-3 text-sm shadow-sm"
        />
      </label>

      <button
        type="submit"
        className="w-full rounded-full bg-ink px-4 py-3 text-sm font-semibold text-paper shadow-soft hover:-translate-y-0.5"
      >
        Save feed note
      </button>

      {message && <p className="text-sm text-ink/62">{message}</p>}
    </form>
  );
}
