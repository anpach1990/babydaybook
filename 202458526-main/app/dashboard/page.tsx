import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { PageHero } from "@/components/babybrief/page-hero";
import { DashboardTrackerSection } from "@/components/babybrief/tracker-ui";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { CopyTextButton } from "@/components/ui/copy-text-button";
import { demoBaby, demoCaregivers, demoLogs, demoNightCarePlan, demoTakeoverRequests, quickPresets } from "@/lib/babybrief/demo-data";
import { buildNightCarePlanDisplay, generateHandoffSummary, generateWhileYouSleptRecap } from "@/lib/babybrief/summaries";
import { formatShortTime } from "@/lib/babybrief/selectors";
import { pageImages } from "@/lib/page-images";

export default function DashboardPage() {
  const handoff = generateHandoffSummary(demoLogs, demoCaregivers, "2026-04-27T22:00:00.000Z", demoTakeoverRequests);
  const recap = generateWhileYouSleptRecap(demoLogs, "2026-04-27T23:00:00.000Z", "2026-04-28T06:30:00.000Z");
  const nightPlan = buildNightCarePlanDisplay(demoNightCarePlan, demoCaregivers);

  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Shared dashboard"
        title={`BabyBrief for ${demoBaby.name}`}
        description="One factual place for both caregivers to see what happened, what is planned, and what needs to be handed off next."
        image={pageImages.dashboard}
        cta={{ href: "/night", label: "Open night mode" }}
        secondary={<ButtonLink href="/handoff" variant="secondary">Open handoff</ButtonLink>}
      />

      <DashboardTrackerSection />

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card title="Parent handoff card" subtitle="Designed for the next tired parent taking over.">
          <pre className="whitespace-pre-wrap rounded-[1.4rem] bg-linen/65 p-4 font-body text-sm leading-7 text-ink/80">
            {handoff.summary}
          </pre>
          <div className="mt-5">
            <CopyTextButton text={handoff.summary} label="Copy handoff" />
          </div>
        </Card>

        <Card title="While you slept recap" subtitle={recap.title}>
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            {recap.bullets.map((bullet) => (
              <li key={bullet} className="rounded-[1.2rem] bg-paper/70 px-4 py-3">
                {bullet}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <Card title="Current night plan">
          <div className="space-y-3 text-sm leading-7 text-ink/72">
            <p>
              <span className="font-semibold text-ink">On first shift:</span> {nightPlan.firstShiftLabel}
            </p>
            <p>
              <span className="font-semibold text-ink">On next shift:</span> {nightPlan.secondShiftLabel}
            </p>
            <p>
              <span className="font-semibold text-ink">Wake-up rule:</span> {demoNightCarePlan.wakeUpRules}
            </p>
            <p>
              <span className="font-semibold text-ink">Do not wake unless:</span> {demoNightCarePlan.doNotWakeUnless}
            </p>
          </div>
        </Card>

        <Card title="Recent watch items" subtitle="Only parent-entered observations.">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            {demoLogs
              .filter((log) => log.type === "observation")
              .map((log) => (
                <li key={log.id} className="rounded-[1.2rem] bg-linen/65 px-4 py-3">
                  <span className="font-semibold text-ink">{formatShortTime(log.loggedAt)}</span> — {log.text}
                </li>
              ))}
          </ul>
        </Card>

        <Card title="Quick note presets" subtitle="One-tap labels for the middle of the night.">
          <div className="flex flex-wrap gap-2">
            {quickPresets.map((preset) => (
              <span key={preset.id} className="rounded-full border border-border bg-paper px-3 py-2 text-xs font-semibold text-ink/72">
                {preset.label}
              </span>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card title="Takeover requests" subtitle="Supportive factual requests only.">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            {demoTakeoverRequests.map((request) => (
              <li key={request.id} className="rounded-[1.2rem] bg-rose/8 px-4 py-3">
                {request.summary}
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <ButtonLink href="/takeover" variant="secondary">
              Request takeover
            </ButtonLink>
          </div>
        </Card>

        <Card title="Jump to the right screen">
          <div className="grid gap-3 sm:grid-cols-2">
            <ButtonLink href="/track">Shared tracker</ButtonLink>
            <ButtonLink href="/shifts" variant="secondary">
              Shift schedule
            </ButtonLink>
            <ButtonLink href="/moments/new" variant="secondary">
              Record a moment
            </ButtonLink>
            <ButtonLink href="/visit-prep" variant="secondary">
              Pediatrician prep
            </ButtonLink>
            <ButtonLink href="/patterns" variant="secondary">
              Patterns and insights
            </ButtonLink>
            <ButtonLink href="/support-circle" variant="secondary">
              Support circle
            </ButtonLink>
          </div>
        </Card>
      </section>

      <MedicalSafetyNotice compact />
      <p className="text-xs leading-6 text-ink/56">
        BabyBrief summaries reflect parent-entered logs and logistics only. They are not medical conclusions.
      </p>
    </div>
  );
}
