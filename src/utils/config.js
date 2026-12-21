/**
 * Configurable business details.
 * Replace placeholders with real WESAL contact info when available.
 */
export const siteConfig = {
  brand: {
    nameAr: 'وصال',
    nameEn: 'WESAL',
    taglineAr: 'دعوات زفاف إلكترونية فاخرة',
    taglineEn: 'Premium Digital Wedding Invitations',
  },
  contact: {
    // Replace with your real WhatsApp number (country code, no + or spaces)
    whatsapp: '+966549778051',
    whatsappDisplay: '[رقم الواتساب]',
    email: '[البريد الإلكتروني]',
  },
  social: {
    instagram: 'https://instagram.com/wesal.sa',
    facebook: 'https://facebook.com/',
    tiktok: 'https://tiktok.com/',
  },
  order: {
    // Placeholder — do not invent real prices or payment numbers
    priceNoteAr: 'يُحدد السعر حسب التصميم المختار',
    priceNoteEn: 'Price depends on the selected design',
    paymentInstructionsAr:
      'سيتم مشاركة تعليمات الدفع عبر واتساب بعد تأكيد الطلب. لا تستخدم أرقام دفع غير رسمية.',
    paymentInstructionsEn:
      'Payment instructions will be shared via WhatsApp after order confirmation. Do not use unofficial payment numbers.',
  },
}

export function getWhatsAppLink(message) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encoded}`
}
