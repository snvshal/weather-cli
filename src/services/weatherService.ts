import axios from 'axios'
import type { WeatherData } from '../types/weather.js'

export class WeatherService {
  private static convertTemperature(
    temp: number,
    toUnit: 'celsius' | 'fahrenheit'
  ): number {
    if (toUnit === 'fahrenheit') {
      return Math.round((temp * 9) / 5 + 32)
    }
    return Math.round(temp)
  }

  private static getWeatherIcon(condition: string): string {
    const icons: { [key: string]: string } = {
      'sunny': '☀️',
      'clear': '☀️',
      'partly cloudy': '⛅',
      'partly_cloudy': '⛅',
      'cloudy': '☁️',
      'overcast': '☁️',
      'mist': '🌫️',
      'fog': '🌫️',
      'light rain': '🌦️',
      'moderate rain': '🌧️',
      'moderate_rain': '🌧️',
      'heavy rain': '⛈️',
      'patchy rain': '🌦️',
      'light drizzle': '🌦️',
      'moderate drizzle': '🌧️',
      'heavy drizzle': '🌧️',
      'light snow': '🌨️',
      'moderate snow': '❄️',
      'heavy snow': '🌨️',
      'blizzard': '🌨️',
      'thunder': '⛈️',
      'thunderstorm': '⛈️',
      'sleet': '🌧️',
      'freezing drizzle': '🌧️',
    }

    const lowerCondition = condition.toLowerCase()
    for (const [key, icon] of Object.entries(icons)) {
      if (lowerCondition.includes(key)) {
        return icon
      }
    }
    return '🌤️'
  }

  static async getWeatherData(
    city: string,
    unit: 'celsius' | 'fahrenheit' = 'celsius',
    forecastDays: number = 1
  ): Promise<WeatherData> {
    try {
      const apiKey = process.env.WEATHER_API_KEY
      const response = await axios.get(
        `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(
          city
        )}&days=${forecastDays}&aqi=no&alerts=no`
      )
      const data = response.data

      const weatherData: WeatherData = {
        location: {
          name: data.location?.name || city,
          country: data.location?.country || '',
          region: data.location?.region || '',
          lat: data.location?.lat || 0,
          lon: data.location?.lon || 0,
          tz_id: data.location?.tz_id || '',
          localtime: data.location?.localtime || new Date().toLocaleString(),
        },
        current: {
          temperature: this.convertTemperature(data.current?.temp_c || 0, unit),
          feels_like: this.convertTemperature(
            data.current?.feelslike_c || 0,
            unit
          ),
          humidity: data.current?.humidity || 0,
          wind_speed: data.current?.wind_kph || 0,
          wind_direction: data.current?.wind_dir || '',
          pressure: data.current?.pressure_mb || 0,
          visibility: data.current?.vis_km || 0,
          uv_index: data.current?.uv || 0,
          condition: {
            text: data.current?.condition?.text || 'Unknown',
            icon: this.getWeatherIcon(data.current?.condition?.text || ''),
            code: data.current?.condition?.code || 0,
          },
        },
      }

      if (forecastDays > 1 && data.forecast?.forecastday) {
        weatherData.forecast = data.forecast.forecastday
          .slice(0, forecastDays)
          .map((day: any) => ({
            date: day.date,
            day: {
              max_temp: this.convertTemperature(day.day?.maxtemp_c || 0, unit),
              min_temp: this.convertTemperature(day.day?.mintemp_c || 0, unit),
              condition: {
                text: day.day?.condition?.text || 'Unknown',
                icon: this.getWeatherIcon(day.day?.condition?.text || ''),
              },
            },
          }))
      }

      return weatherData
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 400) {
          throw new Error(
            `Invalid request. Please check the city name and API key.`
          )
        }
        if (error.response?.status === 401) {
          throw new Error(
            `Invalid API key. Please check your WEATHER_API_KEY environment variable.`
          )
        }
        if (error.response?.status === 404) {
          throw new Error(
            `City "${city}" not found. Please check the spelling.`
          )
        }
        throw new Error(
          `Weather API error: ${
            error.response?.data?.error?.message || error.message
          }`
        )
      }
      throw new Error(
        'An unexpected error occurred while fetching weather data'
      )
    }
  }
}
