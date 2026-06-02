import { useEffect, useState } from 'react'

/**
 * Destaca a seção visível sem listener de scroll pesado (IntersectionObserver).
 * Só re-renderiza quando a seção ativa muda.
 */
export function useScrollSpy(sectionIds: string[]) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    if (sectionIds.length === 0) return

    const ratios = new Map<string, number>()

    const pickActive = () => {
      let next = sectionIds[0] ?? ''
      let best = -1

      for (const id of sectionIds) {
        const ratio = ratios.get(id) ?? 0
        if (ratio > best) {
          best = ratio
          next = id
        }
      }

      setActiveId((prev) => (prev === next ? prev : next))
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio)
        }
        pickActive()
      },
      {
        rootMargin: '-12% 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      },
    )

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}
