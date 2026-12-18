import { JOB_STATUSES, type Job } from "@/lib/backend";
import { daysSince, needsFollowUp, STATUS_DOT, STATUS_LABEL } from "./status";

export function StatsRow({ jobs, loading }: { jobs: Job[]; loading: boolean }) {
  const total = jobs.length;
  const thisWeek = jobs.filter((j) => daysSince(j.date_applied) < 7).length;
  const interviews = jobs.filter((j) => j.status === "interview").length;
  const offers = jobs.filter((j) => j.status === "offer").length;
  const responded = jobs.filter((j) => j.status !== "applied").length;
  const responseRate = total ? Math.round((responded / total) * 100) : 0;
  const followUps = jobs.filter(needsFollowUp).length;

  const stats = [
    { label: "Applications", value: total, hint: `${thisWeek} this week` },
    { label: "Interviews", value: interviews, hint: "in progress" },
    { label: "Offers", value: offers, hint: offers ? "Congratulations!" : "Keep going" },
    { label: "Response rate", value: `${responseRate}%`, hint: "got a reply" },
    { label: "Follow-ups due", value: followUps, hint: "no reply for 7+ days", warn: followUps > 0 },
  ];

  return (
    <div className="mt-6 space-y-3">
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className={`card px-4 py-3.5 ${s.label === "Applications" ? "col-span-2 sm:col-span-1" : ""}`}>
            <dt className="text-[13px] font-medium text-muted">{s.label}</dt>
            <dd className={`mt-1 text-2xl font-bold tabular-nums tracking-tight ${s.warn ? "text-amber-600 dark:text-amber-400" : ""}`}>
              {loading ? <span className="inline-block h-7 w-10 animate-pulse rounded bg-line align-middle" /> : s.value}
            </dd>
            <dd className="mt-0.5 text-xs text-muted">{s.hint}</dd>
          </div>
        ))}
      </dl>

      {/* Pipeline: how applications split across the stages */}
      {total > 0 && (
        <div className="card px-4 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="text-[13px] font-medium text-muted">Your pipeline</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
              {JOB_STATUSES.map((s) => {
                const n = jobs.filter((j) => j.status === s).length;
                return (
                  <li key={s} className="flex items-center gap-1.5">
                    <span className={`size-2 rounded-full ${STATUS_DOT[s]}`} />
                    {STATUS_LABEL[s]} <span className="font-semibold tabular-nums text-foreground">{n}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div
            className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-line"
            role="img"
            aria-label={JOB_STATUSES.map((s) => `${STATUS_LABEL[s]} ${jobs.filter((j) => j.status === s).length}`).join(", ")}
          >
            {JOB_STATUSES.map((s) => {
              const n = jobs.filter((j) => j.status === s).length;
              return n ? <div key={s} className={STATUS_DOT[s]} style={{ width: `${(n / total) * 100}%` }} /> : null;
            })}
          </div>
        </div>
      )}
    </div>
  );
}
