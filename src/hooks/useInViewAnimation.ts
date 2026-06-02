import { useEffect, useRef } from 'react'
import { runReveal } from '@/lib/anime/runReveal'
import { useLightExperience } from '@/hooks/useLightExperience'

type Options = {
  threshold?: number
  rootMargin?: string
  once?: boolean
  selector?: string
}

export function useInViewAnimation<T extends HTMLElement>({
  threshold = 0.15,
  rootMargin = '0px 0px -8% 0px',
  once = true,
  selector,
}: Options = {}) {
  const ref = useRef<T>(null)
  const lightExperience = useLightExperience()

  useEffect(() => {
    const node = ref.current
    if (!node || lightExperience) return

    let played = false

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry?.isIntersecting || (once && played)) return
        played = true
        runReveal(node, selector)
        if (once) observer.disconnect()
      },
      { threshold, rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once, selector, lightExperience])

  return ref
}
