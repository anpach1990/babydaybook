import { EmergencyKeywordBanner } from "@/components/babybrief/emergency-keyword-banner";
import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { CopyTextButton } from "@/components/ui/copy-text-button";
import { demoCaregivers, demoLogs, demoTakeoverRequests } from "@/lib/babybrief/demo-data";
import { generateHandoffSummary } from "@/lib/babybrief/summaries";
import { pageImages } from "@/lib/page-images";

export default function HandoffPage() {
  const handoff = generateHandoffSummary(demoLogs, demoCaregivers, "2026-04-27T22:00:00.000Z", demoTakeoverRequests);

  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Parent handoff"
        title="Leave the next caregiver with facts, not guesswork."
        description="BabyBrief turns the recent log into a factual handoff card so nobody has to rebuild the night from memory."
        image={pageImages.handoff}
      />
      <EmergencyKeywordBanner text={handoff.summary} />
      <Card title="Current handoff summary" subtitle="Only parent-entered facts and notes.">
        <pre className="whitespace-pre-wrap rounded-[1.4rem] bg-linen/65 p-4 font-body text-sm leading-7 text-ink/80">
          {handoff.summary}
        </pre>
        <div className="mt-5">
          <CopyTextButton text={handoff.summary} label="Copy handoff" />
        </div>
      </Card>
      <MedicalSafetyNotice compact />
    </div>
  );
}
