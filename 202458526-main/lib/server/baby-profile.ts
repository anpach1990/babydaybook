import "server-only";

import { cookies } from "next/headers";
import { babyProfile } from "@/lib/data/sample-data";
import { AUTH_COOKIE_KEY } from "@/lib/auth";
import { getBabyNameCookieKey, normalizeBabyName } from "@/lib/baby-name";

export async function getDisplayBabyProfile() {
  const cookieStore = await cookies();
  const demoUserId = cookieStore.get(AUTH_COOKIE_KEY)?.value;
  const savedName = normalizeBabyName(cookieStore.get(getBabyNameCookieKey(demoUserId))?.value);

  // TODO(real-auth): replace cookie lookups with a server-side query that scopes the baby profile
  // by the authenticated session user id. Never trust a user id supplied from the client.

  return {
    ...babyProfile,
    name: savedName
  };
}
