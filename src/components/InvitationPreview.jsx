import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, X } from 'lucide-react'
import { useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { categories } from '../data/invitations'
import { getWhatsAppLink, siteConfig } from '../utils/config'
import Button from './ui/Button'

export default function InvitationPreview({ invitation, onClose }) {
  const { t, isAr, lang } = useLanguage()

  useEffect(() => {
    if (!invitation) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [invitation, onClose])

  const name = invitation
    ? isAr
      ? invitation.nameAr
      : invitation.nameEn
    : ''
  const description = invitation
    ? isAr
      ? invitation.descriptionAr
      : invitation.descriptionEn
    : ''
  const categoryLabels = invitation
    ? invitation.category
        .map((id) => categories.find((c) => c.id === id)?.[lang])
        .filter(Boolean)
        .join(' · ')
    : ''

  const orderMessage = invitation
    ? isAr
      ? `مرحباً ${siteConfig.brand.nameAr}، أود طلب تصميم «${invitation.nameAr}».`
      : `Hello ${siteConfig.brand.nameEn}, I'd like to order the “${invitation.nameEn}” design.`
    : ''

  return (
    <AnimatePresence>
      {invitation ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-title"
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-espresso/55 backdrop-blur-sm"
            onClick={onClose}
            aria-label={t.preview.close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-hidden bg-cream shadow-[var(--shadow-elevated)] md:grid-cols-2"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-[3/4] bg-ivory md:aspect-auto md:min-h-[28rem]">
              <img
                src={invitation.previewImage || invitation.image}
                alt={name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-2 text-[11px] tracking-[0.18em] text-gold uppercase">
                      {t.preview.title}
                    </p>
                    <h3
                      id="preview-title"
                      className="font-display text-3xl text-espresso sm:text-4xl"
                    >
                      {name}
                    </h3>
                    <p className="mt-2 text-xs text-espresso-soft">{categoryLabels}</p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-sm p-2 text-espresso-muted transition hover:bg-ivory hover:text-espresso"
                    aria-label={t.preview.close}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-espresso-muted sm:text-base">
                  {description}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-espresso-soft">
                  {isAr
                    ? siteConfig.order.priceNoteAr
                    : siteConfig.order.priceNoteEn}
                </p>
              </div>

              <div className="mt-8">
                <Button
                  href={getWhatsAppLink(orderMessage)}
                  external
                  className="w-full"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {t.preview.order}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
