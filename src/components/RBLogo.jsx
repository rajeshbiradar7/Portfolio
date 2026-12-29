import { useId } from 'react'
import './RBLogo.css'

export default function RBLogo({ size = 'sm', className = '' }) {
  const uid = useId().replace(/:/g, '')
  const bgId = `rb-bg-${uid}`
  const sheenId = `rb-inner-${uid}`
  const rimId = `rb-rim-${uid}`
  const fgId = `rb-fg-${uid}`

  return (
    <span className={`rb-logo rb-logo-${size} ${className}`} aria-hidden="true">
      <span className="rb-logo-glow" />
      <svg
        className="rb-logo-svg"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={bgId} x1="4" y1="0" x2="60" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#131e36" />
            <stop offset="52%" stopColor="#0b1020" />
            <stop offset="100%" stopColor="#05070e" />
          </linearGradient>

          <radialGradient id={sheenId} cx="24%" cy="14%" r="72%">
            <stop offset="0%" stopColor="rgba(96, 165, 250, 0.24)" />
            <stop offset="58%" stopColor="rgba(99, 102, 241, 0.05)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </radialGradient>

          <linearGradient id={rimId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.92" />
            <stop offset="46%" stopColor="#818cf8" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id={fgId} x1="12" y1="18" x2="52" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="58%" stopColor="#e0efff" />
            <stop offset="100%" stopColor="#67e8f9" />
          </linearGradient>
        </defs>

        <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${bgId})`} />
        <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${sheenId})`} />

        <rect
          x="2.75"
          y="2.75"
          width="58.5"
          height="58.5"
          rx="14.25"
          stroke={`url(#${rimId})`}
          strokeWidth="1.5"
          className="rb-rim"
        />

        <path
          fill={`url(#${fgId})`}
          fillRule="evenodd"
          clipRule="evenodd"
          className="rb-glyph rb-glyph-r"
          d="M12.6 18 H23.2 C27.8 18 30.6 20.6 30.6 25.1 C30.6 28.8 28.6 31.1 25.3 31.8 L31.2 46 H25.8 L20.5 32.3 H17.5 V46 H12.6 V18 Z M17.5 22.2 V28.2 H22.7 C24.8 28.2 25.8 27.1 25.8 25.2 C25.8 23.3 24.8 22.2 22.7 22.2 H17.5 Z"
        />

        <path
          fill={`url(#${fgId})`}
          fillRule="evenodd"
          clipRule="evenodd"
          className="rb-glyph rb-glyph-b"
          d="M34.1 18 H43.8 C47.8 18 50.2 20.2 50.2 24 C50.2 26.6 48.9 28.5 46.7 29.4 C49.6 30.2 51.4 32.5 51.4 36.1 C51.4 41.2 48.2 46 42.5 46 H34.1 V18 Z M39 22.1 V27.9 H43 C44.7 27.9 45.7 26.9 45.7 25 C45.7 23.1 44.7 22.1 43 22.1 H39 Z M39 31.7 V41.8 H43.1 C45.4 41.8 46.7 40.2 46.7 36.8 C46.7 33.4 45.4 31.7 43.1 31.7 H39 Z"
        />
      </svg>

      <span className="rb-logo-sheen" />
    </span>
  )
}
