"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

/**
 * Accessible confirmation modal built on the native <dialog> element
 * (focus is trapped, Escape closes, focus returns to the trigger).
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(92vw,520px)] rounded-[20px] bg-white p-0 text-charcoal shadow-2xl backdrop:bg-navy-950/70 backdrop:backdrop-blur-sm"
    >
      <div className="p-7 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="display text-4xl text-navy">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-1 grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-off-white hover:text-navy">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-4 text-[15px] leading-relaxed">{children}</div>
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">{footer}</div>
      </div>
    </dialog>
  );
}
