import { motion } from 'framer-motion'
import { Link2, Palette, Smartphone, Gem } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motion'
import FloatingPetals from './decor/FloatingPetals'
import SectionHeading from './ui/SectionHeading'

const icons = [Palette, Gem, Link2, Smartphone]

export default function WhyChooseUs() {
  const { t } = useLanguage()

  return (
    <section className="section-padding relative overflow-hidden bg-ivory/60">
      <FloatingPetals variant="sparse" />
      <div className="container-wesal relative z-10">
        <SectionHeading heading={t.why.heading} />

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {t.why.items.map((item, index) => {
            const Icon = icons[index]
            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className="group relative bg-cream p-7 shadow-[var(--shadow-soft)] transition duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne to-transparent opacity-70" />
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center border border-champagne/40 text-bronze transition group-hover:border-gold group-hover:bg-ivory">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="mb-3 font-display text-xl text-espresso sm:text-2xl">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-espresso-muted">
                  {item.description}
                </p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
