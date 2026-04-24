import Link from "next/link";
import { BellRing, Clock3, Droplets, MoonStar, Sparkles, Utensils } from "lucide-react";

import { EmptyState, PageIntro, SectionTitle, Surface } from "@/components/ui";
import { getDashboardData } from "@/lib/data";

function MetricCard({
  icon,
  label,
  value,
  detail,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  detail: string;
}) {
  return (
    <Surface className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[var(--muted)]">{label}</span>
        <span className="rounded-full bg-white/80 p-2 text-[var(--ink)]">{icon}</span>
      </div>
      <div className="space-y-1">
        <p className="text-2xl font-semibold tracking-tight text-[var(--ink)]">{value}</p>
        <p className="text-sm leading-6 text-[var(--muted)]">{detail}</p>
      </div>
    </Surface>
  );
}

export default async function HomePage() {
  const data = await getDashboardData();

  if (!data.baby) {
    return (
      <div className="space-y-6">
        <PageIntro
          eyebrow="TinyRoutine"
          title="A calm place to start the day"
          description="Create the first baby profile and the dashboard will begin collecting feeds, naps, reminders, and the shape of the day."
        />
        <Surface className="space-y-5">
          <EmptyState
            title="No baby profile yet"
            detail="Open the Baby page to add a name, date of birth, feeding style, and any notes you want close at hand."
          />
          <Link
            href="/baby"
            className="inline-flex rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white"
          >
            Set up baby profile
          </Link>
        </Surface>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Today"
        title={`${data.baby.name}'s day at a glance`}
        description="A soft summary of the latest routine, with enough detail to keep the next hour feeling manageable."
      />

      <Surface className="space-y-5 overflow-hidden bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(245,236,220,0.9))]">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[var(--muted)]">Baby age</p>
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--ink)]">{data.ageLabel}</h2>
            <p className="text-sm leading-6 text-[var(--muted)]">
              Feeding: <span className="text-[var(--ink)]">{data.baby.feedingType}</span>
            </p>
          </div>
          <div className="rounded-[26px] bg-white/80 px-4 py-3 text-right shadow-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Quiet cues</p>
            <p className="mt-2 text-sm font-medium text-[var(--ink)]">Next feed {data.nextFeed}</p>
            <p className="mt-1 text-sm font-medium text-[var(--ink)]">Next nap {data.nextNap}</p>
          </div>
        </div>
      </Surface>

      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          icon={<Utensils className="h-4 w-4" />}
          label="Last feed"
          value={data.lastFeed.label}
          detail={data.lastFeed.detail}
        />
        <MetricCard
          icon={<MoonStar className="h-4 w-4" />}
          label="Last sleep"
          value={data.lastSleep.label}
          detail={data.lastSleep.detail}
        />
        <MetricCard
          icon={<Droplets className="h-4 w-4" />}
          label="Last nappy"
          value={data.lastNappy.label}
          detail={data.lastNappy.detail}
        />
        <MetricCard
          icon={<Clock3 className="h-4 w-4" />}
          label="Today so far"
          value={`${data.todayFeedCount} feeds`}
          detail={`${data.todaySleepTotal} asleep today`}
        />
      </div>

      <Surface className="space-y-4">
        <SectionTitle
          title="Upcoming reminders"
          description="The next small tasks worth keeping in view."
        />
        {data.reminders.length > 0 ? (
          <div className="space-y-3">
            {data.reminders.map(reminder => (
              <div
                key={reminder.id}
                className="flex items-start gap-3 rounded-3xl border border-[var(--line)] bg-white/70 px-4 py-4"
              >
                <div className="mt-1 rounded-full bg-[var(--panel-strong)] p-2 text-[var(--ink)]">
                  <BellRing className="h-4 w-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[var(--ink)]">{reminder.title}</p>
                  <p className="text-sm text-[var(--muted)]">
                    {reminder.type} • {new Intl.DateTimeFormat("en-GB", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                      hour: "numeric",
                      minute: "2-digit",
                    }).format(reminder.dueDate)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nothing urgent coming up"
            detail="Add a reminder when you want a gentle nudge for checkups, vaccines, or the next small admin task."
          />
        )}
      </Surface>

      <Surface className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-medium text-[var(--muted)]">Need a quick second opinion?</p>
          <p className="text-sm leading-6 text-[var(--muted)]">
            Ask the assistant for a quiet, practical nudge.
          </p>
        </div>
        <Link
          href="/assistant"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white"
        >
          <Sparkles className="h-4 w-4" />
          Open assistant
        </Link>
      </Surface>
    </div>
  );
}
