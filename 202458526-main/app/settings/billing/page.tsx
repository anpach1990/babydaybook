"use client";

import Link from "next/link";
import { useAuth } from "@/components/providers/auth-provider";
import { PageHero } from "@/components/babybrief/page-hero";
import { BillingPortalButton, CheckoutButton, FreePlanBadge } from "@/components/billing/stripe-actions";
import { Card } from "@/components/ui/card";
import { getPlanLabel, getSubscriptionStatusLabel, hasPlusAccess } from "@/lib/subscription";
import { pageImages } from "@/lib/page-images";

export default function BillingPage() {
  const { user } = useAuth();
  const subscription = user?.subscription;
  const plusAccess = subscription ? hasPlusAccess(subscription) : false;

  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Billing"
        title="Manage your BabyBrief plan and billing status."
        description="See your current plan, trial end or renewal date, and open the Stripe Customer Portal when billing is connected."
        image={pageImages.pricing}
      />
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card title="Current plan">
          <div className="space-y-3 text-sm leading-7 text-ink/72">
            <p>Plan: <span className="font-semibold text-ink">{subscription ? getPlanLabel(subscription) : "Free"}</span></p>
            <p>Status: <span className="font-semibold text-ink">{subscription ? getSubscriptionStatusLabel(subscription) : "free"}</span></p>
            {subscription?.trialEndsAt ? <p>Trial end: {new Date(subscription.trialEndsAt).toLocaleDateString()}</p> : null}
            {subscription?.currentPeriodEndsAt ? <p>Renewal / access end: {new Date(subscription.currentPeriodEndsAt).toLocaleDateString()}</p> : null}
            <p>If billing is past due or unpaid, Free features remain available and Plus-only features lock again until billing is fixed.</p>
            <p>If a subscription is canceled, Plus access should remain until the current period end when Stripe reports it is still active.</p>
          </div>
        </Card>

        <Card title="Billing actions">
          <div className="space-y-4">
            {plusAccess ? (
              <BillingPortalButton />
            ) : (
              <>
                <CheckoutButton plan="PLUS_MONTHLY" label="Start monthly 3-day trial" />
                <CheckoutButton plan="PLUS_ANNUAL" label="Start annual 3-day trial" />
              </>
            )}
            {!plusAccess ? <FreePlanBadge /> : null}
            <p className="text-xs leading-6 text-ink/56">
              Cancellation and payment method updates will happen in the Stripe Customer Portal once billing is connected.
            </p>
          </div>
        </Card>
      </div>
      <Card title="Need plan details?">
        <Link href="/pricing" className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink">
          View pricing
        </Link>
      </Card>
    </div>
  );
}

