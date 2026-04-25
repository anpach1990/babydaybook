"use client";

import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/providers/auth-provider";
import { getScopedStorageKey } from "@/lib/auth";

export function useLocalStorageState<T>(key: string, initialValue: T) {
  const initialValueRef = useRef(initialValue);
  const { mounted: authMounted, isSignedIn, user } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [value, setValue] = useState<T>(initialValue);
  const scopedKey = getScopedStorageKey(key, user?.id);

  useEffect(() => {
    if (!authMounted) return;

    setMounted(true);

    if (!isSignedIn) {
      setValue(initialValueRef.current);
      return;
    }

    try {
      const stored = window.localStorage.getItem(scopedKey);
      if (stored) {
        setValue(JSON.parse(stored) as T);
      } else {
        setValue(initialValueRef.current);
      }
    } catch {
      setValue(initialValueRef.current);
    }
  }, [authMounted, initialValueRef, isSignedIn, scopedKey]);

  useEffect(() => {
    if (!mounted || !isSignedIn) return;
    // TODO(real-auth): local demo storage is scoped per demo account in this browser only.
    // Replace this with server-side persistence filtered by the authenticated session user id.
    window.localStorage.setItem(scopedKey, JSON.stringify(value));
  }, [isSignedIn, mounted, scopedKey, value]);

  return {
    mounted,
    canPersist: isSignedIn,
    value,
    setValue: setValue as Dispatch<SetStateAction<T>>
  };
}
