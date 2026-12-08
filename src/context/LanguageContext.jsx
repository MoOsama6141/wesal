import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from '../data/translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('wesal-lang')
    return saved === 'en' || saved === 'ar' ? saved : 'ar'
  })

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    localStorage.setItem('wesal-lang', lang)
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      isAr: lang === 'ar',
      t: translations[lang],
      toggleLang: () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar')),
      setLang,
    }),
    [lang],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
