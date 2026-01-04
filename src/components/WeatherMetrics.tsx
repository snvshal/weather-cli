import { Box, Text } from 'ink'

interface MinimalBarProps {
  value: number
  max: number
  width: number
  color: string
  label: string
}

const formatValue = (value: number) =>
  Number.isInteger(value)
    ? value.toString().padStart(4, ' ')
    : value.toFixed(1).padStart(4, ' ')

const MinimalBar = ({ value, max, width, color, label }: MinimalBarProps) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))
  const filled = Math.round((percentage / 100) * width)
  const empty = Math.max(0, width - filled)

  return (
    <Box justifyContent='space-between' marginBottom={1}>
      <Box width={12}>
        <Text color='gray'>{label}</Text>
      </Box>

      <Box justifyContent='flex-end' width={24}>
        <Box width={5}>
          <Text color='gray'>{formatValue(value)} </Text>
        </Box>
        <Box>
          <Text color={color}>{'▊'.repeat(filled)}</Text>
          <Text color='gray'>{'░'.repeat(empty)}</Text>
        </Box>
      </Box>
    </Box>
  )
}

interface WeatherMetricsProps {
  humidity: number
  windSpeed: number
  windDirection: string
  pressure: number
  visibility: number
  uvIndex: number
  feelsLike: number
  temperature: number
  tempUnit: string
}

const getIntensityColor = (
  value: number,
  type: 'humidity' | 'wind' | 'uv' | 'pressure' | 'visibility'
): string => {
  switch (type) {
    case 'humidity':
      if (value > 80) return 'blue'
      if (value > 60) return 'cyan'
      if (value > 40) return 'green'
      return 'yellow'
    case 'wind':
      if (value > 30) return 'red'
      if (value > 20) return 'yellow'
      if (value > 10) return 'green'
      return 'cyan'
    case 'uv':
      if (value > 7) return 'red'
      if (value > 5) return 'yellow'
      if (value > 3) return 'green'
      return 'cyan'
    case 'pressure':
      if (value > 1020) return 'red'
      if (value > 1013) return 'green'
      if (value > 1008) return 'yellow'
      return 'cyan'
    case 'visibility':
      if (value > 10) return 'green'
      if (value > 5) return 'yellow'
      return 'red'
    default:
      return 'cyan'
  }
}

export default function WeatherMetrics({
  humidity,
  windSpeed,
  windDirection,
  pressure,
  visibility,
  uvIndex,
  feelsLike,
  temperature,
  tempUnit,
}: WeatherMetricsProps) {
  const tempDiff = feelsLike - temperature
  const tempColor = tempDiff > 0 ? 'red' : tempDiff < 0 ? 'blue' : 'green'

  return (
    <Box flexDirection='column' padding={1} width='100%'>
      {/* Section Header */}
      <Box justifyContent='center' marginBottom={1}>
        <Text color='gray'>Details</Text>
      </Box>

      {/* Temperature Comparison */}
      <Box justifyContent='center' marginBottom={2}>
        <Text color={tempColor}>
          feels {feelsLike}
          {tempUnit} (vs {temperature}
          {tempUnit})
        </Text>
      </Box>

      {/* Metric Bars */}
      <MinimalBar
        value={humidity}
        max={100}
        width={18}
        color={getIntensityColor(humidity, 'humidity')}
        label='Humidity'
      />

      <MinimalBar
        value={windSpeed}
        max={50}
        width={18}
        color={getIntensityColor(windSpeed, 'wind')}
        label='Wind'
      />

      <MinimalBar
        value={pressure - 950}
        max={100}
        width={18}
        color={getIntensityColor(pressure, 'pressure')}
        label='Pressure'
      />

      <MinimalBar
        value={visibility}
        max={30}
        width={18}
        color={getIntensityColor(visibility, 'visibility')}
        label='Visibility'
      />

      <MinimalBar
        value={uvIndex}
        max={11}
        width={18}
        color={getIntensityColor(uvIndex, 'uv')}
        label='UV'
      />

      {/* Wind Direction */}
      <Box justifyContent='center' marginTop={1}>
        <Text color='gray'>
          wind {windDirection.toLowerCase()} {windSpeed}km/h
        </Text>
      </Box>
    </Box>
  )
}
