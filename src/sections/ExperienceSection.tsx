import { Badge, Box, Flex, HStack, Text, VStack } from '@chakra-ui/react'
import { portfolio } from '@/data/portfolio.content'
import { SectionContainer } from '@/components/layout/SectionContainer'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { AnimatedBorderCard } from '@/components/ui/AnimatedBorderCard'
import { useInViewAnimation } from '@/hooks/useInViewAnimation'

export function ExperienceSection() {
  const containerRef = useInViewAnimation<HTMLDivElement>()

  return (
    <SectionContainer id="experiencia" variant="muted">
      <SectionHeading
        eyebrow="02 — Experiência"
        title="Trajetória objetiva, impacto mensurável"
      />

      <VStack ref={containerRef} gap="6" align="stretch" position="relative">
        <Box
          aria-hidden
          position="absolute"
          left={{ base: '18px', md: '24px' }}
          top="0"
          bottom="0"
          w="2px"
          bgGradient="to-b"
          gradientFrom="accent.cyan"
          gradientTo="accent.violet"
          opacity={0.35}
        />

        {portfolio.experiences.map((exp) => (
          <AnimatedBorderCard key={exp.id} data-reveal ml={{ base: '8', md: '12' }}>
            <Flex
              direction={{ base: 'column', md: 'row' }}
              justify="space-between"
              gap="4"
              mb="4"
            >
              <Box>
                <Text
                  fontFamily="heading"
                  fontSize={{ base: 'lg', md: 'xl' }}
                  fontWeight="700"
                  lineHeight="1.25"
                >
                  {exp.role}
                </Text>
                {exp.company ? (
                  <Text color="accent.cyan" fontWeight="600" mt="1">
                    {exp.company}
                  </Text>
                ) : null}
              </Box>
              <VStack align={{ base: 'flex-start', md: 'flex-end' }} gap="1">
                <Text fontFamily="mono" fontSize="sm" color="fg.muted">
                  {exp.period}
                </Text>
                {exp.location ? (
                  <Text fontSize="sm" color="fg.subtle">
                    {exp.location}
                  </Text>
                ) : null}
              </VStack>
            </Flex>

            <VStack align="stretch" gap="2" mb="4">
              {exp.highlights.map((item) => (
                <HStack key={item} align="flex-start" gap="3">
                  <Text color="accent.cyan" mt="1" aria-hidden>
                    ▸
                  </Text>
                  <Text
                    color="fg.muted"
                    lineHeight="1.65"
                    fontSize={{ base: 'sm', md: 'md' }}
                  >
                    {item}
                  </Text>
                </HStack>
              ))}
            </VStack>

            <Flex gap="2" flexWrap="wrap">
              {exp.stack.map((tech) => (
                <Badge
                  key={tech}
                  px="2"
                  py="1"
                  borderRadius="md"
                  bg="whiteAlpha.50"
                  color="fg.muted"
                  fontSize="xs"
                  fontWeight="500"
                >
                  {tech}
                </Badge>
              ))}
            </Flex>
          </AnimatedBorderCard>
        ))}
      </VStack>
    </SectionContainer>
  )
}
