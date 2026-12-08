import { motion } from 'framer-motion'
import {
  CalendarHeart,
  Heart,
  Images,
  MessageCircleHeart,
  Sparkles,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { getWhatsAppLink, siteConfig } from '../utils/config'
import CtaWithLeaves from './decor/CtaWithLeaves'
import FloatingPetals from './decor/FloatingPetals'
import HeartDivider from './decor/HeartDivider'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=85'

const tileIcons = {
  designs: Images,
  how: Sparkles,
  reviews: CalendarHeart,
  contact: MessageCircleHeart,
}

export default function Hero() {
  const { t, isAr } = useLanguage()
  const reduced = usePrefersReducedMotion()

  const waMessage = isAr
    ? `مرحباً ${siteConfig.brand.nameAr}، أود البدء بتصميم دعوتي.`
    : `Hello ${siteConfig.brand.nameEn}, I'd like to start designing my invitation.`

  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden bg-[#FDFBF7] pt-[4.5rem]"
    >
      <div className="grid min-h-[calc(100svh-4.5rem)] lg:grid-cols-2">
        <div className="relative order-1 flex flex-col justify-center px-6 py-12 sm:px-10 md:px-14 lg:px-16 xl:px-20">
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(243,229,208,0.65),transparent_55%)]" />
          </div>
          <FloatingPetals variant="soft" />

          <div className="relative z-10 mx-auto w-full max-w-xl text-center lg:mx-0 lg:max-w-none lg:text-start">
            <motion.p
              className="mb-3 text-xs font-medium tracking-[0.28em] text-gold uppercase sm:text-sm"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              {isAr ? siteConfig.brand.nameAr : siteConfig.brand.nameEn}
            </motion.p>

            <motion.h1
              className="text-espresso"
              initial={reduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="block font-display text-[1.65rem] font-medium tracking-[0.04em] sm:text-3xl md:text-4xl lg:text-[2.65rem]">
                {t.hero.headlineTop}
              </span>
              <span
                className={`mt-1 block text-[2.55rem] leading-[1.15] text-gold sm:text-5xl md:text-6xl lg:text-[4.25rem] ${
                  isAr ? 'font-script-ar italic' : 'font-script-en'
                }`}
              >
                {t.hero.headlineScript}
              </span>
            </motion.h1>

            <HeartDivider className="my-5 lg:justify-start" />

            <motion.p
              className="mx-auto max-w-md font-display text-base leading-relaxed text-espresso-muted sm:text-lg lg:mx-0"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
            >
              {t.hero.description}
            </motion.p>

            <motion.div
              className="mx-auto mt-9 grid max-w-md grid-cols-2 gap-3 sm:max-w-lg sm:grid-cols-4 sm:gap-3.5 lg:mx-0 lg:max-w-none"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
            >
              {t.hero.tiles.map((tile) => {
                const Icon = tileIcons[tile.key] || Sparkles
                return (
                  <a
                    key={tile.key}
                    href={tile.href}
                    className="group flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-champagne/45 bg-white/70 px-2 py-4 shadow-[0_8px_24px_rgba(41,34,29,0.05)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_12px_28px_rgba(169,104,44,0.12)]"
                  >
                    <Icon
                      className="h-6 w-6 text-gold transition group-hover:text-bronze"
                      strokeWidth={1.4}
                    />
                    <span className="text-[11px] font-medium tracking-wide text-espresso sm:text-xs">
                      {tile.label}
                    </span>
                  </a>
                )
              })}
            </motion.div>

            <motion.div
              className="mt-10"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42 }}
            >
              <CtaWithLeaves className="lg:justify-start">
                <a
                  href={getWhatsAppLink(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-[200px] items-center justify-center gap-2 rounded-full bg-[#C28E8E] px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-[0_10px_28px_rgba(194,142,142,0.35)] transition hover:bg-[#b57f7f] hover:shadow-[0_12px_32px_rgba(194,142,142,0.45)]"
                >
                  <Heart className="h-4 w-4 fill-current" />
                  {t.hero.ctaPrimary}
                </a>
              </CtaWithLeaves>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="relative order-2 min-h-[52vh] overflow-hidden lg:min-h-full"
          initial={reduced ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={HERO_IMAGE}
            alt={
              isAr
                ? 'عروسان في لحظة رومانسية'
                : 'Bride and groom in a romantic embrace'
            }
            className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
            width={1200}
            height={1600}
            fetchPriority="high"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-[#FDFBF7]/25"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  )
}
