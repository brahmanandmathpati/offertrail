"use client";

import { useState } from "react";
import type { Job, JobStatus } from "@/lib/backend";
import { closeOnBackdrop, useShowModal } from "./dialogs";
import { CloseIcon } from "./icons";
import { JobDetail, ListCard } from "./job-card";

type Props = {
  jobs: Job[];
  onMove: (job: Job, status: JobStatus) => void;
  onEdit: (job: Job) => void;
  onDelete: (job: Job) => void;
};

/**
 * Job-portal layout: results on the left, the selected job's details on the right.
 * On phones and tablets the details open in a slide-in panel instead.
 */
export function JobList({ jobs, onMove, onEdit, onDelete }: Props) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const selected = jobs.find((j) => j.id === selectedId) ?? jobs[0] ?? null;
  const sheetJob = sheetOpen ? jobs.find((j) => j.id === selectedId) : undefined;

  function pick(job: Job) {
    setSelectedId(job.id);
    if (!window.matchMedia("(min-width: 1024px)").matches) setSheetOpen(true);
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <ul className="space-y-2.5">
        {jobs.map((job) => (
          <li key={job.id}>
            <ListCard job={job} selected={selected?.id === job.id} onClick={() => pick(job)} />
          </li>
        ))}
      </ul>

      <div className="sticky top-24 hidden lg:block">
        {selected && <JobDetail job={selected} onMove={onMove} onEdit={onEdit} onDelete={onDelete} />}
      </div>

      {sheetJob && (
        <DetailSheet onClose={() => setSheetOpen(false)}>
          <JobDetail job={sheetJob} onMove={onMove} onEdit={onEdit} onDelete={onDelete} />
        </DetailSheet>
      )}
    </div>
  );
}

function DetailSheet({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  const ref = useShowModal();
  return (
    <dialog ref={ref} className="drawer" onClose={onClose} onClick={closeOnBackdrop} aria-label="Job details">
      <div className="h-full overflow-y-auto bg-background p-3">
        <div className="mb-2 flex justify-end">
          <button type="button" onClick={() => ref.current?.close()} className="btn-ghost h-9 px-2" aria-label="Close details">
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
