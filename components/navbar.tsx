"use client";

import { useEffect, useRef, useState } from "react";
import { Logo, LogoutIcon, PlusIcon, SearchIcon } from "./icons";
import type { User } from "./dashboard";

export function displayName(user: User) {
  return user.name?.trim() || user.email?.split("@")[0] || "there";
}

export function Navbar({
  user,
  query,
  onQuery,
  onAdd,
  onSignOut,
}: {
  user: User;
  query: string;
  onQuery: (q: string) => void;
  onAdd: () => void;
  onSignOut: () => void;
}) {
  const searchRef = useRef<HTMLInputElement>(null);

  // "/" focuses search, like on most job portals
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName) && !t.isContentEditable) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8">
        <a href="#" className="flex shrink-0 items-center gap-2" aria-label="OfferTrail home">
          <Logo className="size-8" />
          <span className="hidden text-lg font-bold tracking-tight sm:inline">OfferTrail</span>
        </a>

        <div className="relative mx-auto w-full max-w-xl">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label htmlFor="job-search" className="sr-only">
            Search your applications
          </label>
          <input
            ref={searchRef}
            id="job-search"
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search company, role or notes"
            className="h-10 w-full rounded-full border border-line bg-background pl-10 pr-10 text-sm outline-none transition placeholder:text-muted/80 focus:border-brand-500 focus:bg-surface focus:ring-4 focus:ring-brand-500/15"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line px-1.5 text-[11px] font-medium text-muted md:inline">
            /
          </kbd>
        </div>

        <button type="button" onClick={onAdd} className="btn-primary shrink-0 px-3 sm:px-4" aria-label="Add a job">
          <PlusIcon />
          <span className="hidden sm:inline">Add job</span>
        </button>

        <UserMenu user={user} onSignOut={onSignOut} />
      </div>
    </header>
  );
}

function UserMenu({ user, onSignOut }: { user: User; onSignOut: () => void }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const name = displayName(user);
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
        className="flex size-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-800 ring-2 ring-transparent transition hover:ring-brand-200 dark:bg-brand-900 dark:text-brand-100 dark:hover:ring-brand-700"
      >
        {initials || "?"}
      </button>
      {open && (
        <div role="menu" className="card absolute right-0 mt-2 w-64 overflow-hidden p-1.5 shadow-xl">
          <div className="px-3 py-2.5">
            <p className="truncate text-sm font-semibold">{name}</p>
            {user.email && <p className="truncate text-xs text-muted">{user.email}</p>}
          </div>
          <div className="my-1 h-px bg-line" />
          <button
            role="menuitem"
            type="button"
            onClick={onSignOut}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-foreground hover:bg-background"
          >
            <LogoutIcon />
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
