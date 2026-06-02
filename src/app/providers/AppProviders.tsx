import { ChakraProvider } from '@chakra-ui/react'
import type { ReactNode } from 'react'
import { portfolioSystem } from '@/theme'

type AppProvidersProps = {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return <ChakraProvider value={portfolioSystem}>{children}</ChakraProvider>
}
