import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { demoCaregivers, demoShifts } from "@/lib/babybrief/demo-data";
import { getCurrentShift, getNextShift } from "@/lib/babybrief/summaries";
import { pageImages } from "@/lib/page-images";

export default function ShiftsPage() {
  const currentShift = getCurrentShift(demoShifts, "2026-04-28T02:45:00.000Z");
  const nextShift = getNextShift(demoShifts, "2026-04-28T02:45:00.000Z");

  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Shift schedule"
        title="Know who is on duty and what the wake-up rules are."
        description="BabyBrief keeps shared night shifts practical and factual, with manual wake-up notes written by the family."
        image={pageImages.shifts}
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Current shift">
          <p className="text-sm leading-7 text-ink/72">
            {currentShift
              ? `${demoCaregivers.find((caregiver) => caregiver.id === currentShift.caregiverId)?.displayName} until ${new Date(currentShift.endAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`
              : "No current shift found."}
          </p>
          <p className="mt-3 text-sm leading-7 text-ink/62">{currentShift?.wakeMeOnlyIf}</p>
        </Card>
        <Card title="Next shift">
          <p className="text-sm leading-7 text-ink/72">
            {nextShift
              ? `${demoCaregivers.find((caregiver) => caregiver.id === nextShift.caregiverId)?.displayName} starts at ${new Date(nextShift.startAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`
              : "No next shift scheduled."}
          </p>
        </Card>
      </div>
      <Card title="Shift history">
        <ul className="space-y-3 text-sm leading-7 text-ink/72">
          {demoShifts.map((shift) => (
            <li key={shift.id} className="rounded-[1.2rem] bg-linen/65 px-4 py-3">
              {demoCaregivers.find((caregiver) => caregiver.id === shift.caregiverId)?.displayName}:{" "}
              {new Date(shift.startAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}–
              {new Date(shift.endAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

