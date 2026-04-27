"use client";

import { useSearchParams } from "next/navigation";
import { PageHero } from "@/components/babybrief/page-hero";
import { SuccessPlanSync } from "@/components/billing/stripe-actions";
import { Card } from "@/components/ui/card";
import { pageImages } from "@/lib/page-images";

export default function SubscriptionSuccessPage() {
  const params = useSearchParams();
  const plan = params.get("plan") === "PLUS_ANNUAL" ? "PLUS_ANNUAL" : "PLUS_MONTHLY";

  return (
    <div className="space-y-6 fade-in-up">
      <SuccessPlanSync plan={plan} />
      <PageHero
        eyebrow="Subscription success"
        title="Your BabyBrief Plus trial has started."
        description="You now have Plus access in this private beta demo account. When real Stripe webhooks are connected, this page will reflect the server-confirmed subscription state."
        image={pageImages.pricing}
      />
      <Card title="What happens next">
        <ul className="space-y-3 text-sm leading-7 text-ink/72">
          <li>Your 3-day free trial has been recorded in local beta state for preview purposes.</li>
          <li>After launch billing is live, Stripe webhooks will become the source of truth.</li>
          <li>You can return to Billing to see status, renewal timing, and portal access.</li>
        </ul>
      </Card>
    </div>
  );
}

