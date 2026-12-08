import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function Petal({ className, delay = 0, duration = 12, reduced }) {
  const base =
    'pointer-events-none absolute rounded-[40%_60%_55%_45%] bg-gradient-to-br from-[#e8b4b8]/65 to-[#c28e8e]/35'

  if (reduced) {
    return <span className={`${base} ${className}`} aria-hidden="true" />
  }

  return (
    <motion.span
      className={`${base} ${className}`}
      aria-hidden="true"
      animate={{
        y: [0, -18, 8, 0],
        x: [0, 10, -6, 0],
        rotate: [0, 25, -15, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    />
  )
}

const presets = {
  soft: [
    { className: 'start-[6%] top-[14%] h-5 w-3.5 rotate-12', delay: 0, duration: 11 },
    { className: 'start-[16%] top-[48%] h-4 w-3 -rotate-6', delay: 1.2, duration: 13 },
    { className: 'end-[10%] top-[22%] h-6 w-4 rotate-45', delay: 0.6, duration: 14 },
    { className: 'end-[18%] bottom-[18%] h-3.5 w-2.5 rotate-[-20deg]', delay: 2, duration: 12 },
    { className: 'start-[28%] bottom-[12%] h-5 w-3.5 rotate-8', delay: 1.5, duration: 15 },
    { className: 'end-[6%] top-[62%] h-4 w-3 rotate-30', delay: 0.3, duration: 10 },
  ],
  sparse: [
    { className: 'start-[8%] top-[20%] h-4 w-3 rotate-12', delay: 0.4, duration: 12 },
    { className: 'end-[12%] top-[30%] h-5 w-3.5 rotate-[-18deg]', delay: 1.1, duration: 14 },
    { className: 'start-[20%] bottom-[22%] h-3.5 w-2.5 rotate-25', delay: 1.8, duration: 11 },
    { className: 'end-[22%] bottom-[28%] h-4 w-3 rotate-8', delay: 0.7, duration: 13 },
  ],
  corners: [
    { className: 'start-[4%] top-[10%] h-5 w-3.5 rotate-12', delay: 0, duration: 12 },
    { className: 'end-[5%] top-[16%] h-4 w-3 rotate-[-22deg]', delay: 0.9, duration: 13 },
    { className: 'start-[7%] bottom-[14%] h-4 w-3 rotate-18', delay: 1.4, duration: 11 },
    { className: 'end-[8%] bottom-[12%] h-5 w-3.5 rotate-[-10deg]', delay: 2.1, duration: 14 },
  ],
}

export default function FloatingPetals({ variant = 'soft', className = '' }) {
  const reduced = usePrefersReducedMotion()
  const petals = presets[variant] || presets.soft

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.map((petal, i) => (
        <Petal key={i} {...petal} reduced={reduced} />
      ))}
    </div>
  )
}
