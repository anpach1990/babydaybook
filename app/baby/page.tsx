import { format } from "date-fns";

import { PageIntro, SectionTitle, Surface } from "@/components/ui";
import { updateBabyProfile } from "@/app/actions";
import { formatBabyAge, getBabyPageData } from "@/lib/data";

export default async function BabyPage() {
  const baby = await getBabyPageData();

  if (!baby) {
    return (
      <div className="space-y-6">
        <PageIntro
          eyebrow="Baby"
          title="Baby profile"
          description="No profile was found in the database."
        />
      </div>
    );
  }

  const latestGrowth = baby.growth[0];

  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Baby"
        title={baby.name}
        description="Keep the basic profile tidy so the rest of the app can stay light and automatic."
      />

      <Surface className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-3xl bg-white/70 p-4">
            <p className="text-sm text-[var(--muted)]">Age</p>
            <p className="mt-2 text-lg font-semibold text-[var(--ink)]">
              {formatBabyAge(baby.dateOfBirth)}
            </p>
          </div>
          <div className="rounded-3xl bg-white/70 p-4">
            <p className="text-sm text-[var(--muted)]">Feeding</p>
            <p className="mt-2 text-lg font-semibold capitalize text-[var(--ink)]">
              {baby.feedingType}
            </p>
          </div>
          <div className="rounded-3xl bg-white/70 p-4">
            <p className="text-sm text-[var(--muted)]">Latest growth</p>
            <p className="mt-2 text-sm font-medium text-[var(--ink)]">
              {latestGrowth
                ? format(latestGrowth.date, "d MMM yyyy")
                : "No growth entry yet"}
            </p>
          </div>
        </div>
      </Surface>

      <Surface className="space-y-4">
        <SectionTitle
          title="Edit profile"
          description="Changes save through a server action and refresh the dashboard automatically."
        />
        <form action={updateBabyProfile} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-[var(--ink)]">Name</span>
              <input
                name="name"
                defaultValue={baby.name}
                required
                className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-[var(--ink)]">Date of birth</span>
              <input
                type="date"
                name="dateOfBirth"
                defaultValue={format(baby.dateOfBirth, "yyyy-MM-dd")}
                required
                className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm"
              />
            </label>
          </div>
          <label className="space-y-2">
            <span className="text-sm font-medium text-[var(--ink)]">Feeding type</span>
            <select
              name="feedingType"
              defaultValue={baby.feedingType}
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm capitalize"
            >
              <option value="breast">breast</option>
              <option value="bottle">bottle</option>
              <option value="mixed">mixed</option>
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-[var(--ink)]">Notes</span>
            <textarea
              name="notes"
              defaultValue={baby.notes ?? ""}
              rows={5}
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm leading-6"
              placeholder="Anything useful to remember about feeding, settling, or health."
            />
          </label>
          <button
            type="submit"
            className="inline-flex rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white"
          >
            Save profile
          </button>
        </form>
      </Surface>
    </div>
  );
}
