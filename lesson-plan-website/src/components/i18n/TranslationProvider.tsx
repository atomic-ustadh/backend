import React, { useEffect, ReactNode } from 'react'
import { useTranslation as useReactTranslation } from 'react-i18next'
import { TranslationContext } from '../../contexts/TranslationContext'

interface TranslationProviderProps {
  children: ReactNode
}

export const TranslationProvider: React.FC<TranslationProviderProps> = ({ children }) => {
  const { i18n, t } = useReactTranslation()

  const setLanguage = (lang: string) => {
    i18n.changeLanguage(lang)
    // Set document direction based on language
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }

  useEffect(() => {
    // Set initial direction based on current language
    const currentLang = i18n.language
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = currentLang
  }, [i18n.language])

  const contextValue = {
    language: i18n.language,
    setLanguage,
    t
  }

  return (
    <TranslationContext.Provider value={contextValue}>
      {children}
    </TranslationContext.Provider>
  )
}