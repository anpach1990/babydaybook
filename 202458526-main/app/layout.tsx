import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { AppShell } from "@/components/layout/app-shell";
import { getDisplayBabyProfile } from "@/lib/server/baby-profile";

export const metadata: Metadata = {
  title: "Baby Daybook",
  description: "A gentle daily guide for new parents"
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
