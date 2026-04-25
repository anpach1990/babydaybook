"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function DisclaimerAcknowledgment() {
  const [mounted, setMounted] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setAccepted(window.localStorage.getItem("babydaybook-disclaimer-accepted") === "true");
  }, []);

  function acceptDisclaimer() {
    window.localStorage.setItem("babydaybook-disclaimer-accepted", "true");
    setAccepted(true);
  }

  if (!mounted) return null;
  if (accepted) return null;

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-ink/20 px-4 pb-6 pt-20 sm:items-center sm:px-6">
      <div className="w-full max-w-lg rounded-soft border border-white/70 bg-paper p-6 shadow-card">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/46">Important note</p>
        <h2 className="mt-2 font-heading text-3xl leading-tight text-ink">Important note</h2>
        <p className="mt-4 text-sm leading-7 text-ink/78">
          Baby Daybook is a routine tracking and family organization app only. It does not provide medical, feeding,
          sleep, development, safety, diagnosis, or treatment advice. Information in the app is based on what you
          enter and is for organization only.
        </p>
        <p className="mt-4 text-sm leading-7 text-ink/78">
          For questions about your baby&apos;s health, feeding, sleep, development, or safety, contact your
          pediatrician or qualified healthcare provider.
        </p>
        <p className="mt-4 text-sm leading-7 text-ink/78">In an emergency, call emergency services immediately.</p>
        <Link
          href="/medical-disclaimer"
          className="mt-4 inline-flex text-sm font-semibold text-ink underline decoration-border underline-offset-4"
        >
          Read the full Medical Disclaimer
        </Link>
        <button
          type="button"
          onClick={acceptDisclaimer}
          className="mt-5 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-soft"
        >
          I understand
        </button>
      </div>
    </div>
  );
}
