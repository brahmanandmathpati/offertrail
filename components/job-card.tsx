"use client";

import { JOB_STATUSES, type Job, type JobStatus } from "@/lib/backend";
import { CompanyLogo } from "./company-logo";
import { BellIcon, CalendarIcon, CheckIcon, EditIcon, ExternalIcon, NoteIcon, TrashIcon } from "./icons";
import { daysSince, formatDate, hostOf, needsFollowUp, relativeDay, STATUS_LABEL, STATUS_PILL } from "./status";

type Move = (job: Job, status: JobStatus) => void;

export function StatusPill({ status }: { status: JobStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${STATUS_PILL[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}

export function FollowUpBadge({ job }: { job: Job }) {
  if (!needsFollowUp(job)) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-inset ring-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:ring-amber-800">
      <BellIcon className="size-3" />
      Follow up
    </span>
  );
}

/** A status dropdown styled as a pill: the keyboard- and touch-friendly way to move a job. */
export function StatusSelect({ job, onMove }: { job: Job; onMove: Move }) {
  return (
    <>
      <label htmlFor={`status-${job.id}`} className="sr-only">
        Status of {job.role} at {job.company}
      </label>
      <select
        id={`status-${job.id}`}
        value={job.status}
        onChange={(e) => onMove(job, e.target.value as JobStatus)}
        className={`cursor-pointer rounded-full py-1 pl-2.5 pr-1 text-xs font-semibold outline-none ring-1 ring-inset focus-visible:ring-2 focus-visible:ring-brand-500 ${STATUS_PILL[job.status]}`}
      >
        {JOB_STATUSES.map((s) => (
          <option key={s} value={s}>
            {STATUS_LABEL[s]}
          </option>
        ))}
      </select>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Board card (drag between columns)                                   */
/* ------------------------------------------------------------------ */

export function BoardCard({
  job,
  dragging,
  onDragStart,
  onDragEnd,
  onMove,
  onOpen,
  onDelete,
}: {
  job: Job;
  dragging: boolean;
  onDragStart: () => void;
  onDragEnd: () => void;
  onMove: Move;
  onOpen: (job: Job) => void;
  onDelete: (job: Job) => void;
}) {
  const host = hostOf(job.link);
  return (
    <article
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", String(job.id));
        e.dataTransfer.effectAllowed = "move";
        onDragStart();
      }}
      onDragEnd={onDragEnd}
      className={`card group cursor-grab p-3.5 transition hover:border-brand-200 hover:shadow-md active:cursor-grabbing dark:hover:border-brand-800 ${
        dragging ? "rotate-1 opacity-50" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <CompanyLogo name={job.company} />
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={() => onOpen(job)}
            className="line-clamp-2 text-left text-[15px] font-semibold leading-snug hover:text-brand-600 focus-visible:outline-none focus-visible:underline dark:hover:text-brand-300"
          >
            {job.role}
          </button>
          <p className="truncate text-[13px] text-muted">{job.company}</p>
        </div>
        <button
          type="button"
          onClick={() => onDelete(job)}
          aria-label={`Delete ${job.role} at ${job.company}`}
          className="-mr-1 -mt-1 rounded-md p-1.5 text-muted opacity-0 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:opacity-100 group-hover:opacity-100 dark:hover:bg-rose-950"
        >
          <TrashIcon />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted">
        <span className="inline-flex items-center gap-1" title={`Applied ${formatDate(job.date_applied)}`}>
          <CalendarIcon />
          {relativeDay(job.date_applied)}
        </span>
        {host && (
          <a
            href={job.link!}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-[11rem] items-center gap-1 truncate hover:text-brand-600 hover:underline dark:hover:text-brand-300"
          >
            <ExternalIcon />
            <span className="truncate">{host}</span>
          </a>
        )}
        {job.notes && (
          <span className="inline-flex items-center gap-1" title={job.notes}>
            <NoteIcon />
            Notes
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
        <StatusSelect job={job} onMove={onMove} />
        <FollowUpBadge job={job} />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* List card (job-portal style result row)                             */
/* ------------------------------------------------------------------ */

export function ListCard({ job, selected, onClick }: { job: Job; selected: boolean; onClick: () => void }) {
  const host = hostOf(job.link);
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={selected ? "true" : undefined}
      className={`card relative flex w-full gap-4 p-4 text-left transition hover:border-brand-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 dark:hover:border-brand-700 ${
        selected ? "border-brand-500 ring-1 ring-brand-500 dark:border-brand-500" : ""
      }`}
    >
      {selected && <span aria-hidden className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-brand-600" />}
      <CompanyLogo name={job.company} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <p className={`truncate text-[15px] font-semibold ${selected ? "text-brand-700 dark:text-brand-300" : ""}`}>{job.role}</p>
          <StatusPill status={job.status} />
        </div>
        <p className="truncate text-sm text-muted">
          {job.company}
          {host && <span> · {host}</span>}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <CalendarIcon />
            Applied {relativeDay(job.date_applied).toLowerCase()}
          </span>
          <FollowUpBadge job={job} />
        </div>
        {job.notes && <p className="mt-2 line-clamp-1 text-[13px] text-muted">{job.notes}</p>}
      </div>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Detail panel (the right-hand "job details" pane)                    */
/* ------------------------------------------------------------------ */

const STEPS = ["applied", "interview", "offer"] as const;

export function JobDetail({
  job,
  onMove,
  onEdit,
  onDelete,
}: {
  job: Job;
  onMove: Move;
  onEdit: (job: Job) => void;
  onDelete: (job: Job) => void;
}) {
  const host = hostOf(job.link);
  const days = daysSince(job.date_applied);
  const reached = job.status === "rejected" ? -1 : STEPS.indexOf(job.status);

  return (
    <article className="card overflow-hidden">
      <div aria-hidden className="h-20 bg-linear-to-r from-brand-700 via-brand-600 to-brand-400" />
      <div className="px-5 pb-6 sm:px-6">
        <div className="-mt-8 inline-block rounded-2xl ring-4 ring-surface">
          <CompanyLogo name={job.company} size="lg" />
        </div>

        <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-xl font-bold leading-snug tracking-tight">{job.role}</h2>
            <p className="mt-0.5 text-sm text-muted">
              {job.company}
              {host && <span> · {host}</span>}
            </p>
          </div>
          <StatusPill status={job.status} />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {job.link && (
            <a href={job.link} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Open job post
              <ExternalIcon className="size-4" />
            </a>
          )}
          <button type="button" className="btn-secondary" onClick={() => onEdit(job)}>
            <EditIcon />
            Edit
          </button>
          <button
            type="button"
            className="btn-ghost text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:text-rose-400 dark:hover:bg-rose-950"
            onClick={() => onDelete(job)}
          >
            <TrashIcon />
            Delete
          </button>
        </div>

        {needsFollowUp(job) && (
          <div className="mt-5 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-100">
            <BellIcon className="mt-0.5 size-4 shrink-0" />
            <p>
              You applied {days} days ago and haven&apos;t heard back. A short, polite email to the recruiter asking about next
              steps often gets a reply.
            </p>
          </div>
        )}

        {/* Status stepper */}
        <h3 className="mt-7 text-sm font-semibold">Application progress</h3>
        <ol className="mt-4 flex items-start">
          {STEPS.map((s, i) => {
            const done = i < reached;
            const current = i === reached;
            const isOffer = s === "offer" && current;
            return (
              <li key={s} className="flex flex-1 items-start last:flex-none">
                <button
                  type="button"
                  onClick={() => onMove(job, s)}
                  aria-current={current ? "step" : undefined}
                  className="group flex w-16 flex-col items-center gap-1.5 focus-visible:outline-none"
                >
                  <span
                    className={`flex size-9 items-center justify-center rounded-full border-2 text-xs font-bold transition group-focus-visible:ring-4 group-focus-visible:ring-brand-500/25 ${
                      isOffer
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : done || current
                          ? "border-brand-600 bg-brand-600 text-white"
                          : "border-line bg-surface text-muted group-hover:border-brand-300"
                    }`}
                  >
                    {done ? <CheckIcon /> : i + 1}
                  </span>
                  <span className={`text-xs font-medium ${current ? "text-foreground" : "text-muted"}`}>{STATUS_LABEL[s]}</span>
                </button>
                {i < STEPS.length - 1 && (
                  <span aria-hidden className={`mt-[17px] h-0.5 flex-1 rounded ${done ? "bg-brand-600" : "bg-line"}`} />
                )}
              </li>
            );
          })}
        </ol>
        <div className="mt-3 text-xs text-muted">
          {job.status === "rejected" ? (
            <p>
              This one didn&apos;t work out. Every rejection is practice for the next interview.{" "}
              <button type="button" onClick={() => onMove(job, "applied")} className="font-semibold text-brand-600 hover:underline dark:text-brand-300">
                Reopen
              </button>
            </p>
          ) : (
            <button type="button" onClick={() => onMove(job, "rejected")} className="hover:text-rose-600 hover:underline">
              Mark as rejected
            </button>
          )}
        </div>

        {/* Facts */}
        <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-4 rounded-xl bg-background p-4 text-sm">
          <div>
            <dt className="text-xs text-muted">Date applied</dt>
            <dd className="mt-0.5 font-medium">{formatDate(job.date_applied)}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Days since applying</dt>
            <dd className="mt-0.5 font-medium">{days === 0 ? "Today" : `${days} day${days === 1 ? "" : "s"}`}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-xs text-muted">Job link</dt>
            <dd className="mt-0.5 truncate font-medium">
              {job.link ? (
                <a href={job.link} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline dark:text-brand-300">
                  {job.link}
                </a>
              ) : (
                <span className="text-muted">Not added</span>
              )}
            </dd>
          </div>
        </dl>

        {/* Notes */}
        <h3 className="mt-7 text-sm font-semibold">Notes</h3>
        {job.notes ? (
          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{job.notes}</p>
        ) : (
          <p className="mt-2 text-sm text-muted">
            No notes yet. Interview dates, referral names and questions they asked are worth keeping here.{" "}
            <button type="button" onClick={() => onEdit(job)} className="font-semibold text-brand-600 hover:underline dark:text-brand-300">
              Add notes
            </button>
          </p>
        )}
      </div>
    </article>
  );
}
