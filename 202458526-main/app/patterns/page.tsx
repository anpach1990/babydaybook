import { PageHero } from "@/components/babybrief/page-hero";
import { Card } from "@/components/ui/card";
import { UpgradePrompt } from "@/components/ui/upgrade-prompt";
import { demoLogs } from "@/lib/babybrief/demo-data";
import { buildNewbornPatternSummary } from "@/lib/babybrief/summaries";
import { pageImages } from "@/lib/page-images";

export default function PatternsPage() {
  const summary = buildNewbornPatternSummary(demoLogs);

  return (
    <div className="space-y-6 fade-in-up">
      <UpgradePrompt featureName="Newborn Pattern Summary" />
      <PageHero
        eyebrow="Patterns from your logs"
        title="See the rhythm without turning it into a medical conclusion."
        description="BabyBrief highlights patterns from parent-entered logs only: sleep stretches, feed spacing, common waking times, and soothing methods that seemed to help."
        image={pageImages.track}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Overnight rhythm">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            <li>Longest sleep stretch: {summary.longestSleepStretchMinutes} minutes</li>
            <li>Average time between feeds: {summary.averageMinutesBetweenFeeds} minutes</li>
            <li>Typical overnight rhythm: {summary.typicalOvernightRhythm}</li>
          </ul>
        </Card>
        <Card title="Common notes">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            <li>Common fussy times: {summary.commonFussyTimes.join(", ") || "None logged yet"}</li>
            <li>Common waking times: {summary.commonWakingTimes.join(", ") || "None logged yet"}</li>
            <li>Soothing methods from notes: {summary.soothingMethods.join(", ") || "None logged yet"}</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
