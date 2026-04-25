"use client";

import { useState } from "react";

interface CopyTextButtonProps {
  text: string;
  label: string;
}

export function CopyTextButton({ text, label }: CopyTextButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;

    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft"
    >
      {copied ? "Copied" : label}
    </button>
  );
}
