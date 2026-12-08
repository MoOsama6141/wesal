import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-gradient-gold text-cream shadow-[var(--shadow-gold)] hover:brightness-110',
  secondary:
    'border border-champagne/70 bg-transparent text-espresso hover:border-gold hover:bg-ivory/60',
  ghost:
    'bg-transparent text-bronze hover:text-gold underline-offset-4 hover:underline',
  whatsapp:
    'bg-[#25D366] text-white shadow-md hover:bg-[#1ebe57]',
}

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
  external = false,
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne disabled:opacity-60'

  const classes = `${base} ${variants[variant] || variants.primary} ${className}`

  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...motionProps}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {children}
    </motion.button>
  )
}
