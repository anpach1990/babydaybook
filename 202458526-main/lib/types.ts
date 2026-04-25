export type BabySex = "male" | "female" | "other";

export interface BabyProfile {
  id: string;
  name: string;
  birthDate: string;
  sex: BabySex;
  notes: string;
}

export interface FeedingLog {
  id: string;
  type: "breast" | "bottle" | "solid";
  amountMl?: number;
  side?: "left" | "right" | "both";
  durationMin?: number;
  timestamp: string;
  notes?: string;
}

export interface SleepLog {
  id: string;
  startAt: string;
  endAt: string;
  quality: "calm" | "restless" | "fussy";
  notes?: string;
}

export interface DiaperLog {
  id: string;
  kind: "wet" | "dirty" | "mixed";
  timestamp: string;
  notes?: string;
}

export interface GrowthEntry {
  id: string;
  date: string;
  weightKg: number;
  heightCm: number;
  headCm: number;
}

export interface Reminder {
  id: string;
  title: string;
  date: string;
  category: "vaccine" | "checkup" | "routine";
  done: boolean;
}

export type MemoryCategory =
  | "things-baby-loves"
  | "things-that-comfort-baby"
  | "funny-little-moments"
  | "favorite-sounds"
  | "favorite-people"
  | "favorite-places"
  | "sweet-patterns-this-week"
  | "new-little-discoveries"
  | "parent-memories";

export interface MemoryNote {
  id: string;
  category: MemoryCategory;
  text: string;
  createdAt: string;
}

export interface ParentNote {
  id: string;
  text: string;
  createdAt: string;
}

export interface DashboardSummary {
  feedsToday: number;
  sleepHoursToday: number;
  diapersToday: number;
  nextReminder: Reminder | null;
}

export type RecommendationConfidence = "low" | "medium" | "high";
export type RecommendationCategory = "feed" | "sleep" | "rhythm" | "reminder" | "health-note" | "steady";

export interface NextBestAction {
  title: string;
  confidence: RecommendationConfidence;
  reason: string;
  action: string;
  watchGently: string;
  category: RecommendationCategory;
  ctaHref: string;
  ctaLabel: string;
}

export interface RhythmSnapshot {
  ageDays: number;
  ageLabel: string;
  feedCountToday: number;
  totalSleepTodayHours: number;
  lastNapMinutes: number | null;
  minutesSinceLastFeed: number | null;
  minutesSinceLastSleepEnded: number | null;
  latestNappyKind: DiaperLog["kind"] | null;
  latestNappyAt: string | null;
  nextReminder: Reminder | null;
}
