import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { NightShiftMode } from "@/components/babybrief/night-shift-mode";

export default function NightPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <MedicalSafetyNotice compact />
      <NightShiftMode />
    </div>
  );
}

