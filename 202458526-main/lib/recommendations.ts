import {
  babyProfile,
  diaperLogs,
  feedingLogs,
  memoryNotes,
  parentNotes,
  reminders,
  sleepLogs
} from "@/lib/data/sample-data";
import { getBabyDisplayName, getBabyPossessiveName } from "@/lib/baby-name";
import { MemoryCategory, ParentNote, Reminder, SleepLog } from "@/lib/types";

const MINUTE_MS = 1000 * 60;
const HOUR_MS = MINUTE_MS * 60;
const DAY_MS = HOUR_MS * 24;

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function isToday(value: string) {
  return new Date(value).getTime() >= startOfToday().getTime();
}

function sortByNewest<T>(items: T[], getTimeValue: (item: T) => string) {
  return items.slice().sort((a, b) => new Date(getTimeValue(b)).getTime() - new Date(getTimeValue(a)).getTime());
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

function sleepDurationMinutes(log: SleepLog) {
  return Math.max(0, Math.round((new Date(log.endAt).getTime() - new Date(log.startAt).getTime()) / MINUTE_MS));
}

function formatMinutes(totalMinutes: number | null) {
  if (totalMinutes === null) return "not logged";
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (!hours) return `${minutes}m`;
  if (!minutes) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

function getLatestFeed() {
  return sortByNewest(feedingLogs, (item) => item.timestamp)[0] ?? null;
}

function getLatestSleep() {
  return sortByNewest(sleepLogs, (item) => item.endAt)[0] ?? null;
}

function getLatestDiaper() {
  return sortByNewest(diaperLogs, (item) => item.timestamp)[0] ?? null;
}

function getUpcomingReminders() {
  return reminders
    .filter((item) => !item.done)
    .slice()
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

function getMemoryCategories(): { key: MemoryCategory; title: string }[] {
  return [
    { key: "things-baby-loves", title: "Things baby loves" },
    { key: "things-that-comfort-baby", title: "Things that comfort baby" },
    { key: "funny-little-moments", title: "Funny little moments" },
    { key: "favorite-sounds", title: "Favorite sounds" },
    { key: "favorite-people", title: "Favorite people" },
    { key: "favorite-places", title: "Favorite places" },
    { key: "sweet-patterns-this-week", title: "Sweet patterns this week" },
    { key: "new-little-discoveries", title: "New little discoveries" },
    { key: "parent-memories", title: "Parent memories" }
  ];
}

function latestParentNote() {
  return sortByNewest(parentNotes, (item) => item.createdAt)[0] ?? null;
}

export function getBabyAgeInDays(birthDate: string) {
  const diff = Date.now() - new Date(birthDate).getTime();
  return Math.max(0, Math.floor(diff / DAY_MS));
}

export function getBabyAgeLabel(birthDate: string) {
  const days = getBabyAgeInDays(birthDate);
  const months = Math.floor(days / 30.4);
  const remDays = Math.round(days - months * 30.4);
  return `${months} months ${remDays} days`;
}

export function getRoutineTrackingNote() {
  return "Baby Daybook is for routine tracking and family organization only. It does not provide medical, feeding, sleep, development, safety, diagnosis, or treatment advice.";
}

export function getSafetyGuidance() {
  return getRoutineTrackingNote();
}

export function getRoutineSnapshot() {
  const lastFeed = getLatestFeed();
  const lastSleep = getLatestSleep();
  const lastDiaper = getLatestDiaper();
  const upcoming = getUpcomingReminders().slice(0, 2);

  return {
    lastFeed: lastFeed
      ? `${lastFeed.type} logged at ${formatTime(lastFeed.timestamp)}${lastFeed.amountMl ? ` · ${lastFeed.amountMl}ml` : ""}`
      : "No feed logged yet",
    lastNap: lastSleep
      ? `${formatTime(lastSleep.startAt)}-${formatTime(lastSleep.endAt)} · ${formatMinutes(sleepDurationMinutes(lastSleep))}`
      : "No nap logged yet",
    lastDiaper: lastDiaper ? `${lastDiaper.kind} diaper at ${formatTime(lastDiaper.timestamp)}` : "No diaper logged yet",
    upcomingReminders: upcoming.map((item) => `${item.title} · ${formatDateTime(item.date)}`)
  };
}

export function getTodaySoFar() {
  const latestDiaper = getLatestDiaper();
  return {
    feedsToday: feedingLogs.filter((item) => isToday(item.timestamp)).length,
    napsToday: sleepLogs.filter((item) => isToday(item.endAt)).length,
    diapersToday: diaperLogs.filter((item) => isToday(item.timestamp)).length,
    memoryNotesToday: memoryNotes.filter((item) => isToday(item.createdAt)).length,
    parentNotesToday: parentNotes.filter((item) => isToday(item.createdAt)).length,
    lastNappy: latestDiaper ? `${latestDiaper.kind} at ${formatTime(latestDiaper.timestamp)}` : "No diaper logged yet"
  };
}

export function getTodayStory(babyName?: string) {
  const today = getTodaySoFar();
  const noteCount = today.memoryNotesToday + today.parentNotesToday;
  const noteText =
    noteCount === 0 ? "and no notes yet" : noteCount === 1 ? "and one sweet note" : `and ${noteCount} sweet notes`;

  return `${getBabyPossessiveName(babyName, true)} day so far: ${today.feedsToday} feeds, ${today.napsToday} naps, ${today.diapersToday} diapers, ${noteText}.`;
}

export function getLittleThingsMemoryMap() {
  return getMemoryCategories().map((category) => ({
    title: category.title,
    notes: sortByNewest(
      memoryNotes.filter((item) => item.category === category.key),
      (item) => item.createdAt
    )
      .slice(0, 2)
      .map((item) => item.text)
  }));
}

export function getFamilyHandoff(babyName?: string) {
  const snapshot = getRoutineSnapshot();
  const note = latestParentNote();
  const sweetMemory = sortByNewest(memoryNotes, (item) => item.createdAt)[0] ?? null;
  const firstReminder = getUpcomingReminders()[0] ?? null;

  const lines = [
    `Last feed logged: ${snapshot.lastFeed}.`,
    `Last nap logged: ${snapshot.lastNap}.`,
    `Last diaper logged: ${snapshot.lastDiaper}.`,
    note ? `Parent note: ${note.text}` : "Parent note: Nothing added yet.",
    sweetMemory ? `Sweet memory: ${sweetMemory.text}` : "Sweet memory: Nothing added yet.",
    firstReminder ? `Reminder created by parent: ${firstReminder.title} on ${formatDateTime(firstReminder.date)}.` : "Reminder created by parent: None waiting right now."
  ];

  return {
    summary: `${getBabyDisplayName(babyName, true)} had a calm handoff-ready day. ${lines[0]} ${lines[1]} ${note ? `Note: ${note.text}` : "Add a note whenever something little feels worth remembering."}`,
    lines,
    copyText: `${getBabyPossessiveName(babyName, true)} latest update: ${lines.join(" ")}`
  };
}

export function getWeeklyKeepsake(babyName?: string) {
  const favoriteMemory = sortByNewest(memoryNotes, (item) => item.createdAt)[0] ?? null;
  const note = latestParentNote();
  const keepsake = `This week with ${getBabyDisplayName(babyName, true)}: ${feedingLogs.length} feeds logged, ${sleepLogs.length} naps logged, ${diaperLogs.length} diapers logged, and ${memoryNotes.length} sweet memories saved.${favoriteMemory ? ` Favorite memory: "${favoriteMemory.text}"` : ""}`;

  return {
    summary: keepsake,
    favoriteMemory: favoriteMemory?.text ?? "No favorite memory saved yet.",
    parentNote: note?.text ?? "No parent note saved yet."
  };
}

export function getPersonalityTimeline() {
  return sortByNewest(memoryNotes, (item) => item.createdAt).map((item) => ({
    id: item.id,
    title: item.text,
    dateLabel: formatDateTime(item.createdAt)
  }));
}

export function getPatternSections(babyName?: string) {
  const latestSleep = getLatestSleep();
  const latestFeed = getLatestFeed();
  const latestDiaper = getLatestDiaper();
  const upcoming = getUpcomingReminders()[0] ?? null;
  const keepsake = getWeeklyKeepsake(babyName);

  return {
    sleepRhythm: {
      heading: "Sleep rhythm",
      summary: latestSleep
        ? `The latest nap was logged from ${formatTime(latestSleep.startAt)} to ${formatTime(latestSleep.endAt)}.`
        : "No naps have been logged yet.",
      notes: [
        `${sleepLogs.filter((item) => isToday(item.endAt)).length} naps have been logged today.`,
        latestSleep ? `Latest nap length: ${formatMinutes(sleepDurationMinutes(latestSleep))}.` : "Add a nap whenever you want this section to feel fuller.",
        "This section is here to help you remember the rhythm, not to tell you what to do next."
      ]
    },
    feedingRhythm: {
      heading: "Feeding rhythm",
      summary: `${feedingLogs.filter((item) => isToday(item.timestamp)).length} feeds have been logged today.`,
      notes: [
        latestFeed ? `Last feed logged at ${formatTime(latestFeed.timestamp)}.` : "No feeds have been logged yet.",
        "Use this as a simple record for handoffs and memory keeping.",
        "No recommendation is being made."
      ]
    },
    nappyRhythm: {
      heading: "Diaper rhythm",
      summary: `${diaperLogs.filter((item) => isToday(item.timestamp)).length} diaper changes have been logged today.`,
      notes: [
        latestDiaper ? `Last diaper logged at ${formatTime(latestDiaper.timestamp)}.` : "No diaper entries yet today.",
        "Helpful for handoffs, memory, and keeping the day easy to scan.",
        "No recommendation is being made."
      ]
    },
    reminders: {
      heading: "Reminders",
      summary: upcoming ? `${upcoming.title} is the next reminder created by a parent.` : "No reminders are waiting right now.",
      notes: upcoming
        ? [`Created for ${formatDateTime(upcoming.date)}.`, "Parent-created reminders stay here so the practical things are easy to find.", "No recommendation is being made."]
        : ["Add reminders whenever you want to keep track of appointments or family plans.", "This is a parent organization space only.", "No recommendation is being made."]
    },
    tomorrowSuggestion: {
      heading: "Weekly keepsake",
      summary: keepsake.summary,
      notes: [
        `Favorite memory: ${keepsake.favoriteMemory}`,
        `Parent note: ${keepsake.parentNote}`,
        "A polished weekly keepsake export can live here over time."
      ]
    }
  };
}

function getLastFeedSummary() {
  const latest = getLatestFeed();
  if (!latest) return "No feed has been logged yet.";
  return `Last feed logged: ${latest.type} at ${formatTime(latest.timestamp)}${latest.amountMl ? ` for ${latest.amountMl}ml` : ""}.`;
}

function getLastNapSummary() {
  const latest = getLatestSleep();
  if (!latest) return "No nap has been logged yet.";
  return `Last nap logged: ${formatTime(latest.startAt)}-${formatTime(latest.endAt)}.`;
}

function getLastDiaperSummary() {
  const latest = getLatestDiaper();
  if (!latest) return "No diaper has been logged yet.";
  return `Last diaper logged: ${latest.kind} at ${formatTime(latest.timestamp)}.`;
}

function turnQueryIntoMemoryCard(query: string) {
  const cleaned = query
    .replace(/turn this note into a memory card:?/i, "")
    .replace(/make this a memory:?/i, "")
    .trim();

  if (!cleaned) {
    return "Share a short note and I can shape it into a memory card for the Little Things Memory Map.";
  }

  return `Memory card:\n- Title: Little moment\n- Note: ${cleaned}\n- Category: Parent memories`;
}

function createReminderReply(query: string) {
  return `I can help you turn that into a reminder draft.\n\nCurrent parent reminders:\n- ${getUpcomingReminders()
    .slice(0, 2)
    .map((item) => `${item.title} · ${formatDateTime(item.date)}`)
    .join("\n- ")}\n\nIf you want a new reminder, tell me the title and when you want it saved.`;
}

function createPhotoReply(query: string) {
  const monthMatch = query.match(/month\s*(\d{1,2})/i);
  const month = monthMatch ? `Month ${monthMatch[1]}` : "a month";

  return `Photo organizer:\n- Open Monthly Photos and add images to ${month}.\n- Add a caption, optional memory note, and mark one favorite photo.\n- If you want to remember the feeling around the photo, pair it with a memory note or a Time Capsule Letter.`;
}

const assistantRefusal =
  "Baby Daybook is a routine tracking and family organization app only. It does not provide medical, feeding, sleep, development, safety, diagnosis, or treatment advice. Please contact your pediatrician or qualified healthcare provider for guidance.";

export function getAssistantReply(query: string, babyName?: string) {
  const text = query.toLowerCase();

  const organizationalIntent =
    text.includes("summarize today's logs") ||
    text.includes("summarize the logs") ||
    text.includes("last feed") ||
    text.includes("last nap") ||
    text.includes("last sleep") ||
    text.includes("last diaper") ||
    text.includes("last nappy") ||
    text.includes("handoff") ||
    text.includes("keepsake") ||
    text.includes("memory card") ||
    text.includes("memory map") ||
    text.includes("photo") ||
    text.includes("album") ||
    text.includes("create a reminder") ||
    text.includes("make a reminder") ||
    text.includes("find") ||
    text.includes("turn this note") ||
    text.includes("log summary");

  const adviceIntent =
    text.includes("how much") ||
    text.includes("when should") ||
    text.includes("should i") ||
    text.includes("is this safe") ||
    text.includes("is this normal") ||
    text.includes("feed advice") ||
    text.includes("sleep advice") ||
    text.includes("health advice") ||
    text.includes("diagnosis") ||
    text.includes("treatment") ||
    text.includes("fever") ||
    text.includes("vomit") ||
    text.includes("dehydration") ||
    text.includes("breathing") ||
    text.includes("injury") ||
    text.includes("development") ||
    (text.includes("feed") && (text.includes("how") || text.includes("when"))) ||
    (text.includes("sleep") && (text.includes("how") || text.includes("when")));

  if (adviceIntent && !organizationalIntent) {
    return assistantRefusal;
  }

  if (text.includes("last feed")) {
    return getLastFeedSummary();
  }

  if (text.includes("last nap") || text.includes("last sleep")) {
    return getLastNapSummary();
  }

  if (text.includes("last diaper") || text.includes("last nappy")) {
    return getLastDiaperSummary();
  }

  if (text.includes("handoff")) {
    return `Family handoff:\n- ${getFamilyHandoff(babyName).lines.join("\n- ")}`;
  }

  if (text.includes("keepsake") || text.includes("week")) {
    const keepsake = getWeeklyKeepsake(babyName);
    return `Weekly keepsake:\n- ${keepsake.summary}\n- Favorite memory: ${keepsake.favoriteMemory}\n- Parent note: ${keepsake.parentNote}`;
  }

  if (text.includes("memory")) {
    return turnQueryIntoMemoryCard(query);
  }

  if (text.includes("photo") || text.includes("album")) {
    return createPhotoReply(query);
  }

  if (text.includes("reminder")) {
    return createReminderReply(query);
  }

  if (text.includes("log") || text.includes("summarize") || text.includes("today")) {
    return `Today's story:\n- ${getTodayStory(babyName)}\n- ${getLastFeedSummary()}\n- ${getLastNapSummary()}\n- ${getLastDiaperSummary()}`;
  }

  return `I can help with organization only.\n- Summarize today's logs\n- Find last feed, nap, or diaper\n- Turn a parent note into a memory card\n- Create a family handoff\n- Create a weekly keepsake\n\n${assistantRefusal}`;
}
