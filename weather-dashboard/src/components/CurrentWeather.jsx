import Icon from './Icon'
import WeatherIcon from './WeatherIcon'
import {
  formatClock,
  formatShortDate,
  formatWeekday,
  getPlaceSubtitle,
  getWeatherInfo,
  getWeatherTone,
  roundTemperature,
} from '../utils/weather'

export default function CurrentWeather({ weather, place }) {
  const current = weather.current
  const daily = weather.daily
  const units = weather.current_units || {}
  const dailyUnits = weather.daily_units || {}

  const temperatureUnit = units.temperature_2m || '°C'
  const info = getWeatherInfo(current.weather_code, current.is_day !== 0)
  const tone = getWeatherTone(current.weather_code)

  const todayMax = daily?.temperature_2m_max?.[0]
  const todayMin = daily?.temperature_2m_min?.[0]
  const rainChance = daily?.precipitation_probability_max?.[0]
  const sunrise = daily?.sunrise?.[0]
  const sunset = daily?.sunset?.[0]

  const stats = [
    {
      icon: 'humidity',
      label: 'Humidity',
      value: roundTemperature(current.relative_humidity_2m),
      unit: units.relative_humidity_2m || '%',
    },
    {
      icon: 'wind',
      label: 'Wind',
      value: Math.round(current.wind_speed_10m),
      unit: units.wind_speed_10m || 'km/h',
    },
    {
      icon: 'thermometer',
      label: 'Feels like',
      value: roundTemperature(current.apparent_temperature),
      unit: temperatureUnit,
    },
    {
      icon: 'rain',
      label: 'Rain chance',
      value: Number.isFinite(rainChance) ? Math.round(rainChance) : '—',
      unit: Number.isFinite(rainChance) ? dailyUnits.precipitation_probability_max || '%' : '',
    },
  ]

  return (
    <article
      className={`panel current current--${tone}${current.is_day === 0 ? ' is-night' : ''}`}
      aria-labelledby="current-heading"
    >
      <div className="current-head">
        <div className="current-place">
          <span className="current-place-icon" aria-hidden="true">
            <Icon name="pin" size={17} />
          </span>
          <div>
            <p className="eyebrow">Current conditions</p>
            <h2 id="current-heading">{place.name}</h2>
            <p>{getPlaceSubtitle(place) || 'Location selected'}</p>
          </div>
        </div>

        <div className="current-time">
          <Icon name="clock" size={14} />
          <span>
            {formatWeekday(current.time)}, {formatShortDate(current.time)} · {formatClock(current.time)}
          </span>
          {weather.timezone_abbreviation ? (
            <span className="tz">{weather.timezone_abbreviation}</span>
          ) : null}
        </div>
      </div>

      <div className="current-body">
        <div className="current-visual">
          <div className="current-icon-wrap">
            <span className="current-icon-glow" aria-hidden="true" />
            <WeatherIcon name={info.icon} size={150} />
          </div>

          <div className="current-temp-block">
            <p className="current-condition">{info.label}</p>
            <div className="temperature">
              {roundTemperature(current.temperature_2m)}
              <span className="temp-unit">{temperatureUnit}</span>
            </div>
            <p className="current-feels">
              Feels like {roundTemperature(current.apparent_temperature)}
              {temperatureUnit}
            </p>
          </div>
        </div>

        <div className="current-range" role="group" aria-label="Today's high and low">
          <div>
            <span>High</span>
            <strong>{roundTemperature(todayMax)}°</strong>
          </div>
          <div className="range-divider" aria-hidden="true" />
          <div>
            <span>Low</span>
            <strong>{roundTemperature(todayMin)}°</strong>
          </div>
        </div>
      </div>

      <div className="current-stats">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <span className="stat-head">
              <Icon name={stat.icon} size={14} />
              {stat.label}
            </span>
            <span className="stat-value">
              {stat.value}
              {stat.unit ? <small>{stat.unit}</small> : null}
            </span>
          </div>
        ))}
      </div>

      <div className="current-foot">
        <span className="foot-sunrise">
          <Icon name="sunrise" size={14} />
          Sunrise {formatClock(sunrise)}
        </span>
        <span className="foot-sunset">
          <Icon name="sunset" size={14} />
          Sunset {formatClock(sunset)}
        </span>
        <span className="foot-updated">
          <Icon name="clock" size={14} />
          Updated {formatClock(current.time)}
        </span>
      </div>
    </article>
  )
}
