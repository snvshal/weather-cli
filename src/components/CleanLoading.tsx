import { useEffect, useState } from 'react'
import { Box, Text } from 'ink'

interface CleanLoadingProps {
  message?: string
}

const loadingFrames = ['◐', '◓', '◑', '◒']

export default function CleanLoading({
  message = 'Fetching weather data',
}: CleanLoadingProps) {
  const [frameIndex, setFrameIndex] = useState(0)

  useEffect(() => {
    const frameInterval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % loadingFrames.length)
    }, 200)

    return () => {
      clearInterval(frameInterval)
    }
  }, [])

  return (
    <Box flexDirection='column' padding={2}>
      {/* Simple rotating indicator */}
      <Box justifyContent='center' marginBottom={2}>
        <Text color='cyan' bold>
          {loadingFrames[frameIndex]}
        </Text>
      </Box>

      {/* Message */}
      <Box justifyContent='center' marginBottom={2}>
        <Text color='gray'>{message}...</Text>
      </Box>

      {/* Progress dots */}
      <Box justifyContent='center'>
        <Text color='dimColor' dimColor>
          {Array.from({ length: 3 }, (_, i) =>
            i === frameIndex % 3 ? '●' : '○'
          ).join(' ')}
        </Text>
      </Box>

      {/* Subtle separator */}
      <Box marginTop={2} justifyContent='center'>
        <Text color='gray'>┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈</Text>
      </Box>
    </Box>
  )
}
