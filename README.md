# WESAL (وصال) — Premium Digital Wedding Invitations

Luxury React landing page for the WESAL brand — digital wedding & engagement invitations.

## Stack

- React + Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React
- React Router

## Getting started

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

```bash
npm run build
npm run preview
```

## Configure business details

Edit placeholders in `src/utils/config.js`:

- WhatsApp number
- Email
- Social links
- Order / payment notes

Do not invent real payment numbers or prices — keep placeholders until you supply them.

## Content

| File | Purpose |
|---|---|
| `src/data/invitations.js` | Gallery designs & images |
| `src/data/testimonials.js` | Sample reviews (marked as sample) |
| `src/data/faq.js` | FAQ items |
| `src/data/translations.js` | AR / EN copy |
| `src/assets/logo/wesal-logo.jpeg` | Official brand logo |

## Language

Arabic is the default language with full RTL support. Use the AR / EN switcher in the navbar.
