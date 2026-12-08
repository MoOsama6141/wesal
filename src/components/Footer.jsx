import logo from '../assets/logo/wesal-logo.jpeg'
import { useLanguage } from '../context/LanguageContext'
import { getWhatsAppLink, siteConfig } from '../utils/config'
import HeartDivider from './decor/HeartDivider'
import LeafFlourish from './decor/LeafFlourish'

const links = [
  { key: 'home', href: '#home' },
  { key: 'designs', href: '#designs' },
  { key: 'how', href: '#how' },
  { key: 'reviews', href: '#reviews' },
  { key: 'faq', href: '#faq' },
  { key: 'contact', href: '#contact' },
]

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1z" />
    </svg>
  )
}

function TikTokIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.18 8.18 0 0 0 4.76 1.51V6.8a4.84 4.84 0 0 1-1-.11z" />
    </svg>
  )
}

export default function Footer() {
  const { t, isAr } = useLanguage()
  const year = new Date().getFullYear()

  const waMessage = isAr
    ? `مرحباً ${siteConfig.brand.nameAr}`
    : `Hello ${siteConfig.brand.nameEn}`

  return (
    <footer className="relative overflow-hidden bg-espresso text-cream">
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
        <LeafFlourish className="absolute start-8 top-10 h-10 w-16 text-champagne" />
        <LeafFlourish className="absolute end-10 bottom-16 h-10 w-16 text-champagne" flip />
      </div>

      <div className="container-wesal relative z-10 grid gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-16">
        <div className="lg:col-span-1">
          <a href="#home" className="inline-block rounded-sm bg-cream/95 p-2">
            <img
              src={logo}
              alt={isAr ? 'شعار وصال' : 'WESAL logo'}
              className="h-14 w-auto object-contain"
              width={120}
              height={56}
            />
          </a>
          <HeartDivider light className="my-4 justify-start" />
          <p className="text-sm leading-relaxed text-ivory/75">
            {t.footer.description}
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg text-champagne">{t.footer.links}</h3>
          <ul className="space-y-2.5">
            {links.map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  className="text-sm text-ivory/70 transition hover:text-champagne"
                >
                  {t.nav[link.key]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg text-champagne">{t.footer.contact}</h3>
          <ul className="space-y-2.5 text-sm text-ivory/70">
            <li>
              <a
                href={getWhatsAppLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-champagne"
              >
                WhatsApp: {siteConfig.contact.whatsappDisplay}
              </a>
            </li>
            <li>{siteConfig.contact.email}</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg text-champagne">{t.footer.social}</h3>
          <div className="flex gap-3">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center border border-champagne/30 text-champagne transition hover:border-champagne hover:bg-bronze"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex h-10 w-10 items-center justify-center border border-champagne/30 text-champagne transition hover:border-champagne hover:bg-bronze"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="inline-flex h-10 w-10 items-center justify-center border border-champagne/30 text-champagne transition hover:border-champagne hover:bg-bronze"
            >
              <TikTokIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 px-5 py-5 text-center text-xs text-ivory/50 sm:px-8">
        <HeartDivider light className="mb-4 opacity-70" />
        © {year} {isAr ? siteConfig.brand.nameAr : siteConfig.brand.nameEn}.{' '}
        {t.footer.rights}
      </div>
    </footer>
  )
}
