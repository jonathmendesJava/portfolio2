import {
  Badge,
  Box,
  Button,
  Grid,
  Heading,
  HStack,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react'
import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { portfolio } from '@/data/portfolio.content'
import { HeroStaticBackground } from '@/components/ui/HeroStaticBackground'
import { GradientOrb } from '@/components/ui/GradientOrb'
import { runHeroIntro } from '@/lib/anime/runHeroIntro'
import { useIsDesktop } from '@/hooks/useIsDesktop'
import { useLightExperience } from '@/hooks/useLightExperience'
import { scrollToSection } from '@/utils/scrollTo'

const AnimatedShaderBackground = lazy(() =>
  import('@/components/ui/AnimatedShaderBackground').then((m) => ({
    default: m.AnimatedShaderBackground,
  })),
)

export function HeroSection() {
  const lightExperience = useLightExperience()
  const isDesktop = useIsDesktop()
  const showShader = isDesktop && !lightExperience

  const badgeRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (lightExperience) return

    const frame = requestAnimationFrame(() => {
      runHeroIntro({
        badge: badgeRef.current,
        title: titleRef.current,
        tagline: taglineRef.current,
        actions: actionsRef.current,
        stats: statsRef.current,
      })
    })

    return () => cancelAnimationFrame(frame)
  }, [lightExperience])

  return (
    <Box
      as="section"
      id="inicio"
      position="relative"
      minH={{ base: 'auto', lg: '100dvh' }}
      display="flex"
      alignItems="center"
      pt={{ base: '28', md: '24' }}
      pb={{ base: '12', md: '16' }}
      overflow="hidden"
      bg="surface"
      isolation="isolate"
    >
      {showShader ? (
        <Suspense fallback={<HeroStaticBackground />}>
          <AnimatedShaderBackground />
        </Suspense>
      ) : (
        <HeroStaticBackground />
      )}
      <Box className="hero-shader-overlay" />
      <Box className="hero-shader-vignette" />

      {showShader ? (
        <Box
          position="absolute"
          inset="0"
          zIndex={0}
          opacity={0.4}
          pointerEvents="none"
          display={{ base: 'none', md: 'block' }}
        >
          <GradientOrb top="-10%" left="-5%" color="cyan" size="520px" />
          <GradientOrb top="20%" right="-8%" color="violet" size="480px" />
        </Box>
      ) : null}

      <Box
        maxW="6xl"
        mx="auto"
        px={{ base: '4', md: '6' }}
        w="full"
        position="relative"
        zIndex={10}
        className="hero-content-layer"
      >
        <Grid
          templateColumns={{ base: '1fr', lg: '1.2fr 0.8fr' }}
          gap={{ base: '10', lg: '8' }}
          alignItems="center"
        >
          <VStack align="flex-start" gap={{ base: '5', md: '6' }} w="full">
            <Box ref={badgeRef}>
              <Badge
                px="3"
                py="1"
                borderRadius="full"
                bg="whiteAlpha.100"
                color="accent.cyan"
                fontFamily="mono"
                fontSize="xs"
                textTransform="none"
                border="1px solid"
                borderColor="border.glow"
                maxW="full"
                whiteSpace="normal"
              >
                {portfolio.availability} · {portfolio.location}
              </Badge>
            </Box>

            <Heading
              ref={titleRef}
              as="h1"
              fontFamily="heading"
              fontSize={{ base: '3xl', sm: '4xl', md: '7xl' }}
              fontWeight="800"
              lineHeight="1.05"
              letterSpacing="-0.03em"
              color="white"
              textShadow="0 2px 24px rgba(0, 0, 0, 0.5)"
            >
              Olá, sou{' '}
              <Box
                as="span"
                display="inline-block"
                whiteSpace="nowrap"
                bgGradient="to-r"
                gradientFrom="accent.cyan"
                gradientTo="accent.violet"
                bgClip="text"
                color="transparent"
              >
                {portfolio.name}
              </Box>
            </Heading>

            <Text
              ref={taglineRef}
              fontSize={{ base: 'md', md: 'xl' }}
              color="rgba(255, 255, 255, 0.85)"
              maxW="38ch"
              lineHeight="1.65"
            >
              {portfolio.tagline}
            </Text>

            <HStack
              ref={actionsRef}
              gap="3"
              w="full"
              flexDirection={{ base: 'column', sm: 'row' }}
              align={{ base: 'stretch', sm: 'center' }}
            >
              <Button
                size="lg"
                w={{ base: 'full', sm: 'auto' }}
                bg="accent.cyan"
                color="surface"
                fontWeight="700"
                borderRadius="full"
                px="8"
                onClick={() => scrollToSection('#projetos')}
                _hover={{ bg: 'white' }}
              >
                Ver projetos
              </Button>
              <Button
                size="lg"
                w={{ base: 'full', sm: 'auto' }}
                variant="outline"
                borderColor="border.subtle"
                color="white"
                borderRadius="full"
                px="8"
                onClick={() => scrollToSection('#contato')}
                _hover={{ borderColor: 'accent.cyan', color: 'accent.cyan' }}
              >
                Entrar em contato
              </Button>
            </HStack>
          </VStack>

          <SimpleGrid
            ref={statsRef}
            columns={{ base: 3, lg: 1 }}
            gap={{ base: '3', lg: '4' }}
            w="full"
          >
            {[
              { value: '3+', label: 'Anos de experiência' },
              { value: '20+', label: 'Projetos entregues' },
              { value: '100%', label: 'Foco em qualidade' },
            ].map((stat) => (
              <Box
                key={stat.label}
                p={{ base: '4', md: '6' }}
                borderRadius="2xl"
                bg="rgba(22, 22, 34, 0.88)"
                border="1px solid"
                borderColor="border.subtle"
                backdropFilter={{ base: 'none', md: 'blur(16px)' }}
                boxShadow="0 8px 24px rgba(0, 0, 0, 0.3)"
              >
                <Text
                  fontFamily="heading"
                  fontSize={{ base: '2xl', md: '4xl' }}
                  fontWeight="800"
                  color="accent.cyan"
                  lineHeight="1"
                >
                  {stat.value}
                </Text>
                <Text
                  mt="2"
                  color="fg.muted"
                  fontSize={{ base: 'xs', md: 'sm' }}
                  lineHeight="1.35"
                >
                  {stat.label}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Grid>

        <Text
          mt={{ base: '10', md: '16' }}
          fontFamily="mono"
          fontSize="xs"
          color="fg.subtle"
          textAlign="center"
          className="scroll-hint"
          display={{ base: 'none', sm: 'block' }}
        >
          scroll ↓
        </Text>
      </Box>
    </Box>
  )
}
