import type { BabyLog } from "@/lib/babybrief/types";

export function sortLogsNewestFirst(logs: BabyLog[]) {
  return [...logs].sort((a, b) => new Date(b.loggedAt).getTime() - new Date(a.loggedAt).getTime());
}

export function getLastLogOfType<T extends BabyLog["type"]>(logs: BabyLog[], type: T) {
  return sortLogsNewestFirst(logs).find((log) => log.type === type) as Extract<BabyLog, { type: T }> | undefined;
}

export function countLogsOfType(logs: BabyLog[], type: BabyLog["type"]) {
  return logs.filter((log) => log.type === type).length;
}

export function getSleepMinutes(logs: BabyLog[]) {
  return logs
    .filter((log): log is Extract<BabyLog, { type: "sleep" }> => log.type === "sleep")
    .reduce((sum, log) => sum + (log.durationMin ?? 0), 0);
}

export function formatShortTime(value?: string) {
  if (!value) return "Not logged";
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date(value));
}
