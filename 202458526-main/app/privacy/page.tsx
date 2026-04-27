import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { pageImages } from "@/lib/page-images";

export default function PrivacyPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Privacy policy"
        title="Private baby data should stay private."
        description="BabyBrief is built to keep baby profiles, logs, photos, memories, letters, and care coordination details private to the account owner unless explicit sharing permissions are added later."
        image={pageImages.settings}
      />
      <Card title="What we collect">
        <p className="text-sm leading-7 text-ink/72">
          BabyBrief may collect baby profile details, logs, reminders, support tasks, documents, photos, night plans, caregiver notes, and usage information needed to run the app.
        </p>
      </Card>
      <Card title="Private by default">
        <p className="text-sm leading-7 text-ink/72">
          Baby profiles, photos, logs, memories, and letters are private user data. The app should not share this information with other users unless the account owner explicitly invites them through permission-based sharing.
        </p>
      </Card>
      <Card title="Support Circle and future sharing">
        <p className="text-sm leading-7 text-ink/72">
          Default sharing is minimal. Future partner and caregiver sharing will be permission-based, invitation-based, and revocable. Users are responsible for who they invite.
        </p>
      </Card>
      <Card title="No ad tracking">
        <p className="text-sm leading-7 text-ink/72">
          BabyBrief does not use advertising SDKs, does not sell or share baby health data, and avoids third-party tracking.
        </p>
      </Card>
      <Card title="Contact">
        <p className="text-sm leading-7 text-ink/72">
          Questions about privacy can be sent to <a className="font-semibold text-ink" href="mailto:support@babybrief.app">support@babybrief.app</a>.
        </p>
      </Card>
    </div>
  );
}

