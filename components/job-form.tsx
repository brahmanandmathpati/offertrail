"use client";

import { useState } from "react";
import { JOB_STATUSES, type Job, type JobInput, type JobStatus } from "@/lib/backend";
import { CompanyLogo } from "./company-logo";
import { closeOnBackdrop, useShowModal } from "./dialogs";
import { CloseIcon } from "./icons";
import { STATUS_DOT, STATUS_LABEL } from "./status";

const NOTES_MAX = 5000;

function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

/** Slide-in panel to add a job or edit one. */
export function JobDrawer({
  job,
  initialStatus,
  onSave,
  onClose,
}: {
  job: Job | null;
  initialStatus: JobStatus;
  /** Resolves to an error sentence, or null when saved. */
  onSave: (input: JobInput) => Promise<string | null>;
  onClose: () => void;
}) {
  const ref = useShowModal();
  const [form, setForm] = useState<JobInput>(
    job
      ? { company: job.company, role: job.role, link: job.link, status: job.status, date_applied: job.date_applied, notes: job.notes }
      : { company: "", role: "", link: "", status: initialStatus, date_applied: today(), notes: "" },
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function set<K extends keyof JobInput>(key: K, value: JobInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const message = await onSave({
      ...form,
      company: form.company.trim(),
      role: form.role.trim(),
      link: form.link?.trim() || null,
      notes: form.notes?.trim() || null,
    });
    setBusy(false);
    if (message) setError(message);
  }

  const notesLength = form.notes?.length ?? 0;

  return (
    <dialog ref={ref} className="drawer" onClose={onClose} onClick={closeOnBackdrop} aria-labelledby="drawer-title">
      <form onSubmit={submit} className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-line px-5 py-4 sm:px-6">
          {form.company.trim() ? (
            <CompanyLogo name={form.company} />
          ) : (
            <span className="size-11 shrink-0 rounded-xl border-2 border-dashed border-line" aria-hidden />
          )}
          <div className="min-w-0 flex-1">
            <h2 id="drawer-title" className="text-lg font-semibold leading-tight">
              {job ? "Edit application" : "Add a job"}
            </h2>
            <p className="truncate text-sm text-muted">
              {form.role.trim() || form.company.trim()
                ? [form.role.trim(), form.company.trim()].filter(Boolean).join(" at ")
                : "Fill in what you know. You can edit it later."}
            </p>
          </div>
          <button type="button" onClick={() => ref.current?.close()} className="btn-ghost h-9 px-2" aria-label="Close">
            <CloseIcon />
          </button>
        </div>

        {/* Fields */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className="label">
                Company <span className="text-rose-600">*</span>
              </label>
              <input
                id="company"
                className="input"
                required
                maxLength={200}
                value={form.company}
                onChange={(e) => set("company", e.target.value)}
                placeholder="e.g. Northwind Tech"
                autoFocus
              />
            </div>
            <div>
              <label htmlFor="role" className="label">
                Role <span className="text-rose-600">*</span>
              </label>
              <input
                id="role"
                className="input"
                required
                maxLength={200}
                value={form.role}
                onChange={(e) => set("role", e.target.value)}
                placeholder="e.g. Data Analyst Intern"
              />
            </div>
          </div>

          <div>
            <label htmlFor="link" className="label">
              Job link
            </label>
            <input
              id="link"
              className="input"
              type="url"
              value={form.link ?? ""}
              onChange={(e) => set("link", e.target.value)}
              placeholder="https://careers.company.com/job/123"
              aria-describedby="link-hint"
            />
            <p id="link-hint" className="mt-1.5 text-xs text-muted">
              Paste the posting&apos;s URL. Postings often disappear, so save it before the interview.
            </p>
          </div>

          <fieldset>
            <legend className="label">Status</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {JOB_STATUSES.map((s) => (
                <label
                  key={s}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-500/20 ${
                    form.status === s
                      ? "border-brand-600 bg-brand-50 text-brand-800 dark:bg-brand-950 dark:text-brand-100"
                      : "border-line hover:border-brand-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="status"
                    value={s}
                    checked={form.status === s}
                    onChange={() => set("status", s)}
                    className="sr-only"
                  />
                  <span className={`size-2 rounded-full ${STATUS_DOT[s]}`} />
                  {STATUS_LABEL[s]}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="date_applied" className="label">
              Date applied
            </label>
            <input
              id="date_applied"
              className="input sm:max-w-[14rem]"
              type="date"
              required
              max={today()}
              value={form.date_applied}
              onChange={(e) => set("date_applied", e.target.value)}
            />
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="notes" className="label">
                Notes
              </label>
              <span className="text-xs tabular-nums text-muted">
                {notesLength}/{NOTES_MAX}
              </span>
            </div>
            <textarea
              id="notes"
              className="input min-h-32 resize-y leading-relaxed"
              maxLength={NOTES_MAX}
              value={form.notes ?? ""}
              onChange={(e) => set("notes", e.target.value)}
              placeholder={"Referral: Rahul (LinkedIn)\nOnline test on 12 Jan\nAsked about SQL joins and a project"}
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2.5 text-sm text-rose-700 dark:bg-rose-950 dark:text-rose-200">
              {error}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 border-t border-line bg-surface px-5 py-4 sm:px-6">
          <button type="button" onClick={() => ref.current?.close()} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" disabled={busy} className="btn-primary min-w-28">
            {busy ? "Saving…" : job ? "Save changes" : "Add job"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
