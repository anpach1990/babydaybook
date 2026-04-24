import { FeedingType, NappyType, ReminderType } from "@prisma/client";
import {
  addDays,
  differenceInCalendarDays,
  differenceInMinutes,
  endOfDay,
  format,
  formatDistanceToNowStrict,
  intervalToDuration,
  isAfter,
  isBefore,
  isSameDay,
  startOfDay,
} from "date-fns";

import { prisma } from "@/lib/prisma";

type DashboardCardValue = {
  label: string;
  detail: string;
};

export type DashboardData = {
  baby: {
    id: string;
    name: string;
    dateOfBirth: Date;
    feedingType: FeedingType;
    notes: string | null;
  } | null;
  ageLabel: string;
  lastFeed: DashboardCardValue;
  lastSleep: DashboardCardValue;
  lastNappy: DashboardCardValue;
  todayFeedCount: number;
  todaySleepTotal: string;
  nextFeed: string;
  nextNap: string;
  reminders: Array<{
    id: string;
    title: string;
    dueDate: Date;
    type: ReminderType;
    notes: string | null;
  }>;
};

export type RecentLogItem = {
  id: string;
  type: "feed" | "sleep" | "nappy" | "growth";
  title: string;
  detail: string;
  time: Date;
};

export async function getFirstBaby() {
  return prisma.baby.findFirst({
    orderBy: { createdAt: "asc" },
  });
}

export function formatBabyAge(dateOfBirth: Date) {
  const days = Math.max(differenceInCalendarDays(new Date(), dateOfBirth), 0);

  if (days < 14) {
    return `${days} day${days === 1 ? "" : "s"} old`;
  }

  if (days < 60) {
    const weeks = Math.floor(days / 7);
    const remDays = days % 7;
    return remDays > 0
      ? `${weeks}w ${remDays}d old`
      : `${weeks} week${weeks === 1 ? "" : "s"} old`;
  }

  const months = Math.floor(days / 30.44);
  const remWeeks = Math.floor((days - months * 30.44) / 7);
  if (months <= 0) {
    return `${days} days old`;
  }

  return remWeeks > 0
    ? `${months}m ${remWeeks}w old`
    : `${months} month${months === 1 ? "" : "s"} old`;
}

function formatClock(value: Date) {
  return format(value, "h:mm a");
}

function formatSleepDuration(start: Date, end?: Date | null) {
  const actualEnd = end ?? new Date();
  const minutes = Math.max(differenceInMinutes(actualEnd, start), 0);
  const hours = Math.floor(minutes / 60);
  const remMinutes = minutes % 60;

  if (hours > 0 && remMinutes > 0) {
    return `${hours}h ${remMinutes}m`;
  }

  if (hours > 0) {
    return `${hours}h`;
  }

  return `${remMinutes}m`;
}

export function formatDateTimeLabel(value: Date) {
  return isSameDay(value, new Date())
    ? `Today at ${format(value, "h:mm a")}`
    : format(value, "EEE d MMM, h:mm a");
}

export function formatRelativeTime(value: Date) {
  return formatDistanceToNowStrict(value, { addSuffix: true });
}

function getNextFeedSuggestion(lastFeedTime?: Date) {
  if (!lastFeedTime) {
    return "Add a feed to start suggestions";
  }

  const nextFeed = addDays(lastFeedTime, 0);
  nextFeed.setHours(lastFeedTime.getHours() + 3);
  return `Around ${formatClock(nextFeed)}`;
}

function getWakeWindow(dateOfBirth: Date) {
  const duration = intervalToDuration({
    start: dateOfBirth,
    end: new Date(),
  });
  const months = (duration.years ?? 0) * 12 + (duration.months ?? 0);

  if (months < 1) {
    return 60;
  }

  if (months < 3) {
    return 75;
  }

  if (months < 6) {
    return 105;
  }

  return 150;
}

function getNextNapSuggestion(dateOfBirth: Date, lastSleep?: { startTime: Date; endTime: Date | null }) {
  if (!lastSleep) {
    return "Add a sleep to start suggestions";
  }

  if (!lastSleep.endTime) {
    return "Sleeping now";
  }

  const nextNap = new Date(lastSleep.endTime);
  nextNap.setMinutes(nextNap.getMinutes() + getWakeWindow(dateOfBirth));
  return `Around ${formatClock(nextNap)}`;
}

function formatFeedCard(
  feed?: { time: Date; amountMl: number | null; side: string | null; notes: string | null } | null,
): DashboardCardValue {
  if (!feed) {
    return {
      label: "No feeds yet",
      detail: "Add the first feed on Track",
    };
  }

  const parts = [formatRelativeTime(feed.time)];
  if (feed.amountMl) {
    parts.push(`${feed.amountMl} ml`);
  }
  if (feed.side) {
    parts.push(feed.side);
  }

  return {
    label: parts.join(" • "),
    detail: formatDateTimeLabel(feed.time),
  };
}

function formatSleepCard(sleep?: { startTime: Date; endTime: Date | null } | null): DashboardCardValue {
  if (!sleep) {
    return {
      label: "No sleeps yet",
      detail: "Add the first sleep on Track",
    };
  }

  return {
    label: sleep.endTime
      ? `${formatSleepDuration(sleep.startTime, sleep.endTime)} nap`
      : `Started ${formatRelativeTime(sleep.startTime)}`,
    detail: sleep.endTime
      ? `${formatClock(sleep.startTime)} to ${formatClock(sleep.endTime)}`
      : `Since ${formatClock(sleep.startTime)}`,
  };
}

function formatNappyCard(nappy?: { time: Date; type: NappyType } | null): DashboardCardValue {
  if (!nappy) {
    return {
      label: "No nappies yet",
      detail: "Add the first change on Track",
    };
  }

  return {
    label: `${nappy.type} change`,
    detail: formatDateTimeLabel(nappy.time),
  };
}

export async function getDashboardData(): Promise<DashboardData> {
  const baby = await prisma.baby.findFirst({
    orderBy: { createdAt: "asc" },
    include: {
      feeds: {
        orderBy: { time: "desc" },
        take: 1,
      },
      sleeps: {
        orderBy: { startTime: "desc" },
        take: 1,
      },
      nappies: {
        orderBy: { time: "desc" },
        take: 1,
      },
      reminders: {
        where: {
          completed: false,
          dueDate: {
            gte: startOfDay(new Date()),
          },
        },
        orderBy: { dueDate: "asc" },
        take: 4,
      },
    },
  });

  if (!baby) {
    return {
      baby: null,
      ageLabel: "No baby profile",
      lastFeed: { label: "No data yet", detail: "Create a baby profile to begin" },
      lastSleep: { label: "No data yet", detail: "Create a baby profile to begin" },
      lastNappy: { label: "No data yet", detail: "Create a baby profile to begin" },
      todayFeedCount: 0,
      todaySleepTotal: "0m",
      nextFeed: "Create a baby profile to begin",
      nextNap: "Create a baby profile to begin",
      reminders: [],
    };
  }

  const todayStart = startOfDay(new Date());
  const todayEnd = endOfDay(new Date());

  const [todayFeedCount, todaySleeps] = await Promise.all([
    prisma.feedEvent.count({
      where: {
        babyId: baby.id,
        time: {
          gte: todayStart,
          lte: todayEnd,
        },
      },
    }),
    prisma.sleepEvent.findMany({
      where: {
        babyId: baby.id,
        startTime: {
          lte: todayEnd,
        },
        OR: [
          { endTime: null },
          { endTime: { gte: todayStart } },
        ],
      },
      orderBy: { startTime: "desc" },
    }),
  ]);

  const totalSleepMinutes = todaySleeps.reduce((sum, sleep) => {
    const start = isBefore(sleep.startTime, todayStart) ? todayStart : sleep.startTime;
    const end = sleep.endTime && isAfter(sleep.endTime, todayEnd) ? todayEnd : sleep.endTime ?? new Date();
    return sum + Math.max(differenceInMinutes(end, start), 0);
  }, 0);

  const totalHours = Math.floor(totalSleepMinutes / 60);
  const totalMinutesRemainder = totalSleepMinutes % 60;
  const todaySleepTotal =
    totalHours > 0 ? `${totalHours}h ${totalMinutesRemainder}m` : `${totalMinutesRemainder}m`;

  return {
    baby: {
      id: baby.id,
      name: baby.name,
      dateOfBirth: baby.dateOfBirth,
      feedingType: baby.feedingType,
      notes: baby.notes,
    },
    ageLabel: formatBabyAge(baby.dateOfBirth),
    lastFeed: formatFeedCard(baby.feeds[0]),
    lastSleep: formatSleepCard(baby.sleeps[0]),
    lastNappy: formatNappyCard(baby.nappies[0]),
    todayFeedCount,
    todaySleepTotal,
    nextFeed: getNextFeedSuggestion(baby.feeds[0]?.time),
    nextNap: getNextNapSuggestion(baby.dateOfBirth, baby.sleeps[0]),
    reminders: baby.reminders,
  };
}

export async function getBabyPageData() {
  return prisma.baby.findFirst({
    orderBy: { createdAt: "asc" },
    include: {
      growth: {
        orderBy: { date: "desc" },
        take: 1,
      },
    },
  });
}

export async function getTrackPageData() {
  const baby = await getFirstBaby();

  if (!baby) {
    return { baby: null, recentLogs: [] as RecentLogItem[] };
  }

  const [feeds, sleeps, nappies, growth] = await Promise.all([
    prisma.feedEvent.findMany({
      where: { babyId: baby.id },
      orderBy: { time: "desc" },
      take: 5,
    }),
    prisma.sleepEvent.findMany({
      where: { babyId: baby.id },
      orderBy: { startTime: "desc" },
      take: 5,
    }),
    prisma.nappyEvent.findMany({
      where: { babyId: baby.id },
      orderBy: { time: "desc" },
      take: 5,
    }),
    prisma.growthEvent.findMany({
      where: { babyId: baby.id },
      orderBy: { date: "desc" },
      take: 5,
    }),
  ]);

  const recentLogs = [
    ...feeds.map(
      (feed): RecentLogItem => ({
        id: feed.id,
        type: "feed",
        title: "Feed",
        detail: [feed.amountMl ? `${feed.amountMl} ml` : null, feed.side, feed.notes]
          .filter(Boolean)
          .join(" • ") || "Logged feed",
        time: feed.time,
      }),
    ),
    ...sleeps.map(
      (sleep): RecentLogItem => ({
        id: sleep.id,
        type: "sleep",
        title: "Sleep",
        detail: sleep.endTime
          ? `${formatSleepDuration(sleep.startTime, sleep.endTime)} • ${formatClock(sleep.startTime)} to ${formatClock(sleep.endTime)}`
          : `Started at ${formatClock(sleep.startTime)}`,
        time: sleep.endTime ?? sleep.startTime,
      }),
    ),
    ...nappies.map(
      (nappy): RecentLogItem => ({
        id: nappy.id,
        type: "nappy",
        title: "Nappy",
        detail: [nappy.type, nappy.notes].filter(Boolean).join(" • "),
        time: nappy.time,
      }),
    ),
    ...growth.map(
      (entry): RecentLogItem => ({
        id: entry.id,
        type: "growth",
        title: "Growth",
        detail: [
          entry.weightKg ? `${entry.weightKg} kg` : null,
          entry.lengthCm ? `${entry.lengthCm} cm` : null,
          entry.headCm ? `head ${entry.headCm} cm` : null,
        ]
          .filter(Boolean)
          .join(" • ") || "Growth entry",
        time: entry.date,
      }),
    ),
  ]
    .sort((a, b) => b.time.getTime() - a.time.getTime())
    .slice(0, 10);

  return { baby, recentLogs };
}

export async function getRemindersPageData() {
  const baby = await getFirstBaby();

  if (!baby) {
    return { baby: null, reminders: [] };
  }

  const reminders = await prisma.reminder.findMany({
    where: { babyId: baby.id },
    orderBy: [{ completed: "asc" }, { dueDate: "asc" }],
  });

  return { baby, reminders };
}

export function getMockAssistantReply(question: string) {
  const trimmed = question.trim();

  if (!trimmed) {
    return "Try a short question about feeding, naps, or the day ahead.";
  }

  return `A gentle next step: keep the next hour simple, follow your baby's cues, and look at the latest feed and sleep timings before changing the routine. If something feels off, note it in tracking so the pattern is easier to spot later.`;
}
