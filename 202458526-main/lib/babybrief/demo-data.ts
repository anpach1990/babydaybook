import type {
  Baby,
  BabyAdminDocument,
  BabyLog,
  CaregiverMembership,
  CaregiverShift,
  DoctorMessageDraft,
  EmotionalMoment,
  Family,
  InvisibleWorkTask,
  NewbornChecklistItem,
  NightCarePlan,
  PartnerCheckIn,
  PediatricianQuestion,
  QuickPreset,
  SupportCircleMember,
  SupportTask,
  TakeoverRequest,
  UserProfile
} from "@/lib/babybrief/types";

export const demoUsers: UserProfile[] = [
  { id: "user-jules", name: "Jules", email: "jules@example.com" },
  { id: "user-mika", name: "Mika", email: "mika@example.com" }
];

export const demoFamily: Family = {
  id: "family-aurora",
  name: "Aurora family",
  pediatricianName: "Dr. Patel",
  pediatricianContact: "(555) 410-2200",
  emergencyContacts: [
    { label: "Grandma Lea", phone: "(555) 220-1001" },
    { label: "Neighbor Sam", phone: "(555) 220-1002" }
  ],
  insuranceNotes: "Front/back of insurance card photographed in Baby Admin Vault."
};

export const demoBaby: Baby = {
  id: "baby-aurora",
  familyId: demoFamily.id,
  name: "Aurora",
  dateOfBirth: "2026-04-03T08:10:00.000Z",
  notes: "First pediatrician follow-up booked. Night notes are for logistics only."
};

export const demoCaregivers: CaregiverMembership[] = [
  { id: "caregiver-jules", familyId: demoFamily.id, userId: "user-jules", displayName: "Jules", role: "parent" },
  { id: "caregiver-mika", familyId: demoFamily.id, userId: "user-mika", displayName: "Mika", role: "parent" },
  { id: "caregiver-ava", familyId: demoFamily.id, userId: "user-ava", displayName: "Ava", role: "viewer" }
];

export const quickPresets: QuickPreset[] = [
  { id: "preset-1", label: "Wouldn’t settle" },
  { id: "preset-2", label: "Gassy" },
  { id: "preset-3", label: "Spit-up" },
  { id: "preset-4", label: "Cluster feeding" },
  { id: "preset-5", label: "Cried after feed" },
  { id: "preset-6", label: "Settled with rocking" },
  { id: "preset-7", label: "Settled with white noise" },
  { id: "preset-8", label: "Contact nap" },
  { id: "preset-9", label: "Bassinet sleep" }
];

export const demoLogs: BabyLog[] = [
  {
    id: "feed-1",
    type: "feeding",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-jules",
    loggedAt: "2026-04-27T18:15:00.000Z",
    createdAt: "2026-04-27T18:15:00.000Z",
    method: "bottle",
    amount: 75,
    unit: "ml",
    note: "Took it slowly."
  },
  {
    id: "obs-1",
    type: "observation",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-jules",
    loggedAt: "2026-04-27T18:45:00.000Z",
    createdAt: "2026-04-27T18:45:00.000Z",
    category: "digestion",
    severity: 2,
    text: "Spit-up after feed",
    note: "Kept outfit change nearby."
  },
  {
    id: "diaper-1",
    type: "diaper",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-mika",
    loggedAt: "2026-04-27T19:05:00.000Z",
    createdAt: "2026-04-27T19:05:00.000Z",
    diaperKind: "wet"
  },
  {
    id: "sleep-1",
    type: "sleep",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-mika",
    loggedAt: "2026-04-27T19:20:00.000Z",
    createdAt: "2026-04-27T19:20:00.000Z",
    startAt: "2026-04-27T19:20:00.000Z",
    endAt: "2026-04-27T20:10:00.000Z",
    durationMin: 50,
    note: "Settled with rocking"
  },
  {
    id: "feed-2",
    type: "feeding",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-mika",
    loggedAt: "2026-04-27T21:55:00.000Z",
    createdAt: "2026-04-27T21:55:00.000Z",
    method: "breast",
    side: "both",
    note: "Cluster feeding stretch"
  },
  {
    id: "temp-1",
    type: "temperature",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-jules",
    loggedAt: "2026-04-27T22:30:00.000Z",
    createdAt: "2026-04-27T22:30:00.000Z",
    value: 37.3,
    unit: "C",
    note: "Logged for pediatrician record."
  },
  {
    id: "sleep-2",
    type: "sleep",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-jules",
    loggedAt: "2026-04-27T23:10:00.000Z",
    createdAt: "2026-04-27T23:10:00.000Z",
    startAt: "2026-04-27T23:10:00.000Z",
    endAt: "2026-04-28T00:05:00.000Z",
    durationMin: 55,
    note: "Bassinet sleep"
  },
  {
    id: "feed-3",
    type: "feeding",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-jules",
    loggedAt: "2026-04-28T01:40:00.000Z",
    createdAt: "2026-04-28T01:40:00.000Z",
    method: "bottle",
    amount: 90,
    unit: "ml"
  },
  {
    id: "diaper-2",
    type: "diaper",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-jules",
    loggedAt: "2026-04-28T02:05:00.000Z",
    createdAt: "2026-04-28T02:05:00.000Z",
    diaperKind: "wet"
  },
  {
    id: "obs-2",
    type: "observation",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-jules",
    loggedAt: "2026-04-28T02:18:00.000Z",
    createdAt: "2026-04-28T02:18:00.000Z",
    category: "mood",
    severity: 3,
    text: "Wouldn’t settle for 20 minutes",
    note: "Settled with white noise."
  },
  {
    id: "sleep-3",
    type: "sleep",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-jules",
    loggedAt: "2026-04-28T02:20:00.000Z",
    createdAt: "2026-04-28T02:20:00.000Z",
    startAt: "2026-04-28T02:20:00.000Z",
    endAt: "2026-04-28T03:10:00.000Z",
    durationMin: 50
  },
  {
    id: "med-1",
    type: "medication",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-mika",
    loggedAt: "2026-04-28T08:10:00.000Z",
    createdAt: "2026-04-28T08:10:00.000Z",
    name: "Vitamin D drops",
    note: "User-entered note only."
  },
  {
    id: "pump-1",
    type: "pumping",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-jules",
    loggedAt: "2026-04-28T08:35:00.000Z",
    createdAt: "2026-04-28T08:35:00.000Z",
    amount: 60,
    unit: "ml",
    side: "both",
    note: "Saved for next overnight bottle."
  },
  {
    id: "bottle-1",
    type: "bottle",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-mika",
    loggedAt: "2026-04-28T09:00:00.000Z",
    createdAt: "2026-04-28T09:00:00.000Z",
    bottleLabel: "Fridge bottle A",
    amount: 90,
    unit: "ml",
    storageLocationNote: "Top shelf, left side",
    cleaningStatus: "clean",
    readyBottleStatus: "ready",
    note: "Ready for the noon handoff."
  }
];

export const demoShifts: CaregiverShift[] = [
  {
    id: "shift-1",
    familyId: demoFamily.id,
    caregiverId: "caregiver-jules",
    startAt: "2026-04-27T21:30:00.000Z",
    endAt: "2026-04-28T02:30:00.000Z",
    notes: "Bottle ready in fridge.",
    wakeMeOnlyIf: "You need me for pumping support or admin help."
  },
  {
    id: "shift-2",
    familyId: demoFamily.id,
    caregiverId: "caregiver-mika",
    startAt: "2026-04-28T02:30:00.000Z",
    endAt: "2026-04-28T06:30:00.000Z",
    notes: "Try white noise first.",
    wakeMeOnlyIf: "You need a break or we need more supplies."
  }
];

export const demoNightCarePlan: NightCarePlan = {
  id: "night-plan-1",
  familyId: demoFamily.id,
  firstShiftCaregiverId: "caregiver-jules",
  secondShiftCaregiverId: "caregiver-mika",
  shiftTimes: [
    { label: "First stretch", startAt: "2026-04-27T21:30:00.000Z", endAt: "2026-04-28T02:30:00.000Z" },
    { label: "Second stretch", startAt: "2026-04-28T02:30:00.000Z", endAt: "2026-04-28T06:30:00.000Z" }
  ],
  wakeUpRules: "Wake the other parent only if you need relief, pumping support, or supplies are out.",
  bottleNotes: "Two bottles prepped in fridge door.",
  pumpingNotes: "Pump parts drying on rack.",
  soothingPreferences: ["rocking", "white noise", "upright cuddle"],
  morningRecoveryNotes: "Switch laundry after first coffee.",
  plannedSleepBlocks: ["Jules 9:45 PM–2:15 AM", "Mika 2:30 AM–6:15 AM"],
  doNotWakeUnless: "You need a break or there is an urgent concern."
};

export const demoTakeoverRequests: TakeoverRequest[] = [
  {
    id: "takeover-1",
    familyId: demoFamily.id,
    caregiverId: "caregiver-jules",
    requestedAt: "2026-04-28T02:22:00.000Z",
    reasonTag: "need emotional reset",
    summary: "I need a break. Please take over when you can. Last feed was 1:40 AM. Last diaper was 2:05 AM. Baby has been crying for 20 minutes."
  }
];

export const invisibleWorkTasks: InvisibleWorkTask[] = [
  {
    id: "task-1",
    familyId: demoFamily.id,
    title: "Wash bottles before evening shift",
    category: "bottle washing",
    ownerId: "caregiver-mika",
    completedAt: "2026-04-27T17:20:00.000Z"
  },
  {
    id: "task-2",
    familyId: demoFamily.id,
    title: "Confirm pediatrician paperwork",
    category: "appointment booking",
    ownerId: "caregiver-jules",
    dueDate: "2026-04-29T10:00:00.000Z"
  },
  {
    id: "task-3",
    familyId: demoFamily.id,
    title: "Restock diapers",
    category: "diaper restock",
    ownerId: "caregiver-jules",
    dueDate: "2026-04-28T12:00:00.000Z"
  }
];

export const demoQuestions: PediatricianQuestion[] = [
  {
    id: "question-1",
    text: "Should we discuss the spit-up we’ve noticed after several feeds?",
    sourceObservationIds: ["obs-1"]
  }
];

export const demoDoctorDrafts: DoctorMessageDraft[] = [
  {
    id: "draft-1",
    title: "Spit-up note for next visit",
    body: "Hi Dr. Patel, we wanted to ask about repeated spit-up after feeds. We noticed it several times since Monday, usually soon after feeding. Could we discuss this at our visit?",
    selectedLogIds: ["obs-1", "feed-1", "feed-3"]
  }
];

export const checklistItems: NewbornChecklistItem[] = [
  { id: "check-1", label: "Pediatrician appointment booked", completed: true },
  { id: "check-2", label: "Insurance/card added", completed: true },
  { id: "check-3", label: "Emergency contacts added", completed: true },
  { id: "check-4", label: "Parental leave dates added", completed: false, note: "Add HR confirmation Friday." }
];

export const adminDocuments: BabyAdminDocument[] = [
  {
    id: "doc-1",
    title: "Insurance card photos",
    documentType: "insurance",
    tags: ["insurance", "admin"],
    note: "Front and back saved."
  },
  {
    id: "doc-2",
    title: "Hospital discharge papers",
    documentType: "hospital",
    tags: ["records", "newborn"],
    note: "Keep for first pediatrician visit."
  }
];

export const supportCircleMembers: SupportCircleMember[] = [
  {
    id: "support-1",
    name: "Lea",
    relationship: "Grandma",
    email: "lea@example.com",
    permissions: ["view-tasks", "claim-tasks"]
  },
  {
    id: "support-2",
    name: "Sam",
    relationship: "Neighbor",
    email: "sam@example.com",
    permissions: ["view-tasks"]
  }
];

export const supportTasks: SupportTask[] = [
  { id: "support-task-1", title: "Meal drop-off", assignedToId: "support-1", status: "accepted" },
  { id: "support-task-2", title: "Diaper run", status: "open" }
];

export const partnerCheckIns: PartnerCheckIn[] = [
  {
    id: "checkin-1",
    caregiverId: "caregiver-jules",
    createdAt: "2026-04-27T18:00:00.000Z",
    sleepBlock: "4 hours",
    needRelief: "Yes, after 2 AM if there’s a long crying stretch.",
    tomorrowHelp: "Cover admin calls.",
    unfairNote: "I’m carrying most of the restock tasks.",
    appreciation: "Thanks for the bottle prep.",
    tonightChange: "Let’s do a clearer 2:30 AM handoff."
  }
];

export const demoEmotionalMoments: EmotionalMoment[] = [
  {
    id: "moment-1",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-jules",
    title: "Tiny midnight hand squeeze",
    body: "At 2:12 AM she wrapped her whole hand around one finger and finally settled.",
    momentType: "Sweet moment",
    occurredAt: "2026-04-28T02:12:00.000Z",
    visibility: "FAMILY",
    includeInExport: true,
    linkedLogId: "sleep-3",
    linkedShiftId: "shift-1",
    isFavorite: true,
    createdAt: "2026-04-28T02:16:00.000Z",
    updatedAt: "2026-04-28T02:16:00.000Z",
    attachments: [],
    tags: [
      { id: "moment-tag-1", emotionalMomentId: "moment-1", value: "settled", createdAt: "2026-04-28T02:16:00.000Z" },
      { id: "moment-tag-2", emotionalMomentId: "moment-1", value: "night shift", createdAt: "2026-04-28T02:16:00.000Z" }
    ]
  },
  {
    id: "moment-2",
    familyId: demoFamily.id,
    babyId: demoBaby.id,
    caregiverId: "caregiver-mika",
    title: "We made it through the fussy hour",
    body: "That stretch felt really hard, but we traded off kindly and got through it together.",
    momentType: "Small win",
    occurredAt: "2026-04-27T23:55:00.000Z",
    visibility: "PRIVATE",
    includeInExport: false,
    linkedLogId: "obs-2",
    isFavorite: false,
    createdAt: "2026-04-27T23:58:00.000Z",
    updatedAt: "2026-04-27T23:58:00.000Z",
    attachments: [],
    tags: [{ id: "moment-tag-3", emotionalMomentId: "moment-2", value: "private note", createdAt: "2026-04-27T23:58:00.000Z" }]
  }
];
