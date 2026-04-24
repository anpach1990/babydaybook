import { addReminder, completeReminder } from "@/app/actions";
import { EmptyState, PageIntro, SectionTitle, Surface } from "@/components/ui";
import { getRemindersPageData } from "@/lib/data";

export default async function RemindersPage() {
  const { baby, reminders } = await getRemindersPageData();

  if (!baby) {
    return (
      <div className="space-y-6">
        <PageIntro
          eyebrow="Reminders"
          title="No baby profile yet"
          description="Create the baby profile first so reminders can be attached to it."
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Reminders"
        title="Keep the small things visible"
        description="Use reminders for checkups, vaccines, and the practical admin that is easy to lose in a tired week."
      />

      <Surface className="space-y-4">
        <SectionTitle title="Add reminder" description="A simple prompt for the next thing that matters." />
        <form action={addReminder} className="space-y-4">
          <label className="space-y-2">
            <span className="text-sm font-medium text-[var(--ink)]">Title</span>
            <input
              name="title"
              required
              placeholder="Book GP check"
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-[var(--ink)]">Type</span>
              <select
                name="type"
                defaultValue="custom"
                className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm capitalize"
              >
                <option value="vaccine">vaccine</option>
                <option value="checkup">checkup</option>
                <option value="custom">custom</option>
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-[var(--ink)]">Due date</span>
              <input
                type="datetime-local"
                name="dueDate"
                required
                className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
              />
            </label>
          </div>
          <label className="space-y-2">
            <span className="text-sm font-medium text-[var(--ink)]">Notes</span>
            <textarea
              name="notes"
              rows={3}
              placeholder="Optional detail"
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
            />
          </label>
          <button
            type="submit"
            className="inline-flex rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white"
          >
            Add reminder
          </button>
        </form>
      </Surface>

      <Surface className="space-y-4">
        <SectionTitle title="All reminders" description="Open and completed reminders in one place." />
        {reminders.length > 0 ? (
          <div className="space-y-3">
            {reminders.map(reminder => (
              <div
                key={reminder.id}
                className={`rounded-3xl border px-4 py-4 ${
                  reminder.completed
                    ? "border-transparent bg-white/45 text-[var(--muted)]"
                    : "border-[var(--line)] bg-white/70"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold capitalize text-[var(--ink)]">
                      {reminder.title}
                    </p>
                    <p className="text-sm text-[var(--muted)]">
                      {reminder.type} •{" "}
                      {new Intl.DateTimeFormat("en-GB", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                        hour: "numeric",
                        minute: "2-digit",
                      }).format(reminder.dueDate)}
                    </p>
                    {reminder.notes ? (
                      <p className="pt-1 text-sm leading-6 text-[var(--muted)]">{reminder.notes}</p>
                    ) : null}
                  </div>
                  {!reminder.completed ? (
                    <form action={completeReminder}>
                      <input type="hidden" name="reminderId" value={reminder.id} />
                      <button
                        type="submit"
                        className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-medium text-[var(--ink)]"
                      >
                        Complete
                      </button>
                    </form>
                  ) : (
                    <span className="rounded-full bg-[var(--panel-strong)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                      Done
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No reminders yet"
            detail="Add the first reminder above and it will appear here."
          />
        )}
      </Surface>
    </div>
  );
}
