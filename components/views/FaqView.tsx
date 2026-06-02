'use client'

import { Sparkles } from 'lucide-react'
import { useT } from '@/lib/i18n/context'
import FaqAccordion from '@/components/FaqAccordion'

export default function FaqView() {
  const { t } = useT()
  return (
    <div>
      <header className="text-center px-6 pt-20 pb-14 border-b" style={{ borderColor: 'var(--line)' }}>
        <p className="eyebrow mb-3 inline-flex items-center gap-1.5" style={{ color: 'var(--terra)' }}><Sparkles size={13} /> {t('faq.eyebrow')}</p>
        <h1 className="serif text-[var(--ink)]" style={{ fontSize: 'clamp(40px, 6vw, 72px)' }}>{t('faq.title')}</h1>
        <p className="text-[var(--ink-2)] mt-3 max-w-lg mx-auto text-sm">{t('faq.sub')}</p>
      </header>
      <div className="max-w-3xl mx-auto px-6 sm:px-8 py-16">
        <FaqAccordion />
      </div>
    </div>
  )
}
