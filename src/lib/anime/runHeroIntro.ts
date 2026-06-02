import { animate, stagger } from 'animejs'
import { easeOutExpo } from '@/lib/anime/presets'

type HeroTargets = {
  badge?: HTMLElement | null
  title?: HTMLElement | null
  tagline?: HTMLElement | null
  actions?: HTMLElement | null
  stats?: HTMLElement | null
}

/** Anima só movimento — texto permanece visível (opacity não vai a 0). */
export function runHeroIntro(targets: HeroTargets) {
  const elements = [
    targets.badge,
    targets.title,
    targets.tagline,
    targets.actions,
    targets.stats,
  ].filter((el): el is HTMLElement => el != null)

  if (elements.length === 0) return

  for (const el of elements) {
    el.style.opacity = '1'
  }

  animate(elements, {
    translateY: [28, 0],
    opacity: [1, 1],
    duration: 900,
    ease: easeOutExpo,
    delay: stagger(100, { start: 200 }),
  })
}
