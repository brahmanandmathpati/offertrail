"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { backend, friendlyError, JOB_STATUSES, type Job, type JobInput, type JobStatus } from "@/lib/backend";
import { ConfirmDialog, Toast, type ToastMsg } from "./dialogs";
import { BellIcon, BoardIcon, BriefcaseIcon, ListIcon, PlusIcon } from "./icons";
import { JobBoard } from "./job-board";
import { JobDrawer } from "./job-form";
import { JobList } from "./job-list";
import { displayName, Navbar } from "./navbar";
import { StatsRow } from "./stats-row";
import { needsFollowUp, hostOf, STATUS_DOT, STATUS_LABEL } from "./status";

export type User = { id: string; email?: string | null; name?: string | null };
type View = "board" | "list";
export type Filter = JobStatus | "all" | "followup";
type Sort = "newest" | "oldest" | "company";

const VIEW_KEY = "offertrail:view";
const COLUMNS = "id, company, role, link, status, date_applied, notes, created_at";

function fetchJobs() {
  return backend()
    .from("jobs")
    .select(COLUMNS)
    .order("date_applied", { ascending: false })
    .order("id", { ascending: false });
}

export function Dashboard({ user, onSignOut }: { user: User; onSignOut: () => void }) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("newest");
  const [view, setView] = useState<View>(() => (localStorage.getItem(VIEW_KEY) === "list" ? "list" : "board"));

  const [drawer, setDrawer] = useState<{ job: Job | null; status: JobStatus } | null>(null);
  const [toDelete, setToDelete] = useState<Job | null>(null);
  const [toast, setToast] = useState<ToastMsg | null>(null);

  const notify = useCallback((text: string, tone: ToastMsg["tone"] = "success") => setToast({ id: Date.now(), text, tone }), []);
  const clearToast = useCallback(() => setToast(null), []);

  const applyResult = useCallback((result: Awaited<ReturnType<typeof fetchJobs>>) => {
    setLoading(false);
    if (result.error) {
      setLoadError(friendlyError(result.error));
      return;
    }
    setLoadError("");
    setJobs((result.data ?? []) as Job[]);
  }, []);

  const load = useCallback(async () => applyResult(await fetchJobs()), [applyResult]);

  // First load (state is set in the promise callback, not in the effect body).
  useEffect(() => {
    let live = true;
    fetchJobs().then((result) => {
      if (live) applyResult(result);
    });
    return () => {
      live = false;
    };
  }, [applyResult]);

  function changeView(v: View) {
    setView(v);
    localStorage.setItem(VIEW_KEY, v);
  }

  const openAdd = (status: JobStatus = "applied") => setDrawer({ job: null, status });
  const openEdit = (job: Job) => setDrawer({ job, status: job.status });

  async function save(input: JobInput): Promise<string | null> {
    const editing = drawer?.job;
    const { error } = editing
      ? await backend().from("jobs").update(input).eq("id", editing.id)
      : await backend().from("jobs").insert(input);
    if (error) return friendlyError(error);
    setDrawer(null);
    notify(editing ? "Changes saved" : `${input.role} at ${input.company} added`);
    await load();
    return null;
  }

  async function move(job: Job, status: JobStatus) {
    if (job.status === status) return;
    setJobs((js) => js.map((j) => (j.id === job.id ? { ...j, status } : j)));
    const { error } = await backend().from("jobs").update({ status }).eq("id", job.id);
    if (error) {
      notify(friendlyError(error), "error");
      load();
      return;
    }
    notify(status === "offer" ? `🎉 Offer from ${job.company}!` : `Moved to ${STATUS_LABEL[status]}`);
  }

  async function remove(job: Job) {
    const { error } = await backend().from("jobs").delete().eq("id", job.id);
    if (error) return notify(friendlyError(error), "error");
    setJobs((js) => js.filter((j) => j.id !== job.id));
    notify("Application deleted");
  }

  // ---- derived data ----
  const counts = useMemo(() => {
    const c = { all: jobs.length, followup: 0 } as Record<Filter, number>;
    for (const s of JOB_STATUSES) c[s] = 0;
    for (const j of jobs) {
      c[j.status]++;
      if (needsFollowUp(j)) c.followup++;
    }
    return c;
  }, [jobs]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = jobs.filter((j) => {
      if (filter === "followup" ? !needsFollowUp(j) : filter !== "all" && j.status !== filter) return false;
      if (!q) return true;
      return [j.company, j.role, j.notes ?? "", hostOf(j.link) ?? ""].some((f) => f.toLowerCase().includes(q));
    });
    const byDate = (a: Job, b: Job) => a.date_applied.localeCompare(b.date_applied) || a.id - b.id;
    if (sort === "newest") list.sort((a, b) => byDate(b, a));
    if (sort === "oldest") list.sort(byDate);
    if (sort === "company") list.sort((a, b) => a.company.localeCompare(b.company, undefined, { sensitivity: "base" }));
    return list;
  }, [jobs, query, filter, sort]);

  const filtering = query.trim() !== "" || filter !== "all";
  const boardStatuses: readonly JobStatus[] =
    filter === "all" || filter === "followup" ? JOB_STATUSES : [filter];

  return (
    <div className="min-h-dvh">
      <Navbar user={user} query={query} onQuery={setQuery} onAdd={() => openAdd()} onSignOut={onSignOut} />

      <main className="mx-auto w-full max-w-[1400px] px-4 pb-20 pt-7 sm:px-6 lg:px-8">
        <Greeting user={user} total={jobs.length} followUps={counts.followup} onShowFollowUps={() => setFilter("followup")} />

        <StatsRow jobs={jobs} loading={loading} />

        {/* Filters, sort and view */}
        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Filter by status">
            <FilterChip label="All" count={counts.all} active={filter === "all"} onClick={() => setFilter("all")} />
            {JOB_STATUSES.map((s) => (
              <FilterChip
                key={s}
                label={STATUS_LABEL[s]}
                count={counts[s]}
                dot={STATUS_DOT[s]}
                active={filter === s}
                onClick={() => setFilter(s)}
              />
            ))}
            {counts.followup > 0 && (
              <FilterChip
                label="Follow up"
                count={counts.followup}
                icon={<BellIcon />}
                tone="amber"
                active={filter === "followup"}
                onClick={() => setFilter("followup")}
              />
            )}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="sr-only">
              Sort
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-9 rounded-lg border border-line bg-surface px-3 text-sm font-medium outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="company">Company A–Z</option>
            </select>

            <div className="inline-flex rounded-lg border border-line bg-surface p-0.5" role="group" aria-label="View">
              {(
                [
                  ["board", "Board", <BoardIcon key="b" />],
                  ["list", "List", <ListIcon key="l" />],
                ] as const
              ).map(([v, label, icon]) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => changeView(v)}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition ${
                    view === v ? "bg-brand-600 text-white shadow-sm" : "text-muted hover:text-foreground"
                  }`}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loadError && (
          <div role="alert" className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-200">
            {loadError}
            <button type="button" className="font-semibold underline" onClick={() => load()}>
              Try again
            </button>
          </div>
        )}

        <section className="mt-5" aria-label="Your applications">
          {loading ? (
            <Skeleton />
          ) : jobs.length === 0 && !loadError ? (
            <EmptyState onAdd={() => openAdd()} />
          ) : filtering && visible.length === 0 ? (
            <NoMatches
              query={query}
              onClear={() => {
                setQuery("");
                setFilter("all");
              }}
            />
          ) : view === "board" ? (
            <JobBoard
              statuses={boardStatuses}
              jobs={visible}
              onMove={move}
              onOpen={openEdit}
              onDelete={setToDelete}
              onAdd={openAdd}
              canAdd={!filtering}
            />
          ) : (
            <JobList jobs={visible} onMove={move} onEdit={openEdit} onDelete={setToDelete} />
          )}
        </section>
      </main>

      {drawer && (
        <JobDrawer job={drawer.job} initialStatus={drawer.status} onSave={save} onClose={() => setDrawer(null)} />
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete this application?"
          body={
            <>
              <strong className="text-foreground">{toDelete.role}</strong> at{" "}
              <strong className="text-foreground">{toDelete.company}</strong> and its notes will be removed. This can&apos;t be
              undone.
            </>
          }
          confirmLabel="Delete"
          onConfirm={() => remove(toDelete)}
          onClose={() => setToDelete(null)}
        />
      )}

      <Toast toast={toast} onDone={clearToast} />
    </div>
  );
}

function Greeting({
  user,
  total,
  followUps,
  onShowFollowUps,
}: {
  user: User;
  total: number;
  followUps: number;
  onShowFollowUps: () => void;
}) {
  const hour = new Date().getHours();
  const hello = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const first = displayName(user).split(/\s+/)[0];

  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">
        {hello}, {first} 👋
      </h1>
      <p className="text-sm text-muted">
        {total === 0 ? (
          "Let's track your first application."
        ) : followUps > 0 ? (
          <>
            {followUps} application{followUps === 1 ? " has" : "s have"} had no reply for a week.{" "}
            <button type="button" onClick={onShowFollowUps} className="font-semibold text-brand-600 hover:underline dark:text-brand-300">
              Time to follow up →
            </button>
          </>
        ) : (
          "You're on top of every application. Keep going."
        )}
      </p>
    </div>
  );
}

function FilterChip({
  label,
  count,
  active,
  onClick,
  dot,
  icon,
  tone,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
  dot?: string;
  icon?: React.ReactNode;
  tone?: "amber";
}) {
  const activeStyle =
    tone === "amber"
      ? "border-amber-500 bg-amber-500 text-white"
      : "border-brand-600 bg-brand-600 text-white";
  const idleStyle =
    tone === "amber"
      ? "border-amber-200 bg-amber-50 text-amber-800 hover:border-amber-400 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200"
      : "border-line bg-surface text-foreground hover:border-brand-300";
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`chip ${active ? activeStyle : idleStyle}`}>
      {dot && <span className={`size-2 rounded-full ${active ? "bg-white" : dot}`} />}
      {icon}
      {label}
      <span className={`rounded-full px-1.5 text-xs tabular-nums ${active ? "bg-white/20" : "bg-background text-muted"}`}>{count}</span>
    </button>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="card flex flex-col items-center px-6 py-16 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
        <BriefcaseIcon className="size-7" />
      </span>
      <h2 className="mt-5 text-lg font-semibold">No applications yet</h2>
      <p className="mt-1.5 max-w-sm text-sm text-muted">
        Add the first job you applied to. Paste its link too, so you can find the posting again before the interview.
      </p>
      <button type="button" onClick={onAdd} className="btn-primary mt-6">
        <PlusIcon />
        Add your first job
      </button>
    </div>
  );
}

function NoMatches({ query, onClear }: { query: string; onClear: () => void }) {
  return (
    <div className="card px-6 py-14 text-center">
      <p className="font-semibold">{query.trim() ? `No applications match “${query.trim()}”` : "Nothing here yet"}</p>
      <p className="mt-1 text-sm text-muted">Try another search or show all applications.</p>
      <button type="button" onClick={onClear} className="btn-secondary mt-5">
        Show all applications
      </button>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" aria-hidden>
      {[0, 1, 2, 3].map((c) => (
        <div key={c} className="space-y-3 rounded-xl bg-line/40 p-3">
          <div className="h-4 w-24 animate-pulse rounded bg-line" />
          {[0, 1].map((r) => (
            <div key={r} className="h-24 animate-pulse rounded-xl bg-surface" />
          ))}
        </div>
      ))}
    </div>
  );
}
