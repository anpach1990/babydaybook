import { maybeBuildEmergencyBanner } from "@/lib/babybrief/summaries";
import { EMERGENCY_BANNER_TEXT } from "@/lib/babybrief/safety";

export function EmergencyKeywordBanner({ text }: { text: string }) {
  const message = maybeBuildEmergencyBanner(text);

  if (!message) return null;

  return (
    <div className="rounded-[1.4rem] border border-rose/35 bg-rose/10 px-4 py-3 text-sm font-semibold text-ink">
      {message || EMERGENCY_BANNER_TEXT}
    </div>
  );
}
