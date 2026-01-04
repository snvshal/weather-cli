export interface WeatherData {
  location: {
    name: string
    country: string
    region: string
    lat: number
    lon: number
    tz_id: string
    localtime: string
  }
  current: {
    temperature: number
    feels_like: number
    humidity: number
    wind_speed: number
    wind_direction: string
    pressure: number
    visibility: number
    uv_index: number
    condition: {
      text: string
      icon: string
      code: number
    }
  }
  forecast?: {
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
}

export interface WeatherAppProps {
  city: string
  unit: 'celsius' | 'fahrenheit'
  forecastDays: number
}

export interface WeatherDisplayProps {
  weatherData: WeatherData | null
  unit: 'celsius' | 'fahrenheit'
  isLoading: boolean
  error: string | null
}
