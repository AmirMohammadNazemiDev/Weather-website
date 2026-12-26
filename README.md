# Weather Website

A responsive, glassmorphism weather app built with React, Tailwind CSS, and the Open-Meteo API.

Search for any city (or jump between popular ones) to see live temperature and sky conditions over dynamic weather backgrounds that crossfade smoothly as conditions change. No API key is needed.

<p align="center">
  <img
    src="./public/screenshot/screenshot.jpg"
    alt="Weather Website mobile interface showing live weather in Tehran"
    width="340"
  />
</p>

## What It Does

- **City search & quick picks** — Search any city worldwide or switch instantly between quick-access city pills.
- **Dynamic weather atmosphere** — Backgrounds, ambient glows, and Meteocons icons adapt to clear, cloudy, rainy, snowy, stormy, and windy/foggy weather with smooth crossfade transitions.
- **Liquid-glass UI** — Frosted glass surfaces with subtle highlights, contrast-safe overlays, and fluid animations that respect `prefers-reduced-motion`.
- **Mobile-first responsive layout** — Built around `dvh` sizing, safe-area insets, fluid typography, and comfortable touch targets from small phones to desktop screens.
- **Fast & resilient fetching** — In-memory TTL caching for geocoding and weather responses, automatic request cancellation via `AbortController` to prevent race conditions, background image preloading, and clear inline error messages.
- **Lightweight assets** — Compressed WebP backgrounds and SVG weather icons.

## Tech Stack

- **React 19** (with React Compiler)
- **Vite 8**
- **Tailwind CSS 4**
- **Open-Meteo** (Geocoding & Forecast APIs)
- **Meteocons** (`@meteocons/svg`)
- **Oxlint**

## Project Structure

```text
Weather-website/
├── public/
│   ├── favicon.svg
│   └── screenshot/
│       └── screenshot.jpg
├── src/
│   ├── assets/images/        # WebP weather backgrounds (clear, cloudy, rainy, snowy, stormy, windy)
│   ├── components/
│   │   ├── SearchBar.jsx     # Glass search input with clear & loading states
│   │   ├── WeatherCard.jsx   # Main glass card with temperature & condition pill
│   │   ├── WeatherContent.jsx# Background crossfade, quick cities, errors & layout
│   │   └── Loading.jsx       # Frosted loading modal with cycling weather icons
│   ├── hooks/
│   │   └── useWeather.js     # Fetch lifecycle, AbortController, image preload & state
│   ├── services/
│   │   ├── geocodingService.js # City name → coordinates (with 30-min cache)
│   │   └── weatherService.js   # Coordinates → live weather (with 5-min cache)
│   ├── utils/
│   │   └── weatherConditions.js # WMO weather code mapping, icons & visual themes
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

On load, the app fetches current weather for **Tehran** by default:

`SearchBar / Quick City` → `useWeather` → `searchCity()` → `getWeather()` → `getWeatherConditionData()` → `WeatherCard`

## Getting Started

Make sure you have Node.js installed, then clone and run locally:

```bash
git clone https://github.com/AmirMohammadNazemiDev/Weather-website.git
cd Weather-website
npm install
npm run dev
```

Vite will print the local URL in your terminal (usually `http://localhost:5173`).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint checks across the codebase |

## APIs Used

Both endpoints come from [Open-Meteo](https://open-meteo.com/) and work without authentication:

- **Geocoding:** `https://geocoding-api.open-meteo.com/v1/search`
- **Current Weather:** `https://api.open-meteo.com/v1/forecast`

## Planned Improvements

- [ ] Hourly and multi-day forecast
- [ ] °C / °F temperature unit toggle
- [ ] Extra details (humidity, wind speed, feels-like, sunrise/sunset)
- [ ] Browser geolocation ("Use my location")
- [ ] City search autocomplete suggestions
- [ ] Day & night visual themes

## License

Built as a personal learning and portfolio project by [AmirMohammadNazemiDev](https://github.com/AmirMohammadNazemiDev). Feel free to explore, fork, or adapt it.
