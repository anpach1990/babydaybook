import { Badge } from "@/components/ui/badge";
import { MEDICAL_SAFETY_NOTICE } from "@/lib/babybrief/safety";

export function MedicalSafetyNotice({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-[1.6rem] border border-rose/25 bg-paper/90 p-4 shadow-soft">
      <div className="flex flex-wrap items-start gap-3">
        <Badge label="Safety notice" tone="accent" />
        <p className={`max-w-3xl text-sm leading-6 text-ink/70 ${compact ? "text-[13px]" : ""}`}>
          {MEDICAL_SAFETY_NOTICE}
        </p>
      </div>
    </div>
  );
}

