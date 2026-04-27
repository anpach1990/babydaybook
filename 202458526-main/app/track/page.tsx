import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { PageHero } from "@/components/babybrief/page-hero";
import { FullTrackerBoard } from "@/components/babybrief/tracker-ui";
import { pageImages } from "@/lib/page-images";

export default function TrackPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Shared tracker"
        title="Track care in the next ten tired seconds."
        description="Fast buttons, factual notes, and demo-safe local storage while BabyBrief is in private beta."
        image={pageImages.log}
        cta={{ href: "/night", label: "Use night mode" }}
      />
      <MedicalSafetyNotice compact />
      <FullTrackerBoard />
    </div>
  );
}
