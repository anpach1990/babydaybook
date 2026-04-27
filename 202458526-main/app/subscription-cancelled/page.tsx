import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { pageImages } from "@/lib/page-images";

export default function SubscriptionCancelledPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Checkout cancelled"
        title="No subscription was started."
        description="Your Free plan still includes basic logging, safety notices, emergency keyword routing, privacy settings, and export/delete controls."
        image={pageImages.pricing}
      />
      <Card title="You can try again anytime">
        <p className="text-sm leading-7 text-ink/72">
          If you want the Plus features later, you can restart checkout from Pricing or Billing. Nothing was charged.
        </p>
      </Card>
    </div>
  );
}
