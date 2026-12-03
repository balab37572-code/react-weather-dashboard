# Weather Dashboard

A responsive React + Vite weather dashboard that turns any city name into live conditions and a
seven-day forecast. Built for APK Infotech React Project 7.

![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite)
![Open-Meteo](https://img.shields.io/badge/API-Open--Meteo-5eead4?style=flat-square)

## Features

- **City search with matching results** — the Open-Meteo geocoding API returns up to five matches, so
  you can switch between cities with the same name.
- **Current conditions** — temperature, feels-like temperature, humidity, wind speed, rain chance,
  daily high/low, local time, sunrise and sunset.
- **Seven-day forecast** — daily weather cards with condition icons, high/low temperatures and
  precipitation probability.
- **Complete request states** — loading indicators, clear network errors, and a dedicated
  "city not found" message with recovery actions.
- **AbortController** — any in-flight geocoding or weather request is cancelled when a new search or
  city selection starts, and on unmount.
- **Recent cities** — the last five successfully loaded cities are saved in `localStorage` and can be
  reopened with one click or cleared from the UI.
- **Dark glassmorphism UI** — layered translucent panels, ambient gradients, weather-aware accent
  glows, and a layout that adapts from small phones to wide desktops.
- **Accessible by default** — labelled controls, keyboard-friendly buttons, live status regions,
  visible focus states and reduced-motion support.

## Tech stack

- React 19 with Vite 8
- Plain JavaScript and CSS (no UI, routing, state or chart libraries)
- [Open-Meteo](https://open-meteo.com/) geocoding and forecast APIs — no API key required

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, then search for a city such as `Chennai`, `London` or `Tokyo`.

### Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  App.jsx                    # Search flow, request state, recents, retries
  App.css                    # Glassmorphism design system and responsive layout
  index.css                  # Global reset, theme tokens and page background
  components/
    SearchForm.jsx           # Controlled search + matching city results
    CurrentWeather.jsx       # Current conditions, stats and today's almanac
    ForecastList.jsx         # Builds the seven forecast days
    ForecastCard.jsx         # One daily forecast card
    RecentCities.jsx         # Last five successful searches
    StatusMessage.jsx        # Idle, loading, error and not-found states
    WeatherIcon.jsx          # Inline WMO weather icons
    Icon.jsx                 # Inline interface icons
  utils/
    weather.js               # API URLs, formatting, WMO mapping, localStorage helpers
```

## API flow

1. `buildGeocodeUrl(city)` calls the geocoding endpoint with `count=5`.
2. The first match is selected automatically, and all matches are shown so the user can switch.
3. `buildForecastUrl(latitude, longitude)` requests current, daily and timezone data.
4. The layout is not rendered until the weather request succeeds, so partial or stale data is never
   shown under a new city name.

## Data persistence

Recent cities are stored under the key `weather-dashboard:recent-cities`. Entries are de-duplicated
by Open-Meteo location id (or coordinates) and trimmed to five. Storage access is wrapped in
`try/catch`, so the dashboard still works when private browsing blocks `localStorage`.

## Submission checklist

- [x] Works on mobile, tablet and desktop
- [x] No console errors or warnings in normal use
- [x] Small, meaningfully named components
- [x] Stable list keys (`location id` / ISO date)
- [x] `npm run build` completes successfully
- [x] Recent searches persist in `localStorage`
- [x] Old requests cancelled with `AbortController`

## Credits

Weather data by [Open-Meteo](https://open-meteo.com/) under the CC BY 4.0 licence.
