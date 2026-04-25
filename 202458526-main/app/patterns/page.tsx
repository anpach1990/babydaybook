import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getBabyDisplayName } from "@/lib/baby-name";
import { getBabyAgeLabel, getPatternSections } from "@/lib/recommendations";
import { getDisplayBabyProfile } from "@/lib/server/baby-profile";

export default async function PatternsPage() {
  const babyProfile = await getDisplayBabyProfile();
  const sections = getPatternSections(babyProfile.name);

  return (
    <div className="space-y-6 fade-in-up">
      <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
          <div className="space-y-4">
            <Badge label="Gentle patterns" tone="soft" />
            <SectionHeading
              title="Today’s rhythm"
              description={`Warm observations for ${getBabyDisplayName(babyProfile.name)}, age ${getBabyAgeLabel(
                babyProfile.birthDate
              )}. Written to feel reflective, not instructive.`}
            />
          </div>
        </div>

        <Card className="bg-gradient-to-br from-shell/95 via-paper to-rose/10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/46">At a glance</p>
          <p className="mt-3 text-base leading-7 text-ink/84">
            This page is here to help you remember the family rhythm: recent naps, recent feeds, diaper entries,
            parent-created reminders, and a keepsake view of the week.
          </p>
        </Card>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
        <Card title={sections.sleepRhythm.heading} subtitle="A soft read on today’s rest" className="lg:row-span-2">
          <p className="text-sm leading-7 text-ink/84">{sections.sleepRhythm.summary}</p>
          <div className="mt-4 space-y-2">
            {sections.sleepRhythm.notes.map((note) => (
              <p key={note} className="rounded-[1.25rem] bg-shell/68 px-4 py-3 text-sm leading-7 text-ink/80">
                {note}
              </p>
            ))}
          </div>
        </Card>

        <Card title={sections.feedingRhythm.heading} subtitle="How feeding has been flowing">
          <p className="text-sm leading-7 text-ink/84">{sections.feedingRhythm.summary}</p>
          <div className="mt-4 space-y-2">
            {sections.feedingRhythm.notes.map((note) => (
              <p key={note} className="rounded-[1.25rem] bg-shell/68 px-4 py-3 text-sm leading-7 text-ink/80">
                {note}
              </p>
            ))}
          </div>
        </Card>

        <Card title={sections.nappyRhythm.heading} subtitle="A light reassurance check">
          <p className="text-sm leading-7 text-ink/84">{sections.nappyRhythm.summary}</p>
          <div className="mt-4 space-y-2">
            {sections.nappyRhythm.notes.map((note) => (
              <p key={note} className="rounded-[1.25rem] bg-shell/68 px-4 py-3 text-sm leading-7 text-ink/80">
                {note}
              </p>
            ))}
          </div>
        </Card>

        <Card title={sections.reminders.heading} subtitle="The practical things sitting ahead">
          <p className="text-sm leading-7 text-ink/84">{sections.reminders.summary}</p>
          <div className="mt-4 space-y-2">
            {sections.reminders.notes.map((note) => (
              <p key={note} className="rounded-[1.25rem] bg-shell/68 px-4 py-3 text-sm leading-7 text-ink/80">
                {note}
              </p>
            ))}
          </div>
        </Card>
      </div>

      <Card title={sections.tomorrowSuggestion.heading} subtitle="A keepsake-style summary to hold onto">
        <p className="text-base leading-7 text-ink/86">{sections.tomorrowSuggestion.summary}</p>
        <div className="mt-4 space-y-2">
          {sections.tomorrowSuggestion.notes.map((note) => (
            <p key={note} className="rounded-[1.25rem] bg-rose/10 px-4 py-3 text-sm leading-7 text-ink/80">
              {note}
            </p>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link href="/track" className="inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft">
            Open quick log
          </Link>
          <Link
            href="/memories"
            className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
          >
            Open the Time Capsule
          </Link>
        </div>
      </Card>
    </div>
  );
}
