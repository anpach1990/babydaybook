import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { pageImages } from "@/lib/page-images";

export default function SettingsPrivacyPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Privacy"
        title="Private by default, explicit if sharing comes later."
        description="BabyBrief keeps baby data private to the account owner and treats family sharing as an invitation-based future feature, not a public link."
        image={pageImages.settings}
      />
      <Card title="Current privacy posture">
        <ul className="space-y-3 text-sm leading-7 text-ink/72">
          <li>Demo storage is local to this browser only.</li>
          <li>Cloud accounts are required before real private sync.</li>
          <li>Support Circle defaults to practical help tasks, not baby health logs.</li>
          <li>Future caregiver sharing must use explicit invitations and permissions.</li>
        </ul>
      </Card>
    </div>
  );
}
