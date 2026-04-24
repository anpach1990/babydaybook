import { format } from "date-fns";

import {
  createFeedEvent,
  createGrowthEvent,
  createNappyEvent,
  createSleepEvent,
} from "@/app/actions";
import { EmptyState, PageIntro, SectionTitle, Surface } from "@/components/ui";
import { formatDateTimeLabel, getTrackPageData } from "@/lib/data";

const nowDateTime = format(new Date(), "yyyy-MM-dd'T'HH:mm");
const todayDate = format(new Date(), "yyyy-MM-dd");

export default async function TrackPage() {
  const { baby, recentLogs } = await getTrackPageData();

  if (!baby) {
    return (
      <div className="space-y-6">
        <PageIntro
          eyebrow="Track"
          title="Tracking starts with a baby profile"
          description="Add the profile first so feed, sleep, nappy, and growth entries have a place to live."
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Track"
        title={`Log ${baby.name}'s day`}
        description="Quick forms for the moments you want captured without building the whole app around data entry."
      />

      <div className="grid gap-4">
        <Surface className="space-y-4">
          <SectionTitle title="Feed" description="Bottle amount, side, or a short note." />
          <form action={createFeedEvent} className="grid gap-3">
            <input type="hidden" name="babyId" value={baby.id} />
            <input
              type="datetime-local"
              name="time"
              required
              defaultValue={nowDateTime}
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="number"
                name="amountMl"
                min="0"
                step="1"
                placeholder="Amount (ml)"
                className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
              />
              <input
                name="side"
                placeholder="Side or method"
                className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
              />
            </div>
            <textarea
              name="notes"
              rows={2}
              placeholder="Optional note"
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
            />
            <button type="submit" className="w-fit rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white">
              Add feed
            </button>
          </form>
        </Surface>

        <Surface className="space-y-4">
          <SectionTitle title="Sleep" description="Start and end times for a nap or overnight stretch." />
          <form action={createSleepEvent} className="grid gap-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="datetime-local"
                name="startTime"
                required
                defaultValue={nowDateTime}
                className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
              />
              <input
                type="datetime-local"
                name="endTime"
                className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
              />
            </div>
            <textarea
              name="notes"
              rows={2}
              placeholder="Optional note"
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
            />
            <button type="submit" className="w-fit rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white">
              Add sleep
            </button>
          </form>
        </Surface>

        <Surface className="space-y-4">
          <SectionTitle title="Nappy" description="A quick record of the last change." />
          <form action={createNappyEvent} className="grid gap-3">
            <input
              type="datetime-local"
              name="time"
              required
              defaultValue={nowDateTime}
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
            />
            <select
              name="type"
              defaultValue="wet"
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm capitalize"
            >
              <option value="wet">wet</option>
              <option value="dirty">dirty</option>
              <option value="mixed">mixed</option>
            </select>
            <textarea
              name="notes"
              rows={2}
              placeholder="Optional note"
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
            />
            <button type="submit" className="w-fit rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white">
              Add nappy
            </button>
          </form>
        </Surface>

        <Surface className="space-y-4">
          <SectionTitle title="Growth" description="Optional measurements when you have them." />
          <form action={createGrowthEvent} className="grid gap-3">
            <input
              type="date"
              name="date"
              required
              defaultValue={todayDate}
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
            />
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="number"
                name="weightKg"
                min="0"
                step="0.01"
                placeholder="Weight kg"
                className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
              />
              <input
                type="number"
                name="lengthCm"
                min="0"
                step="0.1"
                placeholder="Length cm"
                className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
              />
              <input
                type="number"
                name="headCm"
                min="0"
                step="0.1"
                placeholder="Head cm"
                className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
              />
            </div>
            <textarea
              name="notes"
              rows={2}
              placeholder="Optional note"
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
            />
            <button type="submit" className="w-fit rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white">
              Add growth
            </button>
          </form>
        </Surface>
      </div>

      <Surface className="space-y-4">
        <SectionTitle title="Recent logs" description="The latest entries across all tracking types." />
        {recentLogs.length > 0 ? (
          <div className="space-y-3">
            {recentLogs.map(item => (
              <div
                key={`${item.type}-${item.id}`}
                className="flex items-start justify-between gap-4 rounded-3xl border border-[var(--line)] bg-white/70 px-4 py-4"
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold capitalize text-[var(--ink)]">{item.title}</p>
                  <p className="text-sm leading-6 text-[var(--muted)]">{item.detail}</p>
                </div>
                <p className="shrink-0 text-xs font-medium text-[var(--muted)]">
                  {formatDateTimeLabel(item.time)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No logs yet"
            detail="Use the forms above and the latest entries will collect here."
          />
        )}
      </Surface>
    </div>
  );
}
