import Link from "next/link";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { MonthlyPhotoAlbum } from "@/components/time-capsule/monthly-photo-album";
import { CopyTextButton } from "@/components/ui/copy-text-button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PremiumFeatureLink } from "@/components/ui/premium-feature-link";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  getBabyAgeLabel,
  getFamilyHandoff,
  getLittleThingsMemoryMap,
  getRoutineSnapshot,
  getRoutineTrackingNote,
  getTodayStory,
  getTodaySoFar,
  getWeeklyKeepsake
} from "@/lib/recommendations";
import { getBabyDisplayName } from "@/lib/baby-name";
import { pageImages } from "@/lib/page-images";
import { getDisplayBabyProfile } from "@/lib/server/baby-profile";

export default async function HomePage() {
  const babyProfile = await getDisplayBabyProfile();
  const babyName = babyProfile.name;
  const snapshot = getRoutineSnapshot();
  const today = getTodaySoFar();
  const story = getTodayStory(babyName);
  const memoryMap = getLittleThingsMemoryMap().slice(0, 6);
  const handoff = getFamilyHandoff(babyName);
  const keepsake = getWeeklyKeepsake(babyName);

  return (
    <div className="space-y-7 fade-in-up sm:space-y-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-paper/94 px-5 py-6 shadow-card sm:px-7 sm:py-8">
        <div className="absolute inset-y-0 right-0 hidden w-[45%] bg-gradient-to-l from-rose/10 via-peach/8 to-transparent lg:block" />
        <div className="absolute -left-16 top-0 h-44 w-44 rounded-full bg-peach/24 blur-3xl" />
        <div className="absolute -right-10 top-10 h-40 w-40 rounded-full bg-rose/16 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-20 w-40 rounded-full bg-shell/85 blur-2xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <Badge label="Baby Time Capsule" tone="soft" />
            <SectionHeading
              eyebrow="Private time capsule"
              title="Not just what you tracked. What you’ll want to remember."
              description="Baby Daybook helps you log care, capture tiny memories, and build a private time capsule of your baby’s first year."
            />

            <div className="space-y-3">
              <p className="text-sm leading-7 text-ink/68">
                Built for low-energy days and sweet family handoffs, with room for both routine and personality.
              </p>
              <p className="max-w-xl text-sm leading-7 text-ink/58">
                Track care. Capture personality. Remember the little things.
              </p>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <PagePhotoCard {...pageImages.home} priority className="w-full max-w-[19rem]" />
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <Card title="Routine Snapshot" subtitle="A quick private view of the day so far">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1.35rem] bg-gradient-to-br from-shell to-peach/18 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-ink/45">Last feed logged</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-ink">{snapshot.lastFeed}</p>
            </div>
            <div className="rounded-[1.35rem] bg-gradient-to-br from-shell to-rose/14 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-ink/45">Last nap logged</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-ink">{snapshot.lastNap}</p>
            </div>
            <div className="rounded-[1.35rem] bg-gradient-to-br from-shell to-sage/14 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-ink/45">Last diaper logged</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-ink">{snapshot.lastDiaper}</p>
            </div>
            <div className="rounded-[1.35rem] bg-gradient-to-br from-shell to-linen p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-ink/45">Upcoming reminders</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-ink">
                {snapshot.upcomingReminders[0] ?? "No reminders created yet"}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-ink/66">No recommendation is being made.</p>
        </Card>

        <Card title="Today’s Story" subtitle="A warm summary based only on what has been logged">
          <p className="text-base leading-7 text-ink/86">{story}</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-[1.2rem] bg-shell/70 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.16em] text-ink/45">Today’s entries</p>
              <p className="mt-2 text-2xl font-semibold text-ink">
                {today.feedsToday + today.napsToday + today.diapersToday}
              </p>
            </div>
            <div className="rounded-[1.2rem] bg-shell/70 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.16em] text-ink/45">Sweet notes</p>
              <p className="mt-2 text-2xl font-semibold text-ink">{today.memoryNotesToday + today.parentNotesToday}</p>
            </div>
          </div>
        </Card>
      </div>

      <Card
        title="Free tracker. Premium memories."
        subtitle="A simple overview of how Baby Daybook grows with your family"
        right={
          <Link
            href="/pricing"
            className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft"
          >
            View pricing
          </Link>
        }
      >
        <p className="text-sm leading-7 text-ink/78">
          Use Baby Daybook for simple daily tracking. Premium will unlock the private time capsule, monthly photos,
          letters, and yearbook features.
        </p>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.04fr_0.96fr]">
      <Card
        title="Baby Time Capsule"
        subtitle="A preview of the memory spaces waiting inside the first year"
        right={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/pricing"
              className="inline-flex rounded-full border border-border bg-shell/90 px-4 py-2.5 text-sm font-semibold text-ink shadow-soft"
            >
              View Premium pricing
            </Link>
            <Link
              href="/memories"
              className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft"
            >
              Open Time Capsule
            </Link>
          </div>
        }
      >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[
              { href: "/memories", title: "Voice memories" },
              { href: "/dictionary", title: "Baby’s Little Dictionary" },
              { href: "/traditions", title: "Tiny Traditions" },
              { href: "/letters", title: "Time Capsule Letters" },
              { href: "/monthly-photos", title: "Monthly Photos" },
              { href: "/yearbook", title: "Monthly Yearbook" }
            ].map((item) => (
              <PremiumFeatureLink
                key={item.title}
                href={item.href}
                className="rounded-[1.45rem] border border-border/70 bg-paper px-4 py-4 shadow-soft"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <Badge label="Premium" tone="outline" />
                </div>
                <p className="mt-2 text-sm leading-7 text-ink/72">A private keepsake space inside your baby&apos;s first-year story.</p>
              </PremiumFeatureLink>
            ))}
          </div>
        </Card>

        <Card title="This month’s photo memories" subtitle="A warm preview of your month-by-month album">
          <MonthlyPhotoAlbum compact previewMonth="Month 5" />
        </Card>
      </div>

      <Card
        title="Little Things Memory Map"
        subtitle="A private place for personality, comfort, and the lovely little details"
        right={
          <PremiumFeatureLink
            href="/memory-map"
            className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft"
          >
            Open Memory Map
          </PremiumFeatureLink>
        }
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {memoryMap.map((section) => (
            <div key={section.title} className="rounded-[1.45rem] border border-border/70 bg-paper px-4 py-4 shadow-soft">
              <p className="text-sm font-semibold text-ink">{section.title}</p>
              <p className="mt-2 text-sm leading-7 text-ink/72">{section.notes[0] ?? "Add a memory when something little feels worth keeping."}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
        <Card title="Family Handoff" subtitle="A warm summary for partner, nanny, grandparent, or caregiver">
          <p className="text-sm leading-7 text-ink/82">{handoff.summary}</p>
          <div className="mt-4 space-y-2">
            {handoff.lines.map((line) => (
              <p key={line} className="rounded-[1.25rem] bg-shell/68 px-4 py-3 text-sm leading-7 text-ink/80">
                {line}
              </p>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <CopyTextButton text={handoff.copyText} label="Copy handoff" />
          </div>
        </Card>

        <Card title="Weekly Keepsake" subtitle="A beautiful weekly memory summary">
          <p className="text-sm leading-7 text-ink/82">{keepsake.summary}</p>
          <p className="mt-4 rounded-[1.25rem] bg-rose/10 px-4 py-3 text-sm leading-7 text-ink/80">
            Favorite memory: {keepsake.favoriteMemory}
          </p>
          <p className="mt-3 rounded-[1.25rem] bg-shell/68 px-4 py-3 text-sm leading-7 text-ink/80">
            Parent note: {keepsake.parentNote}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <CopyTextButton text={keepsake.summary} label="Copy keepsake" />
            <span className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink/68">
              Save keepsake coming soon
            </span>
          </div>
        </Card>
      </div>

      <Card title="Quick log" subtitle="Fast ways to capture care, notes, and memories">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-7">
          <Link href="/feeding" className="rounded-[1.45rem] border border-border bg-paper px-4 py-4 text-sm font-semibold text-ink shadow-soft hover:bg-shell/60">
            Feed
          </Link>
          <Link href="/sleep" className="rounded-[1.45rem] border border-border bg-paper px-4 py-4 text-sm font-semibold text-ink shadow-soft hover:bg-shell/60">
            Nap
          </Link>
          <Link href="/diaper" className="rounded-[1.45rem] border border-border bg-paper px-4 py-4 text-sm font-semibold text-ink shadow-soft hover:bg-shell/60">
            Diaper
          </Link>
          <Link href="/track#parent-note" className="rounded-[1.45rem] border border-border bg-paper px-4 py-4 text-sm font-semibold text-ink shadow-soft hover:bg-shell/60">
            Note
          </Link>
          <Link href="/memory-map" className="rounded-[1.45rem] border border-border bg-paper px-4 py-4 text-sm font-semibold text-ink shadow-soft hover:bg-shell/60">
            Memory
          </Link>
          <Link href="/memories" className="rounded-[1.45rem] border border-border bg-paper px-4 py-4 text-sm font-semibold text-ink shadow-soft hover:bg-shell/60">
            Voice memory
          </Link>
          <Link href="/monthly-photos" className="rounded-[1.45rem] border border-border bg-paper px-4 py-4 text-sm font-semibold text-ink shadow-soft hover:bg-shell/60">
            Photo
          </Link>
        </div>
      </Card>

      <Card title="Legal note" subtitle="A simple boundary for what Baby Daybook is for">
        <p className="text-sm leading-7 text-ink/78">{getRoutineTrackingNote()}</p>
      </Card>
    </div>
  );
}
