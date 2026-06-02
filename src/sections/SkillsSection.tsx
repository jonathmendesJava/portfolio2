import { Badge, Grid, Heading, VStack } from '@chakra-ui/react'
import { portfolio } from '@/data/portfolio.content'
import { SectionContainer } from '@/components/layout/SectionContainer'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { AnimatedBorderCard } from '@/components/ui/AnimatedBorderCard'
import { useInViewAnimation } from '@/hooks/useInViewAnimation'

export function SkillsSection() {
  const containerRef = useInViewAnimation<HTMLDivElement>()

  return (
    <SectionContainer id="skills" variant="muted">
      <SectionHeading
        eyebrow="04 — Skills"
        title="Stack e competências"
      />

      <Grid
        ref={containerRef}
        templateColumns={{
          base: '1fr',
          sm: 'repeat(2, 1fr)',
          xl: 'repeat(3, 1fr)',
        }}
        gap="5"
      >
        {portfolio.skillGroups.map((group) => (
          <AnimatedBorderCard key={group.id} data-reveal h="full">
            <Heading
              as="h3"
              fontSize="lg"
              fontFamily="heading"
              fontWeight="700"
              mb="4"
              color="accent.cyan"
            >
              {group.title}
            </Heading>
            <VStack align="stretch" gap="2">
              {group.skills.map((skill) => (
                <Badge
                  key={skill}
                  justifyContent="flex-start"
                  px="3"
                  py="2"
                  borderRadius="lg"
                  bg="whiteAlpha.50"
                  color="fg.muted"
                  fontWeight="500"
                  fontSize="sm"
                >
                  {skill}
                </Badge>
              ))}
            </VStack>
          </AnimatedBorderCard>
        ))}
      </Grid>
    </SectionContainer>
  )
}
