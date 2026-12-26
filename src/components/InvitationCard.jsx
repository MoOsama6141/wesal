// import { motion } from 'framer-motion'
// import { Eye, ShoppingBag } from 'lucide-react'
// import { useLanguage } from '../context/LanguageContext'
// import { categories } from '../data/invitations'
// import { fadeUp } from '../utils/motion'

// export default function InvitationCard({ invitation, onPreview, onOrder }) {
//   const { t, isAr, lang } = useLanguage()
//   const name = isAr ? invitation.nameAr : invitation.nameEn
//   const description = isAr ? invitation.descriptionAr : invitation.descriptionEn
//   const categoryLabels = invitation.category
//     .map((id) => categories.find((c) => c.id === id)?.[lang])
//     .filter(Boolean)
//     .join(isAr ? ' · ' : ' · ')

//   return (
//     <motion.article
//       layout
//       variants={fadeUp}
//       className="group relative flex flex-col overflow-hidden bg-cream"
//     >
//       <div className="relative aspect-[3/4] overflow-hidden bg-ivory">
//         <img
//           src={invitation.image}
//           alt={name}
//           className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
//           loading="lazy"
//           width={600}
//           height={800}
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/10 to-transparent opacity-80 transition group-hover:opacity-90" />
//         <div className="absolute inset-x-0 bottom-0 p-5">
//           <p className="mb-1 text-[11px] tracking-[0.18em] text-champagne-light uppercase">
//             {categoryLabels}
//           </p>
//           <h3 className="font-display text-2xl text-cream">{name}</h3>
//         </div>
//         <div className="pointer-events-none absolute inset-3 border border-champagne/20 opacity-0 transition duration-500 group-hover:opacity-100" />
//       </div>

//       <div className="flex flex-1 flex-col border border-t-0 border-ivory bg-cream px-5 py-5">
//         <p className="mb-5 flex-1 text-sm leading-relaxed text-espresso-muted">
//           {description}
//         </p>
//         <div className="flex gap-2">
//           <button
//             type="button"
//             // onClick={() => window.open(invitation.url, '_blank')}
//             onClick={() => onPreview(invitation)}
//             className="inline-flex flex-1 items-center justify-center gap-2 border border-champagne/60 px-3 py-2.5 text-xs font-medium tracking-wide text-espresso transition hover:border-gold hover:bg-ivory"
//           >
//             <Eye className="h-3.5 w-3.5" />
//             {t.gallery.preview}
//           </button>
//           <button
//             type="button"
//             onClick={() => onOrder(invitation)}
//             className="inline-flex flex-1 items-center justify-center gap-2 bg-gradient-gold px-3 py-2.5 text-xs font-medium tracking-wide text-cream transition hover:brightness-110"
//           >
//             <ShoppingBag className="h-3.5 w-3.5" />
//             {t.gallery.order}
//           </button>
//         </div>
//       </div>
//     </motion.article>
//   )
// }



import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Eye, ShoppingBag } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { fadeUp } from '../utils/motion'

export default function InvitationCard({
  invitation,
  onPreview,
  onOrder,
}) {
  const { t, isAr } = useLanguage()

  const videoRef = useRef(null)
  const cardRef = useRef(null)

  const name = isAr ? invitation.nameAr : invitation.nameEn
  const description = isAr
    ? invitation.descriptionAr
    : invitation.descriptionEn

  const startPreview = () => {
    const video = videoRef.current
    if (!video || !video.paused) return
    video.play().catch((error) => {
      if (error.name !== 'AbortError') {
        console.error('Invitation preview playback failed:', error)
      }
    })
  }

  const stopPreview = () => {
    const video = videoRef.current
    if (!video) return
    video.pause()
    video.currentTime = 0
  }

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none)').matches

    if (!invitation.video || !isTouch || !cardRef.current) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const video = videoRef.current
          if (video && video.paused) {
            video.play().catch((error) => {
              if (error.name !== 'AbortError') {
                console.error('Invitation preview playback failed:', error)
              }
            })
          }
        } else {
          stopPreview()
        }
      },
      { threshold: 0.55 }
    )

    observer.observe(cardRef.current)

    return () => {
      observer.disconnect()
      stopPreview()
    }
  }, [invitation.video])

  return (
    <motion.article
      ref={cardRef}
      layout
      variants={fadeUp}
      className="group flex flex-col overflow-hidden border border-ivory bg-cream"
      onMouseEnter={() => {
        if (invitation.video && window.matchMedia('(hover: hover)').matches) {
          startPreview()
        }
      }}
      onMouseLeave={() => {
        if (invitation.video && window.matchMedia('(hover: hover)').matches) {
          stopPreview()
        }
      }}
    >
      <div className="relative flex items-center justify-center overflow-hidden bg-[#eee8df] px-4 py-10">
        <div className="relative w-full max-w-[230px] rounded-[38px] border-[6px] border-[#242424] bg-[#111] p-[5px] shadow-[0_15px_35px_rgba(0,0,0,0.22)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="pointer-events-none absolute left-1/2 top-[10px] z-20 h-[18px] w-[75px] -translate-x-1/2 rounded-full bg-black" />

          <div className="relative aspect-[9/19.5] overflow-hidden rounded-[29px] bg-white">
            {invitation.video ? (
              <video
                ref={videoRef}
                src={invitation.video}
                className="h-full w-full object-cover"
                muted
                loop
                playsInline
                preload="none"
                onError={() => {
                  console.error(`Invitation preview video failed to load: ${name}`)
                }}
              />
            ) : (
              <img
                src={invitation.previewImage || invitation.image}
                alt={name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            )}
            <div className="pointer-events-none absolute inset-0 z-10 rounded-[29px] bg-gradient-to-br from-white/10 via-transparent to-transparent" />
          </div>
        </div>

        <div className="absolute bottom-4 left-0 right-0 z-20 text-center">
          <p className="font-display text-xl text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)]">
            {name}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col border-t border-ivory bg-cream px-5 py-5">
        <p className="mb-5 flex-1 text-sm leading-relaxed text-espresso-muted">
          {description}
        </p>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onPreview(invitation)}
            className="inline-flex flex-1 items-center justify-center gap-2 border border-champagne/60 px-3 py-2.5 text-xs font-medium text-espresso transition hover:border-gold hover:bg-ivory"
          >
            <Eye className="h-3.5 w-3.5" />
            {t.gallery.preview}
          </button>

          <button
            type="button"
            onClick={() => onOrder(invitation)}
            className="inline-flex flex-1 items-center justify-center gap-2 bg-gradient-gold px-3 py-2.5 text-xs font-medium text-cream transition hover:brightness-110"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {t.gallery.order}
          </button>
        </div>
      </div>
    </motion.article>
  )
}
