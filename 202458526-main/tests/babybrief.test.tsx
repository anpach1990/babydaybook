import { describe, expect, it } from "vitest";
import {
  demoCaregivers,
  demoEmotionalMoments,
  demoLogs,
  demoNightCarePlan,
  demoShifts,
  demoTakeoverRequests,
  demoQuestions,
  invisibleWorkTasks,
  supportCircleMembers,
  supportTasks
} from "@/lib/babybrief/demo-data";
import {
  buildBabyJournalExport,
  createEmotionalMoment,
  getExportableMoments,
  getVisibleMoments,
  hasClinicalEmotionLanguage
} from "@/lib/babybrief/emotional-moments";
import {
  createBottleLog,
  createDiaperLog,
  createFeedingLog,
  createMedicationLog,
  createObservationLog,
  createPumpingLog,
  createSleepLog,
  createTemperatureLog,
  createTrackerMoment,
  HOMEPAGE_ACTIONS_TITLE,
  DASHBOARD_QUICK_LOG_ACTIONS,
  getObservationEmergencyBanner,
  HOMEPAGE_PRIMARY_ACTIONS,
  NIGHT_QUICK_LOG_ACTIONS,
  NIGHT_CARD_TITLES,
  QUICK_TRACK_TITLE,
  RECENT_CARE_ENTRIES_TITLE,
  resolveTrackerPanelFromQuery,
  TRACKER_SECTION_TITLES
} from "@/lib/babybrief/logging";
import { BABYBRIEF_PRIMARY_NAV, LEGACY_LOG_ROUTE, TRACK_ROUTE } from "@/lib/babybrief/navigation";
import { getOneHandAccessibilityCopy } from "@/lib/babybrief/one-hand";
import { containsForbiddenMedicalPhrase, detectEmergencyKeywords, EMERGENCY_BANNER_TEXT } from "@/lib/babybrief/safety";
import {
  canAccessFeature,
  DEFAULT_SUBSCRIPTION,
  PRICING_COPY
} from "@/lib/subscription";
import {
  buildDoctorMessageDraft,
  buildNewbornPatternSummary,
  buildNightCarePlanDisplay,
  buildSupportCirclePermissions,
  buildVisitPrepSummary,
  generateHandoffSummary,
  generateTakeoverRequest,
  generateWhileYouSleptRecap,
  getCurrentShift,
  maybeBuildEmergencyBanner,
  calculateInvisibleWorkStats,
  calculateWorkloadStats
} from "@/lib/babybrief/summaries";
import { countLogsOfType, getLastLogOfType } from "@/lib/babybrief/selectors";

describe("BabyBrief summaries", () => {
  it("generates a factual handoff summary", () => {
    const result = generateHandoffSummary(demoLogs, demoCaregivers, "2026-04-27T22:00:00.000Z");
    expect(result.summary).toContain("Since");
    expect(result.summary).toContain("Last diaper");
    expect(result.summary).not.toContain("should");
  });

  it("calculates the current shift", () => {
    const shift = getCurrentShift(demoShifts, "2026-04-28T02:20:00.000Z");
    expect(shift?.id).toBe("shift-1");
  });

  it("formats the night care plan display", () => {
    const display = buildNightCarePlanDisplay(demoNightCarePlan, demoCaregivers);
    expect(display.firstShiftLabel).toBe("Jules");
    expect(display.shiftSummary.length).toBe(2);
  });

  it("generates a takeover request from recent facts", () => {
    const result = generateTakeoverRequest(
      demoLogs,
      demoCaregivers,
      "caregiver-jules",
      "need emotional reset",
      "2026-04-28T02:25:00.000Z"
    );
    expect(result).toContain("I need a break");
    expect(result).toContain("Last feed");
  });

  it("creates a while-you-slept recap", () => {
    const recap = generateWhileYouSleptRecap(demoLogs, "2026-04-27T23:00:00.000Z", "2026-04-28T06:30:00.000Z");
    expect(recap.title).toContain("While you slept");
    expect(recap.bullets.some((bullet) => bullet.includes("feeds"))).toBe(true);
  });

  it("computes caregiver workload stats", () => {
    const stats = calculateWorkloadStats(
      demoLogs,
      demoShifts,
      demoTakeoverRequests,
      demoCaregivers,
      "2026-04-21T00:00:00.000Z",
      "2026-04-28T23:59:00.000Z"
    );
    expect(stats).toHaveLength(demoCaregivers.length);
    expect(stats[0].feedsLogged).toBeGreaterThanOrEqual(0);
  });

  it("computes invisible work stats", () => {
    const stats = calculateInvisibleWorkStats(invisibleWorkTasks, demoCaregivers);
    expect(stats).toHaveLength(demoCaregivers.length);
    expect(stats.some((line) => line.completed > 0)).toBe(true);
  });

  it("builds a newborn pattern summary without medical conclusions", () => {
    const summary = buildNewbornPatternSummary(demoLogs);
    expect(summary.longestSleepStretchMinutes).toBeGreaterThan(0);
    expect(summary.typicalOvernightRhythm).toContain("Patterns from your logs");
  });

  it("builds a pediatrician visit prep summary", () => {
    const summary = buildVisitPrepSummary(demoLogs, "the last 24 hours");
    expect(summary.title).toContain("Pediatrician prep");
    expect(summary.bullets[0]).toContain("Feeding count");
  });

  it("builds a doctor message draft", () => {
    const draft = buildDoctorMessageDraft("Dr. Patel", demoLogs, demoQuestions, "the last 24 hours");
    expect(draft).toContain("Hi Dr. Patel");
    expect(draft).toContain("parent-entered");
  });
});

describe("BabyBrief safety rules", () => {
  it("detects emergency keywords", () => {
    expect(detectEmergencyKeywords("baby is not breathing")).toBe(true);
    expect(maybeBuildEmergencyBanner("blue lips after feeding")).toBe(EMERGENCY_BANNER_TEXT);
  });

  it("detects forbidden medical phrases", () => {
    expect(containsForbiddenMedicalPhrase("your baby is fine")).toBe(true);
    expect(containsForbiddenMedicalPhrase("Here are the logs from last night")).toBe(false);
  });
});

describe("Subscription access rules", () => {
  it("keeps free user access to free features", () => {
    expect(canAccessFeature("basic_logging", DEFAULT_SUBSCRIPTION)).toBe(true);
    expect(canAccessFeature("privacy_settings", DEFAULT_SUBSCRIPTION)).toBe(true);
    expect(canAccessFeature("night_care_plan", DEFAULT_SUBSCRIPTION)).toBe(false);
  });

  it("grants plus monthly access when active", () => {
    expect(
      canAccessFeature("night_care_plan", {
        ...DEFAULT_SUBSCRIPTION,
        subscriptionPlan: "PLUS_MONTHLY",
        subscriptionStatus: "active",
        currentPeriodEndsAt: "2099-01-01T00:00:00.000Z"
      })
    ).toBe(true);
  });

  it("grants plus annual access when active", () => {
    expect(
      canAccessFeature("admin_vault", {
        ...DEFAULT_SUBSCRIPTION,
        subscriptionPlan: "PLUS_ANNUAL",
        subscriptionStatus: "active",
        currentPeriodEndsAt: "2099-01-01T00:00:00.000Z"
      })
    ).toBe(true);
  });

  it("grants plus access during trial", () => {
    expect(
      canAccessFeature("while_you_slept", {
        ...DEFAULT_SUBSCRIPTION,
        subscriptionPlan: "PLUS_MONTHLY",
        subscriptionStatus: "trialing",
        trialEndsAt: "2099-01-01T00:00:00.000Z"
      })
    ).toBe(true);
  });

  it("falls back to free features when past due", () => {
    expect(
      canAccessFeature("workload_dashboard", {
        ...DEFAULT_SUBSCRIPTION,
        subscriptionPlan: "PLUS_MONTHLY",
        subscriptionStatus: "past_due",
        currentPeriodEndsAt: "2099-01-01T00:00:00.000Z"
      })
    ).toBe(false);
    expect(
      canAccessFeature("data_export", {
        ...DEFAULT_SUBSCRIPTION,
        subscriptionPlan: "PLUS_MONTHLY",
        subscriptionStatus: "past_due",
        currentPeriodEndsAt: "2099-01-01T00:00:00.000Z"
      })
    ).toBe(true);
  });

  it("keeps canceled user plus access until period end", () => {
    expect(
      canAccessFeature(
        "partner_check_in",
        {
          ...DEFAULT_SUBSCRIPTION,
          subscriptionPlan: "PLUS_ANNUAL",
          subscriptionStatus: "canceled",
          currentPeriodEndsAt: "2099-01-01T00:00:00.000Z"
        },
        new Date("2026-04-27T00:00:00.000Z")
      )
    ).toBe(true);
  });

  it("always keeps emergency banner and data deletion available", () => {
    expect(canAccessFeature("emergency_banner", DEFAULT_SUBSCRIPTION)).toBe(true);
    expect(canAccessFeature("data_deletion", DEFAULT_SUBSCRIPTION)).toBe(true);
  });

  it("includes correct 3-day trial pricing copy", () => {
    expect(PRICING_COPY.plusMonthly.trial).toContain("Free for 3 days");
    expect(PRICING_COPY.plusMonthly.trial).toContain("$5.99/month");
    expect(PRICING_COPY.plusAnnual.trial).toContain("Free for 3 days");
    expect(PRICING_COPY.plusAnnual.trial).toContain("$49/year");
  });
});

describe("BabyBrief privacy and sharing", () => {
  it("keeps support circle permissions explicit", () => {
    const permissions = buildSupportCirclePermissions(supportCircleMembers[0], supportTasks[1]);
    expect(permissions.canView).toBe(true);
    expect(permissions.canViewHealth).toBe(false);
  });
});

describe("One-hand mode accessibility basics", () => {
  it("returns the accessibility copy used by one-hand actions", () => {
    const config = getOneHandAccessibilityCopy("Night quick actions");
    expect(config.ariaLabel).toBe("Night quick actions");
    expect(config.supportText).toContain("Large actions");
    expect(config.minTargetClass).toContain("min-h");
  });
});

describe("Tracker interface", () => {
  it("uses Track in navigation and keeps the legacy log route constant", () => {
    expect(BABYBRIEF_PRIMARY_NAV.some((item) => item.href === TRACK_ROUTE && item.label === "Track")).toBe(true);
    expect(LEGACY_LOG_ROUTE).toBe("/log");
  });

  it("shows dashboard quick log buttons", () => {
    expect(DASHBOARD_QUICK_LOG_ACTIONS).toEqual(
      expect.arrayContaining(["Start feed", "End feed", "Add diaper", "Start sleep", "End sleep", "Add temperature", "Add note", "Add pumping", "Add bottle", "Record emotional moment"])
    );
  });

  it("homepage renders what can I do right now actions with the correct links", () => {
    expect(HOMEPAGE_ACTIONS_TITLE).toBe("What can I do right now?");
    expect(HOMEPAGE_PRIMARY_ACTIONS).toEqual([
      { label: "Track a feed", href: "/track?type=feeding" },
      { label: "Add diaper", href: "/track?type=diaper" },
      { label: "I need a break", href: "/takeover" },
      { label: "Record a moment", href: "/moments/new" }
    ]);
  });

  it("shows all log tracker sections", () => {
    expect(TRACKER_SECTION_TITLES).toEqual(
      expect.arrayContaining([
        "Feeding tracker",
        "Diaper tracker",
        "Sleep tracker",
        "Temperature tracker",
        "Observation and note tracker",
        "Medication and vitamin log",
        "Pumping tracker",
        "Bottle tracker",
        "Emotional Moments"
      ])
    );
  });

  it("does not show all tracker forms by default", () => {
    expect(resolveTrackerPanelFromQuery(null)).toBe(null);
  });

  it("each quick track query opens the correct form", () => {
    expect(resolveTrackerPanelFromQuery("feeding")).toBe("feeding");
    expect(resolveTrackerPanelFromQuery("diaper")).toBe("diaper");
    expect(resolveTrackerPanelFromQuery("sleep")).toBe("sleep");
    expect(resolveTrackerPanelFromQuery("temperature")).toBe("temperature");
    expect(resolveTrackerPanelFromQuery("observation")).toBe("observation");
    expect(resolveTrackerPanelFromQuery("medication")).toBe("medication");
    expect(resolveTrackerPanelFromQuery("pumping")).toBe("pumping");
    expect(resolveTrackerPanelFromQuery("bottle")).toBe("bottle");
    expect(resolveTrackerPanelFromQuery("moment")).toBe("moment");
  });

  it("keeps recent care entries near the top of track", () => {
    expect(QUICK_TRACK_TITLE).toBe("Quick track");
    expect(RECENT_CARE_ENTRIES_TITLE).toBe("Recent care entries");
  });

  it("shows night tracker buttons", () => {
    expect(NIGHT_QUICK_LOG_ACTIONS).toEqual(
      expect.arrayContaining(["Start feed", "Diaper", "Start sleep", "Temperature", "Note", "I need a break", "Record a moment"])
    );
  });

  it("keeps while you slept and one-tap handoff visible in night mode", () => {
    expect(NIGHT_CARD_TITLES).toContain("While You Slept");
    expect(NIGHT_CARD_TITLES).toContain("One-tap handoff");
  });

  it("creates feeding records", () => {
    const log = createFeedingLog({ caregiverId: "caregiver-jules", method: "bottle", amount: 90, unit: "ml", side: "none", startAt: "2026-04-28T01:00:00.000Z" });
    expect(log.type).toBe("feeding");
    expect(log.familyId).toBeTruthy();
  });

  it("creates diaper records", () => {
    const log = createDiaperLog({ caregiverId: "caregiver-jules", diaperKind: "wet" });
    expect(log.type).toBe("diaper");
  });

  it("creates sleep records", () => {
    const log = createSleepLog({ caregiverId: "caregiver-jules", startAt: "2026-04-28T02:00:00.000Z", endAt: "2026-04-28T03:00:00.000Z", durationMin: 60 });
    expect(log.type).toBe("sleep");
    expect(log.durationMin).toBe(60);
  });

  it("creates temperature records", () => {
    const log = createTemperatureLog({ caregiverId: "caregiver-jules", value: 98.6, unit: "F" });
    expect(log.type).toBe("temperature");
  });

  it("creates observation records and runs emergency keyword detection", () => {
    const log = createObservationLog({ caregiverId: "caregiver-jules", category: "other", severity: 3, text: "baby is not breathing" });
    expect(log.type).toBe("observation");
    expect(getObservationEmergencyBanner(log.text)).toBe(EMERGENCY_BANNER_TEXT);
  });

  it("creates medication records", () => {
    const log = createMedicationLog({ caregiverId: "caregiver-jules", name: "Vitamin D" });
    expect(log.type).toBe("medication");
  });

  it("creates pumping records", () => {
    const log = createPumpingLog({ caregiverId: "caregiver-jules", amount: 40, unit: "ml", side: "both" });
    expect(log.type).toBe("pumping");
  });

  it("creates bottle records", () => {
    const log = createBottleLog({ caregiverId: "caregiver-jules", bottleLabel: "Night bottle", amount: 90, unit: "ml", readyBottleStatus: "ready" });
    expect(log.type).toBe("bottle");
  });

  it("creates emotional moment records from the tracker", () => {
    const moment = createTrackerMoment({
      familyId: "family-1",
      babyId: "baby-1",
      caregiverId: "caregiver-1",
      title: "A small memory from today",
      body: "We made it through the middle-of-the-night handoff.",
      momentType: "Small win",
      occurredAt: "2026-04-28T05:10:00.000Z",
      visibility: "FAMILY",
      includeInExport: true
    });
    expect(moment.title).toBe("A small memory from today");
  });

  it("updates dashboard summary values after new logs are created", () => {
    const baseFeedCount = countLogsOfType(demoLogs, "feeding");
    const nextLogs = [
      createFeedingLog({ caregiverId: "caregiver-jules", method: "bottle", amount: 60, unit: "ml", startAt: "2026-04-28T10:20:00.000Z" }),
      ...demoLogs
    ];
    expect(countLogsOfType(nextLogs, "feeding")).toBe(baseFeedCount + 1);
    expect(getLastLogOfType(nextLogs, "feeding")?.loggedAt).toBe("2026-04-28T10:20:00.000Z");
  });
});

describe("Emotional Moments", () => {
  it("creates an emotional moment", () => {
    const moment = createEmotionalMoment({
      familyId: "family-1",
      babyId: "baby-1",
      caregiverId: "caregiver-1",
      title: "A small memory from today",
      body: "We got through the 5 AM stretch together.",
      momentType: "Small win",
      occurredAt: "2026-04-28T05:10:00.000Z",
      visibility: "PRIVATE",
      includeInExport: true,
      linkedLogId: "log-1"
    });
    expect(moment.title).toBe("A small memory from today");
    expect(moment.linkedLogId).toBe("log-1");
  });

  it("respects private vs shared visibility", () => {
    const visibleToMika = getVisibleMoments(demoEmotionalMoments, "caregiver-mika");
    expect(visibleToMika.some((moment) => moment.id === "moment-1")).toBe(true);
    expect(visibleToMika.some((moment) => moment.id === "moment-2")).toBe(true);

    const visibleToJules = getVisibleMoments(demoEmotionalMoments, "caregiver-jules");
    expect(visibleToJules.some((moment) => moment.id === "moment-2")).toBe(false);
  });

  it("includes and excludes moments from export correctly", () => {
    const exportable = getExportableMoments(demoEmotionalMoments);
    expect(exportable.some((moment) => moment.id === "moment-1")).toBe(true);
    expect(exportable.some((moment) => moment.id === "moment-2")).toBe(false);
  });

  it("keeps moment links to baby logs", () => {
    expect(demoEmotionalMoments[0].linkedLogId).toBe("sleep-3");
  });

  it("builds a baby journal export", () => {
    const text = buildBabyJournalExport({
      babyName: "Aurora",
      caregiverNames: { "caregiver-jules": "Jules", "caregiver-mika": "Mika" },
      moments: demoEmotionalMoments
    });
    expect(text).toContain("Baby Journal for Aurora");
    expect(text).toContain("Tiny midnight hand squeeze");
    expect(text).not.toContain("We made it through the fussy hour");
  });

  it("does not generate therapy or diagnosis language", () => {
    const text = buildBabyJournalExport({
      babyName: "Aurora",
      caregiverNames: { "caregiver-jules": "Jules", "caregiver-mika": "Mika" },
      moments: demoEmotionalMoments
    });
    expect(hasClinicalEmotionLanguage(text)).toBe(false);
    expect(text.toLowerCase()).not.toContain("therapy");
    expect(text.toLowerCase()).not.toContain("diagnosis");
  });
});
