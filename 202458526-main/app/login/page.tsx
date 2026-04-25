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

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login({ email, password });
    router.push("/settings#account");
  }

  return (
    <div className="space-y-6 fade-in-up">
      <section className="grid items-center gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex justify-center lg:justify-start">
          <PagePhotoCard {...pageImages.login} className="w-full max-w-[18rem]" />
        </div>
        <div className="rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
          <div className="space-y-4">
            <Badge label="Login" tone="soft" />
            <SectionHeading
              title="Log in to keep Baby Daybook private to your family."
              description="Create an account to safely save your baby’s logs, photos, letters, and memories across devices."
            />
          </div>
        </div>
      </section>

      <Card title="Welcome back" subtitle="A calm sign-in flow for your private account">
        <p className="mb-4 text-sm leading-7 text-ink/72">
          Create an account to keep your baby&apos;s logs, photos, letters, and memories private to you.
        </p>
        <form onSubmit={onSubmit} className="space-y-4">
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
            Log in
          </button>
        </form>
        <p className="mt-4 text-sm text-ink/68">
          New here?{" "}
          <Link href="/signup" className="font-semibold text-ink underline decoration-border underline-offset-4">
            Create an account
          </Link>
        </p>
      </Card>
    </div>
  );
}
