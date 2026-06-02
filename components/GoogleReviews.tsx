'use client'

import { Star } from 'lucide-react'
import { useT } from '@/lib/i18n/context'
import { REVIEWS } from '@/lib/content'

// Simulated live Google Reviews feed (rating + recent reviews).
const RATING = 4.8
const COUNT = 240

export default function GoogleReviews() {
  const { t, tl } = useT()
  return (
    <div>
      <div className="flex flex-col items-center text-center mb-12">
        <div className="flex items-center gap-3 panel rounded-full px-5 py-2.5">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z"/></svg>
          <span className="mono-none font-semibold text-[var(--ink)]">{RATING.toFixed(1)}</span>
          <span className="flex gap-0.5" style={{ color: 'var(--terra)' }}>{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} className="fill-current" />)}</span>
          <span className="text-xs text-[var(--ink-3)]">{t('rev.google')} · {t('rev.googleSub', { n: COUNT })}</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {REVIEWS.map((r, i) => (
          <div key={i} className="text-center px-4">
            <div className="flex justify-center gap-0.5 mb-5" style={{ color: 'var(--terra)' }}>{Array.from({ length: 5 }).map((_, j) => <Star key={j} size={15} className="fill-current" />)}</div>
            <p className="serif text-xl leading-relaxed text-[var(--ink)] mb-5" style={{ fontStyle: 'italic' }}>“{tl(r.quote)}”</p>
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--ink-3)]">{tl(r.name)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
