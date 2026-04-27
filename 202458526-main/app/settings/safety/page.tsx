import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { pageImages } from "@/lib/page-images";

export default function SettingsSafetyPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Safety"
        title="What BabyBrief will and will not do."
        description="BabyBrief helps with newborn operations: shared tracking, handoffs, night planning, invisible work, baby admin, and pediatrician prep. It does not diagnose, treat, dose medication, or make medical decisions."
        image={pageImages.safety}
      />
      <Card title="Emergency keyword routing">
        <p className="text-sm leading-7 text-ink/72">
          If a parent-entered note includes urgent phrases like “not breathing,” “blue lips,” “seizure,” or “not waking up,” BabyBrief only shows: “This may be urgent. Contact emergency services now.”
        </p>
      </Card>
      <MedicalSafetyNotice />
    </div>
  );
}
