'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Native <dialog> for focus trapping, Esc handling and inert background for free. */
export function Modal({
  open,
  onClose,
  title,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={title}
      className={cn(
        'm-auto w-[min(64rem,calc(100vw-1rem))] max-h-[92dvh] overflow-hidden rounded-2xl bg-ground p-0 text-ink shadow-lift backdrop:bg-dark/65 backdrop:backdrop-blur-xs sm:w-[min(64rem,calc(100vw-2rem))] sm:rounded-3xl',
        className,
      )}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute end-3 top-3 z-20 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-white/95 text-ink shadow-md backdrop-blur hover:bg-white sm:end-4 sm:top-4"
      >
        <X className="size-5" aria-hidden />
      </button>
      {children}
    </dialog>
  );
}
