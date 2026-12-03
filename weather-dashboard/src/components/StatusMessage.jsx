import Icon from './Icon'
import WeatherIcon from './WeatherIcon'

const CONTENT = {
  idle: {
    eyebrow: 'Ready when you are',
    title: 'Weather at a glance',
    message: 'Search for any city to see live conditions, key details and a seven-day outlook.',
    icon: 'compass',
  },
  loading: {
    eyebrow: 'Contacting Open-Meteo',
    title: 'Loading weather',
    message: 'Fetching the latest conditions. This only takes a moment.',
    icon: 'compass',
  },
  'not-found': {
    eyebrow: 'No matching location',
    title: 'City not found',
    message: 'Check the spelling or try a larger nearby city.',
    icon: 'compass',
  },
  error: {
    eyebrow: 'Something went wrong',
    title: 'Could not load the weather',
    message: 'Check your connection and try again.',
    icon: 'alert',
  },
}

export default function StatusMessage({ type = 'idle', title, message, onRetry }) {
  const content = CONTENT[type] || CONTENT.idle
  const isError = type === 'error' || type === 'not-found'
  const isLoading = type === 'loading'
  const showWeatherMark = type === 'idle'

  return (
    <section
      className={`panel status status--${type}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      aria-busy={isLoading}
    >
      {isLoading ? (
        <div className="status-spinner" aria-hidden="true" />
      ) : (
        <div className="status-visual" aria-hidden="true">
          {showWeatherMark ? <WeatherIcon name="partly-day" size={62} /> : <Icon name={content.icon} size={40} />}
        </div>
      )}

      <p className="eyebrow">{content.eyebrow}</p>
      <h2>{title || content.title}</h2>
      <p className="status-text">{message || content.message}</p>

      {type === 'idle' ? (
        <p className="status-note">
          <Icon name="search" size={14} />
          Start with the search bar above, or pick a recent city.
        </p>
      ) : null}

      {onRetry && type === 'error' ? (
        <button type="button" className="ghost-button" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </section>
  )
}
