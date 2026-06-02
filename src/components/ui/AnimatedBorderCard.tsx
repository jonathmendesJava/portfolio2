import { Box, type BoxProps } from '@chakra-ui/react'
import type { ReactNode } from 'react'

type AnimatedBorderCardProps = BoxProps & {
  children: ReactNode
}

export function AnimatedBorderCard({
  children,
  ...rest
}: AnimatedBorderCardProps) {
  return (
    <Box
      position="relative"
      borderRadius="2xl"
      p="1px"
      bgGradient="to-br"
      gradientFrom="accent.cyan/50"
      gradientVia="accent.violet/30"
      gradientTo="accent.pink/40"
      transition={{ base: 'none', md: 'transform 0.35s ease, box-shadow 0.35s ease' }}
      _hover={{
        md: {
          transform: 'translateY(-4px)',
          boxShadow: '0 24px 48px rgba(0, 245, 212, 0.12)',
        },
      }}
      {...rest}
    >
      <Box
        borderRadius="2xl"
        bg="surface.card"
        border="1px solid"
        borderColor="border.subtle"
        h="full"
        p={{ base: '5', md: '6' }}
      >
        {children}
      </Box>
    </Box>
  )
}
