"use client";

import { FormEvent, useState } from "react";

export interface SleepFormValue {
  startAt: string;
  endAt: string;
  quality: "calm" | "restless" | "fussy";
  savedAt: string;
}

interface SleepFormProps {
  onSaved?: (value: SleepFormValue) => void;
}

export function SleepForm({ onSaved }: SleepFormProps) {
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const startRaw = (formData.get("start") as string | null) ?? "";
    const endRaw = (formData.get("end") as string | null) ?? "";
    const payload: SleepFormValue = {
      startAt: startRaw ? new Date(startRaw).toISOString() : new Date().toISOString(),
      endAt: endRaw ? new Date(endRaw).toISOString() : new Date().toISOString(),
      quality: (formData.get("quality") as SleepFormValue["quality"]) ?? "calm",
      savedAt: new Date().toISOString()
    };

    onSaved?.(payload);
    setMessage("Sleep note saved in demo mode.");
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <label className="space-y-1 text-sm">
          <span className="text-ink/70">Start</span>
          <input
            type="datetime-local"
            required
            className="w-full rounded-2xl border border-border bg-paper px-3 py-3 text-sm shadow-sm"
            name="start"
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="text-ink/70">End</span>
          <input
            type="datetime-local"
            required
            className="w-full rounded-2xl border border-border bg-paper px-3 py-3 text-sm shadow-sm"
            name="end"
          />
        </label>
      </div>

      <label className="space-y-1 text-sm">
        <span className="text-ink/70">How it felt</span>
        <select
          required
          className="w-full rounded-2xl border border-border bg-paper px-3 py-3 text-sm shadow-sm"
          name="quality"
          defaultValue="calm"
        >
          <option value="calm">Calm</option>
          <option value="restless">Restless</option>
          <option value="fussy">Fussy</option>
        </select>
      </label>

      <button
        type="submit"
        className="w-full rounded-full bg-ink px-4 py-3 text-sm font-semibold text-paper shadow-soft hover:-translate-y-0.5"
      >
        Save sleep note
      </button>

      {message && <p className="text-sm text-ink/62">{message}</p>}
    </form>
  );
}
