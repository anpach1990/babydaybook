"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyTextButton } from "@/components/ui/copy-text-button";
import { Card } from "@/components/ui/card";
import { useEmotionalMoments } from "@/components/babybrief/use-emotional-moments";
import { demoBaby, demoCaregivers } from "@/lib/babybrief/demo-data";
import { buildBabyJournalExport } from "@/lib/babybrief/emotional-moments";

export function EmotionalMomentsExportBuilder() {
  const { moments } = useEmotionalMoments();
  const [selectedIds, setSelectedIds] = useState<string[]>(moments.filter((moment) => moment.includeInExport).map((moment) => moment.id));

  const caregiverNames = useMemo(
    () => Object.fromEntries(demoCaregivers.map((caregiver) => [caregiver.id, caregiver.displayName])),
    []
  );

  const selectedMoments = moments.filter((moment) => selectedIds.includes(moment.id));
  const exportText = buildBabyJournalExport({
    babyName: demoBaby.name,
    caregiverNames,
    moments: selectedMoments
  });

  function toggleMoment(id: string) {
    setSelectedIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  return (
    <div className="space-y-6">
      <Card title="Choose moments for the baby journal" subtitle="Include the moments you want to keep, and leave out the ones that should stay private.">
        <div className="space-y-3">
          {moments.map((moment) => (
            <label key={moment.id} className="flex items-start gap-3 rounded-[1.2rem] bg-shell/60 px-4 py-3 text-sm leading-7 text-ink/72">
              <input type="checkbox" checked={selectedIds.includes(moment.id)} onChange={() => toggleMoment(moment.id)} />
              <span>
                <span className="font-semibold text-ink">{moment.title}</span> · {moment.momentType} ·{" "}
                {moment.visibility === "PRIVATE" ? "Private note" : "Family note"}
              </span>
            </label>
          ))}
        </div>
      </Card>

      <Card title="Baby Journal Export" subtitle="Shareable text now. PDF export can be added later.">
        <pre className="whitespace-pre-wrap rounded-[1.4rem] bg-linen/65 p-4 font-body text-sm leading-7 text-ink/80">
          {exportText}
        </pre>
        <div className="mt-5 flex flex-wrap gap-3">
          <CopyTextButton text={exportText} label="Copy baby journal" />
          <Button type="button" variant="secondary">
            PDF export coming soon
          </Button>
        </div>
      </Card>
    </div>
  );
}
