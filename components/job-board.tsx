"use client";

import { useState } from "react";
import type { Job, JobStatus } from "@/lib/backend";
import { PlusIcon } from "./icons";
import { BoardCard } from "./job-card";
import { STATUS_BAR, STATUS_DOT, STATUS_HINT, STATUS_LABEL } from "./status";

/** Kanban board: one column per status. Drag a card to another column, or use its status pill. */
export function JobBoard({
  statuses,
  jobs,
  onMove,
  onOpen,
  onDelete,
  onAdd,
  canAdd,
}: {
  statuses: readonly JobStatus[];
  jobs: Job[];
  onMove: (job: Job, status: JobStatus) => void;
  onOpen: (job: Job) => void;
  onDelete: (job: Job) => void;
  onAdd: (status: JobStatus) => void;
  canAdd: boolean;
}) {
  const [dragId, setDragId] = useState<number | null>(null);
  const [over, setOver] = useState<JobStatus | null>(null);
  const single = statuses.length === 1;

  return (
    <div
      className={
        single
          ? "max-w-xl"
          : "-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0 xl:grid xl:grid-cols-4 xl:overflow-visible"
      }
    >
      {statuses.map((s) => {
        const column = jobs.filter((j) => j.status === s);
        const isOver = over === s && dragId !== null;
        return (
          <section
            key={s}
            aria-label={`${STATUS_LABEL[s]}: ${column.length} job${column.length === 1 ? "" : "s"}`}
            onDragOver={(e) => {
              if (dragId === null) return;
              e.preventDefault();
              e.dataTransfer.dropEffect = "move";
              if (over !== s) setOver(s);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setOver(null);
              const job = jobs.find((j) => j.id === Number(e.dataTransfer.getData("text/plain")));
              if (job) onMove(job, s);
            }}
            className={`flex shrink-0 snap-start flex-col rounded-xl border-t-4 p-2.5 transition ${STATUS_BAR[s]} ${
              single ? "w-full" : "w-[82vw] sm:w-80 xl:w-auto"
            } ${isOver ? "bg-brand-50 ring-2 ring-brand-400 dark:bg-brand-950/60" : "bg-line/35"}`}
          >
            <header className="flex items-center justify-between gap-2 px-1.5 pt-1">
              <h2 className="flex items-center gap-2 text-sm font-semibold">
                <span className={`size-2 rounded-full ${STATUS_DOT[s]}`} />
                {STATUS_LABEL[s]}
                <span className="rounded-full bg-surface px-2 py-0.5 text-xs font-semibold tabular-nums text-muted">{column.length}</span>
              </h2>
              {canAdd && (
                <button
                  type="button"
                  onClick={() => onAdd(s)}
                  aria-label={`Add a job to ${STATUS_LABEL[s]}`}
                  className="btn-ghost h-7 px-1.5 py-0"
                >
                  <PlusIcon />
                </button>
              )}
            </header>
            <p className="mb-3 mt-0.5 px-1.5 text-xs text-muted">{STATUS_HINT[s]}</p>

            <div className="flex min-h-28 flex-1 flex-col gap-2.5">
              {column.map((job) => (
                <BoardCard
                  key={job.id}
                  job={job}
                  dragging={dragId === job.id}
                  onDragStart={() => setDragId(job.id)}
                  onDragEnd={() => {
                    setDragId(null);
                    setOver(null);
                  }}
                  onMove={onMove}
                  onOpen={onOpen}
                  onDelete={onDelete}
                />
              ))}
              {column.length === 0 && (
                <div
                  className={`flex flex-1 items-center justify-center rounded-lg border-2 border-dashed px-3 py-8 text-center text-xs ${
                    isOver ? "border-brand-400 text-brand-700 dark:text-brand-300" : "border-line text-muted"
                  }`}
                >
                  {dragId !== null ? `Drop to move to ${STATUS_LABEL[s]}` : "Nothing here yet"}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
