import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { faqs } from '../data/faq'
import { getWhatsAppLink, siteConfig } from '../utils/config'
import { fadeUp, viewportOnce } from '../utils/motion'
import FloatingPetals from './decor/FloatingPetals'
import SectionHeading from './ui/SectionHeading'

function AccordionItem({ item, open, onToggle, isAr }) {
  const panelId = useId()
  const buttonId = useId()
  const question = isAr ? item.questionAr : item.questionEn
  const answer = isAr ? item.answerAr : item.answerEn

  return (
    <div className="border-b border-ivory">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 py-5 text-start transition hover:text-bronze"
        >
          <span className="font-medium text-espresso sm:text-lg">{question}</span>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-champagne/50 text-bronze">
            {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 pe-12 text-sm leading-relaxed text-espresso-muted sm:text-base">
              {answer}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const { t, isAr } = useLanguage()
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null)

  const waMessage = isAr
    ? `مرحباً ${siteConfig.brand.nameAr}، لدي سؤال بخصوص الدعوات.`
    : `Hello ${siteConfig.brand.nameEn}, I have a question about invitations.`

  return (
    <section id="faq" className="section-padding relative overflow-hidden bg-cream-dark">
      <FloatingPetals variant="corners" />
      <div className="container-wesal relative z-10">
        <SectionHeading heading={t.faq.heading} />

        <motion.div
          className="mx-auto max-w-3xl"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <div className="border border-ivory bg-cream px-5 sm:px-8">
            {faqs.map((item) => (
              <AccordionItem
                key={item.id}
                item={item}
                isAr={isAr}
                open={openId === item.id}
                onToggle={() =>
                  setOpenId((prev) => (prev === item.id ? null : item.id))
                }
              />
            ))}
          </div>

          <p className="mt-10 text-center text-espresso-muted">
            {t.faq.stillHave}{' '}
            <a
              href={getWhatsAppLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-bronze underline-offset-4 transition hover:text-gold hover:underline"
            >
              {t.faq.contactUs}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
