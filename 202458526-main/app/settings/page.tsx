"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import { useBabyName } from "@/components/providers/baby-name-provider";
import { getBabyDisplayName } from "@/lib/baby-name";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { babyProfile } from "@/lib/data/sample-data";
import { pageImages } from "@/lib/page-images";
import { PAYPAL_NOT_CONNECTED_MESSAGE } from "@/lib/payments";
import { getBabyAgeLabel } from "@/lib/recommendations";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { formatDate } from "@/lib/utils";

interface ProfileFormState {
  name: string;
  birthDate: string;
  sex: "male" | "female" | "other";
  notes: string;
}

export default function SettingsPage() {
  const router = useRouter();
  const { mounted: authMounted, user, isSignedIn, signOut } = useAuth();
  const { babyName, setBabyName } = useBabyName();
  const [formState, setFormState] = useState<ProfileFormState>({
    name: babyName || babyProfile.name,
    birthDate: babyProfile.birthDate,
    sex: babyProfile.sex,
    notes: babyProfile.notes
  });
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [paypalMessage, setPaypalMessage] = useState("");

  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      name: babyName || babyProfile.name
    }));
  }, [babyName]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBabyName(formState.name);
    setLastSavedAt(new Date().toISOString());
    router.refresh();
  };

  return (
    <div className="space-y-6 fade-in-up">
      <section className="grid gap-4 lg:grid-cols-[1.04fr_0.96fr]">
        <div className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
          <div className="space-y-4">
            <Badge label="Settings" tone="soft" />
            <SectionHeading
              title="A polished home for your preferences."
              description="Plans, profile details, and a few practical settings to keep Baby Daybook feeling personal and premium."
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[0.92fr_1.08fr]">
          <PagePhotoCard {...pageImages.settings} className="w-full max-w-[17rem]" />
          <Card className="bg-gradient-to-br from-shell/95 via-paper to-sage/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/46">Profile feel</p>
            <p className="mt-3 text-sm leading-7 text-ink/80">
              Keep just enough context here to make handoffs and memories feel personal, while leaving the rest of the
              app calm and uncluttered.
            </p>
          </Card>
        </div>
      </section>

      <Card
        title="Subscription"
        subtitle="A calm pricing summary while Baby Daybook is still in private beta"
        right={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/pricing"
              className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
            >
              View pricing
            </Link>
            <button
              type="button"
              onClick={() => setPaypalMessage(PAYPAL_NOT_CONNECTED_MESSAGE)}
              className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
            >
              Subscribe with PayPal
            </button>
          </div>
        }
      >
        <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-soft border border-rose/25 bg-gradient-to-br from-paper via-shell/80 to-rose/10 px-5 py-5 shadow-card">
            <div className="flex items-center justify-between gap-3">
              <p className="text-lg font-semibold text-ink">Baby Daybook Premium</p>
              <Badge label="Private beta" tone="accent" />
            </div>
            <p className="mt-4 font-heading text-3xl text-ink">$5/month</p>
            <p className="mt-3 text-sm leading-7 text-ink/74">Free while in private beta</p>
          </div>

          <div className="space-y-3">
            <div className="rounded-[1.2rem] bg-shell/70 px-4 py-3 text-sm leading-7 text-ink/78">
              <span className="font-semibold text-ink">Current status:</span> Private beta
            </div>
            <div className="rounded-[1.2rem] bg-shell/70 px-4 py-3 text-sm leading-7 text-ink/78">
              <span className="font-semibold text-ink">Current access:</span> Free beta access
            </div>
            <div className="rounded-[1.2rem] bg-shell/70 px-4 py-3 text-sm leading-7 text-ink/78">
              <span className="font-semibold text-ink">Future Premium price:</span> $5/month
            </div>
            <div className="rounded-[1.2rem] bg-shell/70 px-4 py-3 text-sm leading-7 text-ink/78">
              <span className="font-semibold text-ink">Payment provider:</span> PayPal Business planned
            </div>
            <div className="rounded-[1.2rem] bg-shell/70 px-4 py-3 text-sm leading-7 text-ink/78">
              Private beta access is free while we test and improve Baby Daybook. No payment details are needed yet. Paid subscriptions will be introduced later at $5/month.
            </div>
            <div className="rounded-[1.2rem] bg-paper px-4 py-3 text-sm leading-7 text-ink/68 shadow-soft">
              Payments are not connected yet. Baby Daybook is currently in private beta, so no payment details are needed yet.
            </div>
            {paypalMessage ? (
              <div className="rounded-[1.2rem] bg-paper px-4 py-3 text-sm leading-7 text-ink/68 shadow-soft">
                {paypalMessage}
              </div>
            ) : null}
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.02fr_0.98fr]">
        <Card title="Profile" subtitle="The context that keeps logs and memories personal" className="warm-panel">
          <form onSubmit={onSubmit} className="space-y-4">
            <label className="space-y-1 text-sm">
              <span className="text-ink/70">Baby name</span>
              <input
                name="name"
                value={formState.name}
                onChange={(event) => setFormState((prev) => ({ ...prev, name: event.target.value }))}
                className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 shadow-sm"
              />
            </label>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-ink/70">Birth date</span>
                <input
                  type="date"
                  name="birthDate"
                  required
                  value={formState.birthDate}
                  onChange={(event) => setFormState((prev) => ({ ...prev, birthDate: event.target.value }))}
                  className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 shadow-sm"
                />
              </label>

              <label className="space-y-1 text-sm">
                <span className="text-ink/70">Sex</span>
                <select
                  name="sex"
                  value={formState.sex}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, sex: event.target.value as ProfileFormState["sex"] }))
                  }
                  className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 shadow-sm"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </label>
            </div>

            <label className="space-y-1 text-sm">
              <span className="text-ink/70">Helpful notes for caregivers</span>
              <textarea
                rows={4}
                name="notes"
                value={formState.notes}
                onChange={(event) => setFormState((prev) => ({ ...prev, notes: event.target.value }))}
                placeholder="Sleep cues, comfort tricks, allergy notes..."
                className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 shadow-sm"
              />
            </label>

            <button className="w-full rounded-full bg-ink px-4 py-3 text-sm font-semibold text-paper shadow-soft hover:-translate-y-0.5">
              Save settings
            </button>
          </form>
        </Card>

        <div className="space-y-4">
          <Card id="account" title="Account" subtitle="Private access for your family’s Baby Daybook">
            {authMounted && isSignedIn ? (
              <div className="space-y-3">
                <p className="text-sm leading-7 text-ink/78">
                  Signed in as <span className="font-semibold text-ink">{user?.email}</span>
                </p>
                <p className="text-sm leading-7 text-ink/78">
                  This account is the private home for your baby’s logs, photos, letters, and memories.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={signOut}
                    className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm leading-7 text-ink/78">
                  Create an account to safely save your baby’s logs, photos, letters, and memories across devices.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/signup"
                    className="inline-flex rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper shadow-soft"
                  >
                    Sign up
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
                  >
                    Login
                  </Link>
                </div>
              </div>
            )}
          </Card>

          <Card title="Current profile summary" subtitle={`Age ${getBabyAgeLabel(formState.birthDate)}`}>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 rounded-[1.2rem] bg-shell/70 px-4 py-3">
                <dt className="text-ink/62">Name</dt>
                <dd className="font-medium text-ink">{getBabyDisplayName(formState.name, true)}</dd>
              </div>
              <div className="flex justify-between gap-4 rounded-[1.2rem] bg-shell/70 px-4 py-3">
                <dt className="text-ink/62">Birth date</dt>
                <dd className="font-medium text-ink">{formatDate(formState.birthDate)}</dd>
              </div>
              <div className="flex justify-between gap-4 rounded-[1.2rem] bg-shell/70 px-4 py-3">
                <dt className="text-ink/62">Sex</dt>
                <dd className="font-medium capitalize text-ink">{formState.sex}</dd>
              </div>
              <div className="rounded-[1.2rem] bg-shell/70 px-4 py-3">
                <dt className="mb-1 text-ink/62">Notes</dt>
                <dd className="leading-7 text-ink">{formState.notes || "No notes added yet."}</dd>
              </div>
            </dl>

            {!lastSavedAt ? (
              <div className="mt-4">
                <EmptyState
                  title="No settings changes saved this session"
                  description="Update one field and save when you want this version of the profile to feel settled."
                />
              </div>
            ) : (
              <p className="mt-4 text-xs text-ink/56">Last saved in demo mode: {formatDate(lastSavedAt)}</p>
            )}
          </Card>

          <Card title="Data layer" subtitle="Current readiness">
            <p className="text-sm leading-7 text-ink/78">
              {isSupabaseConfigured
                ? "Supabase keys are present, so the settings layer is ready for real reads and writes."
                : "No Supabase keys are set yet. Add them in .env.local whenever you want to wire real persistence."}
            </p>
          </Card>

          <Card title="Privacy and storage" subtitle="How Baby Daybook handles private family data today">
            <div className="space-y-3 text-sm leading-7 text-ink/78">
              <p>
                Your baby&apos;s information should only be visible to your account. Family sharing will require explicit
                invitations and permissions.
              </p>
              <p>
                Demo storage is local to this browser. Cloud accounts are required before real private sync.
              </p>
              <p className="text-ink/66">
                Partner and caregiver access is coming soon, and will need accepted invitations, roles, and revocable
                permissions before any private family data can be shared.
              </p>
            </div>
          </Card>

          <Card title="Caregiver notes" subtitle="Small context that helps handoffs">
            <p className="text-sm leading-7 text-ink/78">
              Keep comfort cues, nap wind-down ideas, and anything worth mentioning to another caregiver in one calm
              place.
            </p>
          </Card>

          <Card title="Legal and safety" subtitle="Important information for using the app thoughtfully">
            <p className="text-sm leading-7 text-ink/78">
              Baby Daybook is a private baby time capsule and routine tracker. It does not provide baby care advice.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/terms"
                className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
              >
                Privacy
              </Link>
              <Link
                href="/medical-disclaimer"
                className="inline-flex rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink"
              >
                Medical disclaimer
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
