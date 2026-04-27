import { redirect } from "next/navigation";

export default function LegacyLogRedirectPage() {
  redirect("/track");
}
