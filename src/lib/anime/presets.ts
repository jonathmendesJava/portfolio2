import type { AnimationParams } from 'animejs'

export const easeOutExpo = 'outExpo' as const

export const fadeUp: Partial<AnimationParams> = {
  opacity: [0, 1],
  translateY: [32, 0],
  duration: 900,
  ease: easeOutExpo,
}

export const fadeIn: Partial<AnimationParams> = {
  opacity: [0, 1],
  duration: 700,
  ease: easeOutExpo,
}

export const scaleIn: Partial<AnimationParams> = {
  opacity: [0, 1],
  scale: [0.92, 1],
  duration: 800,
  ease: easeOutExpo,
}
