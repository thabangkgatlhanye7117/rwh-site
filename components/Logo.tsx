// PLACEHOLDER logo: a hexagon with "RWH". Swap this one component for your real
// monogram (SVG or PNG) and it updates everywhere (header, loader, footer, favicon is in app/icon.svg).
export default function Logo({ className = '', color = 'currentColor', label = true }: { className?: string; color?: string; label?: boolean }) {
  return (
    <svg viewBox="0 0 120 104" className={className} role="img" aria-label={label ? 'RWH logo' : undefined} aria-hidden={label ? undefined : true}>
      <polygon points="30,4 90,4 118,52 90,100 30,100 2,52" fill="none" stroke={color} strokeWidth="5" strokeLinejoin="round" />
      <text x="60" y="66" textAnchor="middle" fontFamily="'Space Grotesk', sans-serif" fontWeight="700" fontSize="40" letterSpacing="-1" fill={color}>RWH</text>
    </svg>
  )
}
