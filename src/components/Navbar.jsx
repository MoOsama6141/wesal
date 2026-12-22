import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, X } from 'lucide-react'
import logo from '../assets/logo/wesal-logo.png'
import { useLanguage } from '../context/LanguageContext'
import { useScrollPosition } from '../hooks/useScrollPosition'
import { getWhatsAppLink, siteConfig } from '../utils/config'

const navKeys = [
  { key: 'home', href: '#home' },
  { key: 'designs', href: '#designs' },
  { key: 'how', href: '#how' },
  { key: 'reviews', href: '#reviews' },
  { key: 'faq', href: '#faq' },
  { key: 'contact', href: '#contact' },
]

export default function Navbar() {
  const { t, lang, toggleLang, isAr } = useLanguage()
  const scrolled = useScrollPosition(50)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const waMessage = isAr
    ? `مرحباً ${siteConfig.brand.nameAr}، أود التحدث عن تصميم دعوة.`
    : `Hello ${siteConfig.brand.nameEn}, I'd like to discuss an invitation design.`

  const closeMenu = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'border-b border-ivory/80 bg-cream/95 shadow-[var(--shadow-soft)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-wesal flex items-center justify-between gap-4 px-5 py-[6px] sm:px-8 md:px-9 lg:px-12">
        <a href="#home" className="relative z-50 flex shrink-0 items-center gap-3" onClick={closeMenu}>
          <img
            src={logo}
            alt={isAr ? 'شعار وصال' : 'WESAL logo'}
            className="h-12 w-auto object-contain sm:h-14"
            width={120}
            height={56}
          />
        </a>

        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navKeys.map((item) => (
            <li key={item.key}>
              <a
                href={item.href}
                className="text-sm font-medium text-espresso/85 transition hover:text-bronze"
              >
                {t.nav[item.key]}
              </a>
            </li>
          ))}
        </ul>

        <div className="relative z-50 flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-sm border border-champagne/50 px-3 py-1.5 text-xs font-semibold tracking-wider text-espresso transition hover:border-gold hover:bg-ivory/70"
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            {lang === 'ar' ? 'EN' : 'AR'}
          </button>

          <a
            href={getWhatsAppLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-sm bg-[#25D366] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#1ebe57] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.nav.whatsapp}</span>
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-espresso lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? (isAr ? 'إغلاق القائمة' : 'Close menu') : isAr ? 'فتح القائمة' : 'Open menu'}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 top-[68px] z-40 bg-cream/98 backdrop-blur-md lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col gap-1 px-6 py-8">
              {navKeys.map((item, i) => (
                <motion.li
                  key={item.key}
                  initial={{ opacity: 0, x: isAr ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block border-b border-ivory py-4 text-lg font-medium text-espresso transition hover:text-bronze"
                  >
                    {t.nav[item.key]}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="px-6">
              <a
                href={getWhatsAppLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#25D366] py-3.5 text-sm font-medium text-white"
              >
                <MessageCircle className="h-5 w-5" />
                {t.nav.whatsapp}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
