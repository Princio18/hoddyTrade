const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const SearchIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M20 20l-4.2-4.2" />
  </svg>
)

export const UserIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c1.2-3.6 4.2-5.5 8-5.5s6.8 1.9 8 5.5" />
  </svg>
)

export const BagIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M5 8h14l-1 12H6L5 8z" />
    <path d="M9 8V6.5A3 3 0 0112 3.5a3 3 0 013 3V8" />
  </svg>
)

export const ChevronLeft = (p) => (
  <svg {...base} {...p}>
    <path d="M14.5 5.5L8 12l6.5 6.5" />
  </svg>
)

export const ChevronRight = (p) => (
  <svg {...base} {...p}>
    <path d="M9.5 5.5L16 12l-6.5 6.5" />
  </svg>
)

export const ArrowRight = (p) => (
  <svg {...base} strokeWidth={1.5} {...p}>
    <path d="M4 12h16" />
    <path d="M14 6l6 6-6 6" />
  </svg>
)

export const Instagram = (p) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="0.6" fill="currentColor" />
  </svg>
)

export const Facebook = (p) => (
  <svg {...base} {...p}>
    <path d="M14.5 21v-8h2.7l.5-3.2h-3.2V7.9c0-.9.4-1.7 1.8-1.7h1.5V3.4S16.1 3 14.9 3C12.4 3 11 4.5 11 7.2v2.6H8.3V13H11v8" />
  </svg>
)

export const XIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M4.5 4.5l15 15" />
    <path d="M19.5 4.5l-15 15" />
  </svg>
)

export const Youtube = (p) => (
  <svg {...base} {...p}>
    <rect x="2.8" y="5.5" width="18.4" height="13" rx="4" />
    <path d="M10 9.5v5l4.5-2.5-4.5-2.5z" fill="currentColor" />
  </svg>
)
