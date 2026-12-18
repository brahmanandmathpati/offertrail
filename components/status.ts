import type { JobStatus } from "@/lib/backend";

export const STATUS_LABEL: Record<JobStatus, string> = {
  applied: "Applied",
  interview: "Interview",
  offer: "Offer",
  rejected: "Rejected",
};

export const STATUS_STYLE: Record<JobStatus, string> = {
  applied: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
  interview: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
  offer: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
  rejected: "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
};
