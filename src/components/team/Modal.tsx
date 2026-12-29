'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, ReactNode } from 'react';

export default function Modal({ label, children }: { label: string; children: ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const onDismiss = useCallback(() => {
    router.back();
  }, [router]);

  const onClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === overlay.current || e.target === wrapper.current) {
        if (onDismiss) onDismiss();
      }
    },
    [onDismiss, overlay, wrapper]
  );

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    },
    [onDismiss]
  );

  useEffect(() => {
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onKeyDown]);

  return (
    <div ref={overlay} className="fixed inset-0 z-[60] overflow-y-auto bg-brand/80 px-4 sm:px-6" onClick={onClick}>
      <div ref={wrapper} className="flex min-h-full items-center justify-center py-8">
        <div role="dialog" aria-modal="true" aria-label={label} className="relative w-full max-w-4xl overflow-hidden rounded-md bg-white">
          <button
            type="button"
            autoFocus
            onClick={onDismiss}
            className="absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-md bg-white text-brand hover:bg-surface-subtle"
            aria-label="Close"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          {children}
        </div>
      </div>
    </div>
  );
}
