const MOBILE_UA_RE = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i

export function isMobileUserAgent(ua = navigator.userAgent) {
  return MOBILE_UA_RE.test(ua)
}

export function isMobileViewport() {
  return window.matchMedia('(max-width: 768px)').matches
}

export function detectIsMobile() {
  return isMobileUserAgent() || isMobileViewport()
}

export const MOBILE_PATH_PREFIX = '/m'

export function isMobileRoutePath(path: string) {
  return path === MOBILE_PATH_PREFIX || path.startsWith(`${MOBILE_PATH_PREFIX}/`)
}

export function toMobilePath(path: string) {
  if (isMobileRoutePath(path))
    return path
  return path === '/' ? MOBILE_PATH_PREFIX : `${MOBILE_PATH_PREFIX}${path}`
}

export function toDesktopPath(path: string) {
  if (!isMobileRoutePath(path))
    return path
  return path.slice(MOBILE_PATH_PREFIX.length) || '/'
}

type ViewPreference = 'desktop' | 'mobile'

const VIEW_PREFERENCE_KEY = 'app-view-preference'

export function getViewPreference(): ViewPreference | null {
  const value = localStorage.getItem(VIEW_PREFERENCE_KEY)
  return value === 'desktop' || value === 'mobile' ? value : null
}

export function setViewPreference(preference: ViewPreference) {
  localStorage.setItem(VIEW_PREFERENCE_KEY, preference)
}
