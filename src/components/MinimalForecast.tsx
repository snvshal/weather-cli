import { Box, Text } from 'ink'

interface MinimalCardProps {
  date: string
  minTemp: number
  maxTemp: number
  condition: string
  conditionIcon: string
  isToday?: boolean
  tempUnit: string
}

const getTempColor = (temp: number): string => {
  if (temp > 25) return 'red'
  if (temp > 20) return 'yellow'
  if (temp > 15) return 'green'
  if (temp > 10) return 'cyan'
  if (temp > 5) return 'blue'
  return 'brightBlue'
}

const getConditionTone = (condition: string): string => {
  const lower = condition.toLowerCase()
  if (lower.includes('sun') || lower.includes('clear')) return 'yellow'
  if (lower.includes('cloud') || lower.includes('overcast')) return 'gray'
  if (lower.includes('rain') || lower.includes('drizzle')) return 'blue'
  if (lower.includes('snow') || lower.includes('blizzard')) return 'cyan'
  if (lower.includes('storm') || lower.includes('thunder')) return 'magenta'
  return 'green'
}

const MinimalCard = ({
  date,
  minTemp,
  maxTemp,
  condition,
  conditionIcon,
  isToday = false,
  tempUnit,
}: MinimalCardProps) => {
  const dayName = new Date(date)
    .toLocaleDateString('en', { weekday: 'short' })
    .toUpperCase()
  const minColor = getTempColor(minTemp)
  const maxColor = getTempColor(maxTemp)
  const conditionTone = getConditionTone(condition)

  return (
    <Box flexDirection='column' alignItems='center' padding={1} flexGrow={1}>
      {/* Day */}
      <Box marginBottom={1}>
        <Text color={isToday ? 'blue' : 'gray'} bold={isToday}>
          {dayName}
        </Text>
      </Box>

      {/* Weather Icon */}
      <Box marginBottom={1}>
        <Text color={conditionTone}>{conditionIcon}</Text>
      </Box>

      {/* Temperature Range */}
      <Box marginBottom={1}>
        <Box flexDirection='row' alignItems='flex-end'>
          <Text color={maxColor} bold>
            {maxTemp}
            {tempUnit}
          </Text>
          <Text color='dimColor' dimColor>
            {' / '}
          </Text>
          <Text color={minColor}>
            {minTemp}
            {tempUnit}
          </Text>
        </Box>
      </Box>
    </Box>
  )
}

interface MinimalForecastProps {
  forecast: {
    date: string
    day: {
      max_temp: number
      min_temp: number
      condition: {
        text: string
        icon: string
      }
    }
  }[]
  tempUnit: string
}

export default function MinimalForecast({
  forecast,
  tempUnit,
}: MinimalForecastProps) {
  return (
    <Box flexDirection='column' marginTop={2}>
      {/* Section Header */}
      <Box justifyContent='center' marginBottom={1}>
        <Text color='gray'>Forecast</Text>
      </Box>

      {/* Clean separator */}
      <Box justifyContent='center' marginBottom={2}>
        <Text color='gray'>┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈</Text>
      </Box>

      {/* Forecast Cards */}
      <Box justifyContent='space-around' width='100%'>
        {forecast.map((day, index) => (
          <MinimalCard
            key={index}
            date={day.date}
            minTemp={day.day.min_temp}
            maxTemp={day.day.max_temp}
            condition={day.day.condition?.text || 'Unknown'}
            conditionIcon={day.day.condition?.icon || '•'}
            isToday={index === 0}
            tempUnit={tempUnit}
          />
        ))}
      </Box>
    </Box>
  )
}
