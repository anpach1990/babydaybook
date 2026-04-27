"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageImages } from "@/lib/page-images";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    signup({ name, email, password });
    router.push("/onboarding");
  }

  return (
    <div className="space-y-6 fade-in-up">
      <section className="grid items-center gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex justify-center lg:justify-start">
          <PagePhotoCard {...pageImages.signup} className="w-full max-w-[18rem]" />
        </div>
        <div className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
          <div className="space-y-4">
            <Badge label="Gentle start" tone="soft" />
            <SectionHeading
              title="Create a private BabyBrief account."
              description="Create an account to keep your baby’s logs, photos, letters, and memories private to you."
            />
          </div>
        </div>
      </section>

      <Card title="Create account" subtitle="Private beta accounts stay local until cloud sync is connected.">
        <form onSubmit={onSubmit} className="space-y-4">
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
          />
          <button className="w-full rounded-full bg-ink px-4 py-3 text-sm font-semibold text-paper shadow-soft">
            Sign up
          </button>
        </form>
        <p className="mt-4 text-sm text-ink/68">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-ink underline decoration-border underline-offset-4">
            Log in
          </Link>
        </p>
      </Card>
    </div>
  );
}

