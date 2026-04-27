import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { CopyTextButton } from "@/components/ui/copy-text-button";
import { UpgradePrompt } from "@/components/ui/upgrade-prompt";
import { demoDoctorDrafts, demoLogs, demoQuestions } from "@/lib/babybrief/demo-data";
import { buildDoctorMessageDraft } from "@/lib/babybrief/summaries";
import { pageImages } from "@/lib/page-images";

export default function DoctorMessagePage() {
  const draft = buildDoctorMessageDraft("Dr. Patel", demoLogs, demoQuestions, "the last 24 hours");

  return (
    <div className="space-y-6 fade-in-up">
      <UpgradePrompt featureName="Doctor Message Draft" />
      <PageHero
        eyebrow="Doctor message draft"
        title="Draft the message without turning it into medical advice."
        description="Select the relevant logs and BabyBrief will help you format a concise parent-entered summary for the pediatrician."
        image={pageImages.doctorMessage}
      />
      <Card title="Current draft">
        <p className="rounded-[1.4rem] bg-linen/65 p-4 text-sm leading-7 text-ink/80">{draft}</p>
        <div className="mt-5">
          <CopyTextButton text={draft} label="Copy draft" />
        </div>
      </Card>
      <Card title="Saved draft example">
        <p className="text-sm leading-7 text-ink/72">{demoDoctorDrafts[0]?.body}</p>
      </Card>
      <MedicalSafetyNotice />
    </div>
  );
}
