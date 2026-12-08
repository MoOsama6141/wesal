import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { categories, invitations } from '../data/invitations'
import { getWhatsAppLink, siteConfig } from '../utils/config'
import { staggerContainer, viewportOnce } from '../utils/motion'
import FloatingPetals from './decor/FloatingPetals'
import InvitationCard from './InvitationCard'
import InvitationPreview from './InvitationPreview'
import SectionHeading from './ui/SectionHeading'

export default function InvitationGallery() {
  const { t, lang, isAr } = useLanguage()
  const [activeCategory, setActiveCategory] = useState('all')
  const [preview, setPreview] = useState(null)

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return invitations
    return invitations.filter((item) => item.category.includes(activeCategory))
  }, [activeCategory])

  const handleOrder = (invitation) => {
    const message = isAr
      ? `مرحباً ${siteConfig.brand.nameAr}، أود طلب تصميم «${invitation.nameAr}».`
      : `Hello ${siteConfig.brand.nameEn}, I'd like to order the “${invitation.nameEn}” design.`
    window.open(getWhatsAppLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="designs" className="section-padding relative overflow-hidden bg-cream-dark">
      <FloatingPetals variant="sparse" />
      <div className="container-wesal relative z-10">
        <SectionHeading heading={t.gallery.heading} subtitle={t.gallery.subtitle} />

        <LayoutGroup>
          <div
            className="mb-10 flex flex-wrap justify-center gap-2 sm:gap-3"
            role="tablist"
            aria-label={t.gallery.heading}
          >
            {categories.map((cat) => {
              const active = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-sm px-4 py-2 text-sm transition ${
                    active
                      ? 'text-cream'
                      : 'border border-transparent text-espresso-muted hover:text-bronze'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="gallery-tab"
                      className="absolute inset-0 rounded-sm bg-gradient-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{cat[lang]}</span>
                </button>
              )
            })}
          </div>

          <motion.div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((invitation) => (
                <motion.div
                  key={invitation.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                >
                  <InvitationCard
                    invitation={invitation}
                    onPreview={setPreview}
                    onOrder={handleOrder}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {filtered.length === 0 ? (
          <p className="mt-10 text-center text-espresso-muted">{t.gallery.empty}</p>
        ) : null}
      </div>

      <InvitationPreview invitation={preview} onClose={() => setPreview(null)} />
    </section>
  )
}
