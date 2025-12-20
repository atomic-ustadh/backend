import { useTranslation } from './useTranslation'

export const useLanguage = () => {
  const { language, setLanguage, t } = useTranslation()

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'ar' : 'en'
    setLanguage(newLanguage)
  }

  const isRTL = language === 'ar'
  const isLTR = language === 'en'

  return {
    language,
    setLanguage,
    toggleLanguage,
    isRTL,
    isLTR,
    t
  }
}