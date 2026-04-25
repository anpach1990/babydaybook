import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function MedicalDisclaimerPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <section className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="space-y-4">
          <Badge label="Medical disclaimer" tone="soft" />
          <SectionHeading
            title="Medical & Safety Disclaimer"
            description="Clear information about what Baby Daybook can and cannot do."
          />
        </div>
      </section>

      <Card title="General support only">
        <p className="text-sm leading-7 text-ink/80">
          Baby Daybook is for general parenting organization and educational support only. It is not medical advice,
          is not a medical device, and does not diagnose, treat, cure, or prevent any condition.
        </p>
      </Card>

      <Card title="Not for emergencies">
        <p className="text-sm leading-7 text-ink/80">
          Do not use Baby Daybook for emergencies. If your baby has trouble breathing, blue lips or face, unusual
          limpness, extreme sleepiness, dehydration signs or very few wet diapers, fever in a young baby, repeated
          vomiting, seizure, injury or fall concern, poor feeding with concerning symptoms, or if you feel something is
          seriously wrong, call emergency services or seek urgent medical care immediately.
        </p>
      </Card>

      <Card title="Every baby is different">
        <p className="text-sm leading-7 text-ink/80">
          Feeding, sleep, development, and behavior vary from baby to baby. App suggestions may be incomplete,
          inaccurate, delayed, or not appropriate for your child’s situation.
        </p>
      </Card>

      <Card title="Always consult a qualified clinician">
        <p className="text-sm leading-7 text-ink/80">
          Always contact your pediatrician or another qualified healthcare provider with questions about your baby’s
          feeding, sleep, development, health, medication, or safety. If you are unsure, ask a clinician rather than
          relying on the app alone.
        </p>
      </Card>

      <Card title="App store safety statement">
        <p className="text-sm leading-7 text-ink/80">
          Baby Daybook is not a medical device and does not diagnose, treat, cure, or prevent any medical condition.
        </p>
      </Card>
    </div>
  );
}
