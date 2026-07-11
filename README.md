# BA Hospitality — Premium Hotel Website

A luxury hospitality website for **BA Hospitality** featuring **Hotel Himalayan**, Dehradun. Built with Next.js 16, Tailwind CSS 4, Framer Motion 3D animations, and a premium dark-gold design system.

![BA Hospitality](public/images/ba-logo.svg)

## Live Features

- **6 Pages**: Home, About, Hotel Himalayan, Gallery, Founders, Contact
- **3D Interactive Cards**: Tilt, glare, and spring-physics hover effects
- **Colorful Design System**: Gold, Blue, Green, Purple, Orange accent themes
- **Google Maps Integration**: Embedded map with "Get Directions" on Contact & Hotel pages
- **WhatsApp Booking**: Booking modal redirects to WhatsApp with pre-filled message
- **WhatsApp Contact Form**: Contact form sends message via WhatsApp
- **Responsive Design**: Fully mobile, tablet, and desktop optimized
- **Smooth Animations**: Scroll-reveal, parallax, stagger, and spring animations
- **Gallery with Lightbox**: Category-filtered image gallery with keyboard navigation

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16.1 (App Router) | React framework with SSG |
| **React** | 19.0 | UI library |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 4.x | Utility-first styling |
| **Framer Motion** | 12.x | 3D animations & transitions |
| **Lucide React** | 0.525 | Icon library |
| **Bun** | Runtime | Fast package manager & runtime |

## Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Homepage (13 sections)
│   ├── layout.tsx                # Root layout (Navbar + Footer)
│   ├── globals.css               # Design system (colors, fonts, utilities)
│   ├── not-found.tsx             # 404 page
│   ├── about/page.tsx            # About page
│   ├── hotel/page.tsx            # Hotel Himalayan page
│   ├── gallery/page.tsx          # Photo gallery page
│   ├── founders/page.tsx         # Founders team page
│   ├── contact/page.tsx          # Contact page with map
│   └── api/route.ts              # Health check API
│
├── components/ba/
│   ├── Navbar.tsx                # Fixed glass navbar with mobile drawer
│   ├── Footer.tsx                # 4-column footer
│   ├── HeroSection.tsx           # Full-screen hero with 3D cards & particles
│   ├── AboutSection.tsx          # Brand story (preview/full variants)
│   ├── ContactSection.tsx        # Contact cards + WhatsApp form + map
│   ├── GallerySection.tsx        # Category filter + lightbox
│   ├── FoundersSection.tsx       # Founder profiles
│   ├── InstagramSection.tsx      # Instagram feed grid
│   ├── BookingModal.tsx          # WhatsApp booking modal
│   ├── WhatsAppButton.tsx        # Floating WhatsApp FAB
│   ├── Card3D.tsx                # Reusable 3D tilt card with glare
│   │
│   ├── common/                   # Shared reusable components
│   │   ├── SectionHeading.tsx    # Section title/subtitle/overline
│   │   ├── PageHero.tsx          # Interior page hero with parallax
│   │   ├── PrimaryButton.tsx     # Gold gradient button
│   │   ├── SecondaryButton.tsx   # Outlined gold button
│   │   ├── FounderCard.tsx       # Full founder profile card
│   │   ├── ContactCard.tsx       # Icon + label + value card
│   │   └── GoogleMap.tsx         # Embedded Google Map + directions
│   │
│   └── home/                     # Homepage-specific sections
│       ├── HotelPreview.tsx      # Hotel showcase + colorful facilities
│       ├── RestaurantPreview.tsx # Restaurant features + menu cards
│       ├── PricingSection.tsx    # 3D room cards with photos & prices
│       ├── MenuHighlightsSection.tsx  # 3D food cards with prices
│       ├── SpecialOffersSection.tsx   # 3D offer cards with discounts
│       └── ReviewsPreview.tsx    # Guest review cards
│
├── data/                         # Centralized content data
│   ├── site-data.ts              # All brand, hotel, menu, founder data
│   └── gallery-data.ts           # Gallery image data
│
└── public/
    └── images/                   # Logo & static assets
        ├── ba-logo.svg           # Main brand logo
        ├── ba-logo.png           # PNG version
        └── ba-logo.jpg           # JPG version
```

## Design System

| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#0F0F0F` | Main background |
| `--gold` | `#D4AF37` | Primary accent (headings, CTAs) |
| `--text-primary` | `#FFFFFF` | Headings text |
| `--text-secondary` | `#C8C8C8` | Body text |
| Font Headings | Playfair Display (serif) | Luxury feel |
| Font Body | Inter (sans-serif) | Clean readability |

## Getting Started

### Prerequisites

- **Node.js** 18.17+ or **Bun** latest
- **npm** or **bun** package manager
- **Git** for version control

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/ba-hospitality.git
cd ba-hospitality

# 2. Install dependencies
npm install
# OR if using bun:
bun install

# 3. Start development server
npm run dev
# OR:
bun run dev
```

The site will be available at **http://localhost:3000**

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start
# OR with bun:
bun run start
```

## Customization

### Updating Content

All website content is centralized in `src/data/site-data.ts`:

- **Brand info**: `brandData` (name, phone, email, address, social links)
- **Navigation**: `navLinks`
- **Brand story**: `storyContent` (vision, mission, core values)
- **Hotel data**: `hotelData` (rooms, restaurant, bar, facilities)
- **Menu items**: `signatureDishesData`
- **Founders**: `foundersData`
- **Reviews**: `reviewsData`
- **Offers**: `specialOffersData`
- **Instagram**: `instagramPosts`
- **Gallery**: `gallery-data.ts`

### Updating the Map

Edit `brandData.mapEmbedUrl` and `brandData.mapDirectionsUrl` in `src/data/site-data.ts`:

```typescript
mapEmbedUrl: "https://www.google.com/maps?q=YOUR_BUSINESS_NAME+City&output=embed",
mapDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=YOUR_DESTINATION&travelmode=driving",
```

### Updating WhatsApp Number

Change `brandData.whatsappNumber` in `src/data/site-data.ts` (country code + number, no + or spaces).

### Adding Images

1. Add images to `public/images/`
2. Reference them in `src/data/site-data.ts` or `src/data/gallery-data.ts`
3. External images (Unsplash) work out of the box

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Your site is live!

### Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import repository
4. Build command: `npm run build`
5. Publish directory: `.next`
6. Deploy

### Custom Server (Node/Bun)

```bash
npm run build
npm run start    # Runs on port 3000
```

For production, use a process manager like **PM2**:

```bash
npm install -g pm2
pm2 start npm --name "ba-hospitality" -- start
pm2 save
pm2 startup
```

## Pages Overview

| Page | Route | Description |
|---|---|---|
| Home | `/` | 13 sections: Hero, About, Hotel, Rooms & Pricing, Restaurant, Signature Dishes, Special Offers, Reviews, Gallery, Founders, Instagram, Book CTA, Contact |
| About | `/about` | Brand story, vision, mission, 8 core values |
| Hotel Himalayan | `/hotel` | Full hotel page: 13 sections including rooms, restaurant, bar, facilities, gallery, map |
| Gallery | `/gallery` | Filterable photo gallery (Hotel, Restaurant, Food, Ambience, Events) |
| Founders | `/founders` | Team profiles: Ayush Panwar, Bikesh Sir, Riya Rawat |
| Contact | `/contact` | Contact info, WhatsApp form, Google Maps, social links |

## Key Features Detail

### 3D Card Effects
- Custom `useTilt3D` hook with spring physics (stiffness: 180, damping: 22)
- Dynamic glare overlay that follows mouse position
- `Card3D` reusable component with configurable tilt degrees and glow colors
- Applied to: info cards, room cards, dish cards, offer cards, review cards

### Colorful Accent System
- **Gold** (#D4AF37) — Ratings, premium elements, CTAs
- **Blue** (#3B82F6) — Service, availability, continental items
- **Green** (#10B981) — Contact, nature, starters
- **Purple** (#A855F7) — Location, luxury suites
- **Orange** (#F97316) — North Indian cuisine, warmth
- **Pink** (#F43F5E) — Special celebrations

### WhatsApp Integration
- Booking modal collects: Name, Phone, Guests, Date, Time
- Contact form collects: Name, Phone, Message
- Both redirect to WhatsApp with pre-filled message
- No backend required — works with any WhatsApp number

## License

This project is proprietary to BA Hospitality. All rights reserved.

---

**Built with passion by BA Hospitality Team**