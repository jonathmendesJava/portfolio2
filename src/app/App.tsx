import { Box } from '@chakra-ui/react'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { HeroSection } from '@/sections/HeroSection'
import { AboutSection } from '@/sections/AboutSection'
import { ExperienceSection } from '@/sections/ExperienceSection'
import { ProjectsSection } from '@/sections/ProjectsSection'
import { SkillsSection } from '@/sections/SkillsSection'
import { ContactSection } from '@/sections/ContactSection'

export function App() {
  return (
    <Box className="grain-overlay" minH="100dvh">
      <SiteHeader />
      <Box as="main">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </Box>
      <SiteFooter />
    </Box>
  )
}
