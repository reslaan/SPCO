import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { Lang } from '@/types'

interface LangContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
}

const LangContext = createContext<LangContextValue | null>(null)

function getInitialLang(): Lang {
  try {
    const stored = window.localStorage.getItem('spco-lang')
    if (stored === 'en' || stored === 'ar') return stored
  } catch { /* ignore */ }
  return 'ar'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try { window.localStorage.setItem('spco-lang', lang) } catch { /* ignore */ }
  }, [lang])

  return (
    <LangContext.Provider value={{ lang, setLang: setLangState }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang(): [Lang, (lang: Lang) => void] {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LangProvider')
  return [ctx.lang, ctx.setLang]
}
