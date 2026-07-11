"use client";

import { useRef, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  Music,
  Wine,
  Sparkles,
  CalendarDays,
  Clock,
  ArrowRight,
  GlassWater,
  Beer,
  Martini,
  Cherry,
  Citrus,
  Grape,
  Wheat,
  Leaf,
  Star,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import { barData, brandData } from "@/data/site-data";

/* ===== SPARKLE PARTICLES ===== */
const sparkles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 2,
  delay: Math.random() * 4,
  duration: Math.random() * 3 + 4,
  drift: Math.random() * 25 + 10,
  color: ["#D4AF37", "#E8C84A", "#c9a227", "#B8962E", "#f5d77a", "#d4b63a"][i % 6],
}));

/* ===== FLOATING ORBS ===== */
const floatingOrbs = [
  { size: 240, color: "#D4AF37", opacity: 0.06, duration: 20, delay: 0, x: "-8%", y: "12%" },
  { size: 170, color: "#E8C84A", opacity: 0.04, duration: 16, delay: 3, x: "72%", y: "22%" },
  { size: 280, color: "#c9a227", opacity: 0.03, duration: 22, delay: 6, x: "55%", y: "58%" },
  { size: 140, color: "#B8962E", opacity: 0.04, duration: 18, delay: 2, x: "12%", y: "68%" },
];

/* ===== ANIMATION VARIANTS ===== */
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 50, scale: 0.96, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeUpLight = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ===== DRINK COLORS ===== */
const drinkCardColors = [
  { accent: "#D4AF37", glow: "rgba(212,175,55,0.15)", bg: "rgba(212,175,55,0.06)", border: "rgba(212,175,55,0.3)" },
  { accent: "#E8C84A", glow: "rgba(232,200,74,0.15)", bg: "rgba(232,200,74,0.06)", border: "rgba(232,200,74,0.3)" },
  { accent: "#c9a227", glow: "rgba(201,162,39,0.15)", bg: "rgba(201,162,39,0.06)", border: "rgba(201,162,39,0.3)" },
  { accent: "#B8962E", glow: "rgba(184,150,46,0.15)", bg: "rgba(184,150,46,0.06)", border: "rgba(184,150,46,0.3)" },
];

/* ===== OFFER ICONS ===== */
const offerIconMap: Record<string, React.ElementType> = {
  "Happy Hours": Clock,
  "Weekend DJ Nights": Music,
  "Ladies' Night": Sparkles,
  "Live Acoustic": CalendarDays,
};

/* ===== OFFER COLORS ===== */
const offerColors = [
  { accent: "#D4AF37", bg: "rgba(212,175,55,0.06)", border: "rgba(212,175,55,0.25)" },
  { accent: "#E8C84A", bg: "rgba(232,200,74,0.06)", border: "rgba(232,200,74,0.25)" },
  { accent: "#c9a227", bg: "rgba(201,162,39,0.06)", border: "rgba(201,162,39,0.25)" },
  { accent: "#B8962E", bg: "rgba(184,150,46,0.06)", border: "rgba(184,150,46,0.25)" },
];

/* ===== DRINK MENU CATEGORIES ===== */
const drinkCategories = [
  { name: "Whisky", icon: GlassWater, description: "Premium single malts, blended whiskies, and aged reserves from Scotland, Ireland, and India. Our curated collection includes iconic labels and hidden gems, perfect for the discerning palate.", color: "#D4AF37" },
  { name: "Vodka", icon: Martini, description: "Crystal-clear spirits from the world's finest distilleries, available neat, on the rocks, or as the foundation for our expertly crafted cocktails that delight every sense.", color: "#E8C84A" },
  { name: "Rum", icon: Cherry, description: "From aged dark rums with rich caramel notes to light and refreshing white rums, our selection spans the Caribbean, Latin America, and beyond for every mood.", color: "#c9a227" },
  { name: "Gin", icon: Citrus, description: "Botanical-forward gins ranging from classic London Dry to contemporary craft expressions, each offering a unique tapestry of juniper, citrus, and herbal aromas.", color: "#B8962E" },
  { name: "Beer", icon: Beer, description: "A carefully curated selection of craft beers, imported lagers, and local brews on tap. From hoppy IPAs to smooth stouts, there is a pour for every preference.", color: "#f5d77a" },
  { name: "Wine", icon: Grape, description: "Reds, whites, rosés, and sparkling wines sourced from renowned vineyards across the globe. Our sommelier can guide you to the perfect pairing for any occasion.", color: "#d4b63a" },
  { name: "Non-Alcoholic", icon: Leaf, description: "A vibrant collection of zero-proof delights including fresh mocktails, cold-pressed juices, artisanal sodas, and premium non-alcoholic spirits for mindful sipping.", color: "#e0c44f" },
];

/* ===== GALLERY IMAGES ===== */
const barGalleryImages = [
  "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80",
  "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80",
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80",
  "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=600&q=80",
  "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&q=80",
  "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=600&q=80",
];

/* ===== TILT CARD COMPONENT ===== */
function TiltCard({
  children,
  className = "",
  glowColor = "rgba(212,175,55,0.08)",
  tiltAmount = 8,
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  tiltAmount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConfig = { stiffness: 150, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [0, 1], [tiltAmount, -tiltAmount]), springConfig);
  const rotateY = useSpring(useTransform(x, [0, 1], [-tiltAmount, tiltAmount]), springConfig);
  const glareX = useSpring(useTransform(x, [0, 1], [0, 100]), { stiffness: 200, damping: 25 });
  const glareY = useSpring(useTransform(y, [0, 1], [0, 100]), { stiffness: 200, damping: 25 });
  const glareOpacity = useSpring(0, { stiffness: 200, damping: 25 });

  const handleMouseEnter = () => glareOpacity.set(1);
  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
    glareOpacity.set(0);
  };
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <motion.div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`relative ${className}`}
    >
      {children}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
        style={{ opacity: glareOpacity }}
      >
        <motion.div
          className="absolute w-40 h-40 rounded-full"
          style={{
            left: glareX,
            top: glareY,
            x: "-50%",
            y: "-50%",
            background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/* ===== SECTION HEADING ===== */
function SectionHeading({
  label,
  title,
  description,
  inView,
}: {
  label: string;
  title: string;
  description?: string;
  inView: boolean;
}) {
  return (
    <div className="text-center mb-16">
      <motion.span
        initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] border border-gold/20 text-gold bg-gold/5 mb-6"
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="text-3xl sm:text-4xl md:text-5xl font-serif-display font-bold text-text-primary mb-4"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-text-secondary font-sans-body text-lg max-w-2xl mx-auto leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

/* ================================================================ */
/*                       MAIN BAR PAGE                               */
/* ================================================================ */
export default function BarPage() {
  /* Refs */
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const signatureRef = useRef<HTMLElement>(null);
  const offersRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const happyHoursRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  /* Hero parallax */
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(heroScroll, [0, 1], [1, 1.15]);
  const contentOpacity = useTransform(heroScroll, [0, 0.5], [1, 0]);
  const contentY = useTransform(heroScroll, [0, 0.5], [0, -80]);

  /* InView hooks */
  const aboutInView = useInView(aboutRef, { once: true, margin: "-80px" });
  const signatureInView = useInView(signatureRef, { once: true, margin: "-80px" });
  const offersInView = useInView(offersRef, { once: true, margin: "-80px" });
  const menuInView = useInView(menuRef, { once: true, margin: "-80px" });
  const galleryInView = useInView(galleryRef, { once: true, margin: "-80px" });
  const happyHoursInView = useInView(happyHoursRef, { once: true, margin: "-80px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  const openBooking = useCallback(() => {
    window.dispatchEvent(new Event("open-booking-modal"));
  }, []);

  return (
    <main className="bg-dark-bg min-h-screen overflow-x-hidden">
      <Navbar />

      {/* ============================================================ */}
      {/* 1. HERO BANNER                                                */}
      {/* ============================================================ */}
      <section ref={heroRef} className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Parallax BG */}
        <motion.div
          className="absolute inset-0 w-full h-full"
          style={{ y: bgY, scale: bgScale }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1920&q=80')" }}
          />
        </motion.div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/80 via-dark-bg/60 to-dark-bg" />

        {/* Sparkle Particles */}
        {sparkles.map((s) => (
          <motion.div
            key={s.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              backgroundColor: s.color,
            }}
            animate={{
              y: [0, -s.drift, 0],
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              type: "tween",
              duration: s.duration,
              delay: s.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Content */}
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="relative z-10 text-center px-4 section-max"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-gold/20 mb-8"
            >
              <Wine className="w-4 h-4 text-gold" />
              <span className="text-gold font-sans-body text-sm font-medium">Premium Bar & Lounge</span>
            </motion.div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif-display font-bold mb-6">
              <span className="inline-block text-gold-gradient transition-all duration-1000">
                {barData.tagline}
              </span>
            </h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-text-secondary font-sans-body text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              {barData.name} — Crafted cocktails, premium spirits, and an ambience that elevates every evening into an unforgettable experience.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button
                onClick={openBooking}
                className="group px-8 py-3.5 rounded-full bg-gold-gradient text-dark-bg font-semibold font-sans-body text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-gold/25 transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                Reserve a Table
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <Link
                href={brandData.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full border border-gold/30 text-gold font-semibold font-sans-body text-sm uppercase tracking-wider hover:bg-gold/10 transition-all duration-300 hover:scale-105"
              >
                Call the Bar
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-bg to-transparent" />
      </section>

      {/* ============================================================ */}
      {/* 2. ABOUT THE BAR                                              */}
      {/* ============================================================ */}
      <section ref={aboutRef} className="relative section-padding overflow-hidden">
        {/* Floating Orbs */}
        {floatingOrbs.map((orb, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
              backgroundColor: orb.color,
              opacity: orb.opacity,
              filter: "blur(60px)",
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              type: "tween",
              duration: orb.duration,
              delay: orb.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        <div className="section-max relative z-10">
          <SectionHeading
            label="Our Bar"
            title="About The Bar"
            inView={aboutInView}
          />

          {/* Decorative Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={aboutInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex items-center justify-center gap-3 mb-12"
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/40" />
            <Wine className="w-5 h-5 text-gold" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/40" />
          </motion.div>

          {/* About Content */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left — Image */}
            <motion.div
              initial={{ opacity: 0, x: -50, filter: "blur(8px)" }}
              animate={aboutInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden gold-border-glow">
                <img
                  src="https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&q=80"
                  alt="The Bar at Hotel Himalayan"
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/70 via-transparent to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-4 md:right-8 glass-card gold-glow rounded-2xl p-4 border border-gold/20">
                <p className="text-gold font-serif-display text-2xl font-bold">12+</p>
                <p className="text-text-muted font-sans-body text-xs uppercase tracking-wider">Years of Excellence</p>
              </div>
            </motion.div>

            {/* Right — Text */}
            <motion.div
              initial={{ opacity: 0, x: 50, filter: "blur(8px)" }}
              animate={aboutInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-2xl md:text-3xl font-serif-display font-bold text-text-primary mb-6">
                A Sophisticated Haven for <span className="text-gold-gradient">Spirit Enthusiasts</span>
              </h3>
              <p className="text-text-secondary font-sans-body text-base leading-relaxed mb-6">
                {barData.description}
              </p>
              <p className="text-text-secondary font-sans-body text-base leading-relaxed mb-6">
                Step into an atmosphere defined by ambient lighting that casts a warm, golden glow across handcrafted wooden surfaces and polished stone accents. Our bar has been meticulously designed to evoke a sense of refined relaxation — a place where the outside world fades away and every moment is savoured. The gentle hum of conversation blends with curated background music, creating a soundscape that is both energising and soothing, perfectly suited for intimate evenings or lively gatherings with friends and colleagues.
              </p>
              <p className="text-text-secondary font-sans-body text-base leading-relaxed mb-8">
                Our expert mixologists are the heart and soul of the bar, each one a passionate artisan who approaches drink-making as a form of creative expression. Using only the finest premium spirits, freshly squeezed juices, house-made syrups, and hand-selected garnishes, they craft each cocktail with precision and flair. Whether you prefer a timeless classic like an Old Fashioned or want to explore our signature creations infused with local Himalayan herbs and saffron, our team ensures that every sip is a journey of flavour. The bar also boasts an impressive collection of single malt whiskies, aged rums, artisan gins, and curated wines from around the world, making it a destination for connoisseurs and casual drinkers alike.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-3">
                {["Premium Spirits", "Craft Cocktails", "Ambient Lighting", "Expert Mixologists", "Live Music"].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider border border-gold/20 text-gold bg-gold/5 font-sans-body"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. SIGNATURE DRINKS                                           */}
      {/* ============================================================ */}
      <section ref={signatureRef} className="relative section-padding dark-secondary-bg overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />

        <div className="section-max relative z-10">
          <SectionHeading
            label="Signature Collection"
            title="Signature Drinks"
            description="Handcrafted by our expert mixologists, each drink is a masterpiece of flavour, artistry, and presentation — designed to delight your palate and elevate your evening."
            inView={signatureInView}
          />

          {/* Drinks Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={signatureInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {barData.signatureDrinks.map((drink, index) => {
              const color = drinkCardColors[index % drinkCardColors.length];
              const isCocktail = drink.type === "Cocktail";
              const badgeColor = isCocktail
                ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";

              return (
                <motion.div key={drink.name} variants={fadeUp}>
                  <TiltCard glowColor={color.glow}>
                    <div
                      className="rounded-2xl overflow-hidden glass-card gold-glow group cursor-pointer hover:scale-[1.02] transition-transform duration-500"
                      style={{ borderColor: color.border }}
                    >
                      {/* Image */}
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={drink.image}
                          alt={drink.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-dark-bg/30 to-transparent" />

                        {/* Type Badge */}
                        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${badgeColor}`}>
                          {drink.type}
                        </div>

                        {/* Price */}
                        <div className="absolute bottom-3 left-3">
                          <span className="text-gold font-serif-display text-xl font-bold">{drink.price}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <h3 className="text-lg font-serif-display font-bold text-text-primary mb-2 group-hover:text-gold transition-colors duration-300">
                          {drink.name}
                        </h3>
                        <p className="text-text-secondary font-sans-body text-sm leading-relaxed">
                          {drink.description}. Every element is carefully balanced to create a harmonious flavour profile that lingers long after the last sip, making it a perennial favourite among our guests.
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. WEEKLY OFFERS                                              */}
      {/* ============================================================ */}
      <section ref={offersRef} className="relative section-padding overflow-hidden">
        {/* Floating Orbs */}
        {floatingOrbs.slice(0, 2).map((orb, i) => (
          <motion.div
            key={`offers-orb-${i}`}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
              backgroundColor: orb.color,
              opacity: orb.opacity,
              filter: "blur(60px)",
            }}
            animate={{
              y: [0, -25, 0],
              x: [0, 10, 0],
              scale: [1, 1.08, 1],
            }}
            transition={{
              type: "tween",
              duration: orb.duration,
              delay: orb.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        <div className="section-max relative z-10">
          <SectionHeading
            label="Special Offers"
            title="Weekly Offers"
            description="From discounted happy hours to themed party nights, there is always something exciting happening at our bar. Discover our weekly specials and make the most of your visit."
            inView={offersInView}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={offersInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {barData.offers.map((offer, index) => {
              const color = offerColors[index % offerColors.length];
              const Icon = offerIconMap[offer.title] || Sparkles;

              return (
                <motion.div key={offer.title} variants={fadeUp}>
                  <TiltCard glowColor={`${color.accent}22`}>
                    <div
                      className="rounded-2xl p-6 glass-card text-center hover:scale-105 transition-transform duration-300 h-full flex flex-col"
                      style={{ borderColor: `${color.accent}25`, boxShadow: `0 0 25px ${color.accent}10` }}
                    >
                      {/* Icon */}
                      <div
                        className="w-14 h-14 rounded-xl mx-auto mb-5 flex items-center justify-center"
                        style={{ backgroundColor: `${color.accent}15` }}
                      >
                        <Icon className="w-7 h-7" style={{ color: color.accent }} />
                      </div>

                      <h3 className="text-lg font-serif-display font-bold text-text-primary mb-2">
                        {offer.title}
                      </h3>
                      <p className="text-text-muted font-sans-body text-sm mb-3">
                        {offer.description}
                      </p>
                      <p className="text-gold font-sans-body text-sm font-semibold mt-auto">
                        {offer.highlight}
                      </p>

                      {/* Decorative line */}
                      <div
                        className="mt-4 h-px w-12 mx-auto rounded-full"
                        style={{ backgroundColor: `${color.accent}30` }}
                      />
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Additional paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={offersInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-text-secondary font-sans-body text-base leading-relaxed text-center max-w-3xl mx-auto mt-12"
          >
            Our weekly offers are designed to bring something new and exciting to every visit. Whether you are looking to unwind after a long day at work with our happy hour discounts, dance the night away at our weekend DJ sessions, enjoy a complimentary welcome drink on Ladies&apos; Night, or simply relax to the soulful tunes of our live acoustic performers on Sunday evenings, there is a perfect evening waiting for you. Each event is thoughtfully curated to create memorable experiences, and our bar team goes the extra mile to ensure every guest feels special. Follow us on social media for surprise pop-up events, seasonal cocktail launches, and exclusive member-only offers that you will not want to miss.
          </motion.p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. COCKTAIL & MOCKTAIL MENU                                   */}
      {/* ============================================================ */}
      <section ref={menuRef} className="relative section-padding dark-secondary-bg overflow-hidden">
        {/* Ambient glow blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gold/3 blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gold/2 blur-[120px] pointer-events-none" />

        <div className="section-max relative z-10">
          <SectionHeading
            label="Our Menu"
            title="Cocktail & Mocktail Menu"
            description="Explore our extensive collection of premium spirits, handcrafted cocktails, refreshing mocktails, and curated beverages. There is something for every taste and every mood at our bar."
            inView={menuInView}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={menuInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {drinkCategories.map((cat, index) => {
              const Icon = cat.icon;
              return (
                <motion.div key={cat.name} variants={fadeUp}>
                  <TiltCard glowColor={`${cat.color}18`}>
                    <div
                      className="rounded-2xl p-6 glass-card gold-glow group cursor-pointer hover:scale-[1.03] transition-transform duration-300 h-full flex flex-col"
                      style={{ borderColor: `${cat.color}25` }}
                    >
                      {/* Icon */}
                      <div
                        className="w-14 h-14 rounded-xl mb-5 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${cat.color}15` }}
                      >
                        <Icon className="w-7 h-7 transition-colors duration-300" style={{ color: cat.color }} />
                      </div>

                      <h3 className="text-lg font-serif-display font-bold text-text-primary mb-3 group-hover:text-gold transition-colors duration-300">
                        {cat.name}
                      </h3>
                      <p className="text-text-secondary font-sans-body text-sm leading-relaxed flex-grow">
                        {cat.description}
                      </p>

                      {/* Decorative bottom accent */}
                      <div className="mt-5 flex items-center gap-2">
                        <div
                          className="h-px flex-grow rounded-full"
                          style={{ backgroundColor: `${cat.color}20` }}
                        />
                        <Star className="w-3 h-3" style={{ color: `${cat.color}60` }} />
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Extended description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={menuInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="text-text-secondary font-sans-body text-base leading-relaxed text-center max-w-3xl mx-auto mt-12"
          >
            Our beverage menu is a carefully curated journey through the world of fine drinks. We take immense pride in sourcing the highest quality spirits from renowned distilleries and vineyards across the globe. Our whisky selection features prized single malts from the Scottish Highlands, smooth Irish blends, and award-winning Indian expressions. The vodka and gin collections showcase both classic favourites and innovative craft brands that push the boundaries of flavour. For rum enthusiasts, we offer everything from aged Caribbean treasures to contemporary spiced varieties. Our beer programme includes locally brewed craft options alongside international imports, while our wine list has been thoughtfully assembled by our sommelier to complement both our food menu and standalone sipping experiences. And for those who prefer non-alcoholic alternatives, our mocktail menu is anything but an afterthought — each drink is crafted with the same creativity and attention to detail as our cocktails, using fresh fruits, herbs, and premium mixers.
          </motion.p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. BAR GALLERY                                               */}
      {/* ============================================================ */}
      <section ref={galleryRef} className="relative section-padding overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-gold/3 blur-[140px] pointer-events-none" />

        <div className="section-max relative z-10">
          <SectionHeading
            label="Gallery"
            title="Bar Gallery"
            description="A visual journey through the ambience, craft, and energy that define our bar. From expertly poured cocktails to the warm glow of our lounge, every frame captures the spirit of The Bar at Hotel Himalayan."
            inView={galleryInView}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={galleryInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {barGalleryImages.map((img, index) => (
              <motion.div key={index} variants={fadeUp}>
                <div className="relative rounded-2xl overflow-hidden gold-border-glow group cursor-pointer">
                  <img
                    src={img}
                    alt={`Bar gallery image ${index + 1}`}
                    className="w-full h-64 md:h-72 lg:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <p className="text-gold font-serif-display font-semibold text-sm">The Bar Experience</p>
                    <p className="text-text-muted font-sans-body text-xs mt-1">Hotel Himalayan, Dehradun</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={galleryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-text-secondary font-sans-body text-base leading-relaxed text-center max-w-3xl mx-auto mt-12"
          >
            Every image in our gallery tells a story of craftsmanship, ambience, and the art of mixology. From the rich amber hues of a perfectly poured Old Fashioned catching the light, to the vibrant colours of our signature cocktails garnished with fresh herbs and edible flowers, each photograph is a window into the experience that awaits you. Our bar interior has been designed with meticulous attention to detail — think warm wooden accents, softly glowing pendant lights, plush seating that invites you to linger, and a beautifully appointed bar counter where our mixologists perform their craft. Whether captured during a bustling weekend DJ night or a quiet weekday evening, these images reflect the versatility and charm of our bar. We invite you to experience it all in person and create your own memorable moments at The Bar at Hotel Himalayan.
          </motion.p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. HAPPY HOURS                                               */}
      {/* ============================================================ */}
      <section ref={happyHoursRef} className="relative section-padding dark-secondary-bg overflow-hidden">
        {/* Ambient glow blobs */}
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/4 blur-[130px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-gold/3 blur-[110px] pointer-events-none" />

        <div className="section-max relative z-10">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              label="Daily Special"
              title="Happy Hours"
              description="The perfect reason to end your day on a high note. Join us for our beloved Happy Hours and enjoy premium drinks at unbeatable prices."
              inView={happyHoursInView}
            />

            {/* Decorative Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={happyHoursInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="flex items-center justify-center gap-3 mb-12"
            >
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold/40" />
              <Clock className="w-5 h-5 text-gold" />
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold/40" />
            </motion.div>

            {/* Happy Hours Card */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97, filter: "blur(8px)" }}
              animate={happyHoursInView ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="rounded-2xl glass-card gold-glow gold-border-glow p-8 md:p-12 text-center relative overflow-hidden">
                {/* Background shimmer */}
                <div className="absolute inset-0 shimmer-effect rounded-2xl pointer-events-none" />

                <div className="relative z-10">
                  {/* Time badge */}
                  <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gold/10 border border-gold/30 mb-8">
                    <Clock className="w-5 h-5 text-gold" />
                    <span className="text-gold font-serif-display text-xl md:text-2xl font-bold">5:00 PM – 7:00 PM</span>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-serif-display font-bold text-text-primary mb-4">
                    Weekday <span className="text-gold-gradient">Happy Hours</span>
                  </h3>

                  <p className="text-text-secondary font-sans-body text-lg leading-relaxed max-w-2xl mx-auto mb-6">
                    Every Monday through Friday, from 5:00 PM to 7:00 PM, our bar transforms into the ultimate after-work destination. Enjoy flat 30% off on a curated selection of premium cocktails, mocktails, and spirits. It is the perfect opportunity to sample our signature creations — from the saffron-infused Golden Hour to the refreshing Himalayan Bliss — at an exceptional value. Bring your colleagues, catch up with friends, or simply unwind solo with a perfectly crafted drink and our warm, inviting ambience.
                  </p>

                  <p className="text-text-secondary font-sans-body text-base leading-relaxed max-w-2xl mx-auto mb-8">
                    Our Happy Hours are more than just discounted drinks — they are a daily ritual that our guests look forward to. The atmosphere during these hours is electric yet relaxed, filled with the gentle clink of glasses, warm laughter, and the aromatic allure of freshly mixed cocktails. Our bartenders often use this time to experiment with new recipes and seasonal specials, giving you a first taste of upcoming menu additions. Whether you are a regular or a first-time visitor, our Happy Hours welcome you with open arms and a perfectly poured drink.
                  </p>

                  {/* Stats */}
                  <div className="flex flex-wrap justify-center gap-8 mt-8">
                    {[
                      { value: "30%", label: "Off on Select Drinks" },
                      { value: "5 Days", label: "Every Weekday" },
                      { value: "2 Hours", label: "Of Unwind Time" },
                    ].map((stat) => (
                      <div key={stat.label} className="text-center">
                        <p className="text-gold font-serif-display text-3xl md:text-4xl font-bold text-glow-gold">{stat.value}</p>
                        <p className="text-text-muted font-sans-body text-xs uppercase tracking-wider mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. RESERVATION CTA                                           */}
      {/* ============================================================ */}
      <section ref={ctaRef} className="relative section-padding overflow-hidden">
        {/* Floating Orbs */}
        {floatingOrbs.slice(0, 3).map((orb, i) => (
          <motion.div
            key={`cta-orb-${i}`}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: orb.size * 0.8,
              height: orb.size * 0.8,
              left: `${20 + i * 30}%`,
              top: `${10 + i * 25}%`,
              backgroundColor: orb.color,
              opacity: orb.opacity * 1.5,
              filter: "blur(70px)",
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 12, 0],
              scale: [1, 1.12, 1],
            }}
            transition={{
              type: "tween",
              duration: orb.duration,
              delay: orb.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        <div className="section-max relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.96, filter: "blur(8px)" }}
            animate={ctaInView ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto text-center"
          >
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={ctaInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-8"
            >
              <Wine className="w-8 h-8 text-gold" />
            </motion.div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-display font-bold text-text-primary mb-6">
              Reserve Your <span className="text-gold-gradient">Evening</span>
            </h2>

            <p className="text-text-secondary font-sans-body text-lg leading-relaxed mb-6">
              Whether you are planning an intimate date night, a celebratory evening with friends, a corporate get-together, or simply looking for a refined spot to enjoy an expertly crafted cocktail after a long day, The Bar at Hotel Himalayan is ready to welcome you. Our team takes pride in creating an atmosphere that is both sophisticated and welcoming, ensuring that every guest feels like a valued regular from the very first visit. From the moment you walk through our doors to the last sip of your drink, every detail is designed to make your experience exceptional and memorable.
            </p>

            <p className="text-text-secondary font-sans-body text-lg leading-relaxed mb-10">
              We recommend making a reservation, especially on weekends and during special events, to guarantee your preferred seating. Our bar is open seven days a week, and our friendly staff is always happy to help you choose the perfect drink, suggest food pairings from our restaurant menu, or arrange a personalised celebration for special occasions. Do not just take our word for it — come and experience the magic of The Bar at Hotel Himalayan for yourself. Your perfect evening awaits, and we cannot wait to pour it for you.
            </p>

            {/* Business Hours */}
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass-card border border-gold/20 mb-10">
              <Clock className="w-5 h-5 text-gold" />
              <span className="text-text-secondary font-sans-body text-sm">Open Daily:</span>
              <span className="text-gold font-sans-body text-sm font-semibold">{brandData.businessHours.bar}</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={openBooking}
                className="group px-10 py-4 rounded-full bg-gold-gradient text-dark-bg font-bold font-sans-body text-base uppercase tracking-wider hover:shadow-xl hover:shadow-gold/30 transition-all duration-300 hover:scale-105 flex items-center gap-3"
              >
                Book a Table Now
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <Link
                href={brandData.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 rounded-full border border-gold/30 text-gold font-semibold font-sans-body text-sm uppercase tracking-wider hover:bg-gold/10 transition-all duration-300 hover:scale-105"
              >
                WhatsApp Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}