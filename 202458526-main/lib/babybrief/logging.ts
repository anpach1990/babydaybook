import { demoBaby, demoFamily } from "@/lib/babybrief/demo-data";
import { createEmotionalMoment, type CreateEmotionalMomentInput } from "@/lib/babybrief/emotional-moments";
import { detectEmergencyKeywords, EMERGENCY_BANNER_TEXT } from "@/lib/babybrief/safety";
import type {
  BabyLog,
  BottleLog,
  DiaperLog,
  EmotionalMoment,
  FeedingLog,
  MedicationLog,
  ObservationLog,
  PumpingLog,
  SleepLog,
  TemperatureLog
} from "@/lib/babybrief/types";

export const DASHBOARD_QUICK_LOG_ACTIONS = [
  "Start feed",
  "End feed",
  "Add diaper",
  "Start sleep",
  "End sleep",
  "Add temperature",
  "Add note",
  "Add pumping",
  "Add bottle",
  "Record emotional moment"
] as const;

export const HOMEPAGE_PRIMARY_ACTIONS = [
  { label: "Track a feed", href: "/track?type=feeding" },
  { label: "Add diaper", href: "/track?type=diaper" },
  { label: "I need a break", href: "/takeover" },
  { label: "Record a moment", href: "/moments/new" }
] as const;
export const HOMEPAGE_ACTIONS_TITLE = "What can I do right now?";

export const NIGHT_QUICK_LOG_ACTIONS = [
  "Start feed",
  "Diaper",
  "Start sleep",
  "Temperature",
  "Note",
  "I need a break",
  "Record a moment"
] as const;

export const TRACKER_SECTION_TITLES = [
  "Feeding tracker",
  "Diaper tracker",
  "Sleep tracker",
  "Temperature tracker",
  "Observation and note tracker",
  "Medication and vitamin log",
  "Pumping tracker",
  "Bottle tracker",
  "Emotional Moments"
] as const;

export const QUICK_TRACK_TITLE = "Quick track";
export const RECENT_CARE_ENTRIES_TITLE = "Recent care entries";
export const NIGHT_CARD_TITLES = ["One-tap handoff", "While You Slept"] as const;

export type TrackerPanelType =
  | "feeding"
  | "diaper"
  | "sleep"
  | "temperature"
  | "observation"
  | "medication"
  | "pumping"
  | "bottle"
  | "moment";

export const TRACKER_PANEL_OPTIONS: Array<{ id: TrackerPanelType; label: string; shortLabel: string; sectionTitle: string }> = [
  { id: "feeding", label: "Track a feed", shortLabel: "Feed", sectionTitle: "Feeding tracker" },
  { id: "diaper", label: "Add diaper", shortLabel: "Diaper", sectionTitle: "Diaper tracker" },
  { id: "sleep", label: "Start sleep", shortLabel: "Sleep", sectionTitle: "Sleep tracker" },
  { id: "temperature", label: "Add temperature", shortLabel: "Temp", sectionTitle: "Temperature tracker" },
  { id: "observation", label: "Add note", shortLabel: "Note", sectionTitle: "Observation and note tracker" },
  { id: "medication", label: "Medication or vitamin", shortLabel: "Meds", sectionTitle: "Medication and vitamin log" },
  { id: "pumping", label: "Add pumping", shortLabel: "Pump", sectionTitle: "Pumping tracker" },
  { id: "bottle", label: "Add bottle", shortLabel: "Bottle", sectionTitle: "Bottle tracker" },
  { id: "moment", label: "Record emotional moment", shortLabel: "Moment", sectionTitle: "Emotional Moments" }
] as const;

export function resolveTrackerPanelFromQuery(value?: string | null): TrackerPanelType | null {
  if (!value) return null;
  const match = TRACKER_PANEL_OPTIONS.find((item) => item.id === value);
  return match?.id ?? null;
}

export function getDefaultLogMeta(caregiverId: string, loggedAt?: string) {
  const at = loggedAt ?? new Date().toISOString();
  return {
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId,
    loggedAt: at,
    createdAt: at
  };
}

export function createFeedingLog(input: {
  caregiverId: string;
  method: FeedingLog["method"];
  amount?: number;
  unit?: FeedingLog["unit"];
  side?: FeedingLog["side"];
  startAt?: string;
  endAt?: string;
  durationMin?: number;
  notes?: string;
  loggedAt?: string;
}): FeedingLog {
  return {
    ...getDefaultLogMeta(input.caregiverId, input.loggedAt ?? input.startAt),
    type: "feeding",
    method: input.method,
    amount: input.amount,
    unit: input.unit,
    side: input.side,
    startAt: input.startAt,
    endAt: input.endAt,
    durationMin: input.durationMin,
    note: input.notes
  };
}

export function createDiaperLog(input: {
  caregiverId: string;
  diaperKind: DiaperLog["diaperKind"];
  color?: string;
  notes?: string;
  loggedAt?: string;
}): DiaperLog {
  return {
    ...getDefaultLogMeta(input.caregiverId, input.loggedAt),
    type: "diaper",
    diaperKind: input.diaperKind,
    color: input.color,
    note: input.notes
  };
}

export function createSleepLog(input: {
  caregiverId: string;
  startAt: string;
  endAt?: string;
  durationMin?: number;
  locationNote?: string;
  notes?: string;
}): SleepLog {
  return {
    ...getDefaultLogMeta(input.caregiverId, input.startAt),
    type: "sleep",
    startAt: input.startAt,
    endAt: input.endAt,
    durationMin: input.durationMin,
    locationNote: input.locationNote,
    note: input.notes
  };
}

export function createTemperatureLog(input: {
  caregiverId: string;
  value: number;
  unit: TemperatureLog["unit"];
  notes?: string;
  loggedAt?: string;
}): TemperatureLog {
  return {
    ...getDefaultLogMeta(input.caregiverId, input.loggedAt),
    type: "temperature",
    value: input.value,
    unit: input.unit,
    note: input.notes
  };
}

export function createObservationLog(input: {
  caregiverId: string;
  category: ObservationLog["category"];
  severity: ObservationLog["severity"];
  text: string;
  notes?: string;
  loggedAt?: string;
}): ObservationLog {
  return {
    ...getDefaultLogMeta(input.caregiverId, input.loggedAt),
    type: "observation",
    category: input.category,
    severity: input.severity,
    text: input.text,
    note: input.notes
  };
}

export function createMedicationLog(input: {
  caregiverId: string;
  name: string;
  notes?: string;
  loggedAt?: string;
}): MedicationLog {
  return {
    ...getDefaultLogMeta(input.caregiverId, input.loggedAt),
    type: "medication",
    name: input.name,
    note: input.notes
  };
}

export function createPumpingLog(input: {
  caregiverId: string;
  amount?: number;
  unit?: PumpingLog["unit"];
  side?: PumpingLog["side"];
  notes?: string;
  loggedAt?: string;
}): PumpingLog {
  return {
    ...getDefaultLogMeta(input.caregiverId, input.loggedAt),
    type: "pumping",
    amount: input.amount,
    unit: input.unit,
    side: input.side,
    note: input.notes
  };
}

export function createBottleLog(input: {
  caregiverId: string;
  bottleLabel?: string;
  amount?: number;
  unit?: BottleLog["unit"];
  storageLocationNote?: string;
  cleaningStatus?: BottleLog["cleaningStatus"];
  readyBottleStatus?: BottleLog["readyBottleStatus"];
  notes?: string;
  loggedAt?: string;
}): BottleLog {
  return {
    ...getDefaultLogMeta(input.caregiverId, input.loggedAt),
    type: "bottle",
    bottleLabel: input.bottleLabel,
    amount: input.amount,
    unit: input.unit,
    storageLocationNote: input.storageLocationNote,
    cleaningStatus: input.cleaningStatus,
    readyBottleStatus: input.readyBottleStatus,
    note: input.notes
  };
}

export function createTrackerMoment(input: CreateEmotionalMomentInput): EmotionalMoment {
  return createEmotionalMoment(input);
}

export function getObservationEmergencyBanner(text: string) {
  return detectEmergencyKeywords(text) ? EMERGENCY_BANNER_TEXT : null;
}

export function getRecentLogs(logs: BabyLog[], limit = 10) {
  return [...logs]
    .sort((a, b) => new Date(b.loggedAt).getTime() - new Date(a.loggedAt).getTime())
    .slice(0, limit);
}
