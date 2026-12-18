"use client";

import { useState } from "react";
import { backend, friendlyError } from "@/lib/backend";
import { CompanyLogo } from "./company-logo";
import { BellIcon, BoardIcon, CheckIcon, Logo } from "./icons";

type Mode = "login" | "signup";

/** Full sign-in page: a product panel on the left, the form on the right. */
export function AuthForm({ onSignedIn }: { onSignedIn: () => void }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
      <BrandPanel />
      <main className="flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <Logo className="size-9" />
            <span className="text-xl font-bold tracking-tight">OfferTrail</span>
          </div>
          <AuthCard onSignedIn={onSignedIn} />
          <p className="mt-6 text-center text-xs text-muted">
            Your applications are private. Only you can see them.
          </p>
        </div>
      </main>
    </div>
  );
}

function AuthCard({ onSignedIn }: { onSignedIn: () => void }) {
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function switchTo(next: Mode) {
    setMode(next);
    setError("");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const result =
      mode === "signup"
        ? await backend().auth.signUp.email({ email, password, name: name.trim() || email.split("@")[0] })
        : await backend().auth.signIn.email({ email, password });
    setBusy(false);
    if (result.error) {
      setError(friendlyError(result.error));
      return;
    }
    onSignedIn();
  }

  return (
    <div>
      <h1 className="text-[28px] font-bold leading-tight tracking-tight">
        {mode === "login" ? "Welcome back" : "Start tracking your job hunt"}
      </h1>
      <p className="mt-2 text-sm text-muted">
        {mode === "login"
          ? "Log in to see where every application stands."
          : "Create a free account. It takes less than a minute."}
      </p>

      {/* Log in / Sign up tabs */}
      <div role="tablist" aria-label="Account" className="mt-7 grid grid-cols-2 rounded-xl bg-line/60 p-1 text-sm font-semibold">
        {(["login", "signup"] as const).map((m) => (
          <button
            key={m}
            role="tab"
            type="button"
            aria-selected={mode === m}
            onClick={() => switchTo(m)}
            className={`rounded-lg py-2 transition ${
              mode === m ? "bg-surface text-foreground shadow-sm" : "text-muted hover:text-foreground"
            }`}
          >
            {m === "login" ? "Log in" : "Sign up"}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="mt-6 space-y-4" noValidate={false}>
        {mode === "signup" && (
          <div>
            <label htmlFor="name" className="label">
              Full name
            </label>
            <input
              id="name"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              placeholder="e.g. Priya Sharma"
            />
          </div>
        )}
        <div>
          <label htmlFor="email" className="label">
            Email
          </label>
          <input
            id="email"
            className="input"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="you@college.edu"
          />
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="password" className="label">
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="text-xs font-medium text-brand-600 hover:underline dark:text-brand-300"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <input
            id="password"
            className="input"
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            aria-describedby={mode === "signup" ? "password-hint" : undefined}
          />
          {mode === "signup" && (
            <p id="password-hint" className="mt-1.5 text-xs text-muted">
              At least 8 characters.
            </p>
          )}
        </div>

        {error && (
          <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2.5 text-sm text-rose-700 dark:bg-rose-950 dark:text-rose-200">
            {error}
          </p>
        )}

        <button type="submit" disabled={busy} className="btn-primary w-full py-3">
          {busy ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        {mode === "login" ? "New to OfferTrail? " : "Already have an account? "}
        <button
          type="button"
          onClick={() => switchTo(mode === "login" ? "signup" : "login")}
          className="font-semibold text-brand-600 hover:underline dark:text-brand-300"
        >
          {mode === "login" ? "Create an account" : "Log in"}
        </button>
      </p>
    </div>
  );
}

function BrandPanel() {
  const features = [
    { icon: <BoardIcon className="size-4" />, text: "See every application on one board, from Applied to Offer" },
    { icon: <BellIcon className="size-4" />, text: "Get nudged when an application needs a follow-up" },
    { icon: <CheckIcon className="size-4" />, text: "Keep links, dates and interview notes in one place" },
  ];

  return (
    <aside className="relative hidden overflow-hidden bg-brand-700 text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
      {/* soft background shapes */}
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-brand-500/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 size-[26rem] rounded-full bg-brand-950/60 blur-3xl" />

      <div className="relative flex items-center gap-2.5">
        <Logo className="size-9 [&_rect]:fill-white/15" />
        <span className="text-xl font-bold tracking-tight">OfferTrail</span>
      </div>

      <div className="relative max-w-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-200">Built for freshers</p>
        <h2 className="mt-3 text-4xl font-bold leading-[1.15] tracking-tight xl:text-[44px]">
          Fifty applications. <br />
          One clear trail to your first offer.
        </h2>
        <ul className="mt-8 space-y-4">
          {features.map((f) => (
            <li key={f.text} className="flex items-start gap-3 text-[15px] text-brand-50">
              <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/15">{f.icon}</span>
              {f.text}
            </li>
          ))}
        </ul>
      </div>

      {/* A small preview of the board, so new users see what they get */}
      <div className="relative grid max-w-lg grid-cols-3 gap-3" aria-hidden>
        {[
          { title: "Applied", dot: "bg-brand-300", jobs: [["Northwind Tech", "Graduate Engineer"], ["Bluepeak Labs", "Data Analyst Intern"]] },
          { title: "Interview", dot: "bg-amber-300", jobs: [["Kite Systems", "SDE Intern"]] },
          { title: "Offer", dot: "bg-emerald-300", jobs: [["Acorn Analytics", "Associate Engineer"]] },
        ].map((col) => (
          <div key={col.title} className="rounded-xl bg-white/10 p-2.5 backdrop-blur">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-brand-100">
              <span className={`size-1.5 rounded-full ${col.dot}`} />
              {col.title}
            </p>
            <div className="space-y-2">
              {col.jobs.map(([company, role]) => (
                <div key={company} className="flex items-center gap-2 rounded-lg bg-white p-2 text-slate-900 shadow-sm">
                  <CompanyLogo name={company} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold">{role}</p>
                    <p className="truncate text-[10px] text-slate-500">{company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
