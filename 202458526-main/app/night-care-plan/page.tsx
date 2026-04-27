import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { UpgradePrompt } from "@/components/ui/upgrade-prompt";
import { demoNightCarePlan } from "@/lib/babybrief/demo-data";
import { pageImages } from "@/lib/page-images";

export default function NightCarePlanPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <UpgradePrompt featureName="Night Care Plan" />
      <PageHero
        eyebrow="Night care plan"
        title="Agree on the night before anyone is already overwhelmed."
        description="Set shifts, soothing preferences, bottle notes, parent-written wake-up rules, and morning recovery notes."
        image={pageImages.nightCarePlan}
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Wake-up rules">
          <p className="text-sm leading-7 text-ink/72">{demoNightCarePlan.wakeUpRules}</p>
          <p className="mt-3 text-sm leading-7 text-ink/62">Do not wake unless: {demoNightCarePlan.doNotWakeUnless}</p>
        </Card>
        <Card title="Notes for tonight">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            <li>Bottle notes: {demoNightCarePlan.bottleNotes}</li>
            <li>Pumping notes: {demoNightCarePlan.pumpingNotes}</li>
            <li>Recovery notes: {demoNightCarePlan.morningRecoveryNotes}</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
