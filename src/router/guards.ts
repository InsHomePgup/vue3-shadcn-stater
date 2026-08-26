import type { Router } from 'vue-router'
import { detectIsMobile, getViewPreference, isMobileRoutePath, toDesktopPath, toMobilePath } from '@/lib/device'

/**
 * Redirects to the device-appropriate route tree (`/` vs `/m`) exactly once,
 * on the very first navigation. Later in-app navigations (including the
 * manual "view desktop/mobile" links) are left untouched, and an explicit
 * view preference always wins — this avoids redirect loops.
 */
export function installMobileRedirectGuard(router: Router) {
  let checked = false

  router.beforeEach((to) => {
    if (checked)
      return true
    checked = true

    if (getViewPreference())
      return true

    const mobile = detectIsMobile()
    const onMobilePath = isMobileRoutePath(to.path)

    if (mobile && !onMobilePath)
      return { path: toMobilePath(to.path), query: to.query, replace: true }

    if (!mobile && onMobilePath)
      return { path: toDesktopPath(to.path), query: to.query, replace: true }

    return true
  })
}
