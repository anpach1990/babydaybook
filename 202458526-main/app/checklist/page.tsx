import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { checklistItems } from "@/lib/babybrief/demo-data";
import { pageImages } from "@/lib/page-images";

export default function ChecklistPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Newborn essentials checklist"
        title="Keep the baby admin basics from living only in your head."
        description="Appointments, cards, documents, contacts, supplies, and family logistics in one calm checklist."
        image={pageImages.checklist}
      />
      <Card title="Checklist items">
        <ul className="space-y-3 text-sm leading-7 text-ink/72">
          {checklistItems.map((item) => (
            <li key={item.id} className="rounded-[1.2rem] bg-linen/65 px-4 py-3">
              {item.completed ? "Done" : "Open"} · {item.label}
              {item.note ? ` · ${item.note}` : ""}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

