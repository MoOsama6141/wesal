import { Heart } from 'lucide-react'

export default function HeartDivider({ className = '', light = false }) {
  const line = light
    ? 'from-champagne/70 to-transparent'
    : 'from-champagne to-transparent'
  const heart = light ? 'fill-champagne/80 text-champagne/80' : 'fill-champagne text-champagne'

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-10 bg-gradient-to-l ${line} sm:w-14`} />
      <Heart className={`h-3.5 w-3.5 ${heart}`} />
      <span className={`h-px w-10 bg-gradient-to-r ${line} sm:w-14`} />
    </div>
  )
}
