import { OnboardingFlow } from "@/components/babybrief/onboarding-flow";
import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { demoBaby, demoFamily } from "@/lib/babybrief/demo-data";
import { pageImages } from "@/lib/page-images";

export default function OnboardingPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Getting started"
        title="Set up BabyBrief before the next long night."
        description="Create your family profile, add the baby basics, store pediatrician details, and invite the other caregiver so nobody is rebuilding the plan at 2 AM."
        image={pageImages.onboarding}
        priority
        cta={{ href: "/signup", label: "Create account" }}
        secondary={<ButtonLink href="/track" variant="secondary">Skip to tracking</ButtonLink>}
      />
      <OnboardingFlow />
      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Family account checklist">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            <li>Family name: {demoFamily.name}</li>
            <li>Baby: {demoBaby.name}</li>
            <li>Pediatrician contact added</li>
            <li>Emergency contacts added</li>
            <li>Insurance and admin notes ready</li>
          </ul>
        </Card>
        <Card title="Why parents use BabyBrief">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            <li>Reduce partner confusion during overnight handoffs</li>
            <li>Make invisible baby admin visible without blame</li>
            <li>Prepare cleaner summaries for the pediatrician</li>
            <li>Ask for help without resharing the whole night</li>
          </ul>
        </Card>
      </div>
      <MedicalSafetyNotice />
    </div>
  );
}
