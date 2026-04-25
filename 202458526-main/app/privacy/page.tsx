import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function PrivacyPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <section className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="space-y-4">
          <Badge label="Privacy" tone="soft" />
          <SectionHeading
            title="Privacy Policy"
            description="A clear overview of what information Baby Daybook may collect and how it may be used."
          />
        </div>
      </section>

      <Card title="Information we may collect">
        <p className="text-sm leading-7 text-ink/80">
          Baby Daybook may collect information you choose to provide, including baby profile details, age, feeding
          logs, sleep logs, reminders, user notes, baby photos, memories, letters, and related usage information
          needed to support app functionality.
        </p>
      </Card>

      <Card title="Private baby data">
        <p className="text-sm leading-7 text-ink/80">
          Baby profiles, photos, logs, memories, letters, and family notes are private user data. Baby Daybook should
          not share this information with other users unless the account owner explicitly invites them through a
          permission-based sharing feature.
        </p>
      </Card>

      <Card title="Sensitive information notice">
        <p className="text-sm leading-7 text-ink/80">
          Information about a baby’s feeding, sleep, development, and caregiver notes may be sensitive. Please avoid
          storing anything you would not want kept in an app account or device backup.
        </p>
      </Card>

      <Card title="How information may be used">
        <p className="text-sm leading-7 text-ink/80">
          Information may be used to generate summaries, reminders, organizational views, usage improvements, and core
          app functionality. Baby Daybook may also use information to maintain service performance, security, and
          support.
        </p>
      </Card>

      <Card title="No sale of personal information">
        <p className="text-sm leading-7 text-ink/80">
          Baby Daybook does not sell personal information. Third-party services may be used for hosting, analytics,
          authentication, crash reporting, or app functionality when needed to operate the service.
        </p>
      </Card>

      <Card title="User choices">
        <p className="text-sm leading-7 text-ink/80">
          Depending on available product features, you may be able to update, delete, or export some of your
          information. You are responsible for reviewing and correcting information you enter into the app, and for who
          you explicitly invite if partner or caregiver sharing is introduced later.
        </p>
      </Card>

      <Card title="Sharing and permissions">
        <p className="text-sm leading-7 text-ink/80">
          Future partner or caregiver sharing, if added, will be permission-based and require explicit invitations and
          accepted access. Users are responsible for who they invite. Private baby data should never become public just
          because someone has a link.
        </p>
      </Card>

      <Card title="Security, retention, and children’s privacy">
        <p className="text-sm leading-7 text-ink/80">
          Baby Daybook uses reasonable measures to help protect information, but no system is completely secure.
          Information may be retained as needed for product functionality, legal obligations, and service operations.
          The app is intended for parents and caregivers, not for direct use by children.
        </p>
      </Card>

      <Card title="International users, updates, and contact">
        <p className="text-sm leading-7 text-ink/80">
          If you use the app from outside your home country, your information may be processed in other jurisdictions.
          This policy may change over time. For privacy questions, contact{" "}
          <a className="font-semibold text-ink" href="mailto:support@babydaybook.app">
            support@babydaybook.app
          </a>.
        </p>
      </Card>
    </div>
  );
}
