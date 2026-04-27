"use client";

import Link from "next/link";
import { CheckoutButton, FreePlanBadge } from "@/components/billing/stripe-actions";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageImages } from "@/lib/page-images";

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 fade-in-up sm:px-6 lg:px-8">
      <section className="grid items-center gap-5 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
          <div className="space-y-4">
            <Badge label="Pricing" tone="soft" />
            <SectionHeading
              title="Choose how you want to use BabyBrief"
              description="Start with simple daily tracking. Upgrade later when you want shared newborn nights, lighter mental load, and cleaner pediatrician prep."
            />
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <PagePhotoCard {...pageImages.pricing} className="w-full max-w-[19rem]" />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 items-stretch lg:grid-cols-2">
          <div className="relative flex h-full min-h-[620px] flex-col overflow-hidden rounded-[2rem] border bg-white/85 p-6 shadow-sm">
            <div className="space-y-3">
              <h2 className="text-[1.02rem] font-semibold tracking-tight text-ink">Free</h2>
              <p className="max-w-xl text-sm leading-6 text-ink/62">For basic baby tracking.</p>
              <p className="font-heading text-4xl text-ink">$0</p>
              <p className="text-lg font-semibold text-ink">$0 forever</p>
            </div>
            <div className="mt-6 space-y-3 text-sm leading-6 break-words">
              {[
                "Baby profile",
                "Feed tracking",
                "Nap tracking",
                "Diaper tracking",
                "Basic notes",
                "Today’s simple log list",
                "Basic reminders",
                "10-Second Parent Mode",
                "Local-only demo storage",
                "Terms, Privacy, and Medical Disclaimer pages"
              ].map((item) => (
                <p key={item} className="rounded-[1.15rem] bg-paper/85 px-4 py-3 text-ink/78">{item}</p>
              ))}
            </div>
            <div className="mt-auto pt-6">
              <Link href="/signup" className="inline-flex w-full justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-soft">
                Start free
              </Link>
              <div className="mt-3">
                <FreePlanBadge />
              </div>
            </div>
          </div>

          <div className="relative flex h-full min-h-[620px] flex-col overflow-hidden rounded-[2rem] border bg-white/85 p-6 shadow-sm">
            <div className="space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <h2 className="text-[1.02rem] font-semibold tracking-tight text-ink">Plus Monthly</h2>
                  <p className="mt-1 max-w-xl text-sm leading-6 text-ink/62">For exhausted parents sharing night care.</p>
                </div>
                <span className="inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold border border-rose/25 bg-rose/18 text-ink">
                  Most loved for relief
                </span>
              </div>
              <p className="font-heading text-4xl text-ink">$5.99/month</p>
              <p className="text-lg font-semibold text-ink">Free for 3 days, then $5.99/month</p>
            </div>
            <div className="mt-6 space-y-3 text-sm leading-6 break-words">
              {[
                "Everything in Free",
                "Night Care Plan",
                "While You Slept Recap",
                "Takeover Request history",
                "Care Workload Dashboard",
                "Invisible Work Dashboard",
                "Newborn Pattern Summary",
                "Pediatrician Visit Prep",
                "Pediatrician Question Builder",
                "Doctor Message Draft",
                "Ask the Pediatrician export",
                "Baby Admin Vault",
                "Support Circle",
                "Partner Check-In",
                "Family handoff summaries",
                "Unlimited history",
                "Advanced caregiver permissions",
                "Plus helps couples share newborn nights, reduce mental load, and arrive at pediatrician visits prepared."
              ].map((item) => (
                <p key={item} className="rounded-[1.15rem] bg-paper/85 px-4 py-3 text-ink/78">{item}</p>
              ))}
            </div>
            <div className="mt-auto pt-6 space-y-3">
              <CheckoutButton plan="PLUS_MONTHLY" label="Start monthly trial" />
            </div>
          </div>

          <div className="relative flex h-full min-h-[620px] flex-col overflow-hidden rounded-[2rem] border bg-white/85 p-6 shadow-sm lg:col-span-2">
            <div className="space-y-3">
              <h2 className="text-[1.02rem] font-semibold tracking-tight text-ink">Plus Annual</h2>
              <p className="max-w-xl text-sm leading-6 text-ink/62">Best value for the newborn stage.</p>
              <p className="font-heading text-4xl text-ink">$49/year</p>
              <p className="text-lg font-semibold text-ink">Free for 3 days, then $49/year</p>
            </div>
            <div className="mt-6 space-y-3 text-sm leading-6 break-words">
              {["Everything in Plus Monthly", "Best value for the newborn stage", "Same 3-day free trial before billing starts"].map((item) => (
                <p key={item} className="rounded-[1.15rem] bg-paper/85 px-4 py-3 text-ink/78">{item}</p>
              ))}
            </div>
            <div className="mt-auto pt-6">
              <CheckoutButton plan="PLUS_ANNUAL" label="Start annual trial" />
            </div>
          </div>
        </div>
      </section>

      <Card title="Private beta note" subtitle="Current payment status">
        <div className="space-y-3">
          <p className="rounded-[1.2rem] bg-shell/76 px-4 py-3 text-sm leading-7 text-ink/78">
            BabyBrief is currently in private beta. Stripe billing is wired for launch, but if keys are not configured yet the checkout buttons will simply explain that payments are not connected.
          </p>
          <p className="rounded-[1.2rem] bg-linen/70 px-4 py-3 text-sm leading-7 text-ink/78">
            Plus helps couples share newborn nights, reduce mental load, and arrive at pediatrician visits prepared.
          </p>
        </div>
      </Card>
    </div>
  );
}
