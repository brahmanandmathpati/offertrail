"use client";

import { useCallback, useEffect, useState } from "react";
import { backend } from "@/lib/backend";
import { AuthForm } from "./auth-form";
import { Dashboard, type User } from "./dashboard";
import { Logo } from "./icons";

export function OfferTrailApp() {
  // undefined = still checking, null = signed out
  const [user, setUser] = useState<User | null | undefined>(undefined);

  const refreshSession = useCallback(async () => {
    const { data } = await backend().auth.getSession();
    setUser(data?.session?.user ?? null);
  }, []);

  // Check the session once on load (state is set in the promise callback, not in the effect body).
  useEffect(() => {
    let live = true;
    backend()
      .auth.getSession()
      .then(({ data }) => {
        if (live) setUser(data?.session?.user ?? null);
      });
    return () => {
      live = false;
    };
  }, []);

  async function signOut() {
    await backend().auth.signOut();
    setUser(null);
  }

  if (user === undefined) return <Splash />;
  if (user === null) return <AuthForm onSignedIn={refreshSession} />;
  return <Dashboard user={user} onSignOut={signOut} />;
}

function Splash() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4" role="status" aria-live="polite">
      <Logo className="size-11 animate-pulse" />
      <p className="text-sm text-muted">Checking sign-in…</p>
    </div>
  );
}
