const SUN_RAYS = (
  <>
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="M4.9 4.9 6.3 6.3" />
    <path d="m17.7 17.7 1.4 1.4" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.3 17.7-1.4 1.4" />
    <path d="m19.1 4.9-1.4 1.4" />
  </>
)

const CLOUD = <path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z" />

const SHAPES = {
  'clear-day': (
    <>
      <circle cx="12" cy="12" r="4.2" />
      {SUN_RAYS}
    </>
  ),
  'clear-night': <path d="M12.5 3.2a6.4 6.4 0 0 0 8.3 8.3 8.6 8.6 0 1 1-8.3-8.3Z" />,
  'partly-day': (
    <>
      <circle cx="8" cy="8" r="2.6" />
      <path d="M8 2.8v1.4" />
      <path d="M2.8 8h1.4" />
      <path d="m4.3 4.3 1 1" />
      <path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z" />
    </>
  ),
  'partly-night': (
    <>
      <path d="M10 3.4a4.3 4.3 0 0 0 5.6 5.6A5.8 5.8 0 1 1 10 3.4Z" />
      <path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z" />
    </>
  ),
  cloudy: (
    <>
      <path d="M14 17.5H8a4 4 0 1 1 3.8-5.2h1a2.6 2.6 0 1 1 1.2 5.2Z" />
      {CLOUD}
    </>
  ),
  fog: (
    <>
      <path d="M4 7h16" />
      <path d="M6 11h12" />
      <path d="M4 15h16" />
      <path d="M8 19h8" />
    </>
  ),
  drizzle: (
    <>
      {CLOUD}
      <path d="M9 21v1.4" />
      <path d="M13 21v1.4" />
      <path d="M17 21v1.4" />
    </>
  ),
  rain: (
    <>
      {CLOUD}
      <path d="M8 20.5v2" />
      <path d="M12 20.5v2.5" />
      <path d="M16 20.5v2" />
    </>
  ),
  snow: (
    <>
      {CLOUD}
      <path d="M9 21v.01" />
      <path d="M13 22v.01" />
      <path d="M17 21v.01" />
    </>
  ),
  thunder: (
    <>
      {CLOUD}
      <path d="m13 16.5-2.6 3.6h2.6l-1.3 3.2" />
    </>
  ),
}

export default function WeatherIcon({ name = 'cloudy', size = 64, className = '' }) {
  return (
    <svg
      className={`weather-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {SHAPES[name] || SHAPES.cloudy}
    </svg>
  )
}
