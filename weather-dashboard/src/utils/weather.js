const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
const RECENT_CITIES_KEY = 'weather-dashboard:recent-cities'
const MAX_RECENT_CITIES = 5

const WEATHER_CODES = {
  0: { label: 'Clear sky', icon: 'clear' },
  1: { label: 'Mainly clear', icon: 'partly' },
  2: { label: 'Partly cloudy', icon: 'partly' },
  3: { label: 'Overcast', icon: 'cloudy' },
  45: { label: 'Foggy', icon: 'fog' },
  48: { label: 'Rime fog', icon: 'fog' },
  51: { label: 'Light drizzle', icon: 'drizzle' },
  53: { label: 'Drizzle', icon: 'drizzle' },
  55: { label: 'Heavy drizzle', icon: 'drizzle' },
  56: { label: 'Freezing drizzle', icon: 'drizzle' },
  57: { label: 'Freezing drizzle', icon: 'drizzle' },
  61: { label: 'Light rain', icon: 'rain' },
  63: { label: 'Rain', icon: 'rain' },
  65: { label: 'Heavy rain', icon: 'rain' },
  66: { label: 'Freezing rain', icon: 'rain' },
  67: { label: 'Freezing rain', icon: 'rain' },
  71: { label: 'Light snow', icon: 'snow' },
  73: { label: 'Snowfall', icon: 'snow' },
  75: { label: 'Heavy snow', icon: 'snow' },
  77: { label: 'Snow grains', icon: 'snow' },
  80: { label: 'Light showers', icon: 'rain' },
  81: { label: 'Rain showers', icon: 'rain' },
  82: { label: 'Heavy showers', icon: 'rain' },
  85: { label: 'Snow showers', icon: 'snow' },
  86: { label: 'Heavy snow showers', icon: 'snow' },
  95: { label: 'Thunderstorm', icon: 'thunder' },
  96: { label: 'Thunderstorm with hail', icon: 'thunder' },
  99: { label: 'Thunderstorm with hail', icon: 'thunder' },
}

const STORM_CODES = [95, 96, 99]
const SNOW_CODES = [71, 73, 75, 77, 85, 86]
const RAIN_CODES = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82]
const FOG_CODES = [45, 48]

export function buildGeocodeUrl(city) {
  return `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=5&language=en&format=json`
}

export function buildForecastUrl(latitude, longitude) {
  return (
    `${FORECAST_URL}?latitude=${latitude}&longitude=${longitude}` +
    '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature,weather_code,is_day' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset' +
    '&timezone=auto&forecast_days=7'
  )
}

export function validateWeatherPayload(data) {
  const daily = data?.daily
  const hasDailyTemperatures =
    Array.isArray(daily?.time) &&
    Array.isArray(daily?.temperature_2m_max) &&
    Array.isArray(daily?.temperature_2m_min) &&
    daily.time.length === daily.temperature_2m_max.length &&
    daily.time.length === daily.temperature_2m_min.length

  if (!data?.current || typeof data.current !== 'object' || !hasDailyTemperatures) {
    throw new Error('Malformed weather response')
  }

  return data
}

export function getWeatherInfo(code, isDay = true) {
  const info = WEATHER_CODES[code] || { label: 'Unknown conditions', icon: 'cloudy' }
  let icon = info.icon

  if (icon === 'clear') icon = isDay ? 'clear-day' : 'clear-night'
  if (icon === 'partly') icon = isDay ? 'partly-day' : 'partly-night'

  return { label: info.label, icon }
}

export function getWeatherTone(code) {
  if (STORM_CODES.includes(code)) return 'storm'
  if (SNOW_CODES.includes(code)) return 'snow'
  if (RAIN_CODES.includes(code)) return 'rain'
  if (FOG_CODES.includes(code)) return 'fog'
  if (code === 0) return 'clear'
  if (code === 1 || code === 2) return 'partly'
  return 'cloudy'
}

export function normalizePlace(result) {
  return {
    id: result.id ?? null,
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    country: result.country ?? '',
    countryCode: result.country_code ?? '',
    admin1: result.admin1 ?? '',
    timezone: result.timezone ?? '',
  }
}

export function getPlaceSubtitle(place) {
  if (!place) return ''
  const region = place.admin1 && place.admin1 !== place.name ? place.admin1 : ''
  return [region, place.country].filter(Boolean).join(', ')
}

export function getPlaceKey(place) {
  if (!place) return ''
  if (place.id != null) return `id:${place.id}`
  return `geo:${Number(place.latitude).toFixed(3)},${Number(place.longitude).toFixed(3)}`
}

export function isSamePlace(first, second) {
  if (!first || !second) return false
  if (first.id != null && second.id != null) return first.id === second.id
  return (
    Math.abs(Number(first.latitude) - Number(second.latitude)) < 0.01 &&
    Math.abs(Number(first.longitude) - Number(second.longitude)) < 0.01
  )
}

export function rememberCity(cities, place) {
  const next = [place, ...cities.filter((city) => !isSamePlace(city, place))]
  return next.slice(0, MAX_RECENT_CITIES)
}

export function readRecentCities() {
  try {
    const stored = window.localStorage.getItem(RECENT_CITIES_KEY)
    if (!stored) return []
    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(
        (place) =>
          place &&
          typeof place.name === 'string' &&
          Number.isFinite(place.latitude) &&
          Number.isFinite(place.longitude),
      )
      .slice(0, MAX_RECENT_CITIES)
  } catch {
    return []
  }
}

export function saveRecentCities(cities) {
  try {
    window.localStorage.setItem(RECENT_CITIES_KEY, JSON.stringify(cities.slice(0, MAX_RECENT_CITIES)))
  } catch {
    // Storage can be unavailable (private mode or disabled cookies). The app still works.
  }
}

export function formatClock(localIso) {
  if (typeof localIso !== 'string' || !localIso.includes('T')) return '—'
  const [hourValue, minuteValue] = localIso.split('T')[1].slice(0, 5).split(':')
  const hour = Number(hourValue)
  const suffix = hour >= 12 ? 'PM' : 'AM'
  const hour12 = hour % 12 || 12
  return `${hour12}:${minuteValue} ${suffix}`
}

export function formatShortDate(dateString) {
  if (!dateString) return ''
  const date = new Date(`${dateString.slice(0, 10)}T12:00:00`)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function formatWeekday(dateString) {
  if (!dateString) return ''
  const date = new Date(`${dateString.slice(0, 10)}T12:00:00`)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString(undefined, { weekday: 'short' })
}

export function roundTemperature(value) {
  return Number.isFinite(value) ? Math.round(value) : '—'
}
