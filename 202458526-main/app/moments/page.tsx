import { EmotionalMomentsComposer } from "@/components/babybrief/emotional-moments-composer";
import { EmotionalMomentsFeed } from "@/components/babybrief/emotional-moments-feed";
import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { EMOTIONAL_MOMENT_PROMPTS } from "@/lib/babybrief/emotional-moments";
import { pageImages } from "@/lib/page-images";

export default function MomentsPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Emotional Moments"
        title="Save the tiny things you do not want to forget."
        description="Sweet moments, hard moments, partner appreciation, tiny wins, and private notes live here. This is for remembering, not for judging."
        image={pageImages.moments}
        cta={{ href: "/moments/new", label: "Save this moment" }}
        secondary={<ButtonLink href="/moments/timeline" variant="secondary">Open timeline</ButtonLink>}
      />

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <EmotionalMomentsComposer compact />
        <Card title="Prompt ideas" subtitle="Supportive, non-clinical prompts for low-energy days.">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            {EMOTIONAL_MOMENT_PROMPTS.map((prompt) => (
              <li key={prompt} className="rounded-[1.2rem] bg-shell/60 px-4 py-3">
                {prompt}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <EmotionalMomentsFeed />
    </div>
  );
}
