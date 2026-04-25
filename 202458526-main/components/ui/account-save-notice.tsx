"use client";

import Link from "next/link";
import { useAuth } from "@/components/providers/auth-provider";

export function AccountSaveNotice() {
  const { mounted, isSignedIn } = useAuth();

  if (!mounted || isSignedIn) return null;

  return (
    <div className="rounded-[1.35rem] border border-border/80 bg-gradient-to-br from-paper via-shell/80 to-peach/10 px-4 py-4 shadow-soft">
      <p className="text-sm leading-7 text-ink/78">
        Create an account to safely save your baby’s logs, photos, letters, and memories across devices.
      </p>
      <p className="mt-2 text-xs leading-6 text-ink/62">
        Demo storage is local to this browser. Cloud accounts are required before real private sync.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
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
          Log in
        </Link>
      </div>
    </div>
  );
}
