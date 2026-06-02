import { Box } from '@chakra-ui/react'

type GradientOrbProps = {
  top?: string
  left?: string
  right?: string
  bottom?: string
  size?: string
  color?: 'cyan' | 'violet' | 'pink'
  blur?: string
}

const colorMap = {
  cyan: 'rgba(0, 245, 212, 0.45)',
  violet: 'rgba(123, 47, 247, 0.4)',
  pink: 'rgba(255, 46, 136, 0.35)',
}

export function GradientOrb({
  top,
  left,
  right,
  bottom,
  size = '420px',
  color = 'cyan',
  blur = '120px',
}: GradientOrbProps) {
  return (
    <Box
      aria-hidden
      position="absolute"
      top={top}
      left={left}
      right={right}
      bottom={bottom}
      w={size}
      h={size}
      borderRadius="full"
      bg={colorMap[color]}
      filter={`blur(${blur})`}
      opacity={0.55}
      pointerEvents="none"
      className="orb-float"
    />
  )
}
