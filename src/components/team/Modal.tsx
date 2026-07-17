'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, ReactNode } from 'react';

export default function Modal({ children }: { children: ReactNode }) {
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
    <div
      ref={overlay}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-300 px-6 overflow-y-auto"
      onClick={onClick}
    >
      <div
        ref={wrapper}
        className="relative w-full max-w-5xl my-12 animate-in zoom-in-95 duration-300"
      >
        <button
          onClick={onDismiss}
          className="absolute -top-12 right-0 md:-right-12 text-white/50 hover:text-white transition-colors p-2 z-50 group"
          aria-label="Close modal"
        >
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest mr-2 opacity-0 group-hover:opacity-100 transition-all">Close</span>
          <svg className="w-6 h-6 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="bg-white border border-border-subtle shadow-2xl rounded-sm overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
