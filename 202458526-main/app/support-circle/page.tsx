import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { UpgradePrompt } from "@/components/ui/upgrade-prompt";
import { supportCircleMembers, supportTasks } from "@/lib/babybrief/demo-data";
import { buildSupportCirclePermissions } from "@/lib/babybrief/summaries";
import { pageImages } from "@/lib/page-images";

export default function SupportCirclePage() {
  return (
    <div className="space-y-6 fade-in-up">
      <UpgradePrompt featureName="Support Circle" />
      <PageHero
        eyebrow="Support circle"
        title="Ask for practical help without oversharing baby health logs."
        description="Meal drop-offs, laundry, dog walking, diaper runs, and quiet help windows stay separate from private baby observations unless the parent explicitly shares more."
        image={pageImages.supportCircle}
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card title="Trusted helpers">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            {supportCircleMembers.map((member) => (
              <li key={member.id} className="rounded-[1.2rem] bg-linen/65 px-4 py-3">
                {member.name} · {member.relationship} · {member.permissions.join(", ")}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Current support tasks">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            {supportTasks.map((task) => {
              const member = supportCircleMembers.find((supportMember) => supportMember.id === task.assignedToId);
              const permissions = member ? buildSupportCirclePermissions(member, task) : null;
              return (
                <li key={task.id} className="rounded-[1.2rem] bg-paper/80 px-4 py-3">
                  {task.title} · {task.status}
                  {permissions ? ` · can claim: ${permissions.canClaim ? "yes" : "no"}` : ""}
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </div>
  );
}
