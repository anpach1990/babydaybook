import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { CopyTextButton } from "@/components/ui/copy-text-button";
import { demoBaby, demoFamily, demoLogs } from "@/lib/babybrief/demo-data";
import { buildVisitPrepSummary } from "@/lib/babybrief/summaries";
import { pageImages } from "@/lib/page-images";

export default function ExportPage() {
  const summary = buildVisitPrepSummary(demoLogs, "the last 24 hours");
  const exportText = `${demoBaby.name} · ${demoFamily.pediatricianName}\n${summary.bullets.join("\n")}\n\nThis summary is based on parent-entered information and is intended to support conversations with a licensed healthcare professional. It is not medical advice.`;

  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Ask the pediatrician export"
        title="Export a clean summary for the visit or portal message."
        description="Shareable text now, PDF later. Everything stays based on parent-entered information only."
        image={pageImages.export}
      />
      <Card title="Export preview">
        <pre className="whitespace-pre-wrap rounded-[1.4rem] bg-linen/65 p-4 font-body text-sm leading-7 text-ink/80">{exportText}</pre>
        <div className="mt-5">
          <CopyTextButton text={exportText} label="Copy summary" />
        </div>
      </Card>
      <MedicalSafetyNotice />
    </div>
  );
}
