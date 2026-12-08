import { Heart } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { getWhatsAppLink, siteConfig } from '../utils/config'
import { fadeUp, viewportOnce } from '../utils/motion'
import CtaWithLeaves from './decor/CtaWithLeaves'
import FloatingPetals from './decor/FloatingPetals'
import HeartDivider from './decor/HeartDivider'

export default function FinalCTA() {
  const { t, isAr } = useLanguage()
  const reduced = usePrefersReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : ['0%', '18%'])

  const message = isAr
    ? `مرحباً ${siteConfig.brand.nameAr}، أود البدء بتصميم دعوتي الإلكترونية.`
    : `Hello ${siteConfig.brand.nameEn}, I'd like to start designing my digital invitation.`

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden bg-ivory py-24 sm:py-28 lg:py-32"
    >
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY }}
        aria-hidden="true"
      >
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80"
          alt=""
          className="h-[120%] w-full object-cover opacity-[0.18]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/90 via-ivory/85 to-cream/95" />
      </motion.div>

      <FloatingPetals variant="soft" />

      <div
        className="pointer-events-none absolute inset-8 border border-champagne/30 sm:inset-12"
        aria-hidden="true"
      />

      <motion.div
        className="container-wesal relative z-10 px-5 text-center sm:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
      >
        <HeartDivider className="mb-6" />
        <h2 className="mx-auto max-w-3xl font-display text-3xl leading-tight text-espresso sm:text-4xl md:text-5xl lg:text-6xl">
          {t.finalCta.heading}
        </h2>
        <HeartDivider className="my-6" />
        <p className="mx-auto max-w-xl text-base leading-relaxed text-espresso-muted sm:text-lg">
          {t.finalCta.description}
        </p>
        <div className="mt-10">
          <CtaWithLeaves>
            <a
              href={getWhatsAppLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-[220px] items-center justify-center gap-2 rounded-full bg-gradient-gold px-8 py-3.5 text-sm font-medium tracking-wide text-cream shadow-[var(--shadow-gold)] transition hover:brightness-110"
            >
              <Heart className="h-4 w-4 fill-current" />
              {t.finalCta.button}
            </a>
          </CtaWithLeaves>
        </div>
      </motion.div>
    </section>
  )
}
