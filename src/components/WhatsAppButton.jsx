import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { getWhatsAppLink, siteConfig } from '../utils/config'

export default function WhatsAppButton() {
  const { isAr } = useLanguage()
  const message = isAr
    ? `مرحباً ${siteConfig.brand.nameAr}، أود الاستفسار عن دعواتكم الإلكترونية.`
    : `Hello ${siteConfig.brand.nameEn}, I'd like to inquire about your digital invitations.`

  return (
    <motion.a
      href={getWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isAr ? 'تواصل عبر واتساب' : 'Contact via WhatsApp'}
      className="fixed bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[var(--shadow-elevated)] transition hover:bg-[#1ebe57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] end-5 md:bottom-8 md:end-8 md:h-16 md:w-16"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle className="h-7 w-7" strokeWidth={1.75} />
    </motion.a>
  )
}
