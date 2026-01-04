# Weather CLI

A beautiful CLI weather app that shows weather information in your terminal with a modern TUI interface.

## Features

- **Beautiful TUI**: Terminal User Interface built with React and Ink
- **Real-time Data**: Current weather conditions and multi-day forecasts
- **Multiple Units**: Support for both Celsius and Fahrenheit
- **Minimal Design**: Clean, focused on clarity and usability
- **TypeScript**: Fully typed codebase for better development experience

## Installation

```bash
# Clone the repository
git clone https://github.com/snvshal/weather-cli.git
cd weather-cli

# Install dependencies
bun install
```

## Usage

### Development Usage

```bash
# Get weather for a city
bun run dev London

# Using temperature unit
bun run dev "New York" --unit fahrenheit

# Get extended forecast
bun run dev Tokyo --forecast 3

# Using short options
bun run dev Paris -u fahrenheit -f 3
```

## Production Usage

After building the project, you can run the **production CLI** using the prebuilt output in `dist/`.

```bash
# Build the CLI
bun run build
```

Then run:

```bash
# Get weather for a city
bun run weather London

# Using temperature unit
bun run weather "New York" --unit fahrenheit

# Get extended forecast
bun run weather Tokyo --forecast 3

# Using short options
bun run weather Paris -u fahrenheit -f 3
```

### When to use this

- ✅ Faster startup than dev mode
- ✅ Uses optimized, bundled output
- ✅ Matches how the CLI runs when installed globally

Development mode (`bun run dev`) is recommended only while actively working on the code.

### Command Options

- `<city>`: City name to get weather for (required)
- `-u, --unit <unit>`: Temperature unit - `celsius` or `fahrenheit` (default: celsius)
- `-f, --forecast <days>`: Number of forecast days (1-3, default: 1)
- `-h, --help`: Show help message
- `-V, --version`: Show version

### Examples

```bash
# Basic weather check
bun run weather Berlin

# Extended forecast in Fahrenheit
bun run weather Miami --unit fahrenheit --forecast 3

# Multi-day forecast with Celsius
bun run weather Sydney --forecast 2
```

## Project Structure

```
src/
├── components/          # React components for TUI
│   ├── WeatherApp.tsx     # Main weather app component
│   ├── WeatherDisplay.tsx # Weather display component
│   ├── MinimalHeader.tsx  # Header component
│   ├── WeatherMetrics.tsx # Weather metrics display
│   ├── MinimalForecast.tsx # Forecast component
│   ├── CleanLoading.tsx   # Loading component
│   └── CleanError.tsx     # Error display component
├── services/
│   └── weatherService.ts  # Weather API service
├── types/
│   └── weather.ts        # TypeScript type definitions
└── cli-bin.ts           # CLI entry point
```

## Technologies Used

- **Runtime**: Bun (fast JavaScript runtime)
- **TUI Framework**: Ink (React for CLIs)
- **Framework**: React 19
- **TypeScript**: Type safety and better DX
- **API**: WeatherAPI.com for weather data

## API Configuration

The app uses WeatherAPI.com service. API key is **required** for usage.

1. Sign up for a free API key at [WeatherAPI.com](https://www.weatherapi.com/)
2. Create a `.env` file in the root directory
3. Add your API key: `WEATHER_API_KEY=your_api_key_here`

Without a valid API key, the app will show an error message.

## Scripts

- `bun run dev` - Run CLI in development mode
- `bun run build` - Build for production
- `bun run test` - Test with default city (New York)
- `bun run weather` - Run CLI in production mode

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Weather data provided by [WeatherAPI.com](https://www.weatherapi.com/)
- Built with [Bun](https://bun.sh/) - all-in-one JavaScript runtime
- TUI powered by [Ink](https://github.com/vadimdemedes/ink) and [React](https://reactjs.org/)
