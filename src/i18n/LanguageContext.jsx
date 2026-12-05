import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import en from './en.js'
import fr from './fr.js'
import { formatNumber, formatPrice } from './format.js'

const DICTS = { en, fr }
const STORAGE_KEY = 'ht-lang'

const LanguageContext = createContext(null)

function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    /* storage unavailable, ignore */
  }
  const langs =
    typeof navigator !== 'undefined' && navigator.languages?.length
      ? navigator.languages
      : [navigator.language || 'en']
  return langs.some((code) => String(code).toLowerCase().startsWith('fr')) ? 'fr' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next) => {
    if (next !== 'fr' && next !== 'en') return
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable, ignore */
    }
  }, [])

  const t = useCallback(
    (key, params) => {
      let value = DICTS[lang][key]
      if (value == null) {
        value = DICTS.en[key]
        if (value == null) {
          if (import.meta.env.DEV) console.warn(`[i18n] missing key: ${key}`)
          return key
        }
        if (import.meta.env.DEV) console.warn(`[i18n] missing "${lang}" translation for: ${key}`)
      }
      if (params) {
        value = value.replace(/\{(\w+)\}/g, (match, name) =>
          name in params ? String(params[name]) : match,
        )
      }
      return value
    },
    [lang],
  )

  const value = useMemo(
    () => ({ lang, setLang, t, formatPrice, formatNumber }),
    [lang, setLang, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useI18n must be used inside a LanguageProvider')
  return ctx
}
