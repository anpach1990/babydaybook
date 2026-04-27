import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { AppShell } from "@/components/layout/app-shell";
import { getDisplayBabyProfile } from "@/lib/server/baby-profile";

export const metadata: Metadata = {
  title: "BabyBrief",
  description:
    "A couple-focused newborn operations system for shared night care, handoffs, invisible work, support requests, baby admin, and pediatrician prep."
};

export default async function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const babyProfile = await getDisplayBabyProfile();

  return (
    <html lang="en">
      <body className="font-body antialiased">
        <AppShell initialBabyName={babyProfile.name}>{children}</AppShell>
      </body>
    </html>
  );
}
