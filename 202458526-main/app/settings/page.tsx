"use client";

import Link from "next/link";
import { useAuth } from "@/components/providers/auth-provider";
import { PageHero } from "@/components/babybrief/page-hero";
import { MedicalSafetyNotice } from "@/components/babybrief/medical-safety-notice";
import { Card } from "@/components/ui/card";
import { pageImages } from "@/lib/page-images";

export default function SettingsPage() {
  const { mounted, isSignedIn, user, signOut } = useAuth();

  return (
    <div className="space-y-6 fade-in-up">
      <PageHero
        eyebrow="Settings"
        title="Privacy, access, and the practical account basics."
        description="BabyBrief keeps baby data private by default, makes sharing explicit later, and stays honest about private beta storage today."
        image={pageImages.settings}
      />

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card id="account" title="Account">
          {mounted && isSignedIn ? (
            <div className="space-y-3 text-sm leading-7 text-ink/72">
              <p>Signed in as <span className="font-semibold text-ink">{user?.email}</span></p>
              <p>Your baby’s information should only be visible to your account. Family sharing will require explicit invitations and permissions.</p>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="space-y-3 text-sm leading-7 text-ink/72">
              <p>Create an account to keep your baby’s logs, photos, letters, and memories private to you.</p>
              <div className="flex flex-wrap gap-2">
                <Link href="/signup" className="inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft">Sign up</Link>
                <Link href="/login" className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink">Login</Link>
              </div>
            </div>
          )}
        </Card>

        <Card title="Subscription">
          <div className="space-y-3 text-sm leading-7 text-ink/72">
            <p>Current status: Private beta</p>
            <p>Current access: Free beta access</p>
            <p>Plus Monthly: 3-day free trial, then $5.99/month</p>
            <p>Plus Annual: 3-day free trial, then $49/year</p>
            <p>Payment provider: Stripe Checkout and Stripe Customer Portal</p>
            <p>Basic logging stays free forever. Plus features unlock the deeper newborn operations workflows when billing is active.</p>
            <div className="flex flex-wrap gap-2">
              <Link href="/pricing" className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink">
                View pricing
              </Link>
              <Link href="/settings/billing" className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink">
                Billing
              </Link>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Privacy controls">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            <li>Health and baby data are private by default.</li>
            <li>No advertising SDKs.</li>
            <li>No third-party tracking.</li>
            <li>Delete and export settings are grouped in Privacy.</li>
          </ul>
          <div className="mt-5">
            <Link href="/settings/privacy" className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink">
              Open privacy settings
            </Link>
          </div>
        </Card>
        <Card title="Safety and legal">
          <ul className="space-y-3 text-sm leading-7 text-ink/72">
            <li>BabyBrief does not provide medical advice.</li>
            <li>Summaries reflect parent-entered logs only.</li>
            <li>Urgent keywords show an emergency routing banner only.</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/settings/safety" className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink">
              Safety page
            </Link>
            <Link href="/privacy" className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink">
              Privacy policy
            </Link>
            <Link href="/terms" className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink">
              Terms
            </Link>
          </div>
        </Card>
      </div>

      <MedicalSafetyNotice />
    </div>
  );
}
