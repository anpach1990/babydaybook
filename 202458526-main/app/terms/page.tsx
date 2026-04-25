import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function TermsPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <section className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="space-y-4">
          <Badge label="Terms" tone="soft" />
          <SectionHeading
            title="Terms of Use"
            description="Important information about how Baby Daybook should be used."
          />
        </div>
      </section>

      <Card title="General purpose">
        <p className="text-sm leading-7 text-ink/80">
          Baby Daybook is designed to provide routine tracking, family organization, and private memory keeping only.
          It may offer summaries, reminders, and organizational views based on information entered into the app.
        </p>
      </Card>

      <Card title="Not medical advice">
        <p className="text-sm leading-7 text-ink/80">
          Baby Daybook is not medical advice, is not a medical device, and does not diagnose, treat, cure, or prevent
          any medical condition. It is not a substitute for a pediatrician or other qualified healthcare provider.
        </p>
      </Card>

      <Card title="No emergency use">
        <p className="text-sm leading-7 text-ink/80">
          The app should not be used in an emergency. If your baby has trouble breathing, blue lips or face, unusual
          limpness, extreme sleepiness, signs of dehydration, fever in a young baby, repeated vomiting, seizure,
          injury, poor feeding with concerning symptoms, or if you feel something is seriously wrong, contact your
          pediatrician, urgent care, or emergency services immediately.
        </p>
      </Card>

      <Card title="User responsibility">
        <p className="text-sm leading-7 text-ink/80">
          Suggestions in the app may be inaccurate, incomplete, delayed, or not suitable for your situation. You are
          responsible for verifying information, using your own judgment, and making care decisions for your child.
          Parents and caregivers remain fully responsible for all care decisions.
        </p>
      </Card>

      <Card title="Pricing and subscriptions">
        <p className="text-sm leading-7 text-ink/80">
          Baby Daybook currently offers free private beta access. No payment details are needed during private beta.
          Premium is planned at $5/month, and no subscription charge is collected until payment processing is
          implemented. Once subscriptions are active, billing and cancellation will be handled by the payment provider.
        </p>
      </Card>

      <Card title="No warranties and limitation of liability">
        <p className="text-sm leading-7 text-ink/80">
          To the fullest extent permitted by law, Baby Daybook is provided “as is” and “as available,” without
          warranties of any kind. Baby Daybook and its operators disclaim all warranties, express or implied, and will
          not be liable for indirect, incidental, consequential, special, exemplary, or punitive damages arising from
          your use of the app.
        </p>
      </Card>

      <Card title="Changes and contact">
        <p className="text-sm leading-7 text-ink/80">
          These terms may change from time to time. Continued use of the app after updates means you accept the updated
          terms. For questions, contact <a className="font-semibold text-ink" href="mailto:support@babydaybook.app">support@babydaybook.app</a>.
        </p>
      </Card>
    </div>
  );
}
