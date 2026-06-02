import { animate, stagger } from 'animejs'
import { easeOutExpo } from '@/lib/anime/presets'

export function runReveal(
  container: HTMLElement,
  selector = '[data-reveal]',
) {
  const items = container.querySelectorAll<HTMLElement>(selector)
  if (items.length === 0) return

  for (const el of items) {
    el.style.opacity = '1'
  }

  animate(items, {
    translateY: [24, 0],
    opacity: [1, 1],
    duration: 700,
    ease: easeOutExpo,
    delay: stagger(60, { start: 0 }),
  })
}
