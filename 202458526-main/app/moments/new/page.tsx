import { EmotionalMomentsComposer } from "@/components/babybrief/emotional-moments-composer";
import { PageHero } from "@/components/babybrief/page-hero";
import { pageImages } from "@/lib/page-images";

export default function NewMomentPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Record a moment"
        title="Save this moment before the day moves on."
        description="A private note, a shared family memory, a hard moment you got through, or a tiny win you want to remember later."
        image={pageImages.moments}
      />
      <EmotionalMomentsComposer redirectToMoments />
    </div>
  );
}

