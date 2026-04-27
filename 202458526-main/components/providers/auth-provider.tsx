"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { AUTH_COOKIE_KEY, AUTH_STORAGE_KEY, AuthUser, buildDemoAuthUser } from "@/lib/auth";
import { AppSubscription, DEFAULT_SUBSCRIPTION } from "@/lib/subscription";

type AuthContextValue = {
  mounted: boolean;
  user: AuthUser | null;
  isSignedIn: boolean;
  login: (input: { email: string; password: string }) => void;
  signup: (input: { email: string; password: string; name?: string }) => void;
  updateSubscription: (subscription: Partial<AppSubscription>) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function persistUser(user: AuthUser | null) {
  if (!user) {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    document.cookie = `${AUTH_COOKIE_KEY}=; path=/; max-age=0; SameSite=Lax`;
    return;
  }

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  document.cookie = `${AUTH_COOKIE_KEY}=${encodeURIComponent(user.id)}; path=/; max-age=31536000; SameSite=Lax`;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setMounted(true);
    // TODO(real-auth): replace localStorage demo auth with a real authenticated session.
    // Private app routes and server reads must verify the session user on the server.
    const stored = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!stored) return;

    try {
      const parsed = JSON.parse(stored) as Partial<AuthUser>;
      setUser({
        id: parsed.id || "demo-unknown",
        email: parsed.email || "",
        name: parsed.name || "Parent",
        createdAt: parsed.createdAt || new Date().toISOString(),
        subscription: {
          ...DEFAULT_SUBSCRIPTION,
          ...(parsed.subscription || {})
        }
      });
    } catch {
      setUser(null);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      mounted,
      user,
      isSignedIn: !!user,
      login: ({ email }) => {
        const nextUser = buildDemoAuthUser({ email });
        setUser(nextUser);
        persistUser(nextUser);
      },
      signup: ({ email, name }) => {
        const nextUser = buildDemoAuthUser({ email, name });
        setUser(nextUser);
        persistUser(nextUser);
      },
      updateSubscription: (subscription) => {
        setUser((current) => {
          if (!current) return current;
          const nextUser = {
            ...current,
            subscription: {
              ...current.subscription,
              ...subscription
            }
          };
          persistUser(nextUser);
          return nextUser;
        });
      },
      signOut: () => {
        setUser(null);
        persistUser(null);
      }
    }),
    [mounted, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
