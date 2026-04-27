"use client";

import Link from "next/link";
import { useAuth } from "@/components/providers/auth-provider";
import { getPlanLabel, getSubscriptionStatusLabel, hasPlusAccess } from "@/lib/subscription";
import { getUpgradePromptMessage } from "@/lib/subscription";

export function UpgradePrompt({ featureName }: { featureName: string }) {
  const { user } = useAuth();
  const subscription = user?.subscription;

  if (subscription && hasPlusAccess(subscription)) return null;

  return (
    <div className="rounded-[1.5rem] border border-rose/20 bg-gradient-to-br from-paper via-shell/80 to-rose/10 px-4 py-4 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">Plus feature</p>
      <p className="mt-2 text-sm leading-7 text-ink/76">
        {featureName} is part of BabyBrief Plus. {getUpgradePromptMessage()}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/upgrade" className="inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft">
          Start 3-day free trial
        </Link>
        {subscription ? (
          <p className="rounded-full border border-border bg-paper px-4 py-2.5 text-xs font-semibold text-ink/70">
            Current plan: {getPlanLabel(subscription)} · {getSubscriptionStatusLabel(subscription)}
          </p>
        ) : null}
      </div>
    </div>
  );
}

