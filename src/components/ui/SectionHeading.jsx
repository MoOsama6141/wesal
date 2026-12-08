import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../utils/motion'
import HeartDivider from '../decor/HeartDivider'
import LeafFlourish from '../decor/LeafFlourish'

export default function SectionHeading({
  heading,
  subtitle,
  light = false,
  align = 'center',
  withLeaves = true,
}) {
  const alignClass =
    align === 'start' ? 'text-start items-start' : 'text-center items-center'

  return (
    <motion.div
      className={`mb-12 flex flex-col gap-4 md:mb-16 ${alignClass}`}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
    >
      <HeartDivider light={light} className={align === 'start' ? 'mx-0' : 'mx-auto'} />

      <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        {withLeaves && align === 'center' ? (
          <LeafFlourish
            className={`hidden h-7 w-11 shrink-0 sm:block ${light ? 'text-champagne/70' : 'text-champagne'}`}
          />
        ) : null}
        <h2
          className={`font-display text-3xl leading-tight sm:text-4xl md:text-5xl ${
            light ? 'text-cream' : 'text-espresso'
          }`}
        >
          {heading}
        </h2>
        {withLeaves && align === 'center' ? (
          <LeafFlourish
            className={`hidden h-7 w-11 shrink-0 sm:block ${light ? 'text-champagne/70' : 'text-champagne'}`}
            flip
          />
        ) : null}
      </div>

      {subtitle ? (
        <p
          className={`max-w-2xl text-base leading-relaxed sm:text-lg ${
            light ? 'text-ivory/85' : 'text-espresso-muted'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  )
}
