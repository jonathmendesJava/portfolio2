import { Box, Button, Container, Flex, HStack, Link } from '@chakra-ui/react'
import { MobileNav } from '@/components/layout/MobileNav'
import { SiteLogo } from '@/components/layout/SiteLogo'
import { portfolio } from '@/data/portfolio.content'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { scrollToSection } from '@/utils/scrollTo'

const sectionIds = portfolio.nav.map((item) => item.href.replace(/^#/, ''))

export function SiteHeader() {
  const activeId = useScrollSpy(sectionIds)

  return (
    <Box
      as="header"
      position="fixed"
      top="0"
      left="0"
      right="0"
      zIndex="sticky"
      py={{ base: '3', md: '4' }}
      bg={{ base: 'surface', md: 'rgba(10, 10, 15, 0.85)' }}
      backdropFilter={{ base: 'none', md: 'blur(12px)' }}
      borderBottom="1px solid"
      borderColor="border.subtle"
    >
      <Container maxW="6xl" px={{ base: '4', md: '6' }}>
        <Flex align="center" justify="space-between" gap="4" minW={0}>
          <SiteLogo />

          <HStack
            as="nav"
            aria-label="Navegação principal"
            gap="1"
            display={{ base: 'none', md: 'flex' }}
          >
            {portfolio.nav.map((item) => {
              const id = item.href.replace(/^#/, '')
              const isActive = activeId === id
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  px="3"
                  py="2"
                  borderRadius="lg"
                  fontSize="sm"
                  fontWeight="500"
                  color={isActive ? 'accent.cyan' : 'fg.muted'}
                  bg={isActive ? 'whiteAlpha.50' : 'transparent'}
                  transition="color 0.2s, background 0.2s"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.href)
                  }}
                  _hover={{ color: 'white', bg: 'whiteAlpha.50' }}
                >
                  {item.label}
                </Link>
              )
            })}
          </HStack>

          <HStack gap="2" display={{ base: 'flex', md: 'none' }}>
            <Button
              size="sm"
              bg="accent.cyan"
              color="surface"
              fontWeight="700"
              borderRadius="full"
              px="4"
              onClick={() => scrollToSection('#contato')}
            >
              Contato
            </Button>
            <MobileNav activeId={activeId} />
          </HStack>

          <Button
            size="sm"
            display={{ base: 'none', md: 'inline-flex' }}
            bg="accent.cyan"
            color="surface"
            fontWeight="700"
            borderRadius="full"
            px="5"
            onClick={() => scrollToSection('#contato')}
            _hover={{ bg: 'white', transform: 'scale(1.02)' }}
          >
            Fale comigo
          </Button>
        </Flex>
      </Container>
    </Box>
  )
}
