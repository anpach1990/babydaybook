import { EmotionalMomentsExportBuilder } from "@/components/babybrief/emotional-moments-export-builder";
import { PageHero } from "@/components/babybrief/page-hero";
import { pageImages } from "@/lib/page-images";

export default function MomentsExportPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Baby journal export"
        title="Turn selected Emotional Moments into a keepsake timeline."
        description="Choose the moments, milestones, and attached photos you want to carry forward into a baby journal export."
        image={pageImages.momentsExport}
      />
      <EmotionalMomentsExportBuilder />
    </div>
  );
}
