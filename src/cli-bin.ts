import { Command } from 'commander'
import { render } from 'ink'
import React from 'react'
import WeatherApp from './components/WeatherApp.js'

// Disable React DevTools and development warnings
process.env.NODE_ENV = 'production'
process.env.RTL_SKIP_AUTO_CLEANUP = '1'

const program = new Command()

program
  .name('weather-cli')
  .description(
    'A beautiful CLI weather app that shows weather information in your terminal'
  )
  .version('1.0.0')

// Allow direct command execution: weather-cli new-york
program
  .argument('[city]', 'City name to get weather for')
  .option(
    '-u, --unit <unit>',
    'Temperature unit (celsius/fahrenheit)',
    'celsius'
  )
  .option('-f, --forecast <days>', 'Number of days for forecast (1-3)', '1')
  .action((city: string, options: { unit: string; forecast: string }) => {
    if (!city) {
      console.log('Error: Please provide a city name')
      process.exit(1)
    }

    const { unit, forecast } = options

    render(
      React.createElement(WeatherApp, {
        city,
        unit: unit as 'celsius' | 'fahrenheit',
        forecastDays: parseInt(forecast),
      })
    )
  })

program.parse()
