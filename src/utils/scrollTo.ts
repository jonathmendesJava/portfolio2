const HEADER_OFFSET = 88

export function scrollToSection(href: string) {
  const id = href.replace(/^#/, '')
  const el = document.getElementById(id)
  if (!el) return

  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET

  window.scrollTo({ top, behavior: 'smooth' })
}
