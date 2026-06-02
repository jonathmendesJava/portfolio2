import { Box, Container, Flex, Link, Text } from '@chakra-ui/react'
import { portfolio } from '@/data/portfolio.content'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <Box
      as="footer"
      py="10"
      borderTop="1px solid"
      borderColor="border.subtle"
      bg="surface.raised"
    >
      <Container maxW="6xl" px={{ base: '4', md: '6' }}>
        <Flex
          direction={{ base: 'column', md: 'row' }}
          align={{ base: 'flex-start', md: 'center' }}
          justify="space-between"
          gap="4"
        >
          <Text fontFamily="heading" fontWeight="700">
            {portfolio.name}
          </Text>
          <Flex gap="6" wrap="wrap">
            {portfolio.socials.map((social) => (
              <Link
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                fontSize="sm"
                color="fg.muted"
                _hover={{ color: 'accent.cyan' }}
              >
                {social.label}
              </Link>
            ))}
          </Flex>
          <Text fontSize="sm" color="fg.subtle" fontFamily="mono">
            © {year} · Feito com React + Vite
          </Text>
        </Flex>
      </Container>
    </Box>
  )
}
