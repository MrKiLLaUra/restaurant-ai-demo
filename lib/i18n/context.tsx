'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { DICT, type Locale } from './dictionaries'

const KEY = 'lr_locale'
const VALID: Locale[] = ['en', 'ru', 'el']

interface Ctx {
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: string, vars?: Record<string, string | number>) => string
  /** Pick a localized value from a { en, ru, el } object. */
  tl: (val: Record<Locale, string>) => string
}

const LangContext = createContext<Ctx | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY) as Locale | null
      if (saved && VALID.includes(saved)) setLocaleState(saved)
    } catch {}
  }, [])

  useEffect(() => { document.documentElement.lang = locale }, [locale])

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    try { localStorage.setItem(KEY, l) } catch {}
  }, [])

  const t = useCallback((key: string, vars?: Record<string, string | number>) => {
    let s = DICT[locale][key] ?? DICT.en[key] ?? key
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v))
    return s
  }, [locale])

  const tl = useCallback((val: Record<Locale, string>) => val[locale] ?? val.en, [locale])

  return <LangContext.Provider value={{ locale, setLocale, t, tl }}>{children}</LangContext.Provider>
}

export function useT() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useT must be used within <LanguageProvider>')
  return ctx
}
