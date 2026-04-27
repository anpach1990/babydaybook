import { AppSubscription, DEFAULT_SUBSCRIPTION } from "@/lib/subscription";

export const AUTH_STORAGE_KEY = "babybrief-account";
export const AUTH_COOKIE_KEY = "babybrief-demo-user";

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  subscription: AppSubscription;
};

export function getDemoUserId(email: string) {
  return `demo-${email.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function getScopedStorageKey(baseKey: string, userId?: string | null) {
  return userId ? `${baseKey}::${userId}` : baseKey;
}

export function buildDemoAuthUser(input: { email: string; name?: string }) {
  return {
    id: getDemoUserId(input.email),
    email: input.email.trim().toLowerCase(),
    name: input.name?.trim() || input.email.split("@")[0],
    createdAt: new Date().toISOString(),
    subscription: DEFAULT_SUBSCRIPTION
  } satisfies AuthUser;
}
