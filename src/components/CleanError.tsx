import { Box, Text } from 'ink'

interface CleanErrorProps {
  error: string
  suggestion?: string
}

export default function CleanError({ error, suggestion }: CleanErrorProps) {
  return (
    <Box flexDirection='column' padding={2}>
      {/* Error Icon */}
      <Box justifyContent='center' marginBottom={1}>
        <Text color='red' bold>
          ✕
        </Text>
      </Box>

      {/* Error Message */}
      <Box justifyContent='center' marginBottom={1}>
        <Text color='gray'>{error}</Text>
      </Box>

      {/* Suggestion */}
      {suggestion && (
        <Box justifyContent='center' marginBottom={2}>
          <Text color='dimColor' dimColor>
            {suggestion}
          </Text>
        </Box>
      )}

      {/* Examples */}
      <Box
        flexDirection='column'
        padding={1}
        borderStyle='single'
        borderColor='gray'
        marginBottom={1}
      >
        <Box justifyContent='center' marginBottom={1}>
          <Text color='gray'>Try:</Text>
        </Box>
        <Box flexDirection='column'>
          <Text color='dimColor' dimColor>
            • weather-tui new-york
          </Text>
          <Text color='dimColor' dimColor>
            • weather-tui "los angeles"
          </Text>
          <Text color='dimColor' dimColor>
            • weather-tui london --unit fahrenheit
          </Text>
        </Box>
      </Box>

      {/* Exit instruction */}
      <Box justifyContent='center'>
        <Text color='dimColor' dimColor>
          press ctrl+c to exit
        </Text>
      </Box>

      {/* Simple separator */}
      <Box marginTop={1}>
        <Text color='gray'>┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈</Text>
      </Box>
    </Box>
  )
}
