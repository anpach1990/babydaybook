import {
  BabyProfile,
  DiaperLog,
  FeedingLog,
  GrowthEntry,
  MemoryNote,
  ParentNote,
  Reminder,
  SleepLog
} from "@/lib/types";

// Demo-only sample content for local development. These records are illustrative placeholders and
// must never be treated as another family's real private data in production.
export const babyProfile: BabyProfile = {
  id: "baby-01",
  name: "",
  birthDate: "2025-12-20",
  sex: "male",
  notes:
    "Loves stroller naps and white noise. Sensitive to long wake windows in the evening."
};

export const feedingLogs: FeedingLog[] = [
  {
    id: "feed-1",
    type: "bottle",
    amountMl: 120,
    timestamp: "2026-04-24T06:35:00.000Z",
    notes: "Finished calmly"
  },
  {
    id: "feed-2",
    type: "breast",
    side: "both",
    durationMin: 24,
    timestamp: "2026-04-24T10:10:00.000Z"
  },
  {
    id: "feed-3",
    type: "bottle",
    amountMl: 140,
    timestamp: "2026-04-24T13:50:00.000Z"
  },
  {
    id: "feed-4",
    type: "solid",
    timestamp: "2026-04-23T16:20:00.000Z",
    notes: "Tried mashed sweet potato"
  }
];

export const sleepLogs: SleepLog[] = [
  {
    id: "sleep-1",
    startAt: "2026-04-24T08:05:00.000Z",
    endAt: "2026-04-24T09:00:00.000Z",
    quality: "calm"
  },
  {
    id: "sleep-2",
    startAt: "2026-04-24T12:25:00.000Z",
    endAt: "2026-04-24T13:20:00.000Z",
    quality: "restless"
  },
  {
    id: "sleep-3",
    startAt: "2026-04-23T18:30:00.000Z",
    endAt: "2026-04-23T19:10:00.000Z",
    quality: "calm"
  }
];

export const diaperLogs: DiaperLog[] = [
  {
    id: "diaper-1",
    kind: "wet",
    timestamp: "2026-04-24T07:15:00.000Z"
  },
  {
    id: "diaper-2",
    kind: "mixed",
    timestamp: "2026-04-24T11:45:00.000Z"
  },
  {
    id: "diaper-3",
    kind: "wet",
    timestamp: "2026-04-24T14:20:00.000Z"
  }
];

export const growthHistory: GrowthEntry[] = [
  {
    id: "growth-1",
    date: "2026-01-20",
    weightKg: 4.6,
    heightCm: 56,
    headCm: 38.1
  },
  {
    id: "growth-2",
    date: "2026-02-20",
    weightKg: 5.5,
    heightCm: 59,
    headCm: 39.6
  },
  {
    id: "growth-3",
    date: "2026-03-20",
    weightKg: 6.3,
    heightCm: 62,
    headCm: 41
  },
  {
    id: "growth-4",
    date: "2026-04-20",
    weightKg: 7.1,
    heightCm: 65,
    headCm: 42.1
  }
];

export const reminders: Reminder[] = [
  {
    id: "rem-1",
    title: "4-month vaccine appointment",
    date: "2026-04-27T08:30:00.000Z",
    category: "vaccine",
    done: false
  },
  {
    id: "rem-2",
    title: "Pediatric growth check",
    date: "2026-05-03T10:15:00.000Z",
    category: "checkup",
    done: false
  },
  {
    id: "rem-3",
    title: "Refill vitamin D drops",
    date: "2026-04-25T16:00:00.000Z",
    category: "routine",
    done: false
  }
];

export const memoryNotes: MemoryNote[] = [
  {
    id: "memory-1",
    category: "things-baby-loves",
    text: "Loved looking at the window in the morning light.",
    createdAt: "2026-04-24T09:10:00.000Z"
  },
  {
    id: "memory-2",
    category: "things-that-comfort-baby",
    text: "Calmed with the blue blanket during cuddle time.",
    createdAt: "2026-04-24T12:40:00.000Z"
  },
  {
    id: "memory-3",
    category: "funny-little-moments",
    text: "Giggled when grandma talked on video.",
    createdAt: "2026-04-23T15:20:00.000Z"
  },
  {
    id: "memory-4",
    category: "favorite-sounds",
    text: "Smiled when dad sang softly in the kitchen.",
    createdAt: "2026-04-22T08:05:00.000Z"
  },
  {
    id: "memory-5",
    category: "favorite-people",
    text: "Reached for auntie as soon as she came in.",
    createdAt: "2026-04-21T16:45:00.000Z"
  },
  {
    id: "memory-6",
    category: "favorite-places",
    text: "Looked so settled on the living room play mat.",
    createdAt: "2026-04-20T10:15:00.000Z"
  },
  {
    id: "memory-7",
    category: "sweet-patterns-this-week",
    text: "Seems happiest after the first feed and a little song.",
    createdAt: "2026-04-24T07:50:00.000Z"
  },
  {
    id: "memory-8",
    category: "new-little-discoveries",
    text: "Kept reaching for the toy elephant this afternoon.",
    createdAt: "2026-04-24T14:45:00.000Z"
  },
  {
    id: "memory-9",
    category: "parent-memories",
    text: "Fell asleep on dad's chest after a very calm bath.",
    createdAt: "2026-04-23T19:25:00.000Z"
  }
];

export const parentNotes: ParentNote[] = [
  {
    id: "note-1",
    text: "Loved the blue blanket today.",
    createdAt: "2026-04-24T14:55:00.000Z"
  },
  {
    id: "note-2",
    text: "Calm morning with lots of smiles after the first nap.",
    createdAt: "2026-04-24T10:05:00.000Z"
  }
];
