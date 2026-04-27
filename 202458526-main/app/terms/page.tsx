import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { pageImages } from "@/lib/page-images";

export default function TermsPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Terms of use"
        title="Important information about how BabyBrief should be used."
        description="BabyBrief is a couple-focused newborn operations system for shared care coordination, handoffs, baby admin, support requests, and pediatrician prep. It is not medical advice or a substitute for professional care."
        image={pageImages.safety}
      />
      <Card title="General purpose">
        <p className="text-sm leading-7 text-ink/72">
          BabyBrief provides baby care logging, couple coordination, handoff support, invisible-work organization, baby admin tracking, support-circle planning, and factual pediatrician-prep summaries based on parent-entered information.
        </p>
      </Card>
      <Card title="Not medical advice">
        <p className="text-sm leading-7 text-ink/72">
          BabyBrief is not medical advice, is not a medical device, and does not diagnose, treat, cure, or prevent any medical condition. It does not recommend medicines, doses, or treatment plans.
        </p>
      </Card>
      <Card title="No emergency use">
        <p className="text-sm leading-7 text-ink/72">
          BabyBrief should not be used in an emergency. If a situation may be urgent, contact emergency services immediately.
        </p>
      </Card>
      <Card title="Private beta pricing">
        <p className="text-sm leading-7 text-ink/72">
          BabyBrief currently offers free private beta access. Premium is planned at $5/month. Payments are not connected yet, and no subscription charge is collected until payment processing is implemented.
        </p>
      </Card>
      <Card title="Contact">
        <p className="text-sm leading-7 text-ink/72">
          Questions about these terms can be sent to <a className="font-semibold text-ink" href="mailto:support@babybrief.app">support@babybrief.app</a>.
        </p>
      </Card>
    </div>
  );
}
