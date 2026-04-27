import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { UpgradePrompt } from "@/components/ui/upgrade-prompt";
import { partnerCheckIns } from "@/lib/babybrief/demo-data";
import { pageImages } from "@/lib/page-images";

export default function PartnerCheckInPage() {
  const latest = partnerCheckIns[0];

  return (
    <div className="space-y-6 fade-in-up">
      <UpgradePrompt featureName="Partner Check-In" />
      <PageHero
        eyebrow="Partner check-in"
        title="A calm practical check-in for the adults doing the care."
        description="Sleep blocks, relief needs, appreciation, and what should change tonight, without therapy language or clinical analysis."
        image={pageImages.partnerCheckIn}
      />
      <Card title="Latest check-in">
        <ul className="space-y-3 text-sm leading-7 text-ink/72">
          <li>Did you get a sleep block? {latest.sleepBlock}</li>
          <li>Do you need relief? {latest.needRelief}</li>
          <li>What would help tomorrow? {latest.tomorrowHelp}</li>
          <li>What felt unfair today? {latest.unfairNote}</li>
          <li>Appreciation: {latest.appreciation}</li>
          <li>What should we change tonight? {latest.tonightChange}</li>
        </ul>
      </Card>
    </div>
  );
}
