import { createContext } from 'react'

interface TranslationContextType {
  language: string
  setLanguage: (lang: string) => void
  t: (key: string) => string
}

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined)