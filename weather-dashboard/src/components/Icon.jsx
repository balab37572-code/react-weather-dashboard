const ICONS = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </>
  ),
  close: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  trash: (
    <>
      <path d="M3 6h18" />
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
      <path d="m19 6-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </>
  ),
  humidity: (
    <path d="M12 2.7c3.5 4.2 6 7.1 6 10.3a6 6 0 0 1-12 0c0-3.2 2.5-6.1 6-10.3Z" />
  ),
  wind: (
    <>
      <path d="M3 8h10a3 3 0 1 0-3-3" />
      <path d="M3 12h14a3 3 0 1 1-3 3" />
      <path d="M3 16h7" />
    </>
  ),
  thermometer: (
    <path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z" />
  ),
  rain: (
    <>
      <path d="M7 16v3" />
      <path d="M12 16v4" />
      <path d="M17 16v3" />
      <path d="M17.5 13H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  sunrise: (
    <>
      <path d="M12 3v4" />
      <path d="m5 10 1.5 1.5" />
      <path d="M2 18h20" />
      <path d="m18 10-1.5 1.5" />
      <path d="M8 18a4 4 0 0 1 8 0" />
      <path d="m9 7 3-4 3 4" />
    </>
  ),
  sunset: (
    <>
      <path d="M12 7v4" />
      <path d="m5 10 1.5 1.5" />
      <path d="M2 18h20" />
      <path d="m18 10-1.5 1.5" />
      <path d="M8 18a4 4 0 0 1 8 0" />
      <path d="m9 3 3 4 3-4" />
    </>
  ),
  alert: (
    <>
      <path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m16 8-2.4 5.6L8 16l2.4-5.6Z" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z" />
      <path d="M19 16v4" />
      <path d="M17 18h4" />
    </>
  ),
  droplet: (
    <path d="M12 3.5c3 3.6 5 6 5 8.5a5 5 0 0 1-10 0c0-2.5 2-4.9 5-8.5Z" />
  ),
}

export default function Icon({ name, size = 20, className = '' }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name] || ICONS.sparkles}
    </svg>
  )
}
