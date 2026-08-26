import { createI18n } from 'vue-i18n'
import { i18nConfig } from '@/config/i18n.config'
import en from './locales/en.json'
import zhCN from './locales/zh-CN.json'

const messages = {
  'zh-CN': zhCN,
  'en': en,
}

function resolveInitialLocale() {
  if (!i18nConfig.enabled)
    return i18nConfig.locale

  const stored = localStorage.getItem(i18nConfig.storageKey)
  const isKnown = i18nConfig.locales.some(option => option.value === stored)
  return isKnown ? stored! : i18nConfig.locale
}

export const i18n = createI18n({
  legacy: false,
  locale: resolveInitialLocale(),
  fallbackLocale: i18nConfig.fallbackLocale,
  messages,
})
