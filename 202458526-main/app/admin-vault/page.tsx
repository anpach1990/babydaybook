import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { UpgradePrompt } from "@/components/ui/upgrade-prompt";
import { adminDocuments, demoFamily } from "@/lib/babybrief/demo-data";
import { pageImages } from "@/lib/page-images";

export default function AdminVaultPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <UpgradePrompt featureName="Baby Admin Vault" />
      <PageHero
        eyebrow="Baby admin vault"
        title="Store the paperwork and admin notes you always need one minute too late."
        description="Insurance details, hospital paperwork, daycare forms, receipts, warranties, and appointment notes stay organized and private by default."
        image={pageImages.adminVault}
      />
      <Card title="Saved documents" subtitle={demoFamily.insuranceNotes}>
        <ul className="space-y-3 text-sm leading-7 text-ink/72">
          {adminDocuments.map((document) => (
            <li key={document.id} className="rounded-[1.2rem] bg-linen/65 px-4 py-3">
              {document.title} · {document.documentType} · {document.tags.join(", ")}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
