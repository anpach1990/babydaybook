import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { demoBaby, demoFamily } from "@/lib/babybrief/demo-data";
import { pageImages } from "@/lib/page-images";

export default function BabyPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Baby profile"
        title={`${demoBaby.name}'s profile`}
        description="The shared baby profile keeps the basics in one place for both caregivers: pediatrician contact, emergency contacts, and admin notes."
        image={pageImages.baby}
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Profile details">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            <li>Name: {demoBaby.name}</li>
            <li>Date of birth: {new Date(demoBaby.dateOfBirth).toLocaleDateString()}</li>
            <li>Pediatrician: {demoFamily.pediatricianName}</li>
            <li>Pediatrician contact: {demoFamily.pediatricianContact}</li>
          </ul>
        </Card>
        <Card title="Emergency and admin notes">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            {demoFamily.emergencyContacts.map((contact) => (
              <li key={contact.label}>{contact.label}: {contact.phone}</li>
            ))}
            <li>{demoFamily.insuranceNotes}</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

