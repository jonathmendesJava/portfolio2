import { useIsDesktop } from '@/hooks/useIsDesktop'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/** Mobile ou reduced-motion: menos animações e sem WebGL. */
export function useLightExperience() {
  const isDesktop = useIsDesktop()
  const reducedMotion = usePrefersReducedMotion()
  return !isDesktop || reducedMotion
}
