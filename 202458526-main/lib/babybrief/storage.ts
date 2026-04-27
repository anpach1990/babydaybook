import { getScopedStorageKey } from "@/lib/auth";

export function getBabyBriefStorageKey(baseKey: string, userId?: string | null) {
  return getScopedStorageKey(`babybrief:${baseKey}`, userId);
}

