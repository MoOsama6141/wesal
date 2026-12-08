export default function LeafFlourish({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 64 40"
      className={className}
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path
        d="M4 28c10-2 18-10 22-20 2 12 10 20 24 22-14 2-22 6-28 14C16 36 10 32 4 28Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M26 10c2 8 8 14 18 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.55"
      />
    </svg>
  )
}
