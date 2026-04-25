import { getScopedStorageKey } from "@/lib/auth";

export const BABY_NAME_STORAGE_KEY = "babydaybook-baby-name";
export const BABY_NAME_COOKIE_KEY = "babydaybook-baby-name";

export function getBabyNameStorageKey(userId?: string | null) {
  return getScopedStorageKey(BABY_NAME_STORAGE_KEY, userId);
}

export function getBabyNameCookieKey(userId?: string | null) {
  return userId ? `${BABY_NAME_COOKIE_KEY}-${userId}` : BABY_NAME_COOKIE_KEY;
}

export function normalizeBabyName(name?: string | null) {
  return name?.trim() ?? "";
}

export function getBabyDisplayName(name?: string | null, capitalize = false) {
  const normalized = normalizeBabyName(name);
  if (normalized) return normalized;
  return capitalize ? "Your baby" : "your baby";
}

export function getBabyPossessiveName(name?: string | null, capitalize = false) {
  const normalized = normalizeBabyName(name);

  if (!normalized) {
    return capitalize ? "Your baby's" : "your baby's";
  }

  return /s$/i.test(normalized) ? `${normalized}'` : `${normalized}'s`;
}
