export type CaregiverRole = "parent" | "caregiver" | "viewer";
export type FeedMethod = "breast" | "bottle" | "formula" | "solids";
export type DiaperKind = "wet" | "dirty" | "both";
export type TemperatureUnit = "C" | "F";
export type LogKind = "feeding" | "diaper" | "sleep" | "temperature" | "observation" | "medication" | "pumping" | "bottle";
export type ShiftReasonTag =
  | "exhausted"
  | "overwhelmed"
  | "need sleep"
  | "need bathroom"
  | "need to pump"
  | "need food"
  | "baby will not settle"
  | "need emotional reset";
export type ObservationCategory = "digestion" | "sleep" | "mood" | "skin" | "breathing" | "other";
export type InvisibleWorkCategory =
  | "bottle washing"
  | "pump part cleaning"
  | "diaper restock"
  | "formula restock"
  | "laundry"
  | "appointment booking"
  | "insurance/admin forms"
  | "daycare forms"
  | "groceries"
  | "family update messages"
  | "thank-you notes"
  | "trash/diaper pail"
  | "baby gear setup"
  | "pharmacy pickup";
export type EmotionalMomentType =
  | "Sweet moment"
  | "First time"
  | "Funny moment"
  | "Hard moment"
  | "Small win"
  | "Gratitude"
  | "Partner appreciation"
  | "Baby milestone memory"
  | "Family visit memory"
  | "I want to remember this"
  | "That was really hard";
export type EmotionalMomentVisibility = "PRIVATE" | "FAMILY";
export type EmotionalMomentAttachmentType = "PHOTO" | "AUDIO" | "FILE";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
}

export interface CaregiverMembership {
  id: string;
  userId: string;
  familyId: string;
  displayName: string;
  role: CaregiverRole;
}

export interface Family {
  id: string;
  name: string;
  pediatricianName?: string;
  pediatricianContact?: string;
  emergencyContacts: Array<{ label: string; phone: string }>;
  insuranceNotes?: string;
}

export interface Baby {
  id: string;
  familyId: string;
  name: string;
  dateOfBirth: string;
  notes?: string;
}

export interface BaseLog {
  id: string;
  type: LogKind;
  familyId: string;
  babyId: string;
  caregiverId: string;
  loggedAt: string;
  createdAt: string;
  note?: string;
  presetLabel?: string;
}

export interface FeedingLog extends BaseLog {
  type: "feeding";
  method: FeedMethod;
  amount?: number;
  unit?: "ml" | "oz";
  side?: "left" | "right" | "both" | "none";
  startAt?: string;
  endAt?: string;
  durationMin?: number;
}

export interface DiaperLog extends BaseLog {
  type: "diaper";
  diaperKind: DiaperKind;
  color?: string;
}

export interface SleepLog extends BaseLog {
  type: "sleep";
  startAt: string;
  endAt?: string;
  durationMin?: number;
  locationNote?: string;
}

export interface TemperatureLog extends BaseLog {
  type: "temperature";
  value: number;
  unit: TemperatureUnit;
}

export interface ObservationLog extends BaseLog {
  type: "observation";
  category: ObservationCategory;
  severity: 1 | 2 | 3 | 4 | 5;
  text: string;
}

export interface MedicationLog extends BaseLog {
  type: "medication";
  name: string;
}

export interface PumpingLog extends BaseLog {
  type: "pumping";
  amount?: number;
  unit?: "ml" | "oz";
  side?: "left" | "right" | "both";
}

export interface BottleLog extends BaseLog {
  type: "bottle";
  bottleLabel?: string;
  amount?: number;
  unit?: "ml" | "oz";
  storageLocationNote?: string;
  cleaningStatus?: "clean" | "needs cleaning";
  readyBottleStatus?: "ready" | "not ready";
}

export type BabyLog =
  | FeedingLog
  | DiaperLog
  | SleepLog
  | TemperatureLog
  | ObservationLog
  | MedicationLog
  | PumpingLog
  | BottleLog;

export interface CaregiverShift {
  id: string;
  familyId: string;
  caregiverId: string;
  startAt: string;
  endAt: string;
  notes?: string;
  repeatPattern?: string;
  wakeMeOnlyIf?: string;
}

export interface NightCarePlan {
  id: string;
  familyId: string;
  firstShiftCaregiverId: string;
  secondShiftCaregiverId: string;
  shiftTimes: Array<{ label: string; startAt: string; endAt: string }>;
  wakeUpRules: string;
  bottleNotes: string;
  pumpingNotes: string;
  soothingPreferences: string[];
  morningRecoveryNotes: string;
  plannedSleepBlocks: string[];
  doNotWakeUnless: string;
}

export interface TakeoverRequest {
  id: string;
  familyId: string;
  caregiverId: string;
  requestedAt: string;
  reasonTag?: ShiftReasonTag;
  summary: string;
}

export interface InvisibleWorkTask {
  id: string;
  familyId: string;
  title: string;
  category: InvisibleWorkCategory;
  ownerId?: string;
  dueDate?: string;
  repeatSchedule?: string;
  completedAt?: string;
}

export interface PediatricianQuestion {
  id: string;
  text: string;
  sourceObservationIds: string[];
}

export interface DoctorMessageDraft {
  id: string;
  title: string;
  body: string;
  selectedLogIds: string[];
}

export interface SupportCircleMember {
  id: string;
  name: string;
  relationship: string;
  email?: string;
  permissions: Array<"view-tasks" | "claim-tasks" | "view-health-logs">;
}

export interface SupportTask {
  id: string;
  title: string;
  assignedToId?: string;
  status: "open" | "accepted" | "done";
}

export interface PartnerCheckIn {
  id: string;
  caregiverId: string;
  createdAt: string;
  sleepBlock: string;
  needRelief: string;
  tomorrowHelp: string;
  unfairNote: string;
  appreciation: string;
  tonightChange: string;
}

export interface EmotionalMomentAttachment {
  id: string;
  emotionalMomentId: string;
  type: EmotionalMomentAttachmentType;
  url: string;
  filename?: string;
  createdAt: string;
}

export interface EmotionalMomentTag {
  id: string;
  emotionalMomentId: string;
  value: string;
  createdAt: string;
}

export interface EmotionalMoment {
  id: string;
  familyId: string;
  babyId: string;
  caregiverId: string;
  title: string;
  body: string;
  momentType: EmotionalMomentType;
  occurredAt: string;
  visibility: EmotionalMomentVisibility;
  includeInExport: boolean;
  linkedLogId?: string;
  linkedShiftId?: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
  attachments: EmotionalMomentAttachment[];
  tags: EmotionalMomentTag[];
}

export interface NewbornChecklistItem {
  id: string;
  label: string;
  completed: boolean;
  note?: string;
}

export interface BabyAdminDocument {
  id: string;
  title: string;
  documentType: string;
  tags: string[];
  note?: string;
  expiresAt?: string;
}

export interface QuickPreset {
  id: string;
  label: string;
}

export interface HandoffSummaryResult {
  summary: string;
  bullets: string[];
}

export interface WorkloadStatLine {
  caregiverId: string;
  feedsLogged: number;
  diapersLogged: number;
  sleepSessionsHandled: number;
  nightWakingsHandled: number;
  overnightActiveMinutes: number;
  takeoverRequestsHandled: number;
  shiftsCompleted: number;
}

export interface InvisibleWorkStatLine {
  caregiverId: string;
  completed: number;
  open: number;
}

export interface PatternSummary {
  longestSleepStretchMinutes: number;
  averageMinutesBetweenFeeds: number;
  feedsPerDay: number;
  wetDiapersPerDay: number;
  dirtyDiapersPerDay: number;
  commonFussyTimes: string[];
  soothingMethods: string[];
  commonWakingTimes: string[];
  longestCalmStretchMinutes: number;
  typicalOvernightRhythm: string;
}
