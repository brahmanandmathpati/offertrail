"use client";

import { useCallback, useEffect, useState } from "react";
import { backend, friendlyError, JOB_STATUSES, type Job, type JobInput, type JobStatus } from "@/lib/backend";
import { AuthForm } from "./auth-form";
import { JobForm } from "./job-form";
import { STATUS_LABEL, STATUS_STYLE } from "./status";

type User = { id: string; email?: string | null; name?: string | null };

export function OfferTrailApp() {
  // undefined = still checking, null = signed out
  const [user, setUser] = useState<User | null | undefined>(undefined);

  const refreshSession = useCallback(async () => {
    const { data } = await backend().auth.getSession();
    setUser(data?.session?.user ?? null);
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  async function signOut() {
    await backend().auth.signOut();
    setUser(null);
  }

  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <header className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">🎯 OfferTrail</h1>
          <p className="text-sm text-zinc-500">Every job application in one place.</p>
        </div>
        {user && (
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-zinc-500 sm:inline">{user.email}</span>
            <button className="btn-secondary" onClick={signOut}>
              Log out
            </button>
          </div>
        )}
      </header>

      {user === undefined && <p className="text-center text-zinc-500">Checking sign-in…</p>}
      {user === null && <AuthForm onSignedIn={refreshSession} />}
      {user && <Tracker />}
    </div>
  );
}

function Tracker() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Job | null>(null);
  const [filter, setFilter] = useState<JobStatus | "all">("all");

  const load = useCallback(async () => {
    const { data, error } = await backend()
      .from("jobs")
      .select("id, company, role, link, status, date_applied, notes, created_at")
      .order("date_applied", { ascending: false })
      .order("id", { ascending: false });
    setLoading(false);
    if (error) return setError(friendlyError(error));
    setJobs((data ?? []) as Job[]);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function save(input: JobInput): Promise<boolean> {
    setError("");
    const { error } = editing
      ? await backend().from("jobs").update(input).eq("id", editing.id)
      : await backend().from("jobs").insert(input);
    if (error) {
      setError(friendlyError(error));
      return false;
    }
    setEditing(null);
    await load();
    return true;
  }

  async function setStatus(job: Job, status: JobStatus) {
    setJobs((js) => js.map((j) => (j.id === job.id ? { ...j, status } : j)));
    const { error } = await backend().from("jobs").update({ status }).eq("id", job.id);
    if (error) {
      setError(friendlyError(error));
      load();
    }
  }

  async function remove(job: Job) {
    if (!confirm(`Delete ${job.role} at ${job.company}?`)) return;
    const { error } = await backend().from("jobs").delete().eq("id", job.id);
    if (error) return setError(friendlyError(error));
    if (editing?.id === job.id) setEditing(null);
    setJobs((js) => js.filter((j) => j.id !== job.id));
  }

  const counts = Object.fromEntries(JOB_STATUSES.map((s) => [s, jobs.filter((j) => j.status === s).length])) as Record<
    JobStatus,
    number
  >;
  const shown = filter === "all" ? jobs : jobs.filter((j) => j.status === filter);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <Stat label="Total" value={jobs.length} active={filter === "all"} onClick={() => setFilter("all")} />
        {JOB_STATUSES.map((s) => (
          <Stat key={s} label={STATUS_LABEL[s]} value={counts[s]} active={filter === s} onClick={() => setFilter(s)} />
        ))}
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-200" role="alert">
          {error}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <JobForm key={editing?.id ?? "new"} editing={editing} onSave={save} onCancel={() => setEditing(null)} />

        <section>
          <h2 className="mb-3 text-lg font-semibold">
            {filter === "all" ? "All applications" : STATUS_LABEL[filter]} <span className="text-zinc-400">({shown.length})</span>
          </h2>

          {loading ? (
            <p className="text-zinc-500">Loading your jobs…</p>
          ) : shown.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700">
              {jobs.length === 0 ? "No applications yet. Add your first job on the left." : "Nothing with this status."}
            </p>
          ) : (
            <ul className="space-y-3">
              {shown.map((job) => (
                <li
                  key={job.id}
                  className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold">{job.role}</p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {job.company} · applied {formatDate(job.date_applied)}
                      </p>
                    </div>
                    <select
                      aria-label="Status"
                      className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLE[job.status]}`}
                      value={job.status}
                      onChange={(e) => setStatus(job, e.target.value as JobStatus)}
                    >
                      {JOB_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {STATUS_LABEL[s]}
                        </option>
                      ))}
                    </select>
                  </div>
                  {job.notes && <p className="mt-2 whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300">{job.notes}</p>}
                  <div className="mt-3 flex gap-4 text-sm">
                    {job.link && (
                      <a href={job.link} target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:underline dark:text-sky-400">
                        Open job post ↗
                      </a>
                    )}
                    <button className="text-zinc-600 hover:underline dark:text-zinc-400" onClick={() => setEditing(job)}>
                      Edit
                    </button>
                    <button className="text-red-600 hover:underline" onClick={() => remove(job)}>
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value, active, onClick }: { label: string; value: number; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl border p-3 text-left transition ${
        active
          ? "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900"
          : "border-zinc-200 bg-white hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900"
      }`}
    >
      <p className="text-xs opacity-70">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </button>
  );
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}
