"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { PAYPAL_NOT_CONNECTED_MESSAGE } from "@/lib/payments";
import { pageImages } from "@/lib/page-images";

export default function PricingPage() {
  const [paypalMessage, setPaypalMessage] = useState("");

  function showPaypalMessage() {
    setPaypalMessage(PAYPAL_NOT_CONNECTED_MESSAGE);
  }

  return (
    <div className="space-y-6 fade-in-up">
      <section className="grid items-center gap-5 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
          <div className="space-y-4">
            <Badge label="Pricing" tone="soft" />
            <SectionHeading
              title="Choose how you want to use Baby Daybook"
              description="Start with simple daily tracking. Upgrade later when you want to save the memories, photos, letters, and little things that make the first year yours."
            />
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <PagePhotoCard {...pageImages.pricing} className="w-full max-w-[19rem]" />
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Free" subtitle="For simple daily baby tracking." className="bg-gradient-to-br from-paper via-shell/75 to-sage/10">
          <p className="font-heading text-4xl text-ink">$0</p>
          <p className="mt-2 text-lg font-semibold text-ink">Track the day</p>

          <div className="mt-5 space-y-2">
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
              <p key={item} className="rounded-[1.15rem] bg-paper/85 px-4 py-3 text-sm leading-7 text-ink/78">
                {item}
              </p>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/signup"
              className="inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-soft"
            >
              Start free
            </Link>
          </div>
        </Card>

        <Card title="Baby Daybook Premium" subtitle="For families who want a private baby time capsule." className="bg-gradient-to-br from-paper via-shell/80 to-rose/10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-heading text-4xl text-ink">$5/month</p>
              <p className="mt-2 text-lg font-semibold text-ink">Remember the first year</p>
            </div>
            <Badge label="Most loved for memories" tone="accent" />
          </div>

          <div className="mt-5 space-y-2">
            {[
              "Everything in Free",
              "Monthly photo album",
              "Baby Time Capsule",
              "Little Things Memory Map",
              "Baby’s Little Dictionary",
              "Time Capsule Letters",
              "Family Love Map",
              "Tiny Traditions",
              "Monthly Yearbook",
              "Family handoff summaries",
              "Unlimited memories",
              "Unlimited letters",
              "Unlimited photos when storage is connected",
              "Cloud sync when available",
              "Account backup when available",
              "Partner/caregiver sharing when available",
              "Export/copy keepsake summaries when available",
              "No free trial"
            ].map((item) => (
              <p key={item} className="rounded-[1.15rem] bg-paper/85 px-4 py-3 text-sm leading-7 text-ink/78">
                {item}
              </p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-soft"
            >
              Join private beta
            </button>
            <button
              type="button"
              onClick={showPaypalMessage}
              className="inline-flex rounded-full border border-border bg-paper px-5 py-3 text-sm font-semibold text-ink/72 shadow-soft"
            >
              Subscribe with PayPal
            </button>
          </div>
        </Card>
      </div>

      <Card title="Private beta note" subtitle="Current payment status">
        <div className="space-y-3">
          <p className="rounded-[1.2rem] bg-shell/76 px-4 py-3 text-sm leading-7 text-ink/78">
            Baby Daybook is currently in private beta. No payment details are needed yet. Premium subscriptions will be introduced later at $5/month once payments are connected.
          </p>
          {paypalMessage ? (
            <p className="rounded-[1.2rem] bg-paper px-4 py-3 text-sm leading-7 text-ink/78 shadow-soft">{paypalMessage}</p>
          ) : null}
        </div>
      </Card>
    </div>
  );
}
