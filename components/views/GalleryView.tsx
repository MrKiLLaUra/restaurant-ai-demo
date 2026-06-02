'use client'

import { GALLERY } from '@/lib/content'
import { useT } from '@/lib/i18n/context'
import Gallery from '@/components/Gallery'

export default function GalleryView() {
  const { t } = useT()
  return (
    <div>
      <header className="text-center px-6 pt-20 pb-14 border-b" style={{ borderColor: 'var(--line)' }}>
        <p className="eyebrow mb-3" style={{ color: 'var(--terra)' }}>{t('gal.eyebrow')}</p>
        <h1 className="serif text-[var(--ink)]" style={{ fontSize: 'clamp(40px, 6vw, 72px)' }}>{t('gal.title')}</h1>
        <p className="text-[var(--ink-2)] mt-3 max-w-md mx-auto text-sm">{t('gal.sub')}</p>
      </header>
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-16"><Gallery images={GALLERY} /></div>
    </div>
  )
}
