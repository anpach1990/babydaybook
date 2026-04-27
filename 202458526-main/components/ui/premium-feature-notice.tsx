"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/providers/auth-provider";
import { PLUS_FEATURE_PROMPT } from "@/lib/payments";
import { hasPlusAccess } from "@/lib/subscription";

const PREMIUM_NOTICE_KEY = "babybrief-plus-feature-clicked";

export function markPremiumFeatureInterest() {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(PREMIUM_NOTICE_KEY, "true");
}

export function PremiumFeatureNotice() {
  const [showNotice, setShowNotice] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const shouldShow = window.sessionStorage.getItem(PREMIUM_NOTICE_KEY) === "true";
    if (!shouldShow) return;
    setShowNotice(true);
    window.sessionStorage.removeItem(PREMIUM_NOTICE_KEY);
  }, []);

  if (!showNotice || (user?.subscription && hasPlusAccess(user.subscription))) return null;

  return (
    <div className="rounded-[1.35rem] border border-rose/20 bg-gradient-to-br from-paper via-shell/80 to-rose/10 px-4 py-4 text-sm leading-7 text-ink/78 shadow-soft">
      <p>{PLUS_FEATURE_PROMPT}</p>
      <div className="mt-4">
        <Link href="/upgrade" className="inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft">
          Start 3-day free trial
        </Link>
      </div>
    </div>
  );
}
