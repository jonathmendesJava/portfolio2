export type NavItem = {
  id: string
  label: string
  href: string
}

export type SocialLink = {
  id: string
  label: string
  href: string
}

export type ExperienceItem = {
  id: string
  role: string
  company?: string
  period: string
  location?: string
  highlights: string[]
  stack: string[]
}

export type ProjectItem = {
  id: string
  title: string
  description: string
  tags: string[]
  href?: string
  repo?: string
  featured?: boolean
  /** Quando não há URL pública — ex.: demo apenas em live code */
  demoNote?: string
}

export type SkillGroup = {
  id: string
  title: string
  skills: string[]
}

export type PortfolioProfile = {
  name: string
  title: string
  objective: string
  tagline: string
  location: string
  email: string
  phone: string
  availability: string
  about: string[]
  socials: SocialLink[]
  nav: NavItem[]
  experiences: ExperienceItem[]
  projects: ProjectItem[]
  skillGroups: SkillGroup[]
}
