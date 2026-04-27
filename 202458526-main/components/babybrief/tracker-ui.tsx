"use client";

import { FormEvent, ReactNode, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useBabyLogs } from "@/components/babybrief/use-baby-logs";
import { useEmotionalMoments } from "@/components/babybrief/use-emotional-moments";
import { demoBaby, demoCaregivers, demoFamily, demoNightCarePlan, demoShifts } from "@/lib/babybrief/demo-data";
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
  DASHBOARD_QUICK_LOG_ACTIONS,
  getObservationEmergencyBanner,
  NIGHT_QUICK_LOG_ACTIONS,
  resolveTrackerPanelFromQuery,
  TRACKER_PANEL_OPTIONS,
  TRACKER_SECTION_TITLES
} from "@/lib/babybrief/logging";
import { generateHandoffSummary, generateWhileYouSleptRecap, getCurrentShift, getNextShift } from "@/lib/babybrief/summaries";
import { countLogsOfType, formatShortTime, getLastLogOfType, getSleepMinutes } from "@/lib/babybrief/selectors";
import type { BabyLog, EmotionalMomentType } from "@/lib/babybrief/types";
import type { TrackerPanelType } from "@/lib/babybrief/logging";

const caregiverOptions = demoCaregivers.filter((caregiver) => caregiver.role !== "viewer");
const momentTypes: EmotionalMomentType[] = [
  "Sweet moment",
  "First time",
  "Funny moment",
  "Hard moment",
  "Small win",
  "Gratitude",
  "Partner appreciation",
  "Baby milestone memory",
  "Family visit memory",
  "I want to remember this",
  "That was really hard"
];

const inputClass =
  "min-h-[48px] rounded-[1.2rem] border border-border/70 bg-white/90 px-4 text-sm text-ink outline-none transition focus:border-ink/20";
const textAreaClass =
  "min-h-[110px] rounded-[1.2rem] border border-border/70 bg-white/90 px-4 py-3 text-sm text-ink outline-none transition focus:border-ink/20";
type DashboardQuickAction = (typeof DASHBOARD_QUICK_LOG_ACTIONS)[number];
type NightQuickAction = (typeof NIGHT_QUICK_LOG_ACTIONS)[number];

function formatDateTimeInput(value = new Date().toISOString()) {
  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

function toIsoFromInput(value: string) {
  if (!value) return new Date().toISOString();
  return new Date(value).toISOString();
}

function formatLogLine(log: BabyLog) {
  switch (log.type) {
    case "feeding":
      return `${log.method}${log.amount ? ` · ${log.amount}${log.unit ?? ""}` : ""}${log.side ? ` · ${log.side}` : ""}`;
    case "diaper":
      return `${log.diaperKind}${log.color ? ` · ${log.color}` : ""}`;
    case "sleep":
      return `${log.endAt ? "ended" : "started"}${log.locationNote ? ` · ${log.locationNote}` : ""}`;
    case "temperature":
      return `${log.value}°${log.unit}`;
    case "observation":
      return `${log.category} · ${log.text}`;
    case "medication":
      return log.name;
    case "pumping":
      return `${log.amount ? `${log.amount}${log.unit ?? ""}` : "Logged"}${log.side ? ` · ${log.side}` : ""}`;
    case "bottle":
      return `${log.bottleLabel || "Bottle prep"}${log.amount ? ` · ${log.amount}${log.unit ?? ""}` : ""}`;
    default:
      return "log";
  }
}

function RecentLogsCard({ logs, title = "Recent care entries" }: { logs: BabyLog[]; title?: string }) {
  return (
    <Card title={title} subtitle="Newest entries first.">
      {logs.length ? (
        <ul className="space-y-3 text-sm leading-7 text-ink/72">
          {logs.map((log) => (
            <li key={log.id} className="rounded-[1.2rem] bg-linen/65 px-4 py-3">
              <span className="font-semibold text-ink">{formatShortTime(log.loggedAt)}</span> — {log.type} · {formatLogLine(log)}
              {log.note ? <span className="text-ink/58">{` · ${log.note}`}</span> : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm leading-7 text-ink/62">Nothing logged yet today. Start with one small entry.</p>
      )}
    </Card>
  );
}

function QuickMomentMiniForm({ onSaved }: { onSaved?: () => void }) {
  const { addMoment } = useEmotionalMoments();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [momentType, setMomentType] = useState<EmotionalMomentType>("Sweet moment");
  const [visibility, setVisibility] = useState<"PRIVATE" | "FAMILY">("FAMILY");
  const [includeInExport, setIncludeInExport] = useState(true);
  const [status, setStatus] = useState<string | null>(null);

  function submitMoment(event: FormEvent) {
    event.preventDefault();
    if (!title.trim() || !body.trim()) {
      setStatus("Add a title and a small note first.");
      return;
    }
    addMoment(
      createTrackerMoment({
        familyId: demoFamily.id,
        babyId: demoBaby.id,
        caregiverId: caregiverOptions[0]?.id ?? "caregiver-jules",
        title: title.trim(),
        body: body.trim(),
        momentType,
        occurredAt: new Date().toISOString(),
        visibility,
        includeInExport
      })
    );
    setTitle("");
    setBody("");
    setStatus("Moment saved.");
    onSaved?.();
  }

  return (
    <form className="grid gap-3 md:grid-cols-2" onSubmit={submitMoment}>
      <input className={inputClass} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Save this moment" />
      <select className={inputClass} value={momentType} onChange={(event) => setMomentType(event.target.value as EmotionalMomentType)}>
        {momentTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
      <textarea
        className={`md:col-span-2 ${textAreaClass}`}
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder="Tiny thing you don’t want to forget…"
      />
      <label className="flex items-center gap-2 text-sm text-ink/68">
        <input type="checkbox" checked={includeInExport} onChange={(event) => setIncludeInExport(event.target.checked)} />
        Add to baby journal
      </label>
      <select className={inputClass} value={visibility} onChange={(event) => setVisibility(event.target.value as "PRIVATE" | "FAMILY")}>
        <option value="PRIVATE">Private note</option>
        <option value="FAMILY">Share with partner</option>
      </select>
      <div className="md:col-span-2 flex flex-wrap items-center gap-3">
        <Button type="submit" className="min-h-[52px] rounded-full px-5">
          Save memory
        </Button>
        <span className="text-xs leading-6 text-ink/56">This is for remembering, not for judging.</span>
      </div>
      {status ? <p className="md:col-span-2 text-sm text-ink/62">{status}</p> : null}
    </form>
  );
}

export function DashboardTrackerSection() {
  const { logs, recentLogs, addLog, canPersist } = useBabyLogs();
  const lastFeed = getLastLogOfType(logs, "feeding");
  const lastDiaper = getLastLogOfType(logs, "diaper");
  const lastSleep = getLastLogOfType(logs, "sleep");
  const totalSleepHours = (getSleepMinutes(logs) / 60).toFixed(1);
  const [activePanel, setActivePanel] = useState<DashboardQuickAction | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [quickNote, setQuickNote] = useState("");

  function handleQuickAction(action: DashboardQuickAction) {
    if (action === "Add note" || action === "Record emotional moment" || action === "Add bottle" || action === "Add pumping" || action === "Add temperature" || action === "Add diaper") {
      setActivePanel((current) => (current === action ? null : action));
      return;
    }

    if (action === "Start feed") {
      addLog(createFeedingLog({ caregiverId: caregiverOptions[0].id, method: "bottle", amount: 75, unit: "ml", startAt: new Date().toISOString(), notes: "Quick start feed" }));
    } else if (action === "End feed") {
      addLog(createFeedingLog({ caregiverId: caregiverOptions[0].id, method: "bottle", amount: 75, unit: "ml", endAt: new Date().toISOString(), durationMin: 20, notes: "Quick end feed" }));
    } else if (action === "Start sleep") {
      addLog(createSleepLog({ caregiverId: caregiverOptions[0].id, startAt: new Date().toISOString(), notes: "Sleep started" }));
    } else if (action === "End sleep") {
      const endAt = new Date().toISOString();
      addLog(createSleepLog({ caregiverId: caregiverOptions[0].id, startAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(), endAt, durationMin: 45, notes: "Sleep ended" }));
    }

    setStatus(canPersist ? "Log saved." : "Saved in local demo mode for this browser session.");
  }

  function submitInline(event: FormEvent) {
    event.preventDefault();
    if (activePanel === "Add note") {
      if (!quickNote.trim()) return;
      addLog(createObservationLog({ caregiverId: caregiverOptions[0].id, category: "other", severity: 2, text: quickNote.trim(), notes: quickNote.trim() }));
      setQuickNote("");
      setStatus("Note saved.");
      setActivePanel(null);
    }
  }

  return (
    <div className="space-y-6">
      <Card title="Quick track" subtitle="Large actions for the next ten tired seconds.">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {DASHBOARD_QUICK_LOG_ACTIONS.map((action) => (
            <Button
              key={action}
              variant={action === "Record emotional moment" ? "soft" : "primary"}
              className="min-h-[64px] w-full rounded-[1.45rem] px-4 text-sm"
              onClick={() => handleQuickAction(action)}
            >
              {action}
            </Button>
          ))}
        </div>

        {activePanel === "Add note" ? (
          <form className="mt-5 grid gap-3 lg:grid-cols-[1fr_auto]" onSubmit={submitInline}>
            <input
              className={inputClass}
              value={quickNote}
              onChange={(event) => setQuickNote(event.target.value)}
              placeholder="Quick note for the next caregiver"
            />
            <Button type="submit" className="min-h-[52px] rounded-[1.25rem]">
              Save note
            </Button>
          </form>
        ) : null}

        {activePanel === "Add diaper" ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {["wet", "dirty", "both"].map((kind) => (
              <Button
                key={kind}
                variant="secondary"
                className="min-h-[52px] rounded-[1.25rem]"
                onClick={() => {
                  addLog(createDiaperLog({ caregiverId: caregiverOptions[0].id, diaperKind: kind as "wet" | "dirty" | "both" }));
                  setStatus("Diaper saved.");
                  setActivePanel(null);
                }}
              >
                {kind === "both" ? "Both" : `Add ${kind}`}
              </Button>
            ))}
          </div>
        ) : null}

        {activePanel === "Add temperature" ? (
          <div className="mt-5 grid gap-3 md:grid-cols-[1fr_1fr_auto]">
            <input id="dash-temp" className={inputClass} type="number" step="0.1" placeholder="Temperature" />
            <select id="dash-temp-unit" className={inputClass} defaultValue="F">
              <option value="F">Fahrenheit</option>
              <option value="C">Celsius</option>
            </select>
            <Button
              className="min-h-[52px] rounded-[1.25rem]"
              onClick={() => {
                const value = Number((document.getElementById("dash-temp") as HTMLInputElement | null)?.value || "0");
                const unit = ((document.getElementById("dash-temp-unit") as HTMLSelectElement | null)?.value || "F") as "F" | "C";
                if (!value) return;
                addLog(createTemperatureLog({ caregiverId: caregiverOptions[0].id, value, unit }));
                setStatus("Temperature saved.");
                setActivePanel(null);
              }}
            >
              Save temperature
            </Button>
          </div>
        ) : null}

        {activePanel === "Add pumping" ? (
          <div className="mt-5 grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
            <input id="dash-pump-amount" className={inputClass} type="number" placeholder="Amount" />
            <select id="dash-pump-unit" className={inputClass} defaultValue="ml">
              <option value="ml">ml</option>
              <option value="oz">oz</option>
            </select>
            <select id="dash-pump-side" className={inputClass} defaultValue="both">
              <option value="left">Left</option>
              <option value="right">Right</option>
              <option value="both">Both</option>
            </select>
            <Button
              className="min-h-[52px] rounded-[1.25rem]"
              onClick={() => {
                const amount = Number((document.getElementById("dash-pump-amount") as HTMLInputElement | null)?.value || "0");
                const unit = ((document.getElementById("dash-pump-unit") as HTMLSelectElement | null)?.value || "ml") as "ml" | "oz";
                const side = ((document.getElementById("dash-pump-side") as HTMLSelectElement | null)?.value || "both") as "left" | "right" | "both";
                addLog(createPumpingLog({ caregiverId: caregiverOptions[0].id, amount: amount || undefined, unit, side }));
                setStatus("Pumping log saved.");
                setActivePanel(null);
              }}
            >
              Save pumping
            </Button>
          </div>
        ) : null}

        {activePanel === "Add bottle" ? (
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <input id="dash-bottle-label" className={inputClass} placeholder="Bottle label" />
            <input id="dash-bottle-amount" className={inputClass} type="number" placeholder="Amount" />
            <input id="dash-bottle-location" className={inputClass} placeholder="Storage note" />
            <Button
              className="min-h-[52px] rounded-[1.25rem]"
              onClick={() => {
                const bottleLabel = (document.getElementById("dash-bottle-label") as HTMLInputElement | null)?.value || "";
                const amount = Number((document.getElementById("dash-bottle-amount") as HTMLInputElement | null)?.value || "0");
                const storageLocationNote = (document.getElementById("dash-bottle-location") as HTMLInputElement | null)?.value || "";
                addLog(
                  createBottleLog({
                    caregiverId: caregiverOptions[0].id,
                    bottleLabel,
                    amount: amount || undefined,
                    unit: "ml",
                    storageLocationNote,
                    cleaningStatus: "clean",
                    readyBottleStatus: "ready"
                  })
                );
                setStatus("Bottle saved.");
                setActivePanel(null);
              }}
            >
              Save bottle
            </Button>
          </div>
        ) : null}

        {activePanel === "Record emotional moment" ? (
          <div className="mt-5 rounded-[1.4rem] bg-linen/55 p-4">
            <QuickMomentMiniForm onSaved={() => setActivePanel(null)} />
          </div>
        ) : null}

        {status ? <p className="mt-4 text-sm text-ink/62">{status}</p> : null}
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Card className="p-4" title="Feeds logged">
          <p className="text-2xl font-semibold text-ink">{countLogsOfType(logs, "feeding")}</p>
        </Card>
        <Card className="p-4" title="Diapers logged">
          <p className="text-2xl font-semibold text-ink">{countLogsOfType(logs, "diaper")}</p>
        </Card>
        <Card className="p-4" title="Sleep logged">
          <p className="text-2xl font-semibold text-ink">{totalSleepHours} h</p>
        </Card>
        <Card className="p-4" title="Last feed">
          <p className="text-lg font-semibold text-ink">{formatShortTime(lastFeed?.loggedAt)}</p>
        </Card>
        <Card className="p-4" title="Last diaper">
          <p className="text-lg font-semibold text-ink">{formatShortTime(lastDiaper?.loggedAt)}</p>
        </Card>
      </div>

      <Card title="Today’s tracker summary" subtitle="Updates when you add a new log.">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.2rem] bg-linen/65 px-4 py-3 text-sm text-ink/72">
            <p className="text-xs uppercase tracking-[0.16em] text-ink/48">Last feed</p>
            <p className="mt-2 font-semibold text-ink">{formatShortTime(lastFeed?.loggedAt)}</p>
          </div>
          <div className="rounded-[1.2rem] bg-linen/65 px-4 py-3 text-sm text-ink/72">
            <p className="text-xs uppercase tracking-[0.16em] text-ink/48">Last diaper</p>
            <p className="mt-2 font-semibold text-ink">{formatShortTime(lastDiaper?.loggedAt)}</p>
          </div>
          <div className="rounded-[1.2rem] bg-linen/65 px-4 py-3 text-sm text-ink/72">
            <p className="text-xs uppercase tracking-[0.16em] text-ink/48">Last sleep end</p>
            <p className="mt-2 font-semibold text-ink">{lastSleep?.type === "sleep" ? formatShortTime(lastSleep.endAt || lastSleep.loggedAt) : "Not logged"}</p>
          </div>
        </div>
      </Card>

      <RecentLogsCard logs={recentLogs.slice(0, 8)} />
      {!canPersist ? <p className="text-xs leading-6 text-ink/52">Demo storage is local to this browser. Cloud accounts are required before real private sync.</p> : null}
    </div>
  );
}

function TrackerFieldGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{children}</div>;
}

export function FullTrackerBoard() {
  const searchParams = useSearchParams();
  const { addLog, recentLogs, canPersist } = useBabyLogs();
  const [trackerStatus, setTrackerStatus] = useState<string | null>(null);
  const [observationBanner, setObservationBanner] = useState<string | null>(null);
  const [activePanel, setActivePanel] = useState<TrackerPanelType | null>(
    resolveTrackerPanelFromQuery(searchParams.get("type"))
  );

  function saveAndNotify(log: BabyLog, message: string) {
    addLog(log);
    setTrackerStatus(message);
  }

  return (
    <div className="space-y-6">
      <Card title="Quick track" subtitle="Tap one thing, save it fast, and keep the rest of the screen calm.">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {TRACKER_PANEL_OPTIONS.map((action) => (
            <Button
              key={action.id}
              onClick={() => setActivePanel(action.id)}
              className="min-h-[60px] w-full rounded-[1.4rem]"
              variant={activePanel === action.id || (!activePanel && action.id === "feeding") ? "primary" : action.id === "moment" ? "soft" : "secondary"}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </Card>

      <RecentLogsCard logs={recentLogs.slice(0, 8)} />

      <div id="tracker-sections" className="grid gap-6">
        {activePanel === "feeding" && (
          <Card title={TRACKER_SECTION_TITLES[0]} subtitle="Breast, bottle, formula, or solids.">
            <FeedingForm onSave={(log) => saveAndNotify(log, "Feeding log saved.")} />
          </Card>
        )}
        {activePanel === "diaper" && (
          <Card title={TRACKER_SECTION_TITLES[1]} subtitle="Wet, dirty, or both.">
            <DiaperForm onSave={(log) => saveAndNotify(log, "Diaper log saved.")} />
          </Card>
        )}
        {activePanel === "sleep" && (
          <Card title={TRACKER_SECTION_TITLES[2]} subtitle="Start, end, duration, and location notes.">
            <SleepForm onSave={(log) => saveAndNotify(log, "Sleep log saved.")} />
          </Card>
        )}
        {activePanel === "temperature" && (
          <Card title={TRACKER_SECTION_TITLES[3]} subtitle="Factual temperature entries only.">
            <TemperatureForm onSave={(log) => saveAndNotify(log, "Temperature log saved.")} />
          </Card>
        )}
        {activePanel === "observation" && (
          <Card title={TRACKER_SECTION_TITLES[4]} subtitle="Observation notes with an urgent keyword banner when needed.">
            <ObservationForm
              onSave={(log, banner) => {
                saveAndNotify(log, "Observation saved.");
                setObservationBanner(banner);
              }}
            />
            {observationBanner ? <p className="mt-4 rounded-[1.1rem] bg-rose/12 px-4 py-3 text-sm font-semibold text-ink">{observationBanner}</p> : null}
          </Card>
        )}
        {activePanel === "medication" && (
          <Card title={TRACKER_SECTION_TITLES[5]} subtitle="User-entered medicine or vitamin name, time, and notes only.">
            <MedicationForm onSave={(log) => saveAndNotify(log, "Medication or vitamin log saved.")} />
          </Card>
        )}
        {activePanel === "pumping" && (
          <Card title={TRACKER_SECTION_TITLES[6]} subtitle="Track pumping with amount and side.">
            <PumpingForm onSave={(log) => saveAndNotify(log, "Pumping log saved.")} />
          </Card>
        )}
        {activePanel === "bottle" && (
          <Card title={TRACKER_SECTION_TITLES[7]} subtitle="Bottle prep, cleaning, and ready status.">
            <BottleForm onSave={(log) => saveAndNotify(log, "Bottle log saved.")} />
          </Card>
        )}
        {activePanel === "moment" && (
          <Card title={TRACKER_SECTION_TITLES[8]} subtitle="Save the tiny things you do not want to forget.">
            <QuickMomentMiniForm />
          </Card>
        )}
      </div>

      {trackerStatus ? <p className="text-sm text-ink/62">{trackerStatus}</p> : null}
      {!canPersist ? <p className="text-xs leading-6 text-ink/52">Demo storage is local to this browser. Cloud accounts are required before real private sync.</p> : null}
      <nav className="fixed inset-x-0 bottom-[72px] z-10 mx-auto w-full max-w-6xl px-4 sm:hidden">
        <div className="rounded-[1.5rem] border border-white/70 bg-paper/95 px-2 py-2 shadow-card">
          <ul className="grid grid-cols-5 gap-1.5">
            {TRACKER_PANEL_OPTIONS.filter((item) => ["feeding", "diaper", "sleep", "observation", "moment"].includes(item.id)).map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActivePanel(item.id)}
                  className={`w-full rounded-full px-2 py-3 text-[11px] font-semibold tracking-[0.08em] ${activePanel === item.id ? "bg-ink text-paper" : "text-ink/62"}`}
                >
                  {item.shortLabel}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}

export function NightTrackerPanel() {
  const { logs, recentLogs, addLog, setLogs, canPersist } = useBabyLogs();
  const [status, setStatus] = useState("Keep it simple. One tap is enough.");
  const [activePanel, setActivePanel] = useState<NightQuickAction | null>(null);
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);

  const currentShift = getCurrentShift(demoShifts, "2026-04-28T02:45:00.000Z");
  const nextShift = getNextShift(demoShifts, "2026-04-28T02:45:00.000Z");
  const lastFeed = getLastLogOfType(logs, "feeding");
  const lastDiaper = getLastLogOfType(logs, "diaper");
  const lastSleep = getLastLogOfType(logs, "sleep");
  const handoff = generateHandoffSummary(logs, demoCaregivers, "2026-04-27T22:00:00.000Z");
  const recap = generateWhileYouSleptRecap(logs, "2026-04-27T23:00:00.000Z", "2026-04-28T06:30:00.000Z");

  function saveNightLog(log: BabyLog, message: string) {
    addLog(log);
    setLastAddedId(log.id);
    setStatus(message);
    setActivePanel(null);
  }

  function undoLast() {
    if (!lastAddedId) return;
    setLogs((current) => current.filter((log) => log.id !== lastAddedId));
    setStatus("Last night log removed.");
    setLastAddedId(null);
  }

  return (
    <div className="space-y-6 rounded-[2rem] border border-white/10 bg-[#171312] p-4 text-paper shadow-card sm:p-6">
      <section className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/50">Night shift mode</p>
          <h1 className="mt-2 font-heading text-4xl leading-tight">Actual night logging, right above the fold.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-paper/70">
            Large taps, low-brightness panels, and factual logs only.
          </p>
        </div>
        <div className="rounded-[1.6rem] border border-white/10 bg-white/6 px-4 py-3 text-sm text-paper/72">{status}</div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {NIGHT_QUICK_LOG_ACTIONS.map((action) => (
          <Button
            key={action}
            variant="ghost"
            className="min-h-[76px] w-full rounded-[1.5rem] bg-[#251f1e] px-4 text-base text-paper hover:bg-[#312927]"
            onClick={() => {
              if (action === "I need a break") {
                setStatus("You can ask for relief without rewriting the whole night.");
                return;
              }
              if (action === "Record a moment" || action === "Diaper" || action === "Temperature" || action === "Note") {
                setActivePanel((current) => (current === action ? null : action));
                return;
              }
              if (action === "Start feed") {
                saveNightLog(createFeedingLog({ caregiverId: caregiverOptions[0].id, method: "bottle", amount: 75, unit: "ml", startAt: new Date().toISOString(), notes: "Night feed started" }), "Night feed started.");
              }
              if (action === "Start sleep") {
                saveNightLog(createSleepLog({ caregiverId: caregiverOptions[0].id, startAt: new Date().toISOString(), notes: "Sleep started" }), "Sleep started saved.");
              }
            }}
          >
            {action}
          </Button>
        ))}
      </div>

      {activePanel === "Diaper" ? (
        <div className="grid gap-3 sm:grid-cols-3">
          {["wet", "dirty", "both"].map((kind) => (
            <Button
              key={kind}
              variant="secondary"
              className="min-h-[56px] rounded-[1.3rem]"
              onClick={() => saveNightLog(createDiaperLog({ caregiverId: caregiverOptions[0].id, diaperKind: kind as "wet" | "dirty" | "both" }), "Night diaper saved.")}
            >
              {kind === "both" ? "Both" : kind}
            </Button>
          ))}
        </div>
      ) : null}

      {activePanel === "Temperature" ? (
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
          <input id="night-temp-value" className={`${inputClass} border-white/10 bg-[#251f1e] text-paper`} type="number" step="0.1" placeholder="Temperature" />
          <select id="night-temp-unit" className={`${inputClass} border-white/10 bg-[#251f1e] text-paper`} defaultValue="F">
            <option value="F">Fahrenheit</option>
            <option value="C">Celsius</option>
          </select>
          <Button
            className="min-h-[56px] rounded-[1.3rem]"
            onClick={() => {
              const value = Number((document.getElementById("night-temp-value") as HTMLInputElement | null)?.value || "0");
              const unit = ((document.getElementById("night-temp-unit") as HTMLSelectElement | null)?.value || "F") as "F" | "C";
              if (!value) return;
              saveNightLog(createTemperatureLog({ caregiverId: caregiverOptions[0].id, value, unit }), "Night temperature saved.");
            }}
          >
            Save temperature
          </Button>
        </div>
      ) : null}

      {activePanel === "Note" ? <NightNoteForm onSave={(log, banner) => saveNightLog(log, banner ?? "Night note saved.")} /> : null}
      {activePanel === "Record a moment" ? (
        <div className="rounded-[1.5rem] border border-white/10 bg-white/6 p-4">
          <QuickMomentMiniForm onSaved={() => setActivePanel(null)} />
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <NightStat label="Last feed" value={formatShortTime(lastFeed?.loggedAt)} />
        <NightStat label="Last diaper" value={formatShortTime(lastDiaper?.loggedAt)} />
        <NightStat label="Last sleep" value={lastSleep?.type === "sleep" ? formatShortTime(lastSleep.endAt || lastSleep.loggedAt) : "Not logged"} />
        <NightStat label="Current shift" value={currentShift?.notes || "No current shift"} />
        <NightStat label="Next shift" value={nextShift?.notes || demoNightCarePlan.shiftTimes[1]?.label || "Parent-entered later"} />
      </div>

      <section className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
        <Card className="border-white/10 bg-white/6 p-4 text-paper" title="One-tap handoff" subtitle="Copy the facts and keep moving.">
          <pre className="whitespace-pre-wrap rounded-[1.2rem] bg-[#251f1e] p-4 text-sm leading-7 text-paper/78">{handoff.summary}</pre>
          <div className="mt-4 flex flex-wrap gap-3">
            <ButtonLink href="/handoff">Open handoff</ButtonLink>
            <ButtonLink href="/takeover" variant="soft">
              I need a break
            </ButtonLink>
          </div>
        </Card>
        <Card className="border-white/10 bg-white/6 p-4 text-paper" title="While You Slept" subtitle={recap.title}>
          <ul className="space-y-3 text-sm leading-7 text-paper/72">
            {recap.bullets.map((bullet) => (
              <li key={bullet} className="rounded-[1.2rem] bg-[#251f1e] px-4 py-3">
                {bullet}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <RecentNightLogs logs={recentLogs.slice(0, 8)} onUndo={undoLast} />
        <section className="rounded-[1.8rem] border border-white/10 bg-white/6 p-4">
          <div className="mb-5 space-y-1">
            <h2 className="text-lg font-semibold text-paper">Tonight’s plan</h2>
            <p className="text-sm leading-6 text-paper/62">Only parent-written logistics.</p>
          </div>
          <ul className="space-y-3 text-sm leading-7 text-paper/72">
            <li className="rounded-[1.2rem] bg-[#251f1e] px-4 py-3">{demoNightCarePlan.wakeUpRules}</li>
            <li className="rounded-[1.2rem] bg-[#251f1e] px-4 py-3">{demoNightCarePlan.bottleNotes}</li>
            <li className="rounded-[1.2rem] bg-[#251f1e] px-4 py-3">{demoNightCarePlan.doNotWakeUnless}</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-3">
            <ButtonLink href="/takeover" variant="soft">
              I need a break
            </ButtonLink>
            <ButtonLink href="/moments/new" variant="secondary">
              Record a moment
            </ButtonLink>
          </div>
          {!canPersist ? <p className="mt-4 text-xs leading-6 text-paper/48">Demo storage is local to this browser. Cloud accounts are required before real private sync.</p> : null}
        </section>
      </div>
    </div>
  );
}

function NightStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/6 px-4 py-4">
      <p className="text-[11px] uppercase tracking-[0.16em] text-paper/48">{label}</p>
      <p className="mt-2 text-lg font-semibold">{value}</p>
    </div>
  );
}

function RecentNightLogs({ logs, onUndo }: { logs: BabyLog[]; onUndo: () => void }) {
  return (
    <section className="rounded-[1.8rem] border border-white/10 bg-white/6 p-4">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-paper">Recent night logs</h2>
        <button type="button" onClick={onUndo} className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-xs font-semibold text-paper/78">
          Undo last
        </button>
      </div>
      {logs.length ? (
        <ul className="space-y-3 text-sm leading-7 text-paper/72">
          {logs.map((log) => (
            <li key={log.id} className="rounded-[1.2rem] bg-[#251f1e] px-4 py-3">
              <span className="font-semibold text-paper">{formatShortTime(log.loggedAt)}</span> — {log.type} · {formatLogLine(log)}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm leading-7 text-paper/66">Nothing logged yet tonight. One quick tap is enough.</p>
      )}
    </section>
  );
}

function NightNoteForm({ onSave }: { onSave: (log: BabyLog, banner: string | null) => void }) {
  const [note, setNote] = useState("");
  return (
    <div className="grid gap-3 md:grid-cols-[1fr_auto]">
      <input
        className={`${inputClass} border-white/10 bg-[#251f1e] text-paper placeholder:text-paper/40`}
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Quick night note"
      />
      <Button
        className="min-h-[56px] rounded-[1.3rem]"
        onClick={() => {
          if (!note.trim()) return;
          const banner = getObservationEmergencyBanner(note.trim());
          onSave(createObservationLog({ caregiverId: caregiverOptions[0].id, category: "other", severity: 2, text: note.trim(), notes: note.trim() }), banner);
          setNote("");
        }}
      >
        Save note
      </Button>
    </div>
  );
}

function FeedingForm({ onSave }: { onSave: (log: BabyLog) => void }) {
  const [form, setForm] = useState({
    method: "breast" as const,
    amount: "",
    unit: "ml" as "ml" | "oz",
    side: "none" as "left" | "right" | "both" | "none",
    startAt: formatDateTimeInput(),
    endAt: "",
    duration: "",
    notes: "",
    caregiverId: caregiverOptions[0].id
  });

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(
          createFeedingLog({
            caregiverId: form.caregiverId,
            method: form.method,
            amount: form.amount ? Number(form.amount) : undefined,
            unit: form.unit,
            side: form.side,
            startAt: toIsoFromInput(form.startAt),
            endAt: form.endAt ? toIsoFromInput(form.endAt) : undefined,
            durationMin: form.duration ? Number(form.duration) : undefined,
            notes: form.notes
          })
        );
      }}
    >
      <TrackerFieldGrid>
        <select className={inputClass} value={form.method} onChange={(event) => setForm((current) => ({ ...current, method: event.target.value as typeof current.method }))}>
          <option value="breast">Breast</option>
          <option value="bottle">Bottle</option>
          <option value="formula">Formula</option>
          <option value="solids">Solids</option>
        </select>
        <input className={inputClass} value={form.amount} onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))} placeholder="Amount" type="number" />
        <select className={inputClass} value={form.unit} onChange={(event) => setForm((current) => ({ ...current, unit: event.target.value as "ml" | "oz" }))}>
          <option value="ml">ml</option>
          <option value="oz">oz</option>
        </select>
        <select className={inputClass} value={form.side} onChange={(event) => setForm((current) => ({ ...current, side: event.target.value as typeof current.side }))}>
          <option value="left">Left</option>
          <option value="right">Right</option>
          <option value="both">Both</option>
          <option value="none">None</option>
        </select>
        <input className={inputClass} type="datetime-local" value={form.startAt} onChange={(event) => setForm((current) => ({ ...current, startAt: event.target.value }))} />
        <input className={inputClass} type="datetime-local" value={form.endAt} onChange={(event) => setForm((current) => ({ ...current, endAt: event.target.value }))} />
        <input className={inputClass} type="number" value={form.duration} onChange={(event) => setForm((current) => ({ ...current, duration: event.target.value }))} placeholder="Duration (min)" />
        <select className={inputClass} value={form.caregiverId} onChange={(event) => setForm((current) => ({ ...current, caregiverId: event.target.value }))}>
          {caregiverOptions.map((caregiver) => (
            <option key={caregiver.id} value={caregiver.id}>
              {caregiver.displayName}
            </option>
          ))}
        </select>
      </TrackerFieldGrid>
      <textarea className={textAreaClass} value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} placeholder="Notes" />
      <Button type="submit">Save feeding log</Button>
    </form>
  );
}

function DiaperForm({ onSave }: { onSave: (log: BabyLog) => void }) {
  const [form, setForm] = useState({ diaperKind: "wet" as const, color: "", notes: "", loggedAt: formatDateTimeInput(), caregiverId: caregiverOptions[0].id });
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(createDiaperLog({ caregiverId: form.caregiverId, diaperKind: form.diaperKind, color: form.color, notes: form.notes, loggedAt: toIsoFromInput(form.loggedAt) }));
      }}
    >
      <TrackerFieldGrid>
        <select className={inputClass} value={form.diaperKind} onChange={(event) => setForm((current) => ({ ...current, diaperKind: event.target.value as typeof current.diaperKind }))}>
          <option value="wet">Wet</option>
          <option value="dirty">Dirty</option>
          <option value="both">Both</option>
        </select>
        <input className={inputClass} value={form.color} onChange={(event) => setForm((current) => ({ ...current, color: event.target.value }))} placeholder="Color or note" />
        <input className={inputClass} type="datetime-local" value={form.loggedAt} onChange={(event) => setForm((current) => ({ ...current, loggedAt: event.target.value }))} />
        <select className={inputClass} value={form.caregiverId} onChange={(event) => setForm((current) => ({ ...current, caregiverId: event.target.value }))}>
          {caregiverOptions.map((caregiver) => (
            <option key={caregiver.id} value={caregiver.id}>
              {caregiver.displayName}
            </option>
          ))}
        </select>
      </TrackerFieldGrid>
      <textarea className={textAreaClass} value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} placeholder="Notes" />
      <Button type="submit">Save diaper log</Button>
    </form>
  );
}

function SleepForm({ onSave }: { onSave: (log: BabyLog) => void }) {
  const [form, setForm] = useState({ startAt: formatDateTimeInput(), endAt: "", duration: "", locationNote: "", notes: "", caregiverId: caregiverOptions[0].id });
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(
          createSleepLog({
            caregiverId: form.caregiverId,
            startAt: toIsoFromInput(form.startAt),
            endAt: form.endAt ? toIsoFromInput(form.endAt) : undefined,
            durationMin: form.duration ? Number(form.duration) : undefined,
            locationNote: form.locationNote,
            notes: form.notes
          })
        );
      }}
    >
      <TrackerFieldGrid>
        <input className={inputClass} type="datetime-local" value={form.startAt} onChange={(event) => setForm((current) => ({ ...current, startAt: event.target.value }))} />
        <input className={inputClass} type="datetime-local" value={form.endAt} onChange={(event) => setForm((current) => ({ ...current, endAt: event.target.value }))} />
        <input className={inputClass} type="number" value={form.duration} onChange={(event) => setForm((current) => ({ ...current, duration: event.target.value }))} placeholder="Duration (min)" />
        <input className={inputClass} value={form.locationNote} onChange={(event) => setForm((current) => ({ ...current, locationNote: event.target.value }))} placeholder="Sleep location note" />
        <select className={inputClass} value={form.caregiverId} onChange={(event) => setForm((current) => ({ ...current, caregiverId: event.target.value }))}>
          {caregiverOptions.map((caregiver) => (
            <option key={caregiver.id} value={caregiver.id}>
              {caregiver.displayName}
            </option>
          ))}
        </select>
      </TrackerFieldGrid>
      <textarea className={textAreaClass} value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} placeholder="Notes" />
      <Button type="submit">Save sleep log</Button>
    </form>
  );
}

function TemperatureForm({ onSave }: { onSave: (log: BabyLog) => void }) {
  const [form, setForm] = useState({ value: "", unit: "F" as "F" | "C", loggedAt: formatDateTimeInput(), notes: "", caregiverId: caregiverOptions[0].id });
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (!form.value) return;
        onSave(createTemperatureLog({ caregiverId: form.caregiverId, value: Number(form.value), unit: form.unit, notes: form.notes, loggedAt: toIsoFromInput(form.loggedAt) }));
      }}
    >
      <TrackerFieldGrid>
        <input className={inputClass} value={form.value} onChange={(event) => setForm((current) => ({ ...current, value: event.target.value }))} type="number" step="0.1" placeholder="Value" />
        <select className={inputClass} value={form.unit} onChange={(event) => setForm((current) => ({ ...current, unit: event.target.value as "F" | "C" }))}>
          <option value="F">Fahrenheit</option>
          <option value="C">Celsius</option>
        </select>
        <input className={inputClass} type="datetime-local" value={form.loggedAt} onChange={(event) => setForm((current) => ({ ...current, loggedAt: event.target.value }))} />
      </TrackerFieldGrid>
      <textarea className={textAreaClass} value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} placeholder="Notes" />
      <Button type="submit">Save temperature log</Button>
    </form>
  );
}

function ObservationForm({ onSave }: { onSave: (log: BabyLog, banner: string | null) => void }) {
  const [form, setForm] = useState({ category: "other" as const, severity: "2", text: "", notes: "", loggedAt: formatDateTimeInput(), caregiverId: caregiverOptions[0].id });
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (!form.text.trim()) return;
        const banner = getObservationEmergencyBanner(form.text.trim());
        onSave(
          createObservationLog({
            caregiverId: form.caregiverId,
            category: form.category,
            severity: Number(form.severity) as 1 | 2 | 3 | 4 | 5,
            text: form.text.trim(),
            notes: form.notes,
            loggedAt: toIsoFromInput(form.loggedAt)
          }),
          banner
        );
      }}
    >
      <TrackerFieldGrid>
        <select className={inputClass} value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value as typeof current.category }))}>
          <option value="digestion">Digestion</option>
          <option value="sleep">Sleep</option>
          <option value="mood">Mood</option>
          <option value="skin">Skin</option>
          <option value="breathing">Breathing</option>
          <option value="other">Other</option>
        </select>
        <select className={inputClass} value={form.severity} onChange={(event) => setForm((current) => ({ ...current, severity: event.target.value }))}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>
        <input className={inputClass} type="datetime-local" value={form.loggedAt} onChange={(event) => setForm((current) => ({ ...current, loggedAt: event.target.value }))} />
      </TrackerFieldGrid>
      <textarea className={textAreaClass} value={form.text} onChange={(event) => setForm((current) => ({ ...current, text: event.target.value }))} placeholder="Observation note" />
      <textarea className={textAreaClass} value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} placeholder="Extra note" />
      <Button type="submit">Save observation</Button>
    </form>
  );
}

function MedicationForm({ onSave }: { onSave: (log: BabyLog) => void }) {
  const [form, setForm] = useState({ name: "", loggedAt: formatDateTimeInput(), notes: "", caregiverId: caregiverOptions[0].id });
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (!form.name.trim()) return;
        onSave(createMedicationLog({ caregiverId: form.caregiverId, name: form.name.trim(), notes: form.notes, loggedAt: toIsoFromInput(form.loggedAt) }));
      }}
    >
      <TrackerFieldGrid>
        <input className={inputClass} value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="User-entered name" />
        <input className={inputClass} type="datetime-local" value={form.loggedAt} onChange={(event) => setForm((current) => ({ ...current, loggedAt: event.target.value }))} />
      </TrackerFieldGrid>
      <textarea className={textAreaClass} value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} placeholder="Notes" />
      <p className="text-xs leading-6 text-ink/54">No medicine recommendation, dosage calculation, or treatment suggestion is provided here.</p>
      <Button type="submit">Save medication or vitamin log</Button>
    </form>
  );
}

function PumpingForm({ onSave }: { onSave: (log: BabyLog) => void }) {
  const [form, setForm] = useState({ loggedAt: formatDateTimeInput(), amount: "", unit: "ml" as "ml" | "oz", side: "both" as "left" | "right" | "both", notes: "", caregiverId: caregiverOptions[0].id });
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(createPumpingLog({ caregiverId: form.caregiverId, loggedAt: toIsoFromInput(form.loggedAt), amount: form.amount ? Number(form.amount) : undefined, unit: form.unit, side: form.side, notes: form.notes }));
      }}
    >
      <TrackerFieldGrid>
        <input className={inputClass} type="datetime-local" value={form.loggedAt} onChange={(event) => setForm((current) => ({ ...current, loggedAt: event.target.value }))} />
        <input className={inputClass} type="number" value={form.amount} onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))} placeholder="Amount" />
        <select className={inputClass} value={form.unit} onChange={(event) => setForm((current) => ({ ...current, unit: event.target.value as "ml" | "oz" }))}>
          <option value="ml">ml</option>
          <option value="oz">oz</option>
        </select>
        <select className={inputClass} value={form.side} onChange={(event) => setForm((current) => ({ ...current, side: event.target.value as "left" | "right" | "both" }))}>
          <option value="left">Left</option>
          <option value="right">Right</option>
          <option value="both">Both</option>
        </select>
      </TrackerFieldGrid>
      <textarea className={textAreaClass} value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} placeholder="Notes" />
      <Button type="submit">Save pumping log</Button>
    </form>
  );
}

function BottleForm({ onSave }: { onSave: (log: BabyLog) => void }) {
  const [form, setForm] = useState({
    loggedAt: formatDateTimeInput(),
    bottleLabel: "",
    amount: "",
    unit: "ml" as "ml" | "oz",
    storageLocationNote: "",
    cleaningStatus: "clean" as "clean" | "needs cleaning",
    readyBottleStatus: "ready" as "ready" | "not ready",
    notes: "",
    caregiverId: caregiverOptions[0].id
  });
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(
          createBottleLog({
            caregiverId: form.caregiverId,
            loggedAt: toIsoFromInput(form.loggedAt),
            bottleLabel: form.bottleLabel,
            amount: form.amount ? Number(form.amount) : undefined,
            unit: form.unit,
            storageLocationNote: form.storageLocationNote,
            cleaningStatus: form.cleaningStatus,
            readyBottleStatus: form.readyBottleStatus,
            notes: form.notes
          })
        );
      }}
    >
      <TrackerFieldGrid>
        <input className={inputClass} type="datetime-local" value={form.loggedAt} onChange={(event) => setForm((current) => ({ ...current, loggedAt: event.target.value }))} />
        <input className={inputClass} value={form.bottleLabel} onChange={(event) => setForm((current) => ({ ...current, bottleLabel: event.target.value }))} placeholder="Bottle label" />
        <input className={inputClass} type="number" value={form.amount} onChange={(event) => setForm((current) => ({ ...current, amount: event.target.value }))} placeholder="Amount" />
        <select className={inputClass} value={form.unit} onChange={(event) => setForm((current) => ({ ...current, unit: event.target.value as "ml" | "oz" }))}>
          <option value="ml">ml</option>
          <option value="oz">oz</option>
        </select>
        <input className={inputClass} value={form.storageLocationNote} onChange={(event) => setForm((current) => ({ ...current, storageLocationNote: event.target.value }))} placeholder="Storage location note" />
        <select className={inputClass} value={form.cleaningStatus} onChange={(event) => setForm((current) => ({ ...current, cleaningStatus: event.target.value as "clean" | "needs cleaning" }))}>
          <option value="clean">Clean</option>
          <option value="needs cleaning">Needs cleaning</option>
        </select>
        <select className={inputClass} value={form.readyBottleStatus} onChange={(event) => setForm((current) => ({ ...current, readyBottleStatus: event.target.value as "ready" | "not ready" }))}>
          <option value="ready">Ready bottle</option>
          <option value="not ready">Not ready</option>
        </select>
      </TrackerFieldGrid>
      <textarea className={textAreaClass} value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} placeholder="Notes" />
      <Button type="submit">Save bottle log</Button>
    </form>
  );
}
