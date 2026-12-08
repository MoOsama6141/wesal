import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { testimonials } from '../data/testimonials'
import { fadeUp, viewportOnce } from '../utils/motion'
import FloatingPetals from './decor/FloatingPetals'
import SectionHeading from './ui/SectionHeading'

export default function Testimonials() {
  const { t, isAr } = useLanguage()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(id)
  }, [])

  const go = (dir) => {
    setIndex((prev) => {
      const next = prev + dir
      if (next < 0) return testimonials.length - 1
      if (next >= testimonials.length) return 0
      return next
    })
  }

  const item = testimonials[index]
  const name = isAr ? item.nameAr : item.nameEn
  const text = isAr ? item.textAr : item.textEn

  return (
    <section id="reviews" className="section-padding relative overflow-hidden bg-cream">
      <FloatingPetals variant="soft" />
      <div className="container-wesal relative z-10">
        <SectionHeading heading={t.testimonials.heading} />

        <motion.div
          className="relative mx-auto max-w-4xl"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <p className="mb-6 text-center text-xs tracking-wide text-espresso-soft">
            {t.testimonials.sampleNote}
          </p>

          <div className="relative overflow-hidden border border-ivory bg-cream-dark/40 p-6 shadow-[var(--shadow-soft)] sm:p-10 md:p-12">
            <AnimatePresence mode="wait">
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: isAr ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isAr ? 30 : -30 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
                  <img
                    src={item.image}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                    width={480}
                    height={600}
                  />
                  {item.isSample ? (
                    <span className="absolute start-3 top-3 rounded-sm bg-espresso/70 px-2.5 py-1 text-[10px] tracking-wide text-cream">
                      {t.testimonials.sampleBadge}
                    </span>
                  ) : null}
                </div>

                <div>
                  <div className="mb-4 flex gap-1" aria-label={`${item.rating} stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-champagne text-champagne"
                      />
                    ))}
                  </div>
                  <blockquote className="font-display text-xl leading-relaxed text-espresso sm:text-2xl">
                    “{text}”
                  </blockquote>
                  <p className="mt-6 text-sm font-medium tracking-wide text-gold">
                    — {name}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2">
                {testimonials.map((tm, i) => (
                  <button
                    key={tm.id}
                    type="button"
                    aria-label={`Go to review ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-2 w-2 rounded-full transition ${
                      i === index ? 'bg-bronze' : 'bg-champagne/40'
                    }`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(isAr ? 1 : -1)}
                  className="inline-flex h-10 w-10 items-center justify-center border border-champagne/50 text-espresso transition hover:border-gold hover:bg-ivory"
                  aria-label={isAr ? 'السابق' : 'Previous'}
                >
                  {isAr ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => go(isAr ? -1 : 1)}
                  className="inline-flex h-10 w-10 items-center justify-center border border-champagne/50 text-espresso transition hover:border-gold hover:bg-ivory"
                  aria-label={isAr ? 'التالي' : 'Next'}
                >
                  {isAr ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
