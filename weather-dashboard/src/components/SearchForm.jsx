import { useRef, useState } from 'react'
import Icon from './Icon'
import { getPlaceKey, getPlaceSubtitle } from '../utils/weather'

const QUICK_CITIES = ['Chennai', 'London', 'Tokyo', 'New York']

export default function SearchForm({
  query,
  onQueryChange,
  onSubmit,
  onClearQuery,
  matches,
  selectedPlace,
  onSelectMatch,
  onDismissMatches,
  loading,
}) {
  const [fieldError, setFieldError] = useState('')
  const inputRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()
    const city = query.trim()

    if (!city) {
      setFieldError('Enter a city name to search.')
      inputRef.current?.focus()
      return
    }

    setFieldError('')
    onSubmit(city)
  }

  function handleChange(event) {
    if (fieldError) setFieldError('')
    onQueryChange(event.target.value)
  }

  function handleClear() {
    setFieldError('')
    onClearQuery()
    inputRef.current?.focus()
  }

  function handleQuickCity(city) {
    setFieldError('')
    onQueryChange(city)
    onSubmit(city)
  }

  const activeKey = selectedPlace ? getPlaceKey(selectedPlace) : ''

  return (
    <section className="panel search-panel" aria-label="Search for a city">
      <form className="search-form" role="search" onSubmit={handleSubmit} noValidate>
        <div className="search-field">
          <Icon name="search" size={20} className="search-field-icon" />
          <label className="sr-only" htmlFor="city-search">
            City name
          </label>
          <input
            ref={inputRef}
            id="city-search"
            className="search-input"
            type="text"
            value={query}
            onChange={handleChange}
            placeholder="Search any city, e.g. Chennai"
            autoComplete="off"
            spellCheck="false"
            maxLength={80}
            enterKeyHint="search"
            aria-invalid={fieldError ? 'true' : 'false'}
            aria-describedby={fieldError ? 'city-search-error' : undefined}
          />
          {query ? (
            <button type="button" className="search-clear" onClick={handleClear} aria-label="Clear search">
              <Icon name="close" size={16} />
            </button>
          ) : null}
        </div>

        <button type="submit" className="search-submit" aria-busy={loading}>
          {loading ? <span className="button-spinner" aria-hidden="true" /> : <Icon name="search" size={18} />}
          {loading ? 'Searching…' : 'Search'}
        </button>
      </form>

      {fieldError ? (
        <p className="field-error" id="city-search-error" role="alert">
          <Icon name="alert" size={14} />
          {fieldError}
        </p>
      ) : null}

      <div className="search-hints">
        <span className="search-hints-label">Try</span>
        {QUICK_CITIES.map((city) => (
          <button key={city} type="button" className="hint-chip" onClick={() => handleQuickCity(city)}>
            {city}
          </button>
        ))}
      </div>

      {matches.length > 0 ? (
        <div className="matches">
          <div className="matches-head">
            <p className="matches-title">
              Matching cities <span className="matches-count">{matches.length}</span>
            </p>
            <button
              type="button"
              className="icon-button"
              onClick={onDismissMatches}
              aria-label="Hide matching cities"
              title="Hide matching cities"
            >
              <Icon name="close" size={16} />
            </button>
          </div>

          <ul className="match-list">
            {matches.map((place) => {
              const key = getPlaceKey(place)
              const isActive = key === activeKey
              return (
                <li key={key}>
                  <button
                    type="button"
                    className="match-button"
                    aria-pressed={isActive}
                    onClick={() => onSelectMatch(place)}
                  >
                    <span className="match-pin">
                      <Icon name="pin" size={16} />
                    </span>
                    <span className="match-copy">
                      <strong>{place.name}</strong>
                      <span>{getPlaceSubtitle(place) || 'Coordinates available'}</span>
                    </span>
                    {isActive ? <span className="match-status">Viewing</span> : <Icon name="arrowRight" size={15} className="match-arrow" />}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </section>
  )
}
