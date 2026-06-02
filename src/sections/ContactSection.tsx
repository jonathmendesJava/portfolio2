import {
  Box,
  Button,
  Grid,
  Heading,
  Link,
  Text,
  VStack,
} from '@chakra-ui/react'
import { portfolio } from '@/data/portfolio.content'
import { SectionContainer } from '@/components/layout/SectionContainer'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { AnimatedBorderCard } from '@/components/ui/AnimatedBorderCard'
import { useInViewAnimation } from '@/hooks/useInViewAnimation'

function formatBrMobilePhone(digits: string) {
  if (digits.length !== 11) return digits
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

export function ContactSection() {
  const containerRef = useInViewAnimation<HTMLDivElement>()
  const whatsappHref = `https://wa.me/55${portfolio.phone}`

  return (
    <SectionContainer id="contato">
      <SectionHeading
        eyebrow="05 — Contato"
        title="Vamos construir algo juntos?"
        align="center"
      />

      <Grid
        ref={containerRef}
        templateColumns={{ base: '1fr', lg: '1fr 1fr' }}
        gap="6"
        maxW="4xl"
        mx="auto"
      >
        <AnimatedBorderCard data-reveal>
          <VStack align="flex-start" gap="4">
            <Text color="fg.muted">E-mail</Text>
            <Link
              href={`mailto:${portfolio.email}`}
              fontFamily="heading"
              fontSize={{ base: 'md', md: 'xl' }}
              fontWeight="700"
              color="accent.cyan"
              _hover={{ textDecoration: 'underline' }}
              wordBreak="break-word"
            >
              {portfolio.email}
            </Link>
            <Text color="fg.muted">Telefone / WhatsApp</Text>
            <Link
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              fontFamily="heading"
              fontSize="lg"
              fontWeight="700"
              color="accent.cyan"
              _hover={{ textDecoration: 'underline' }}
            >
              {formatBrMobilePhone(portfolio.phone)}
            </Link>
            <Text color="fg.muted" fontSize="sm">
              {portfolio.location} · {portfolio.availability}
            </Text>
          </VStack>
        </AnimatedBorderCard>

        <AnimatedBorderCard data-reveal>
          <Heading as="h3" fontSize="lg" fontFamily="heading" mb="4">
            Redes
          </Heading>
          <VStack align="stretch" gap="3">
            {portfolio.socials.map((social) => (
              <Link
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                fontSize="md"
                color="fg.muted"
                _hover={{ color: 'accent.cyan', pl: '2' }}
                transition="all 0.2s"
              >
                {social.label} →
              </Link>
            ))}
          </VStack>
          <Box mt="6">
            <Button
              asChild
              w="full"
              size="lg"
              bg="accent.cyan"
              color="surface"
              fontWeight="700"
              borderRadius="full"
            >
              <Link href={`mailto:${portfolio.email}`}>Enviar mensagem</Link>
            </Button>
          </Box>
        </AnimatedBorderCard>
      </Grid>
    </SectionContainer>
  )
}
