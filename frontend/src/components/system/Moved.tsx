'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import Logo from '@/components/ui/Logo';

const KOKU_URL = 'https://koku-life.vercel.app/';

/**
 * Thali has moved to Koku. Deliberately has no way past it: anything logged here
 * after the move would be missing from the account people now use.
 */
export default function Moved({ email }: { email?: string }) {
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => { link.current?.focus({ preventScroll: true }); }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ paddingTop: 'max(1rem, var(--sa-top))', paddingBottom: 'max(1rem, var(--sa-bottom))' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="moved-title"
      aria-describedby="moved-text"
    >
      <div aria-hidden className="animate-fade absolute inset-0 bg-black/55 backdrop-blur-[6px]" />
      <div className="glass animate-rise relative max-h-full w-full max-w-sm overflow-y-auto rounded-2xl p-6 text-center shadow-2xl">
        <div aria-hidden className="flex items-center justify-center gap-3 text-ink-muted">
          <Logo size={48} animate="none" className="rounded-xl" />
          <ArrowRight size={18} />
          <KokuMark />
        </div>

        <h2 id="moved-title" className="mt-5 text-xl font-semibold text-ink">Thali is now Koku</h2>
        <div id="moved-text" className="mt-2 space-y-2 text-sm text-ink-muted">
          <p>All our services have moved to a new app. Your progress came with you: every day, food, supplement and weight.</p>
          <p>
            Continue with Google using {email
              ? <>your current email, <span className="break-all font-medium text-ink">{email}</span>.</>
              : 'the same email you use here.'}
          </p>
        </div>

        <a
          ref={link}
          href={KOKU_URL}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-fg transition-colors hover:bg-primary-hover"
        >
          Open Koku <ArrowRight size={16} aria-hidden />
        </a>
        <p className="mt-3 text-xs text-ink-muted">koku-life.vercel.app</p>
      </div>
    </div>
  );
}

/** Koku's app icon (its public/icons/icon.svg). */
function KokuMark() {
  return (
    <svg viewBox="0 0 512 512" width={48} height={48}>
      <rect width="512" height="512" rx="128" fill="#0B0B0C" />
      <g transform="translate(86.72 90.4) scale(4.6)" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round">
        <path d="M18 13v46M56 13 33 36" />
        <path d="m33 36 23 23" stroke="#2FBF62" />
      </g>
    </svg>
  );
}
