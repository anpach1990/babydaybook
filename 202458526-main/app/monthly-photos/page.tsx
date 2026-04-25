import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PremiumFeatureNotice } from "@/components/ui/premium-feature-notice";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { MonthlyPhotoAlbum } from "@/components/time-capsule/monthly-photo-album";
import { pageImages } from "@/lib/page-images";

export default function MonthlyPhotosPage() {
  return (
    <div className="space-y-6 fade-in-up">
      <PremiumFeatureNotice />
      <section className="relative overflow-hidden rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="absolute -right-6 top-4 h-28 w-28 rounded-full bg-peach/20 blur-3xl" />
        <div className="grid items-center gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="flex justify-center lg:justify-start">
            <PagePhotoCard {...pageImages.monthlyPhotos} className="w-full max-w-[19rem]" />
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge label="Monthly Photos" tone="soft" />
              <Badge label="Premium" tone="outline" />
            </div>
            <SectionHeading
              title="This first year, one month at a time."
              description="A warm month-by-month album for favorite photos, captions, memory notes, and little keepsakes."
            />
          </div>
        </div>
      </section>

      <Card title="Month-by-Month Album" subtitle="Private photo pockets for each month of the first year">
        <MonthlyPhotoAlbum />
      </Card>
    </div>
  );
}
