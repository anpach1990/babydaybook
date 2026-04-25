"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/providers/auth-provider";
import { getBabyNameCookieKey, getBabyNameStorageKey, normalizeBabyName } from "@/lib/baby-name";

type BabyNameContextValue = {
  babyName: string;
  setBabyName: (value: string) => void;
};

const BabyNameContext = createContext<BabyNameContextValue | null>(null);

function persistBabyName(name: string) {
  localStorage.removeItem("babydaybook-baby-name");
  document.cookie = `babydaybook-baby-name=; path=/; max-age=0; SameSite=Lax`;
}

function persistScopedBabyName(name: string, userId?: string | null) {
  const storageKey = getBabyNameStorageKey(userId);
  const cookieKey = getBabyNameCookieKey(userId);
  const encodedName = encodeURIComponent(name);

  if (!name || !userId) {
    localStorage.removeItem(storageKey);
    document.cookie = `${cookieKey}=; path=/; max-age=0; SameSite=Lax`;
    return;
  }

  localStorage.setItem(storageKey, name);
  document.cookie = `${cookieKey}=${encodedName}; path=/; max-age=31536000; SameSite=Lax`;
}

export function BabyNameProvider({
  children,
  initialBabyName
}: {
  children: ReactNode;
  initialBabyName?: string;
}) {
  const { mounted, user } = useAuth();
  const [babyName, setBabyNameState] = useState(normalizeBabyName(initialBabyName));

  useEffect(() => {
    if (!mounted) return;

    if (!user?.id) {
      setBabyNameState("");
      persistBabyName("");
      return;
    }

    const storedName = normalizeBabyName(localStorage.getItem(getBabyNameStorageKey(user.id)));

    if (storedName && storedName !== babyName) {
      setBabyNameState(storedName);
      persistScopedBabyName(storedName, user.id);
      return;
    }

    if (!storedName && babyName) {
      setBabyNameState("");
    }
  }, [babyName, mounted, user?.id]);

  const value = useMemo(
    () => ({
      babyName,
      setBabyName: (nextName: string) => {
        const normalized = normalizeBabyName(nextName);
        setBabyNameState(normalized);
        persistScopedBabyName(normalized, user?.id);
      }
    }),
    [babyName, user?.id]
  );

  return <BabyNameContext.Provider value={value}>{children}</BabyNameContext.Provider>;
}

export function useBabyName() {
  const context = useContext(BabyNameContext);

  if (!context) {
    throw new Error("useBabyName must be used within a BabyNameProvider.");
  }

  return context;
}
