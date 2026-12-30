import { useEffect, useState, type ReactNode } from 'react'
import { invoke } from '@tauri-apps/api/core'
import { listen } from '@tauri-apps/api/event'
import type { UserSettings } from '../types/clipboard'
import { resolveLanguage, type Language } from './messages'

import { I18nContext } from './context'

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() =>
    resolveLanguage('system', navigator.language)
  )
  useEffect(() => {
    let mounted = true
    let settingsChanged = false
    let lastSettings: UserSettings | undefined
    let systemLanguage = navigator.language
    const apply = (settings: UserSettings) => {
      lastSettings = settings
      if (mounted) setLanguage(resolveLanguage(settings.language, systemLanguage))
    }
    const subscription = listen<UserSettings>('app-settings-changed', ({ payload }) => {
      settingsChanged = true
      apply(payload)
    })
    invoke<string>('get_system_language')
      .then((locale) => {
        systemLanguage = locale
        if (lastSettings) apply(lastSettings)
        else if (mounted) setLanguage(resolveLanguage('system', systemLanguage))
      })
      .catch(() => {})
    subscription
      .catch(() => undefined)
      .then(() => invoke<UserSettings>('get_user_settings'))
      .then((settings) => {
        if (!settingsChanged) apply(settings)
      })
      .catch(() => {
        /* Keep the system language if settings are unavailable. */
      })
    return () => {
      mounted = false
      subscription.then((unlisten) => unlisten()).catch(() => {})
    }
  }, [])
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
  return <I18nContext.Provider value={language}>{children}</I18nContext.Provider>
}
