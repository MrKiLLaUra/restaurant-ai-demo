'use client'

import Link from 'next/link'
import { Clock } from 'lucide-react'
import { DEMO, HOURS } from '@/lib/demo'
import { IMAGES } from '@/lib/content'
import { useT } from '@/lib/i18n/context'

const HOUR_KEYS = ['hours.d1', 'hours.d2', 'hours.d3']

export default function AboutView() {
  const { t } = useT()
  const ethos = [
    { k: t('about.e1k'), v: t('about.e1v') },
    { k: t('about.e2k'), v: t('about.e2v') },
    { k: t('about.e3k'), v: t('about.e3v') },
  ]
  return (
    <div>
      <div className="relative border-b" style={{ borderColor: 'var(--line)' }}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${IMAGES.aboutHero}")`, filter: 'brightness(0.5)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 py-24 sm:py-32 text-white">
          <p className="eyebrow mb-4" style={{ color: 'rgba(255,255,255,0.7)' }}>{t('about.eyebrow')}</p>
          <h1 className="serif leading-[0.98]" style={{ fontSize: 'clamp(44px, 7vw, 88px)', maxWidth: 760 }}>{t('about.title')}</h1>
        </div>
      </div>

      <section className="py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 text-center">
          <p className="serif text-[var(--ink)] leading-relaxed mb-8" style={{ fontSize: 'clamp(22px, 3vw, 30px)' }}>{t('about.lead')}</p>
          <p className="text-[var(--ink-2)] leading-relaxed mb-5">{t('about.p1')}</p>
          <p className="text-[var(--ink-2)] leading-relaxed">{t('about.p2')}</p>
        </div>
      </section>

      <section className="py-16" style={{ background: 'var(--cream-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-3 gap-10">
          {ethos.map((e, i) => (
            <div key={i}>
              <span className="serif text-3xl" style={{ color: 'var(--terra)' }}>0{i + 1}</span>
              <h3 className="serif text-2xl text-[var(--ink)] mt-2 mb-2">{e.k}</h3>
              <p className="text-sm text-[var(--ink-2)] leading-relaxed">{e.v}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-2" style={{ color: 'var(--terra)' }}><Clock size={14} /> {t('about.hours')}</p>
            <ul className="flex flex-col gap-3">
              {HOURS.map((h, i) => (
                <li key={i} className="flex justify-between border-b pb-3" style={{ borderColor: 'var(--line)' }}>
                  <span className="text-[var(--ink)]">{t(HOUR_KEYS[i])}</span>
                  <span className="text-[var(--ink-2)]">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-center lg:text-left">
            <h2 className="serif text-[var(--ink)] mb-4" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>{t('about.come')}</h2>
            <p className="text-[var(--ink-2)] mb-7 max-w-sm">{DEMO.address}. {t('about.comeSub')}</p>
            <Link href="/contact" className="btn btn-primary px-8 py-3.5">{t('nav.reserve')}</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
