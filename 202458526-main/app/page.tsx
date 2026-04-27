import { PageHero } from "@/components/babybrief/page-hero";
import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { StatPill } from "@/components/babybrief/stat-pill";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { demoBaby, demoCaregivers, demoLogs, demoNightCarePlan, demoTakeoverRequests } from "@/lib/babybrief/demo-data";
import { HOMEPAGE_ACTIONS_TITLE, HOMEPAGE_PRIMARY_ACTIONS } from "@/lib/babybrief/logging";
import { buildNightCarePlanDisplay, generateHandoffSummary } from "@/lib/babybrief/summaries";
import { countLogsOfType, formatShortTime, getLastLogOfType } from "@/lib/babybrief/selectors";
import { pageImages } from "@/lib/page-images";

export default function HomePage() {
  const lastFeed = getLastLogOfType(demoLogs, "feeding");
  const lastDiaper = getLastLogOfType(demoLogs, "diaper");
  const lastSleep = getLastLogOfType(demoLogs, "sleep");
  const handoff = generateHandoffSummary(demoLogs, demoCaregivers, "2026-04-27T22:00:00.000Z", demoTakeoverRequests);
  const plan = buildNightCarePlanDisplay(demoNightCarePlan, demoCaregivers);

  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="BabyBrief private beta"
        title="Track what happened. Share the night. Prep for the pediatrician."
        description="BabyBrief is a full couple-focused newborn operations system that helps first-time parents coordinate night care, hand off responsibilities, share invisible work, request relief, organize baby admin, ask for support, and prepare clear pediatrician conversations."
        image={pageImages.home}
        priority
        cta={{ href: "/track", label: "Track now" }}
        secondary={
          <>
            <ButtonLink href="/night" variant="secondary">
              Open night mode
            </ButtonLink>
            <ButtonLink href="/onboarding" variant="secondary">
              Start setup
            </ButtonLink>
          </>
        }
      />

      <Card title="Built for 3 AM, when nobody remembers the last feed." subtitle="The fastest way back to the one thing you need right now.">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {HOMEPAGE_PRIMARY_ACTIONS.map((action, index) => (
            <ButtonLink key={action.href} href={action.href} variant={index === 0 ? "primary" : "secondary"} className="min-h-[64px] rounded-[1.45rem] px-4 text-center text-sm">
              {action.label}
            </ButtonLink>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-4">
        <StatPill label="Feeds logged" value={countLogsOfType(demoLogs, "feeding")} />
        <StatPill label="Last feed" value={formatShortTime(lastFeed?.loggedAt)} />
        <StatPill label="Last diaper" value={formatShortTime(lastDiaper?.loggedAt)} />
        <StatPill label="Last sleep end" value={formatShortTime(lastSleep?.endAt)} />
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card
          title="Parent handoff card"
          subtitle="A calm factual summary for the next caregiver. No diagnosis. No recommendations."
        >
          <pre className="whitespace-pre-wrap rounded-[1.4rem] bg-linen/70 p-4 font-body text-sm leading-7 text-ink/80">
            {handoff.summary}
          </pre>
        </Card>

        <Card title="Tonight’s care plan" subtitle="Family logistics only, written by the parents.">
          <div className="space-y-4 text-sm leading-7 text-ink/72">
            <p>
              <span className="font-semibold text-ink">First shift:</span> {plan.firstShiftLabel}
            </p>
            <p>
              <span className="font-semibold text-ink">Second shift:</span> {plan.secondShiftLabel}
            </p>
            <ul className="space-y-2">
              {plan.shiftSummary.map((item) => (
                <li key={item} className="rounded-[1.2rem] bg-linen/65 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
            <p>
              <span className="font-semibold text-ink">Soothing preferences:</span> {plan.soothingText}
            </p>
          </div>
        </Card>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <Card title={HOMEPAGE_ACTIONS_TITLE}>
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            <li>Track a feed, diaper, sleep, or quick note without opening extra tools</li>
            <li>Hand off the night with facts instead of retelling everything from memory</li>
            <li>Ask for relief before the resentment and confusion build up</li>
            <li>Save one tiny memory before it disappears into the blur</li>
          </ul>
        </Card>
        <Card title="Hand off without explaining everything">
          <p className="text-sm leading-7 text-ink/72">
            BabyBrief keeps the factual care timeline ready for the next caregiver so the handoff can start with clarity, not reconstruction.
          </p>
        </Card>
        <Card title="Ask for relief before you hit your limit">
          <p className="text-sm leading-7 text-ink/72">
            Takeover requests give tired parents a calm way to say “I need a break” and send the recent facts with it.
          </p>
        </Card>
        <Card title="See what happened while you slept">
          <p className="text-sm leading-7 text-ink/72">
            Overnight feeds, diapers, sleep, notes, and temperature entries can roll into a clean recap when the other parent wakes up.
          </p>
        </Card>
        <Card title="Track the invisible work too">
          <p className="text-sm leading-7 text-ink/72">
            Bottles, laundry, restocks, paperwork, and the unseen admin load are all part of newborn care, and BabyBrief keeps them visible.
          </p>
        </Card>
        <Card title="Prep for the pediatrician in one tap">
          <p className="text-sm leading-7 text-ink/72">
            Summaries, drafted questions, and message starters stay grounded in parent-entered facts so visits feel more organized.
          </p>
        </Card>
        <Card title="Save the tiny moments you do not want to forget">
          <p className="text-sm leading-7 text-ink/72">
            Emotional Moments gives exhausted parents one place to keep the sweet, funny, hard, and meaningful pieces of the newborn stage.
          </p>
        </Card>
        <Card title="What BabyBrief is for">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            <li>Shared newborn care logging for two exhausted parents</li>
            <li>Night-care coordination, shift plans, and takeover requests</li>
            <li>Invisible work, baby admin, and support-circle organization</li>
            <li>Pediatrician-ready summaries, questions, and message drafts</li>
          </ul>
        </Card>
        <Card title="What BabyBrief will not do">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            <li>No diagnosis or treatment guidance</li>
            <li>No medication dosing or medicine suggestions</li>
            <li>No medical decision-making</li>
            <li>No reassurance that replaces urgent care</li>
          </ul>
        </Card>
        <Card title="Private beta">
          <p className="text-sm leading-7 text-ink/72">
            Start with the newborn operations core now. Coordination, handoffs, admin organization, and pediatrician-prep flows are live in private beta, and payments are not connected yet.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonLink href="/pricing">View pricing</ButtonLink>
            <ButtonLink href="/login" variant="secondary">
              Create account
            </ButtonLink>
          </div>
        </Card>
      </section>

      <Card title="Private by design">
        <ul className="grid gap-3 text-sm leading-7 text-ink/72 sm:grid-cols-2">
          <li className="rounded-[1.2rem] bg-linen/65 px-4 py-3">No ads</li>
          <li className="rounded-[1.2rem] bg-linen/65 px-4 py-3">No selling baby data</li>
          <li className="rounded-[1.2rem] bg-linen/65 px-4 py-3">No medical advice</li>
          <li className="rounded-[1.2rem] bg-linen/65 px-4 py-3">You control exports and deletion</li>
        </ul>
      </Card>

      <MedicalSafetyNotice />

      <Card title={`${demoBaby.name}'s dashboard`} subtitle="The private beta opens straight into the shared care view after setup.">
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/track">Track care</ButtonLink>
          <ButtonLink href="/night" variant="secondary">
            Open night mode
          </ButtonLink>
          <ButtonLink href="/visit-prep" variant="secondary">
            Visit prep
          </ButtonLink>
        </div>
      </Card>
    </div>
  );
}
