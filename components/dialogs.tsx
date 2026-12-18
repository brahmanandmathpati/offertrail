"use client";

import { useEffect, useRef } from "react";
import { CheckIcon } from "./icons";

/** Opens a native <dialog> as a modal as soon as it mounts (focus trap and Esc for free). */
export function useShowModal() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return ref;
}

/** Close a dialog when the dimmed backdrop (the <dialog> itself) is clicked. */
export function closeOnBackdrop(e: React.MouseEvent<HTMLDialogElement>) {
  if (e.target === e.currentTarget) e.currentTarget.close();
}

export function ConfirmDialog({
  title,
  body,
  confirmLabel,
  onConfirm,
  onClose,
}: {
  title: string;
  body: React.ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const ref = useShowModal();
  return (
    <dialog ref={ref} className="modal" onClose={onClose} onClick={closeOnBackdrop} aria-labelledby="confirm-title">
      <div className="p-6">
        <h2 id="confirm-title" className="text-lg font-semibold">
          {title}
        </h2>
        <div className="mt-2 text-sm text-muted">{body}</div>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="btn-secondary" onClick={() => ref.current?.close()} autoFocus>
            Cancel
          </button>
          <button
            type="button"
            className="btn-danger"
            onClick={() => {
              onConfirm();
              ref.current?.close();
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}

export type ToastMsg = { id: number; text: string; tone: "success" | "error" };

export function Toast({ toast, onDone }: { toast: ToastMsg | null; onDone: () => void }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onDone, toast.tone === "error" ? 6000 : 3000);
    return () => clearTimeout(t);
  }, [toast, onDone]);

  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      {toast && (
        <div
          key={toast.id}
          className={`animate-toast pointer-events-auto flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium shadow-lg ${
            toast.tone === "error" ? "bg-rose-600 text-white" : "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
          }`}
        >
          {toast.tone === "success" && (
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-emerald-500 text-white">
              <CheckIcon className="size-3.5" />
            </span>
          )}
          {toast.text}
        </div>
      )}
    </div>
  );
}
