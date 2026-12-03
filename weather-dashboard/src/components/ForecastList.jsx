import ForecastCard from './ForecastCard'

export default function ForecastList({ daily, dailyUnits }) {
  if (!daily?.time?.length) return null

  const temperatureUnit = dailyUnits?.temperature_2m_max || '°C'
  const precipitationUnit = dailyUnits?.precipitation_probability_max || '%'

  const days = daily.time.map((date, index) => ({
    date,
    max: daily.temperature_2m_max[index],
    min: daily.temperature_2m_min[index],
    code: daily.weather_code[index],
    precipitation: daily.precipitation_probability_max?.[index],
  }))

  return (
    <section className="panel forecast-panel" aria-labelledby="forecast-heading">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Next seven days</p>
          <h2 id="forecast-heading">Daily forecast</h2>
          <p className="panel-sub">Daytime conditions with expected high and low temperatures.</p>
        </div>
        <p className="forecast-hint">
          Swipe for more
          <span aria-hidden="true">→</span>
        </p>
      </div>

      <ul className="forecast-grid">
        {days.map((day, index) => (
          <ForecastCard
            key={day.date}
            day={day}
            isToday={index === 0}
            temperatureUnit={temperatureUnit}
            precipitationUnit={precipitationUnit}
          />
        ))}
      </ul>
    </section>
  )
}
