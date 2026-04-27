import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { UpgradePrompt } from "@/components/ui/upgrade-prompt";
import { demoCaregivers, invisibleWorkTasks } from "@/lib/babybrief/demo-data";
import { calculateInvisibleWorkStats } from "@/lib/babybrief/summaries";
import { pageImages } from "@/lib/page-images";

export default function InvisibleWorkPage() {
  const stats = calculateInvisibleWorkStats(invisibleWorkTasks, demoCaregivers);

  return (
    <div className="space-y-6 fade-in-up">
      <UpgradePrompt featureName="Invisible Work Dashboard" />
      <PageHero
        eyebrow="Invisible work"
        title="Make the admin load visible without turning it into a fight."
        description="Track the bottle washing, restocks, paperwork, and household baby tasks that quietly pile up."
        image={pageImages.invisibleWork}
      />
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card title="Current admin tasks">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            {invisibleWorkTasks.map((task) => (
              <li key={task.id} className="rounded-[1.2rem] bg-linen/65 px-4 py-3">
                {task.title} · {task.category}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Weekly distribution">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            {stats.map((stat) => (
              <li key={stat.caregiverId} className="rounded-[1.2rem] bg-paper/80 px-4 py-3">
                {demoCaregivers.find((caregiver) => caregiver.id === stat.caregiverId)?.displayName}: {stat.completed} complete / {stat.open} open
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
