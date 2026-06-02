'use client'

import { Sparkles } from 'lucide-react'
import { useT } from '@/lib/i18n/context'

// The soft-glowing AI square that marks this as the AI-tier build.
export default function AIBadge({ size = 26 }: { size?: number }) {
  const { t } = useT()
  return (
    <span
      title={t('badge.tip')}
      aria-label={t('badge.tip')}
      className="ai-glow inline-flex items-center justify-center rounded-md text-white shrink-0 align-middle"
      style={{ width: size, height: size }}
    >
      <Sparkles size={Math.round(size * 0.56)} />
    </span>
  )
}
