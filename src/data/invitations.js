/**
 * Invitation designs catalog.
 * Images are imported so Vite emits them in the production build.
 */
import img1 from '../assets/images/img1.jpeg'
import img2 from '../assets/images/img2.jpeg'
import img3 from '../assets/images/img3.jpeg'
import img4 from '../assets/images/img4.jpeg'
import img5 from '../assets/images/img5.jpeg'
import img6 from '../assets/images/img6.jpeg'
import img7 from '../assets/images/img7.jpeg'
import img8 from '../assets/images/img8.jpeg'

export const categories = [
  { id: 'all', ar: 'جميع التصميمات', en: 'All Designs' },
  // { id: 'wedding', ar: 'زفاف', en: 'Wedding' },
  // { id: 'engagement', ar: 'خطوبة', en: 'Engagement' },
  // { id: 'classic', ar: 'كلاسيك', en: 'Classic' },
  // { id: 'luxury', ar: 'فاخر', en: 'Luxury' },
]

export const invitations = [
  {
    id: 'mohamed&toka',
    nameAr: 'محمد و تقي',
    nameEn: 'Mohamed & Toka',
    category: ['wedding', 'luxury'],
    descriptionAr: 'تصميم سينمائي بلمسات ذهبية وانسيابية رومانسية.',
    descriptionEn: 'Mohamed & Toka',
    image: img1,
    previewImage: img1, 
  },
  {
    id: 'omar&noor',
    nameAr: ' عمر و نور',
    nameEn: 'Omar & Noor',
    category: ['wedding', 'luxury'],
    descriptionAr: 'أجواء مسائية فاخرة مع تفاصيل نباتية راقية.',
    descriptionEn: 'Omar & Noor',
    image: img2,
    previewImage: img2,
  },
  {
    id: 'Hazem&Amira',
    nameAr: 'حازم و أميرة',
    nameEn: 'Hazem & Amira',
    category: ['wedding', 'classic'],
    descriptionAr: 'كلاسيكية ناعمة بألوان العاج والبرونز الدافئ.',
    descriptionEn: 'Hazem & Amira',
    image: img3,
    previewImage: img3,
  },
  {
    id: 'Sara&Abdullah',
    nameAr: 'سارة و عبد الله',
    nameEn: 'Sara & Abdullah',
    category: ['engagement', 'luxury'],
    descriptionAr: 'دعوة خطوبة فخمة بختم ذهبي وتفاصيل معدنية.',
    descriptionEn: 'A luxurious engagement invite with a golden seal.',
    image: img4,
    previewImage: img4,
  },
  {
    id: 'majed&hia',
    nameAr: 'ماجد و هيا',
    nameEn: 'Majed & Hia',
    category: ['wedding', 'classic'],
    descriptionAr: 'دفء رملي وأزهار ناعمة مستوحاة من الشرق.',
    descriptionEn: 'Sandy warmth and soft florals inspired by the East.',
    image: img5,
    previewImage: img5,
  },
  {
    id: 'omar&layla',
    nameAr: 'عمر و ليلى',
    nameEn: 'Omar & Layla',
    category: ['engagement', 'classic'],
    descriptionAr: 'تصميم هادئ بلمسات لؤلؤية وإطار رفيع.',
    descriptionEn: 'A quiet design with pearlescent touches and a fine frame.',
    image: img6,
    previewImage: img6,
  },
  {
    id: 'Adam&Lyan',
    nameAr: 'ادم و ليان',
    nameEn: 'Adam & Lyan',
    category: ['wedding', 'luxury'],
    descriptionAr: 'إحساس تحريري فاخر كصفحة من مجلة زفاف راقية.',
    descriptionEn: 'An editorial luxury feel, like a fine wedding magazine page.',
    image: img7,
    previewImage: img7,
  },
  {
    id: 'Ahmed&Eman',
    nameAr: 'أحمد و ايمان ',
    nameEn: 'Ahmed & Eman',
    category: ['engagement', 'classic'],
    descriptionAr: 'أحمد و ايمان ',
    descriptionEn: 'Ahmed & Eman',
    image: img8,
    previewImage: img8,
  },
]
