import { PageHero } from "@/components/babybrief/page-hero";
import { CheckoutButton, FreePlanBadge } from "@/components/billing/stripe-actions";
import { Card } from "@/components/ui/card";
import { pageImages } from "@/lib/page-images";

export default function UpgradePage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Upgrade"
        title="Unlock the full BabyBrief newborn operations system."
        description="Start with a 3-day free trial, then keep the workflows that reduce partner confusion, support handoffs, and organize the invisible load."
        image={pageImages.pricing}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Free" subtitle="$0 forever">
          <p className="text-sm leading-7 text-ink/72">
            For basic baby tracking, basic handoff support, safety notices, emergency keyword routing, privacy settings, and export/delete controls.
          </p>
          <div className="mt-5">
            <FreePlanBadge />
          </div>
        </Card>
        <Card title="Plus Monthly" subtitle="$5.99/month after trial">
          <p className="text-sm leading-7 text-ink/72">
            Includes Night Care Plan, While You Slept, Takeover Request history, pediatrician prep, Baby Admin Vault, Support Circle, and Partner Check-In.
          </p>
          <div className="mt-5">
            <CheckoutButton plan="PLUS_MONTHLY" label="Start monthly trial" />
          </div>
        </Card>
        <Card title="Plus Annual" subtitle="$49/year after trial">
          <p className="text-sm leading-7 text-ink/72">
            Best value for the newborn stage, with everything in Plus Monthly.
          </p>
          <div className="mt-5">
            <CheckoutButton plan="PLUS_ANNUAL" label="Start annual trial" />
          </div>
        </Card>
      </div>
    </div>
  );
}

