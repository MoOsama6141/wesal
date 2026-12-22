import { motion } from 'framer-motion'
import { Eye, ShoppingBag } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { categories } from '../data/invitations'
import { fadeUp } from '../utils/motion'

export default function InvitationCard({ invitation, onPreview, onOrder }) {
  const { t, isAr, lang } = useLanguage()
  const name = isAr ? invitation.nameAr : invitation.nameEn
  const description = isAr ? invitation.descriptionAr : invitation.descriptionEn
  const categoryLabels = invitation.category
    .map((id) => categories.find((c) => c.id === id)?.[lang])
    .filter(Boolean)
    .join(isAr ? ' · ' : ' · ')

  return (
    <motion.article
      layout
      variants={fadeUp}
      className="group relative flex flex-col overflow-hidden bg-cream"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-ivory">
        <img
          src={invitation.image}
          alt={name}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
          loading="lazy"
          width={600}
          height={800}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/10 to-transparent opacity-80 transition group-hover:opacity-90" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="mb-1 text-[11px] tracking-[0.18em] text-champagne-light uppercase">
            {categoryLabels}
          </p>
          <h3 className="font-display text-2xl text-cream">{name}</h3>
        </div>
        <div className="pointer-events-none absolute inset-3 border border-champagne/20 opacity-0 transition duration-500 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col border border-t-0 border-ivory bg-cream px-5 py-5">
        <p className="mb-5 flex-1 text-sm leading-relaxed text-espresso-muted">
          {description}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            // onClick={() => window.open(invitation.url, '_blank')}
            onClick={() => onPreview(invitation)}
            className="inline-flex flex-1 items-center justify-center gap-2 border border-champagne/60 px-3 py-2.5 text-xs font-medium tracking-wide text-espresso transition hover:border-gold hover:bg-ivory"
          >
            <Eye className="h-3.5 w-3.5" />
            {t.gallery.preview}
          </button>
          <button
            type="button"
            onClick={() => onOrder(invitation)}
            className="inline-flex flex-1 items-center justify-center gap-2 bg-gradient-gold px-3 py-2.5 text-xs font-medium tracking-wide text-cream transition hover:brightness-110"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {t.gallery.order}
          </button>
        </div>
      </div>
    </motion.article>
  )
}
