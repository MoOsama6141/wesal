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
    descriptionAr: 'دعوة وردية ناعمة بقوس ذهبي وورود وستائر حريرية.',
    descriptionEn: 'A soft blush invitation with a gold arch, roses, and silk drapes.',
    url: 'https://mohamed-toka-wedding.vercel.app/',
    image: img1,
    previewImage: img1, 
  },
  {
    id: 'omar&noor',
    nameAr: 'عمر و نور',
    nameEn: 'Omar & Noor',
    category: ['wedding', 'luxury'],
    descriptionAr: 'دعوة زرقاء هادئة بورود بيضاء وفانوس وإضاءة دافئة.',
    descriptionEn: 'A calm blue invitation with white roses, a lantern, and warm light.',
    url: 'https://omar-noor-wedding.vercel.app/',
    image: img2,
    previewImage: img2,
  },
  {
    id: 'Hazem&Amira',
    nameAr: 'حازم و أميرة',
    nameEn: 'Hazem & Amira',
    category: ['wedding', 'classic'],
    descriptionAr: 'دعوة فاخرة بطاوسين عنابي وعاجي تحت قوس رخامي.',
    descriptionEn: 'A luxurious invitation with burgundy and ivory peacocks beneath a marble arch.',
    url: 'https://hazemamirawedding.vercel.app/',
    image: img3,
    previewImage: img3,
  },
  {
    id: 'Sara&Abdullah',
    nameAr: 'سارة و عبد الله',
    nameEn: 'Sara & Abdullah',
    category: ['engagement', 'luxury'],
    descriptionAr: 'دعوة كلاسيكية بإطار ذهبي منقوش وحرفين متداخلين.',
    descriptionEn: 'A classic invitation with an ornate gold frame and an intertwined monogram.',
    url: 'https://abdullahsarawedding-kohl.vercel.app/',
    image: img4,
    previewImage: img4,
  },
  {
    id: 'majed&hia',
    nameAr: 'ماجد و هيا',
    nameEn: 'Majed & Hia',
    category: ['wedding', 'classic'],
    descriptionAr: 'دعوة خضراء هادئة بزنابق بيضاء وقوس ذهبي وثريا.',
    descriptionEn: 'A quiet sage invitation with white lilies, a gold arch, and a chandelier.',
    url: 'https://majedhiawedding.vercel.app/',
    image: img5,
    previewImage: img5,
  },
  {
    id: 'omar&layla',
    nameAr: 'عمر و ليلى',
    nameEn: 'Omar & Layla',
    category: ['engagement', 'classic'],
    descriptionAr: 'دعوة بنية دافئة بآية قرآنية وإطار ذهبي ودرج مضاء بالشموع.',
    descriptionEn: 'A warm brown invitation with a Quranic verse, a gold frame, and candlelit steps.',
    url: 'https://omarlailawedding-wjss.vercel.app/',
    image: img6,
    previewImage: img6,
  },
  {
    id: 'Adam&Lyan',
    nameAr: 'ادم و ليان',
    nameEn: 'Adam & Lyan',
    category: ['wedding', 'luxury'],
    descriptionAr: 'دعوة خضراء داكنة بزهور بيضاء وأغصان زيتون وشموع.',
    descriptionEn: 'A deep green invitation with white flowers, olive branches, and candles.',
    url: 'https://adam-layan-wedding-silk.vercel.app/',
    image: img7,
    previewImage: img7,
  },
  {
    id: 'Ahmed&Eman',
    nameAr: 'أحمد و ايمان ',
    nameEn: 'Ahmed & Eman',
    category: ['engagement', 'classic'],
    descriptionAr: 'دعوة زفاف ملكية فاخرة بتفاصيل ذهبية أنيقة، تحكي قصة حب العروسين   .',
    descriptionEn: 'A luxurious royal wedding invitation with elegant golden details, featuring the couples love story, a gallery of cherished moments, a countdown, and complete wedding venue and event details.',
    url: 'https://ahmedemanwedding.vercel.app/',
    image: img8,
    previewImage: img8,
  },
]
