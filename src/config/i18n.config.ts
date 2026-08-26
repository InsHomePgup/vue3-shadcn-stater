export interface LocaleOption {
  value: string
  label: string
}

export const i18nConfig = {
  /** Set to false to pin the whole app to `locale` and hide the switcher UI. */
  enabled: true,
  locale: 'zh-CN',
  fallbackLocale: 'zh-CN',
  storageKey: 'app-locale',
  locales: [
    { value: 'zh-CN', label: '简体中文' },
    { value: 'en', label: 'English' },
  ] as LocaleOption[],
}
