import { Box, Text } from 'ink'

interface MinimalHeaderProps {
  location: string
  country: string
  condition: string
  temperature: number
  conditionIcon: string
  tempUnit: string
}

const getWeatherTone = (condition: string) => {
  const lower = condition.toLowerCase()
  if (lower.includes('sun') || lower.includes('clear')) return 'brightYellow'
  if (lower.includes('cloud') || lower.includes('overcast')) return 'gray'
  if (lower.includes('rain') || lower.includes('drizzle')) return 'blue'
  if (lower.includes('snow') || lower.includes('blizzard')) return 'cyan'
  if (lower.includes('storm') || lower.includes('thunder')) return 'magenta'
  return 'green'
}

const getTemperatureColor = (temp: number) => {
  if (temp > 25) return 'red'
  if (temp > 15) return 'yellow'
  if (temp > 5) return 'cyan'
  return 'blue'
}

export default function MinimalHeader({
  location,
  country,
  condition,
  temperature,
  conditionIcon,
  tempUnit,
}: MinimalHeaderProps) {
  const weatherTone = getWeatherTone(condition)
  const tempColor = getTemperatureColor(temperature)

  return (
    <Box flexDirection='column' marginBottom={2} width='100%'>
      {/* Clean line separator */}
      <Box justifyContent='center' marginBottom={1}>
        <Text color='gray'>┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈</Text>
      </Box>

      {/* Location */}
      <Box justifyContent='center' marginBottom={1}>
        <Text color='gray'>
          {location}, {country}
        </Text>
      </Box>

      {/* Temperature and Icon */}
      <Box justifyContent='center' alignItems='center' marginBottom={1}>
        <Text color={weatherTone} bold>
          {conditionIcon}
        </Text>
        <Box marginLeft={1}>
          <Text color={tempColor} bold>
            {temperature}
            {tempUnit}
          </Text>
        </Box>
      </Box>

      {/* Condition */}
      <Box justifyContent='center' marginBottom={1}>
        <Text color='dimColor' dimColor>
          {condition}
        </Text>
      </Box>

      {/* Bottom separator */}
      <Box justifyContent='center'>
        <Text color='gray'>┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈</Text>
      </Box>
    </Box>
  )
}
