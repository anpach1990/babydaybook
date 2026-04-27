import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { CopyTextButton } from "@/components/ui/copy-text-button";
import { demoCaregivers, demoLogs } from "@/lib/babybrief/demo-data";
import { generateTakeoverRequest } from "@/lib/babybrief/summaries";
import { pageImages } from "@/lib/page-images";

const tags = ["exhausted", "overwhelmed", "need sleep", "need bathroom", "need to pump", "need food", "baby will not settle", "need emotional reset"] as const;

export default function TakeoverPage() {
  const summary = generateTakeoverRequest(demoLogs, demoCaregivers, "caregiver-jules", "need emotional reset", "2026-04-28T02:25:00.000Z");

  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Takeover request"
        title="Ask for relief without explaining the whole night again."
        description="Tap a reason, copy the factual summary, and let the other caregiver know what happened so far."
        image={pageImages.takeover}
      />
      <Card title="Reason tags" subtitle="Supportive, non-judgmental labels for the request.">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full border border-border bg-paper px-3 py-2 text-xs font-semibold text-ink/72">
              {tag}
            </span>
          ))}
        </div>
      </Card>
      <Card title="Current takeover message">
        <p className="rounded-[1.4rem] bg-linen/65 p-4 text-sm leading-7 text-ink/80">{summary}</p>
        <div className="mt-5">
          <CopyTextButton text={summary} label="Copy request" />
        </div>
      </Card>
      <MedicalSafetyNotice compact />
    </div>
  );
}

