import { useEffect, useState } from 'react'
import { Box } from 'ink'
import type { WeatherAppProps, WeatherData } from '../types/weather.js'
import { WeatherService } from '../services/weatherService.js'
import WeatherDisplay from './WeatherDisplay.js'

export default function WeatherApp({
  city,
  unit,
  forecastDays,
}: WeatherAppProps) {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const data = await WeatherService.getWeatherData(
          city,
          unit,
          forecastDays
        )
        setWeatherData(data)
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'An unknown error occurred'
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchWeather()
  }, [city, unit, forecastDays])

  return (
    <Box flexDirection='column'>
      <WeatherDisplay
        weatherData={weatherData}
        unit={unit}
        isLoading={isLoading}
        error={error}
      />
    </Box>
  )
}
