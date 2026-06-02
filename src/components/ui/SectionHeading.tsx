import { Box, Heading, Text, VStack } from '@chakra-ui/react'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <VStack
      align={align === 'center' ? 'center' : 'flex-start'}
      gap="3"
      mb={{ base: '10', md: '14' }}
      textAlign={align}
    >
      <Text
        fontFamily="mono"
        fontSize="xs"
        letterSpacing="0.2em"
        textTransform="uppercase"
        color="accent.cyan"
      >
        {eyebrow}
      </Text>
      <Heading
        as="h2"
        fontFamily="heading"
        fontSize={{ base: '3xl', md: '5xl' }}
        fontWeight="800"
        lineHeight="1.05"
        maxW="20ch"
      >
        {title}
      </Heading>
      {description ? (
        <Text color="fg.muted" fontSize={{ base: 'md', md: 'lg' }} maxW="52ch">
          {description}
        </Text>
      ) : null}
      <Box
        w="16"
        h="1px"
        bgGradient="to-r"
        gradientFrom="accent.cyan"
        gradientTo="accent.violet"
        opacity={0.8}
        alignSelf={align === 'center' ? 'center' : 'flex-start'}
      />
    </VStack>
  )
}
