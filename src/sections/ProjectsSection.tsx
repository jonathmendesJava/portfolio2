import {
  Badge,
  Button,
  Flex,
  Grid,
  Heading,
  HStack,
  Link,
  Text,
} from '@chakra-ui/react'
import { portfolio } from '@/data/portfolio.content'
import { SectionContainer } from '@/components/layout/SectionContainer'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { AnimatedBorderCard } from '@/components/ui/AnimatedBorderCard'
import { useInViewAnimation } from '@/hooks/useInViewAnimation'

export function ProjectsSection() {
  const containerRef = useInViewAnimation<HTMLDivElement>()

  return (
    <SectionContainer id="projetos">
      <SectionHeading
        eyebrow="03 — Projetos"
        title="Produtos reais em produção"
      />

      <Grid
        ref={containerRef}
        templateColumns={{
          base: '1fr',
          md: 'repeat(2, 1fr)',
        }}
        gap="6"
      >
        {portfolio.projects.map((project) => (
          <AnimatedBorderCard
            key={project.id}
            data-reveal
            gridColumn={project.featured ? { md: 'span 2' } : undefined}
          >
            <Flex
              direction={{ base: 'column', sm: 'row' }}
              align={{ base: 'flex-start', sm: 'center' }}
              justify="space-between"
              gap="2"
              mb="3"
            >
              <Heading
                as="h3"
                fontFamily="heading"
                fontSize={project.featured ? { base: 'xl', md: '2xl' } : 'lg'}
                fontWeight="700"
              >
                {project.title}
              </Heading>
              {project.featured ? (
                <Badge
                  bg="accent.violet/20"
                  color="accent.violet"
                  borderRadius="full"
                  px="2"
                  flexShrink={0}
                >
                  Destaque
                </Badge>
              ) : null}
            </Flex>

            <Text color="fg.muted" lineHeight="1.7" mb="4">
              {project.description}
            </Text>

            <Flex gap="2" flexWrap="wrap" mb="5">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="subtle"
                  bg="whiteAlpha.50"
                  color="fg.muted"
                  fontSize="xs"
                >
                  {tag}
                </Badge>
              ))}
            </Flex>

            <HStack gap="3" flexWrap="wrap">
              {project.href ? (
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  borderColor="accent.cyan"
                  color="accent.cyan"
                  fontWeight="600"
                  borderRadius="full"
                  borderWidth="1.5px"
                  bg="accent.cyan/10"
                  _hover={{
                    bg: 'accent.cyan',
                    color: 'surface',
                    borderColor: 'accent.cyan',
                  }}
                >
                  <Link href={project.href} target="_blank" rel="noopener noreferrer">
                    Ver demo
                  </Link>
                </Button>
              ) : null}
              {project.demoNote && !project.href ? (
                <Button
                  asChild
                  size="sm"
                  bg="accent.violet"
                  color="white"
                  borderRadius="full"
                  _hover={{ bg: 'accent.pink' }}
                >
                  <Link href="#contato">{project.demoNote}</Link>
                </Button>
              ) : null}
              {project.repo ? (
                <Button
                  asChild
                  size="sm"
                  bg="transparent"
                  color="accent.cyan"
                  borderRadius="full"
                >
                  <Link href={project.repo} target="_blank" rel="noopener noreferrer">
                    Repositório →
                  </Link>
                </Button>
              ) : null}
            </HStack>
          </AnimatedBorderCard>
        ))}
      </Grid>
    </SectionContainer>
  )
}
