import { hoddyPath, logoViewBox, tradePath } from '../assets/logo-paths.js'

export default function LogoMark({ className = '' }) {
  return (
    <svg
      className={`logo-mark ${className}`}
      viewBox={logoViewBox}
      aria-hidden="true"
      focusable="false"
    >
      <path className="logo-a" d={hoddyPath} />
      <path className="logo-b" d={tradePath} />
    </svg>
  )
}
