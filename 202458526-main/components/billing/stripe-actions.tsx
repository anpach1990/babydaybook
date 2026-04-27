"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import {
  FREE_PLAN_BILLING_TEXT,
  getCheckoutBillingText,
  STRIPE_NOT_CONNECTED_MESSAGE
} from "@/lib/payments";
import { SubscriptionPlan } from "@/lib/subscription";

export function CheckoutButton({
  plan,
  label
}: {
  plan: Exclude<SubscriptionPlan, "FREE">;
  label: string;
}) {
  const { user } = useAuth();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, email: user?.email })
      });

      const payload = await response.json();
      if (!response.ok) {
        setMessage(payload.error || STRIPE_NOT_CONNECTED_MESSAGE);
        return;
      }

      if (payload.url) {
        window.location.href = payload.url;
        return;
      }

      setMessage(STRIPE_NOT_CONNECTED_MESSAGE);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <Button onClick={handleCheckout} className="w-full rounded-full" disabled={loading}>
        {loading ? "Opening checkout..." : label}
      </Button>
      <p className="text-xs leading-6 text-ink/56">{getCheckoutBillingText(plan)}</p>
      {message ? <p className="rounded-[1.2rem] bg-linen/65 px-4 py-3 text-sm leading-7 text-ink/72">{message}</p> : null}
    </div>
  );
}

export function BillingPortalButton() {
  const { user } = useAuth();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function openPortal() {
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/stripe/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId: user?.subscription?.stripeCustomerId })
      });
      const payload = await response.json();
      if (!response.ok) {
        setMessage(payload.error || STRIPE_NOT_CONNECTED_MESSAGE);
        return;
      }
      if (payload.url) {
        window.location.href = payload.url;
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <Button onClick={openPortal} className="w-full rounded-full" variant="secondary" disabled={loading}>
        {loading ? "Opening billing portal..." : "Manage billing in Stripe"}
      </Button>
      {message ? <p className="rounded-[1.2rem] bg-linen/65 px-4 py-3 text-sm leading-7 text-ink/72">{message}</p> : null}
    </div>
  );
}

export function FreePlanBadge() {
  return <p className="text-xs leading-6 text-ink/56">{FREE_PLAN_BILLING_TEXT}</p>;
}

export function SuccessPlanSync({ plan }: { plan: Exclude<SubscriptionPlan, "FREE"> }) {
  const { updateSubscription } = useAuth();
  const router = useRouter();
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    if (synced) return;
    const trialEndsAt = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();
    const currentPeriodEndsAt =
      plan === "PLUS_MONTHLY"
        ? new Date(Date.now() + 33 * 24 * 60 * 60 * 1000).toISOString()
        : new Date(Date.now() + 368 * 24 * 60 * 60 * 1000).toISOString();
    updateSubscription({
      subscriptionPlan: plan,
      subscriptionStatus: "trialing",
      trialEndsAt,
      currentPeriodEndsAt
    });
    setSynced(true);
    router.refresh();
  }, [plan, router, synced, updateSubscription]);

  return null;
}
