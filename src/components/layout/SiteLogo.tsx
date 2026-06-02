import { scrollToSection } from '@/utils/scrollTo'

export function SiteLogo() {
  return (
    <a
      href="#inicio"
      className="site-logo"
      onClick={(e) => {
        e.preventDefault()
        scrollToSection('#inicio')
      }}
    >
      <span className="site-logo__jonath">Jonath </span>
      <span className="site-logo__m">M</span>
      <span className="site-logo__dot">.</span>
    </a>
  )
}
