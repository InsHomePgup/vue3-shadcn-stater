import { isMobileUserAgent } from '@/lib/device'

export function useDevice() {
  const isNarrowViewport = useMediaQuery('(max-width: 768px)')
  const isMobile = computed(() => isMobileUserAgent() || isNarrowViewport.value)
  return { isMobile }
}
