import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { UpgradePrompt } from "@/components/ui/upgrade-prompt";
import { demoCaregivers, demoLogs, demoShifts, demoTakeoverRequests } from "@/lib/babybrief/demo-data";
import { calculateWorkloadStats } from "@/lib/babybrief/summaries";
import { pageImages } from "@/lib/page-images";

export default function WorkloadPage() {
  const stats = calculateWorkloadStats(
    demoLogs,
    demoShifts,
    demoTakeoverRequests,
    demoCaregivers,
    "2026-04-21T00:00:00.000Z",
    "2026-04-28T23:59:00.000Z"
  );

  return (
    <div className="space-y-6 fade-in-up">
      <UpgradePrompt featureName="Care Workload Dashboard" />
      <PageHero
        eyebrow="Care workload"
        title="See the weekly load without blame."
        description="Feeds, diapers, active night minutes, shifts, and takeover requests handled by caregiver."
        image={pageImages.workload}
      />
      <Card title="Weekly workload breakdown">
        <div className="grid gap-4 lg:grid-cols-2">
          {stats.map((stat) => (
            <div key={stat.caregiverId} className="rounded-[1.4rem] bg-linen/65 p-4 text-sm leading-7 text-ink/72">
              <p className="font-semibold text-ink">
                {demoCaregivers.find((caregiver) => caregiver.id === stat.caregiverId)?.displayName}
              </p>
              <p>Feeds logged: {stat.feedsLogged}</p>
              <p>Diapers logged: {stat.diapersLogged}</p>
              <p>Sleep sessions handled: {stat.sleepSessionsHandled}</p>
              <p>Night wakings handled: {stat.nightWakingsHandled}</p>
              <p>Overnight active minutes: {stat.overnightActiveMinutes}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
