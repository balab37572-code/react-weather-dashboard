import Icon from './Icon'
import { getPlaceKey, getPlaceSubtitle, isSamePlace } from '../utils/weather'

export default function RecentCities({ cities, selectedPlace, onSelect, onClear }) {
  return (
    <section className="panel recent-panel" aria-labelledby="recent-heading">
      <div className="panel-head recent-head">
        <div>
          <p className="eyebrow">Shortcuts</p>
          <h2 id="recent-heading">Recent cities</h2>
        </div>
        {cities.length > 0 ? (
          <button
            type="button"
            className="icon-button"
            onClick={onClear}
            aria-label="Clear recent cities"
            title="Clear recent cities"
          >
            <Icon name="trash" size={16} />
          </button>
        ) : null}
      </div>

      {cities.length > 0 ? (
        <ul className="recent-list">
          {cities.map((place) => {
            const isActive = isSamePlace(place, selectedPlace)
            const subtitle = getPlaceSubtitle(place)
            return (
              <li key={getPlaceKey(place)}>
                <button
                  type="button"
                  className={`recent-item${isActive ? ' is-active' : ''}`}
                  onClick={() => onSelect(place)}
                  aria-label={`Show weather for ${place.name}${subtitle ? `, ${subtitle}` : ''}`}
                >
                  <span className="recent-icon">
                    <Icon name="pin" size={15} />
                  </span>
                  <span className="recent-copy">
                    <strong>{place.name}</strong>
                    <span>{subtitle || 'Saved location'}</span>
                  </span>
                  <Icon name="arrowRight" size={15} className="recent-arrow" />
                </button>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="recent-empty">
          <Icon name="pin" size={22} />
          <p>No recent cities yet. Your last five searches will appear here.</p>
        </div>
      )}

      <p className="recent-foot">Saved on this device</p>
    </section>
  )
}
