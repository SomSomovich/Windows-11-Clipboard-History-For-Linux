import { createContext, useContext, useCallback } from 'react'
import { translate, type Language } from './messages'

export const I18nContext = createContext<Language>('en')

export function useI18n() {
  const language = useContext(I18nContext)
  const t = useCallback((message: string) => translate(language, message), [language])
  return { language, t }
}
