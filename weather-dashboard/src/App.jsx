import { useEffect, useRef, useState } from 'react'
import './App.css'
import CurrentWeather from './components/CurrentWeather'
import ForecastList from './components/ForecastList'
import Icon from './components/Icon'
import RecentCities from './components/RecentCities'
import SearchForm from './components/SearchForm'
import StatusMessage from './components/StatusMessage'
import WeatherIcon from './components/WeatherIcon'
import {
  buildForecastUrl,
  buildGeocodeUrl,
  normalizePlace,
  readRecentCities,
  rememberCity,
  saveRecentCities,
  validateWeatherPayload,
} from './utils/weather'

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.json()
}

function getErrorMessage(error) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return 'You appear to be offline. Reconnect to the internet and try again.'
  }
  if (error instanceof TypeError) {
    return 'We could not reach Open-Meteo. Check your internet connection and try again.'
  }
  return 'The weather service returned an unexpected response. Please try again in a moment.'
}

export default function App() {
  const [query, setQuery] = useState('')
  const [matches, setMatches] = useState([])
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [weather, setWeather] = useState(null)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)
  const [recentCities, setRecentCities] = useState(readRecentCities)

  const abortRef = useRef(null)
  const lastActionRef = useRef(null)

  useEffect(() => {
    saveRecentCities(recentCities)
  }, [recentCities])

  useEffect(() => {
    return () => {
      abortRef.current?.abort()
    }
  }, [])

  function beginRequest() {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    return controller
  }

  function rememberPlace(place) {
    setRecentCities((current) => rememberCity(current, place))
  }

  async function loadPlaceWeather(place) {
    const controller = beginRequest()
    lastActionRef.current = { type: 'weather', place }

    setStatus('loading')
    setError(null)
    setWeather(null)
    setSelectedPlace(place)

    try {
      const data = validateWeatherPayload(
        await fetchJson(buildForecastUrl(place.latitude, place.longitude), controller.signal),
      )
      if (abortRef.current !== controller) return

      setWeather(data)
      setStatus('success')
      rememberPlace(place)
      abortRef.current = null
    } catch (requestError) {
      if (requestError.name === 'AbortError' || abortRef.current !== controller) return

      setStatus('error')
      setError({
        title: `Could not load weather for ${place.name}`,
        message: getErrorMessage(requestError),
      })
      abortRef.current = null
    }
  }

  async function searchCity(rawCity) {
    const city = rawCity.trim()
    if (!city) return

    const controller = beginRequest()
    lastActionRef.current = { type: 'search', city }

    setQuery(city)
    setStatus('loading')
    setError(null)
    setMatches([])
    setSelectedPlace(null)
    setWeather(null)

    try {
      const geoData = await fetchJson(buildGeocodeUrl(city), controller.signal)
      if (abortRef.current !== controller) return

      const results = Array.isArray(geoData.results)
        ? geoData.results.slice(0, 5).map(normalizePlace)
        : []

      if (results.length === 0) {
        setMatches([])
        setStatus('not-found')
        setError({
          title: 'City not found',
          message: `We couldn't find “${city}”. Check the spelling or try a larger nearby city.`,
        })
        abortRef.current = null
        return
      }

      setMatches(results)
      const place = results[0]
      setSelectedPlace(place)

      const weatherData = validateWeatherPayload(
        await fetchJson(buildForecastUrl(place.latitude, place.longitude), controller.signal),
      )
      if (abortRef.current !== controller) return

      setWeather(weatherData)
      setStatus('success')
      rememberPlace(place)
      abortRef.current = null
    } catch (requestError) {
      if (requestError.name === 'AbortError' || abortRef.current !== controller) return

      setStatus('error')
      setError({
        title: `Could not search for ${city}`,
        message: getErrorMessage(requestError),
      })
      abortRef.current = null
    }
  }

  function handleSelectMatch(place) {
    setQuery(place.name)
    loadPlaceWeather(place)
  }

  function handleSelectRecent(place) {
    setMatches([])
    setQuery(place.name)
    loadPlaceWeather(place)
  }

  function handleClearQuery() {
    setQuery('')
    setMatches([])

    if (status === 'loading') {
      abortRef.current?.abort()
      abortRef.current = null
    }

    if (status === 'loading' || status === 'error' || status === 'not-found') {
      setSelectedPlace(null)
      setWeather(null)
      setStatus('idle')
      setError(null)
    }
  }

  function handleClearRecent() {
    setRecentCities([])
  }

  function handleRetry() {
    const action = lastActionRef.current
    if (action?.type === 'weather') {
      loadPlaceWeather(action.place)
    } else if (action?.type === 'search') {
      searchCity(action.city)
    }
  }

  const isLoading = status === 'loading'
  const loadingTitle = selectedPlace
    ? `Loading weather for ${selectedPlace.name}`
    : `Searching for “${query}”`

  return (
    <div className="app">
      <div className="ambient" aria-hidden="true">
        <span className="orb orb-one" />
        <span className="orb orb-two" />
        <span className="orb orb-three" />
      </div>

      <div className="shell">
        <header className="app-header">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              <WeatherIcon name="partly-day" size={30} />
            </span>
            <div>
              <p className="brand-kicker">Live weather intelligence</p>
              <h1>Weather Dashboard</h1>
            </div>
          </div>

          <div className="header-badge">
            <span className="live-dot" aria-hidden="true" />
            Powered by Open-Meteo
          </div>
        </header>

        <main className="app-main">
          <SearchForm
            query={query}
            onQueryChange={setQuery}
            onSubmit={searchCity}
            onClearQuery={handleClearQuery}
            matches={matches}
            selectedPlace={selectedPlace}
            onSelectMatch={handleSelectMatch}
            onDismissMatches={() => setMatches([])}
            loading={isLoading}
          />

          <div className="dashboard-grid">
            <div className="current-slot">
              {status === 'success' && weather && selectedPlace ? (
                <CurrentWeather weather={weather} place={selectedPlace} />
              ) : (
                <StatusMessage
                  type={isLoading ? 'loading' : status === 'success' ? 'idle' : status}
                  title={isLoading ? loadingTitle : error?.title}
                  message={isLoading ? 'Fetching the latest conditions and daily outlook.' : error?.message}
                  onRetry={status === 'error' ? handleRetry : undefined}
                />
              )}
            </div>

            <aside className="side-slot">
              <RecentCities
                cities={recentCities}
                selectedPlace={selectedPlace}
                onSelect={handleSelectRecent}
                onClear={handleClearRecent}
              />

              <section className="panel tips-panel" aria-labelledby="tips-heading">
                <span className="tips-icon" aria-hidden="true">
                  <Icon name="sparkles" size={18} />
                </span>
                <h2 id="tips-heading">Live global weather</h2>
                <p>
                  Search any city on Earth. Open-Meteo resolves the location, then delivers current
                  conditions and a seven-day outlook — no API key required.
                </p>
                <ul className="tip-meta">
                  <li>
                    <span>Units</span>
                    <strong>°C · km/h</strong>
                  </li>
                  <li>
                    <span>Forecast</span>
                    <strong>7 days</strong>
                  </li>
                  <li>
                    <span>Time zone</span>
                    <strong>Local</strong>
                  </li>
                </ul>
              </section>
            </aside>

            {status === 'success' && weather ? (
              <div className="forecast-slot">
                <ForecastList daily={weather.daily} dailyUnits={weather.daily_units} />
              </div>
            ) : null}
          </div>
        </main>

        <footer className="app-footer">
          <p>Weather Dashboard · React + Vite</p>
          <div className="footer-meta">
            <span>Data by Open-Meteo</span>
            <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
              API reference
            </a>
          </div>
        </footer>
      </div>
    </div>
  )
}
