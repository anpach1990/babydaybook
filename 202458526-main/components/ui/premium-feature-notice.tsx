"use client";

import { useEffect, useState } from "react";
import { PREMIUM_PLANNED_MESSAGE } from "@/lib/payments";

const PREMIUM_NOTICE_KEY = "babydaybook-premium-feature-clicked";

export function markPremiumFeatureInterest() {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(PREMIUM_NOTICE_KEY, "true");
}

export function PremiumFeatureNotice() {
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    const shouldShow = window.sessionStorage.getItem(PREMIUM_NOTICE_KEY) === "true";
    if (!shouldShow) return;
    setShowNotice(true);
    window.sessionStorage.removeItem(PREMIUM_NOTICE_KEY);
  }, []);

  if (!showNotice) return null;

  return (
    <div className="rounded-[1.35rem] border border-rose/20 bg-gradient-to-br from-paper via-shell/80 to-rose/10 px-4 py-4 text-sm leading-7 text-ink/78 shadow-soft">
      {PREMIUM_PLANNED_MESSAGE}
    </div>
  );
}
