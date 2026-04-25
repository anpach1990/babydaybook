export const AUTH_STORAGE_KEY = "babydaybook-account";
export const AUTH_COOKIE_KEY = "babydaybook-demo-user";

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
};

export function getDemoUserId(email: string) {
  return `demo-${email.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function getScopedStorageKey(baseKey: string, userId?: string | null) {
  return userId ? `${baseKey}::${userId}` : baseKey;
}
