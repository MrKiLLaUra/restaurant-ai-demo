'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { useT } from '@/lib/i18n/context'
import { FAQ } from '@/lib/content'

export default function FaqAccordion() {
  const { tl } = useT()
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="flex flex-col">
      {FAQ.map((f, i) => (
        <div key={i} className="border-b" style={{ borderColor: 'var(--line)' }}>
          <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-4 py-5 text-left">
            <span className="serif text-xl sm:text-2xl text-[var(--ink)]">{tl(f.q)}</span>
            <span className="shrink-0" style={{ color: 'var(--terra)' }}>{open === i ? <Minus size={20} /> : <Plus size={20} />}</span>
          </button>
          {open === i && <p className="pb-6 -mt-1 text-[var(--ink-2)] leading-relaxed max-w-2xl">{tl(f.a)}</p>}
        </div>
      ))}
    </div>
  )
}
