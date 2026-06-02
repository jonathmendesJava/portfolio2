import { Box, Container, type ContainerProps } from '@chakra-ui/react'
import type { ReactNode } from 'react'

type SectionContainerProps = ContainerProps & {
  id: string
  children: ReactNode
  variant?: 'default' | 'muted'
}

export function SectionContainer({
  id,
  children,
  variant = 'default',
  ...rest
}: SectionContainerProps) {
  return (
    <Box
      as="section"
      id={id}
      py={{ base: '12', md: '24' }}
      scrollMarginTop={{ base: '5rem', md: '6rem' }}
      position="relative"
      bg={variant === 'muted' ? 'surface.raised' : 'transparent'}
      borderTop={variant === 'muted' ? '1px solid' : undefined}
      borderColor="border.subtle"
    >
      <Container maxW="6xl" px={{ base: '4', md: '6' }} {...rest}>
        {children}
      </Container>
    </Box>
  )
}
