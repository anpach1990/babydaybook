import type {
  BabyLog,
  CaregiverMembership,
  CaregiverShift,
  HandoffSummaryResult,
  InvisibleWorkStatLine,
  InvisibleWorkTask,
  NightCarePlan,
  PatternSummary,
  PediatricianQuestion,
  SupportCircleMember,
  SupportTask,
  TakeoverRequest,
  WorkloadStatLine
} from "@/lib/babybrief/types";
import { detectEmergencyKeywords, EMERGENCY_BANNER_TEXT } from "@/lib/babybrief/safety";

function toDate(value: string) {
  return new Date(value);
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit"
  }).format(toDate(value));
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(toDate(value));
}

function byLoggedAtAsc<T extends { loggedAt?: string; startAt?: string }>(items: T[]) {
  return [...items].sort((a, b) => {
    const aValue = a.loggedAt ?? a.startAt ?? "";
    const bValue = b.loggedAt ?? b.startAt ?? "";
    return toDate(aValue).getTime() - toDate(bValue).getTime();
  });
}

function byStartAsc(shifts: CaregiverShift[]) {
  return [...shifts].sort((a, b) => toDate(a.startAt).getTime() - toDate(b.startAt).getTime());
}

function getCaregiverName(id: string, caregivers: CaregiverMembership[]) {
  return caregivers.find((caregiver) => caregiver.id === id)?.displayName ?? "Caregiver";
}

export function getCurrentShift(shifts: CaregiverShift[], nowIso: string) {
  const now = toDate(nowIso).getTime();
  return byStartAsc(shifts).find((shift) => {
    const start = toDate(shift.startAt).getTime();
    const end = toDate(shift.endAt).getTime();
    return now >= start && now <= end;
  }) ?? null;
}

export function getNextShift(shifts: CaregiverShift[], nowIso: string) {
  const now = toDate(nowIso).getTime();
  return byStartAsc(shifts).find((shift) => toDate(shift.startAt).getTime() > now) ?? null;
}

export function buildNightCarePlanDisplay(plan: NightCarePlan, caregivers: CaregiverMembership[]) {
  return {
    shiftSummary: plan.shiftTimes.map((shift) => `${shift.label}: ${formatTime(shift.startAt)}–${formatTime(shift.endAt)}`),
    firstShiftLabel: getCaregiverName(plan.firstShiftCaregiverId, caregivers),
    secondShiftLabel: getCaregiverName(plan.secondShiftCaregiverId, caregivers),
    soothingText: plan.soothingPreferences.join(" + ")
  };
}

export function generateHandoffSummary(
  logs: BabyLog[],
  caregivers: CaregiverMembership[],
  sinceIso: string,
  takeoverRequests: TakeoverRequest[] = []
): HandoffSummaryResult {
  const relevant = byLoggedAtAsc(logs).filter((log) => toDate(log.loggedAt).getTime() >= toDate(sinceIso).getTime());
  const feedTimes = relevant.filter((log) => log.type === "feeding").map((log) => formatTime(log.loggedAt));
  const lastDiaper = [...relevant].reverse().find((log) => log.type === "diaper");
  const sleepWindows = relevant
    .filter((log) => log.type === "sleep")
    .map((log) => `${formatTime(log.startAt)} to ${log.endAt ? formatTime(log.endAt) : "ongoing"}`);
  const soothingMethods = relevant
    .flatMap((log) => [log.note, log.presetLabel])
    .filter(Boolean)
    .filter((entry, index, all) => all.indexOf(entry) === index) as string[];
  const observations = relevant
    .filter((log) => log.type === "observation")
    .map((log) => (log.type === "observation" ? log.text : ""))
    .filter(Boolean);
  const noteLines = relevant.map((log) => log.note).filter(Boolean) as string[];
  const temperatures = relevant
    .filter((log): log is Extract<BabyLog, { type: "temperature" }> => log.type === "temperature")
    .map((log) => `${formatTime(log.loggedAt)} ${log.value}°${log.unit}`);
  const recentTakeover = takeoverRequests
    .filter((request) => toDate(request.requestedAt).getTime() >= toDate(sinceIso).getTime())
    .map((request) => request.summary);

  const bullets = [
    feedTimes.length ? `Fed at ${feedTimes.join(" and ")}` : "No feeds logged in this handoff window",
    lastDiaper && lastDiaper.type === "diaper"
      ? `Last diaper: ${lastDiaper.diaperKind} at ${formatTime(lastDiaper.loggedAt)}`
      : "No diaper logged in this handoff window",
    sleepWindows.length ? `Sleep: ${sleepWindows.join("; ")}` : "No sleep session logged in this handoff window",
    soothingMethods.length ? `Soothing that worked: ${soothingMethods.join(" + ")}` : "No soothing note logged",
    noteLines.length ? `Notes: ${noteLines.join("; ")}` : "No extra note logged",
    temperatures.length ? `Temperature logs: ${temperatures.join("; ")}` : "No temperature logs in this window",
    observations.length ? `Watch item: parent noted ${observations.join("; ")}` : "No watch item logged",
    recentTakeover.length ? `Takeover requests: ${recentTakeover.join("; ")}` : "No unresolved takeover request logged"
  ];

  return {
    summary: `Since ${formatTime(sinceIso)}:\n- ${bullets.join("\n- ")}`,
    bullets
  };
}

export function generateTakeoverRequest(
  logs: BabyLog[],
  caregivers: CaregiverMembership[],
  caregiverId: string,
  reasonTag: TakeoverRequest["reasonTag"],
  nowIso: string
) {
  const handoff = generateHandoffSummary(logs, caregivers, new Date(toDate(nowIso).getTime() - 2 * 60 * 60 * 1000).toISOString());
  const lastFeed = [...logs].reverse().find((log) => log.type === "feeding");
  const lastDiaper = [...logs].reverse().find((log) => log.type === "diaper");
  const reason = reasonTag ? `Reason: ${reasonTag}. ` : "";
  return `I need a break. Please take over when you can. ${reason}Last feed was ${
    lastFeed ? formatTime(lastFeed.loggedAt) : "not logged"
  }. Last diaper was ${lastDiaper ? formatTime(lastDiaper.loggedAt) : "not logged"}. ${handoff.bullets[4]}`;
}

export function generateWhileYouSleptRecap(logs: BabyLog[], startIso: string, endIso: string) {
  const start = toDate(startIso).getTime();
  const end = toDate(endIso).getTime();
  const relevant = byLoggedAtAsc(logs).filter((log) => {
    const time = toDate(log.loggedAt).getTime();
    return time >= start && time <= end;
  });

  const feedCount = relevant.filter((log) => log.type === "feeding").length;
  const diaperCount = relevant.filter((log) => log.type === "diaper").length;
  const sleepCount = relevant.filter((log) => log.type === "sleep").length;
  const notes = relevant.map((log) => log.note).filter(Boolean);
  const temperatures = relevant
    .filter((log) => log.type === "temperature")
    .map((log) => `${formatTime(log.loggedAt)}: ${log.value}°${log.unit}`);

  return {
    title: `While you slept: ${formatDateTime(startIso)} to ${formatDateTime(endIso)}`,
    bullets: [
      `${feedCount} feeds logged`,
      `${diaperCount} diapers logged`,
      `${sleepCount} sleep sessions logged`,
      temperatures.length ? `Temperature entries: ${temperatures.join("; ")}` : "No temperature entries logged",
      notes.length ? `Notes: ${notes.join("; ")}` : "No extra notes logged"
    ]
  };
}

export function calculateWorkloadStats(
  logs: BabyLog[],
  shifts: CaregiverShift[],
  takeoverRequests: TakeoverRequest[],
  caregivers: CaregiverMembership[],
  periodStartIso: string,
  periodEndIso: string
): WorkloadStatLine[] {
  const start = toDate(periodStartIso).getTime();
  const end = toDate(periodEndIso).getTime();

  return caregivers.map((caregiver) => {
    const ownLogs = logs.filter((log) => {
      const time = toDate(log.loggedAt).getTime();
      return log.caregiverId === caregiver.id && time >= start && time <= end;
    });
    const ownShifts = shifts.filter((shift) => shift.caregiverId === caregiver.id);
    const activeMinutes = ownShifts.reduce(
      (sum, shift) => sum + Math.max(0, (toDate(shift.endAt).getTime() - toDate(shift.startAt).getTime()) / 60000),
      0
    );
    return {
      caregiverId: caregiver.id,
      feedsLogged: ownLogs.filter((log) => log.type === "feeding").length,
      diapersLogged: ownLogs.filter((log) => log.type === "diaper").length,
      sleepSessionsHandled: ownLogs.filter((log) => log.type === "sleep").length,
      nightWakingsHandled: ownLogs.filter((log) => toDate(log.loggedAt).getHours() < 6).length,
      overnightActiveMinutes: Math.round(activeMinutes),
      takeoverRequestsHandled: takeoverRequests.filter((request) => request.caregiverId === caregiver.id).length,
      shiftsCompleted: ownShifts.length
    };
  });
}

export function calculateInvisibleWorkStats(tasks: InvisibleWorkTask[], caregivers: CaregiverMembership[]) {
  return caregivers.map<InvisibleWorkStatLine>((caregiver) => ({
    caregiverId: caregiver.id,
    completed: tasks.filter((task) => task.ownerId === caregiver.id && !!task.completedAt).length,
    open: tasks.filter((task) => task.ownerId === caregiver.id && !task.completedAt).length
  }));
}

export function buildNewbornPatternSummary(logs: BabyLog[]): PatternSummary {
  const sorted = byLoggedAtAsc(logs);
  const feedLogs = sorted.filter((log) => log.type === "feeding");
  const sleepLogs = sorted.filter((log) => log.type === "sleep");
  const diaperLogs = sorted.filter((log) => log.type === "diaper");
  const observationLogs = sorted.filter((log) => log.type === "observation");
  const feedGaps = feedLogs.slice(1).map((log, index) => (toDate(log.loggedAt).getTime() - toDate(feedLogs[index].loggedAt).getTime()) / 60000);
  const longestSleepStretch = Math.max(0, ...sleepLogs.map((log) => log.durationMin ?? 0));

  return {
    longestSleepStretchMinutes: longestSleepStretch,
    averageMinutesBetweenFeeds: feedGaps.length
      ? Math.round(feedGaps.reduce((sum, value) => sum + value, 0) / feedGaps.length)
      : 0,
    feedsPerDay: feedLogs.length,
    wetDiapersPerDay: diaperLogs.filter((log) => log.type === "diaper" && (log.diaperKind === "wet" || log.diaperKind === "both")).length,
    dirtyDiapersPerDay: diaperLogs.filter((log) => log.type === "diaper" && (log.diaperKind === "dirty" || log.diaperKind === "both")).length,
    commonFussyTimes: observationLogs.map((log) => formatTime(log.loggedAt)).slice(0, 3),
    soothingMethods: sorted
      .flatMap((log) => [log.note, log.presetLabel])
      .filter(Boolean)
      .filter((entry, index, all) => all.indexOf(entry) === index) as string[],
    commonWakingTimes: sleepLogs.map((log) => formatTime(log.startAt)).slice(0, 3),
    longestCalmStretchMinutes: longestSleepStretch,
    typicalOvernightRhythm: "Patterns from your logs show clustered care between late evening and early morning."
  };
}

export function buildPediatricianQuestions(observationLogs: BabyLog[]): PediatricianQuestion[] {
  return observationLogs
    .filter((log): log is Extract<BabyLog, { type: "observation" }> => log.type === "observation")
    .map((log) => ({
      id: `question-${log.id}`,
      text: `Should we discuss the ${log.text.toLowerCase()} we’ve noticed?`,
      sourceObservationIds: [log.id]
    }));
}

export function buildDoctorMessageDraft(
  pediatricianName: string,
  logs: BabyLog[],
  questions: PediatricianQuestion[],
  rangeLabel: string
) {
  const observationCount = logs.filter((log) => log.type === "observation").length;
  return `Hi ${pediatricianName}, we wanted to share a quick summary from ${rangeLabel}. We logged ${observationCount} observation notes and would like to ask: ${questions
    .map((question) => question.text)
    .join(" ")} This message is based on our parent-entered logs.`;
}

export function buildVisitPrepSummary(logs: BabyLog[], rangeLabel: string) {
  const feeds = logs.filter((log) => log.type === "feeding").length;
  const diapers = logs.filter((log) => log.type === "diaper").length;
  const sleeps = logs.filter((log) => log.type === "sleep").length;
  const temperatures = logs
    .filter((log) => log.type === "temperature")
    .map((log) => `${formatDateTime(log.loggedAt)}: ${log.value}°${log.unit}`);
  return {
    title: `Pediatrician prep for ${rangeLabel}`,
    bullets: [
      `Feeding count: ${feeds}`,
      `Diaper count: ${diapers}`,
      `Sleep sessions: ${sleeps}`,
      temperatures.length ? `Temperature timeline: ${temperatures.join("; ")}` : "No temperature entries in this range"
    ]
  };
}

export function buildSupportCirclePermissions(member: SupportCircleMember, task: SupportTask) {
  const canView = member.permissions.includes("view-tasks");
  const canClaim = member.permissions.includes("claim-tasks") && task.status === "open";
  const canViewHealth = member.permissions.includes("view-health-logs");
  return { canView, canClaim, canViewHealth };
}

export function maybeBuildEmergencyBanner(text: string) {
  return detectEmergencyKeywords(text) ? EMERGENCY_BANNER_TEXT : null;
}
