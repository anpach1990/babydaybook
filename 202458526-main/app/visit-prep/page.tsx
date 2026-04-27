import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { UpgradePrompt } from "@/components/ui/upgrade-prompt";
import { demoLogs, demoQuestions } from "@/lib/babybrief/demo-data";
import { buildVisitPrepSummary } from "@/lib/babybrief/summaries";
import { pageImages } from "@/lib/page-images";

export default function VisitPrepPage() {
  const summary = buildVisitPrepSummary(demoLogs, "the last 24 hours");

  return (
    <div className="space-y-6 fade-in-up">
      <UpgradePrompt featureName="Pediatrician Visit Prep" />
      <PageHero
        eyebrow="Pediatrician prep"
        title="Walk into the visit with facts, not scattered memory."
        description="Use the last 24 hours, last 7 days, or a custom range to summarize feeds, diapers, sleep, temperatures, observations, and parent questions."
        image={pageImages.visitPrep}
      />
      <Card title={summary.title}>
        <ul className="space-y-3 text-sm leading-7 text-ink/72">
          {summary.bullets.map((bullet) => (
            <li key={bullet} className="rounded-[1.2rem] bg-linen/65 px-4 py-3">{bullet}</li>
          ))}
        </ul>
      </Card>
      <Card title="Question builder">
        <ul className="space-y-3 text-sm leading-7 text-ink/72">
          {demoQuestions.map((question) => (
            <li key={question.id} className="rounded-[1.2rem] bg-paper/80 px-4 py-3">{question.text}</li>
          ))}
        </ul>
      </Card>
      <MedicalSafetyNotice />
    </div>
  );
}
