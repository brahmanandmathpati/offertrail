import type { Job, JobStatus } from "@/lib/backend";

export const STATUS_LABEL: Record<JobStatus, string> = {
  applied: "Applied",
  interview: "Interview",
  offer: "Offer",
  rejected: "Rejected",
};

export const STATUS_HINT: Record<JobStatus, string> = {
  applied: "Waiting to hear back",
  interview: "In the interview process",
  offer: "You got an offer",
  rejected: "Closed for now",
};

/** Pill colours for a status badge. */
export const STATUS_PILL: Record<JobStatus, string> = {
  applied: "bg-brand-50 text-brand-700 ring-brand-200 dark:bg-brand-950 dark:text-brand-200 dark:ring-brand-800",
  interview: "bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:ring-amber-800",
  offer: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 dark:ring-emerald-800",
  rejected: "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
};

/** Small coloured dot for a status. */
export const STATUS_DOT: Record<JobStatus, string> = {
  applied: "bg-brand-500",
  interview: "bg-amber-500",
  offer: "bg-emerald-500",
  rejected: "bg-slate-400",
};

/** Top border on a board column. */
export const STATUS_BAR: Record<JobStatus, string> = {
  applied: "border-t-brand-500",
  interview: "border-t-amber-500",
  offer: "border-t-emerald-500",
  rejected: "border-t-slate-400",
};

const DAY = 24 * 60 * 60 * 1000;

function localDate(iso: string) {
  return new Date(`${iso}T00:00:00`);
}

export function daysSince(iso: string) {
  const start = localDate(iso);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.max(0, Math.round((today.getTime() - start.getTime()) / DAY));
}

/** "Today", "Yesterday", "5 days ago", "3 weeks ago" — like the "posted" line on job portals. */
export function relativeDay(iso: string) {
  const d = daysSince(iso);
  if (d === 0) return "Today";
  if (d === 1) return "Yesterday";
  if (d < 7) return `${d} days ago`;
  if (d < 30) return `${Math.floor(d / 7)} week${d < 14 ? "" : "s"} ago`;
  if (d < 365) return `${Math.floor(d / 30)} month${d < 60 ? "" : "s"} ago`;
  return `${Math.floor(d / 365)} year${d < 730 ? "" : "s"} ago`;
}

export function formatDate(iso: string) {
  return localDate(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

/** An application still at "Applied" a week later deserves a polite follow-up. */
export const FOLLOW_UP_AFTER_DAYS = 7;
export function needsFollowUp(job: Job) {
  return job.status === "applied" && daysSince(job.date_applied) >= FOLLOW_UP_AFTER_DAYS;
}

export function hostOf(link: string | null) {
  if (!link) return null;
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}
