import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { UpgradePrompt } from "@/components/ui/upgrade-prompt";
import { demoLogs } from "@/lib/babybrief/demo-data";
import { generateWhileYouSleptRecap } from "@/lib/babybrief/summaries";
import { pageImages } from "@/lib/page-images";

export default function WhileYouSleptPage() {
  const recap = generateWhileYouSleptRecap(demoLogs, "2026-04-27T23:00:00.000Z", "2026-04-28T06:30:00.000Z");

  return (
    <div className="space-y-6 fade-in-up">
      <UpgradePrompt featureName="While You Slept recap" />
      <PageHero
        eyebrow="While you slept"
        title="Catch up on the overnight facts in under a minute."
        description="Feeds, diapers, sleep, notes, takeover requests, and temperature entries, all summarized without interpretation."
        image={pageImages.whileYouSlept}
      />
      <Card title={recap.title}>
        <ul className="space-y-3 text-sm leading-7 text-ink/72">
          {recap.bullets.map((bullet) => (
            <li key={bullet} className="rounded-[1.2rem] bg-linen/65 px-4 py-3">
              {bullet}
            </li>
          ))}
        </ul>
      </Card>
      <MedicalSafetyNotice compact />
    </div>
  );
}
