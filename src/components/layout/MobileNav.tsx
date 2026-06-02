import { Box, Button, Link, VStack } from '@chakra-ui/react'
import { useState } from 'react'
import { portfolio } from '@/data/portfolio.content'
import { scrollToSection } from '@/utils/scrollTo'

type MobileNavProps = {
  activeId: string
}

export function MobileNav({ activeId }: MobileNavProps) {
  const [open, setOpen] = useState(false)

  const navigate = (href: string) => {
    scrollToSection(href)
    setOpen(false)
  }

  return (
    <Box display={{ base: 'block', md: 'none' }}>
      <Button
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        size="sm"
        variant="outline"
        borderColor="border.subtle"
        color="white"
        borderRadius="lg"
        minW="10"
        px="3"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? '✕' : '☰'}
      </Button>

      {open ? (
        <Box
          id="mobile-nav-panel"
          position="fixed"
          top="72px"
          left="0"
          right="0"
          zIndex="dropdown"
          px="4"
          pb="4"
          pt="2"
        >
          <VStack
            align="stretch"
            gap="1"
            p="3"
            borderRadius="xl"
            bg="surface.card"
            border="1px solid"
            borderColor="border.subtle"
            boxShadow="0 16px 48px rgba(0,0,0,0.45)"
          >
            {portfolio.nav.map((item) => {
              const id = item.href.replace(/^#/, '')
              const isActive = activeId === id
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  px="4"
                  py="3"
                  borderRadius="lg"
                  fontWeight="600"
                  fontSize="md"
                  color={isActive ? 'accent.cyan' : 'fg.muted'}
                  bg={isActive ? 'whiteAlpha.100' : 'transparent'}
                  onClick={(e) => {
                    e.preventDefault()
                    navigate(item.href)
                  }}
                >
                  {item.label}
                </Link>
              )
            })}
            <Button
              mt="1"
              w="full"
              bg="accent.cyan"
              color="surface"
              fontWeight="700"
              borderRadius="full"
              onClick={() => navigate('#contato')}
            >
              Fale comigo
            </Button>
          </VStack>
        </Box>
      ) : null}
    </Box>
  )
}
