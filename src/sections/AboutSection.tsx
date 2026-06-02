import { Grid, Text, VStack } from '@chakra-ui/react'
import { portfolio } from '@/data/portfolio.content'
import { SectionContainer } from '@/components/layout/SectionContainer'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { AnimatedBorderCard } from '@/components/ui/AnimatedBorderCard'
import { useInViewAnimation } from '@/hooks/useInViewAnimation'

export function AboutSection() {
  const containerRef = useInViewAnimation<HTMLDivElement>()

  return (
    <SectionContainer id="sobre">
      <SectionHeading
        eyebrow="01 — Sobre"
        title="Arquitetura, IA e automação com impacto real"
      />

      <Grid
        ref={containerRef}
        templateColumns={{ base: '1fr', lg: '1fr 1fr' }}
        gap="6"
      >
        {portfolio.about.map((paragraph, index) => (
          <AnimatedBorderCard key={paragraph.slice(0, 24)} data-reveal>
            <VStack align="flex-start" gap="3">
              <Text
                fontFamily="mono"
                fontSize="xs"
                color="accent.violet"
              >{`0${index + 1}`}</Text>
              <Text color="fg.muted" lineHeight="1.75" fontSize="md">
                {paragraph}
              </Text>
            </VStack>
          </AnimatedBorderCard>
        ))}
        <AnimatedBorderCard data-reveal gridColumn={{ lg: 'span 2' }}>
          <Text fontFamily="heading" fontSize="2xl" fontWeight="700" mb="2">
            {portfolio.title}
          </Text>
          <Text color="fg.muted" lineHeight="1.7">
            {portfolio.objective}
          </Text>
        </AnimatedBorderCard>
      </Grid>
    </SectionContainer>
  )
}
