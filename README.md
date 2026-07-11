# BA Hospitality — Premium Hotel & Restaurant Website

A luxury hospitality website for **BA Hospitality** featuring Hotel Himalayan, built with Next.js 16, Tailwind CSS 4, and Framer Motion. Includes 3D card effects, colorful animations, WhatsApp booking, and a premium dark-gold aesthetic.

**Live Demo:** [Deploy on Vercel](https://vercel.com/new) to see it live.

---

## ✨ Features

- **3D Tilt Cards** — Interactive cards with perspective-based tilt, glare, and glow effects
- **Colorful Animations** — Per-section color themes (Gold, Blue, Purple, Green, Orange, Red, Cyan, Pink)
- **WhatsApp Booking** — Booking modal redirects to WhatsApp with pre-filled message
- **Fully Responsive** — Mobile-first design, works on all screen sizes
- **Static Export** — All pages pre-rendered as static content for blazing-fast loading
- **SEO Optimized** — Meta tags, Open Graph, semantic HTML
- **Dark Premium Theme** — Glass-morphism cards, gold gradients, ambient glow effects
- **Smooth Scroll Navigation** — Animated sections with scroll-triggered reveals

---

## 📸 Screenshots

| Hero Section | Pricing Cards | Menu Highlights |
|---|---|---|
| 3D animated hero with info cards | Room cards with prices & amenities | Dish cards with prices & badges |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.17 or later
- **npm** 9+ (or yarn / pnpm)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ba-hospitality.git
cd ba-hospitality

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel (Recommended)

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/ba-hospitality)

### Option 2: Manual Deploy via GitHub

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: BA Hospitality website"
   git remote add origin https://github.com/YOUR_USERNAME/ba-hospitality.git
   git branch -M main
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub
   - Click **"Add New Project"**
   - Select your `ba-hospitality` repository
   - Click **"Deploy"** — Vercel auto-detects Next.js, no config needed

3. **That's it!** Your site will be live at `ba-hospitality.vercel.app` (or your custom domain).

### Option 3: Vercel CLI

```bash
npm i -g vercel
vercel
# Follow the prompts — it auto-detects Next.js
```

---

## 🌍 Deploy to Netlify

```bash
# Build the site
npm run build

# Deploy the .next output
npx netlify-cli deploy --prod --dir=.next
```

Or connect your GitHub repo directly from Netlify's dashboard.

---

## 📁 Project Structure

```
ba-hospitality/
├── public/
│   ├── images/                # Logo & brand assets
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout (Navbar + Footer)
│   │   ├── page.tsx           # Homepage (13 sections)
│   │   ├── not-found.tsx      # Custom 404 page
│   │   ├── about/page.tsx     # About page
│   │   ├── contact/page.tsx   # Contact page
│   │   ├── founders/page.tsx  # Founders page
│   │   ├── gallery/page.tsx   # Gallery page
│   │   ├── hotel/page.tsx     # Hotel detail page
│   │   └── globals.css        # Global styles & CSS variables
│   ├── components/
│   │   └── ba/
│   │       ├── Navbar.tsx              # Navigation bar
│   │       ├── Footer.tsx              # Footer
│   │       ├── HeroSection.tsx         # Animated hero with 3D cards
│   │       ├── AboutSection.tsx        # About preview
│   │       ├── ContactSection.tsx      # Contact info + form + map
│   │       ├── FoundersSection.tsx     # Founders preview
│   │       ├── GallerySection.tsx      # Gallery preview
│   │       ├── InstagramSection.tsx    # Instagram feed
│   │       ├── BookingModal.tsx        # WhatsApp booking modal
│   │       ├── WhatsAppButton.tsx      # Floating WhatsApp button
│   │       ├── Card3D.tsx              # Reusable 3D tilt card
│   │       ├── common/
│   │       │   ├── SectionHeading.tsx  # Reusable section header
│   │       │   ├── ContactCard.tsx     # Contact info card
│   │       │   ├── PageHero.tsx        # Inner page hero banner
│   │       │   └── GoogleMap.tsx       # Google Maps embed
│   │       └── home/
│   │           ├── HotelPreview.tsx        # Hotel facilities (3D cards)
│   │           ├── RestaurantPreview.tsx   # Restaurant features
│   │           ├── PricingSection.tsx      # Room pricing cards
│   │           ├── MenuHighlightsSection.tsx # Menu dishes
│   │           ├── SpecialOffersSection.tsx # Offers & promos
│   │           └── ReviewsPreview.tsx      # Guest reviews
│   └── data/
│       ├── site-data.ts         # All site content (brand, hotel, menu, etc.)
│       └── gallery-data.ts      # Gallery image data
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── package.json
└── README.md
```

---

## 🎨 Customization

### Change Brand Content

Edit `src/data/site-data.ts` to update:
- Hotel name, description, amenities
- Room types, prices, photos
- Restaurant menu items and prices
- Special offers and promo codes
- Contact information (phone, email, address)
- Social media links
- WhatsApp number for booking
- Google Maps embed URL

### Change Colors

Edit CSS variables in `src/app/globals.css`:
```css
:root {
  --gold: #D4AF37;          /* Primary accent */
  --dark-bg: #0a0a0a;       /* Background */
  --text-primary: #f5f5f5;  /* Primary text */
  /* ... more variables */
}
```

### Change Images

Replace files in `public/images/` or update Unsplash URLs in `site-data.ts`.

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org) | React framework with App Router |
| [Tailwind CSS 4](https://tailwindcss.com) | Utility-first CSS |
| [Framer Motion 12](https://www.framer.com/motion/) | Animations & 3D effects |
| [Lucide React](https://lucide.dev) | Icons |
| [TypeScript 5](https://www.typescriptlang.org) | Type safety |

---

## 📄 Pages

| Route | Description |
|---|---|
| `/` | Homepage with 13 animated sections |
| `/hotel` | Full hotel detail page (rooms, restaurant, bar, offers) |
| `/about` | About BA Hospitality story |
| `/gallery` | Photo gallery |
| `/founders` | Meet the founders |
| `/contact` | Contact info, form, Google Maps |

---

## 📝 License

This project is proprietary to BA Hospitality. All rights reserved.