import { PageIntro, Surface } from "@/components/ui";

const plans = [
  {
    name: "Free",
    price: "£0",
    note: "Routine tracking, reminders, and the core baby profile.",
  },
  {
    name: "Plus",
    price: "£5/month",
    note: "Coming soon",
  },
  {
    name: "Family",
    price: "£15/month",
    note: "Coming soon",
  },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Settings"
        title="Plan"
        description="A simple placeholder for future billing and household options."
      />

      <div className="grid gap-4">
        {plans.map(plan => (
          <Surface key={plan.name} className="space-y-2">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">{plan.name}</h2>
              <p className="text-base font-medium text-[var(--muted)]">{plan.price}</p>
            </div>
            <p className="text-sm leading-6 text-[var(--muted)]">{plan.note}</p>
          </Surface>
        ))}
      </div>
    </div>
  );
}
