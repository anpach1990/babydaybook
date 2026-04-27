import { EmotionalMomentsFeed } from "@/components/babybrief/emotional-moments-feed";
import { PageHero } from "@/components/babybrief/page-hero";
import { pageImages } from "@/lib/page-images";

export default function MomentsTimelinePage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Moments timeline"
        title="A factual, heartfelt timeline of the newborn days."
        description="See sweet memories, hard moments, partner appreciation, and little wins in order, with private and shared visibility respected."
        image={pageImages.momentsTimeline}
      />
      <EmotionalMomentsFeed timeline />
    </div>
  );
}

