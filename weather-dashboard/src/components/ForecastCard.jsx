import Icon from './Icon'
import WeatherIcon from './WeatherIcon'
import { formatShortDate, formatWeekday, getWeatherInfo } from '../utils/weather'

export default function ForecastCard({ day, isToday, temperatureUnit, precipitationUnit }) {
  const info = getWeatherInfo(day.code, true)
  const hasPrecipitation = Number.isFinite(day.precipitation)

  return (
    <li className={`forecast-card${isToday ? ' is-today' : ''}`}>
      <p className="forecast-day">{isToday ? 'Today' : formatWeekday(day.date)}</p>
      <p className="forecast-date">{formatShortDate(day.date)}</p>

      <span className="forecast-icon">
        <WeatherIcon name={info.icon} size={46} />
      </span>

      <p className="forecast-condition">{info.label}</p>

      <p className="forecast-temps">
        <span className="high">
          {Math.round(day.max)}°{temperatureUnit.replace('°', '')}
        </span>
        <span className="low">{Math.round(day.min)}°</span>
      </p>

      <p className="forecast-precip">
        <Icon name="droplet" size={11} />
        {hasPrecipitation ? `${Math.round(day.precipitation)}${precipitationUnit}` : '—'}
      </p>
    </li>
  )
}
