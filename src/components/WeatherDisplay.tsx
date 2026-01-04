import React from 'react'
import { Box, Text, useApp } from 'ink'
import MinimalHeader from './MinimalHeader.js'
import WeatherMetrics from './WeatherMetrics.js'
import MinimalForecast from './MinimalForecast.js'
import CleanLoading from './CleanLoading.js'
import CleanError from './CleanError.js'
import type { WeatherDisplayProps } from '../types/weather.js'

export default function WeatherDisplay({
  weatherData,
  unit,
  isLoading,
  error,
}: WeatherDisplayProps) {
  const { exit } = useApp()

  React.useEffect(() => {
    const handleExit = () => {
      exit()
    }

    process.on('SIGINT', handleExit)
    process.on('SIGTERM', handleExit)

    return () => {
      process.off('SIGINT', handleExit)
      process.off('SIGTERM', handleExit)
    }
  }, [exit])

  if (isLoading) {
    return <CleanLoading />
  }

  if (error) {
    return (
      <CleanError
        error={error}
        suggestion='Check the city name spelling and try again.'
      />
    )
  }

  if (!weatherData) {
    return (
      <CleanError
        error='No weather data available'
        suggestion='Try a different location.'
      />
    )
  }

  const tempUnit = unit === 'fahrenheit' ? '°F' : '°C'

  return (
    <Box flexDirection='column' padding={2}>
      {/* Minimal Header */}
      <MinimalHeader
        location={weatherData.location.name}
        country={weatherData.location.country}
        condition={weatherData.current.condition.text}
        temperature={weatherData.current.temperature}
        conditionIcon={weatherData.current.condition.icon}
        tempUnit={tempUnit}
      />

      {/* Weather Metrics with Subtle Bars */}
      <WeatherMetrics
        humidity={weatherData.current.humidity}
        windSpeed={weatherData.current.wind_speed}
        windDirection={weatherData.current.wind_direction}
        pressure={weatherData.current.pressure}
        visibility={weatherData.current.visibility}
        uvIndex={weatherData.current.uv_index}
        feelsLike={weatherData.current.feels_like}
        temperature={weatherData.current.temperature}
        tempUnit={tempUnit}
      />

      {/* Minimal Forecast */}
      {weatherData.forecast && weatherData.forecast.length > 0 && (
        <MinimalForecast forecast={weatherData.forecast} tempUnit={tempUnit} />
      )}

      {/* Clean Footer */}
      <Box justifyContent='center' marginTop={1}>
        <Text color='dimColor' dimColor>
          press ctrl+c to exit
        </Text>
      </Box>
    </Box>
  )
}
