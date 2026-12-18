"use client";

import { useState } from "react";
import { JOB_STATUSES, type Job, type JobInput, type JobStatus } from "@/lib/backend";
import { STATUS_LABEL } from "./status";

function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

const EMPTY: JobInput = { company: "", role: "", link: "", status: "applied", date_applied: today(), notes: "" };

export function JobForm({
  editing,
  onSave,
  onCancel,
}: {
  editing: Job | null;
  onSave: (input: JobInput) => Promise<boolean>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<JobInput>(editing ?? EMPTY);
  const [busy, setBusy] = useState(false);

  function set<K extends keyof JobInput>(key: K, value: JobInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const ok = await onSave({
      ...form,
      company: form.company.trim(),
      role: form.role.trim(),
      link: form.link?.trim() || null,
      notes: form.notes?.trim() || null,
    });
    setBusy(false);
    if (ok && !editing) setForm({ ...EMPTY, date_applied: today() });
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <h2 className="text-lg font-semibold">{editing ? "Edit application" : "Add a job"}</h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium">Company *</span>
          <input className="input" required maxLength={200} value={form.company} onChange={(e) => set("company", e.target.value)} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">Role *</span>
          <input className="input" required maxLength={200} value={form.role} onChange={(e) => set("role", e.target.value)} placeholder="e.g. Data Analyst Intern" />
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="mb-1 block font-medium">Job link</span>
          <input
            className="input"
            type="url"
            value={form.link ?? ""}
            onChange={(e) => set("link", e.target.value)}
            placeholder="https://…"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">Status</span>
          <select className="input" value={form.status} onChange={(e) => set("status", e.target.value as JobStatus)}>
            {JOB_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">Date applied</span>
          <input className="input" type="date" required value={form.date_applied} onChange={(e) => set("date_applied", e.target.value)} />
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="mb-1 block font-medium">Notes</span>
          <textarea
            className="input min-h-20"
            maxLength={5000}
            value={form.notes ?? ""}
            onChange={(e) => set("notes", e.target.value)}
            placeholder="Referral name, interview date, what to follow up on…"
          />
        </label>
      </div>

      <div className="mt-4 flex gap-2">
        <button type="submit" disabled={busy} className="btn-primary">
          {busy ? "Saving…" : editing ? "Save changes" : "Add job"}
        </button>
        {editing && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
