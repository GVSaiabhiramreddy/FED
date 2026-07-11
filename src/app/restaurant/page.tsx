"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  UtensilsCrossed,
  Leaf,
  ChefHat,
  Clock,
  ArrowRight,
  Sparkles,
  MessageCircle,
  Flame,
  Star,
  Users,
  Lock,
} from "lucide-react";
import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import { brandData, restaurantData } from "@/data/site-data";

/* ===== INVIEW HOOK (React only, NOT from framer-motion) ===== */
function useInViewFromReact<T extends HTMLElement = HTMLDivElement>(
  options: { margin?: string; once?: boolean } = {}
): [React.RefObject<T | null>, boolean] {
  const { margin = "-80px", once = true } = options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin: margin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [margin, once]);

  return [ref, inView];
}

/* ===== ANIMATION VARIANTS ===== */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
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

/* ===== SPARKLE PARTICLES ===== */
const sparkles = Array.from({ length: 18 }, (_, i) => ({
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
  { size: 220, color: "#D4AF37", opacity: 0.06, duration: 20, delay: 0, x: "-8%", y: "12%" },
  { size: 160, color: "#E8C84A", opacity: 0.04, duration: 16, delay: 3, x: "72%", y: "22%" },
  { size: 260, color: "#c9a227", opacity: 0.03, duration: 22, delay: 6, x: "55%", y: "58%" },
  { size: 130, color: "#B8962E", opacity: 0.04, duration: 18, delay: 2, x: "12%", y: "68%" },
];

/* ===== FEATURE ICON MAP ===== */
const featureIconMap: Record<string, React.ElementType> = {
  utensils: UtensilsCrossed,
  leaf: Leaf,
  "chef-hat": ChefHat,
  clock: Clock,
};

/* ===== FEATURE COLORS ===== */
const featureColors = [
  { accent: "#D4AF37", glow: "rgba(212,175,55,0.12)", bg: "rgba(212,175,55,0.06)", border: "rgba(212,175,55,0.25)" },
  { accent: "#E8C84A", glow: "rgba(232,200,74,0.12)", bg: "rgba(232,200,74,0.06)", border: "rgba(232,200,74,0.25)" },
  { accent: "#c9a227", glow: "rgba(201,162,39,0.12)", bg: "rgba(201,162,39,0.06)", border: "rgba(201,162,39,0.25)" },
  { accent: "#B8962E", glow: "rgba(184,150,46,0.12)", bg: "rgba(184,150,46,0.06)", border: "rgba(184,150,46,0.25)" },
];

/* ===== MENU ITEM COLORS ===== */
const menuItemColors = [
  { accent: "#D4AF37", glow: "rgba(212,175,55,0.12)", bg: "rgba(212,175,55,0.05)" },
  { accent: "#E8C84A", glow: "rgba(232,200,74,0.12)", bg: "rgba(232,200,74,0.05)" },
  { accent: "#c9a227", glow: "rgba(201,162,39,0.12)", bg: "rgba(201,162,39,0.05)" },
  { accent: "#B8962E", glow: "rgba(184,150,46,0.12)", bg: "rgba(184,150,46,0.05)" },
  { accent: "#f5d77a", glow: "rgba(245,215,122,0.12)", bg: "rgba(245,215,122,0.05)" },
  { accent: "#d4b63a", glow: "rgba(212,182,58,0.12)", bg: "rgba(212,182,58,0.05)" },
];

/* ===== FOOD GALLERY IMAGES ===== */
const foodGalleryImages = [
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", alt: "Exquisite plated dishes" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80", alt: "Artfully arranged appetizers" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80", alt: "Fresh salad preparations" },
  { src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80", alt: "Chef crafting signature dishes" },
  { src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&q=80", alt: "Delicious plated cuisine" },
  { src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80", alt: "Fine dining presentation" },
];

/* ===== DINING EXPERIENCE CARDS ===== */
const diningCards = [
  {
    icon: Flame,
    title: "Atmosphere",
    description: "Our restaurant features warm, ambient lighting designed to create an intimate and inviting atmosphere. The carefully curated interiors blend contemporary elegance with subtle Himalayan touches, from handcrafted wooden accents to locally inspired artwork that adorns the walls. Whether you are seated near the panoramic windows overlooking the valley or tucked away in a cosy corner, every seat in the house offers a dining environment that is both comfortable and visually captivating, making your meal an experience for all the senses.",
    color: "#D4AF37",
  },
  {
    icon: Users,
    title: "Professional Service",
    description: "At Hotel Himalayan, we believe that exceptional food deserves equally exceptional service. Our team of trained hospitality professionals is dedicated to making every guest feel welcomed, valued, and attended to. From the moment you walk through our doors to the last sip of your beverage, our staff ensures that your dining experience is seamless and memorable. We take pride in anticipating your needs, offering thoughtful recommendations from our menu, and maintaining the highest standards of courtesy and warmth throughout your visit.",
    color: "#E8C84A",
  },
  {
    icon: Lock,
    title: "Private Dining",
    description: "For those special occasions that call for an extra touch of exclusivity, we offer a private dining area that can be reserved for intimate gatherings, business dinners, or celebratory meals. The private dining space is elegantly appointed with its own dedicated service staff, customisable menu options, and a secluded ambience that ensures your event remains personal and undisturbed. Whether you are hosting a corporate lunch for twelve or an anniversary dinner for two, our private dining experience is tailored to exceed your expectations.",
    color: "#c9a227",
  },
];

/* ===== SECTION HEADING COMPONENT ===== */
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
/*                      MAIN RESTAURANT PAGE                         */
/* ================================================================ */
export default function RestaurantPage() {
  /* Refs for InView (React useRef only) */
  const heroRef = useRef<HTMLElement>(null);
  const [aboutRef, aboutInView] = useInViewFromReact<HTMLElement>();
  const [menuRef, menuInView] = useInViewFromReact<HTMLElement>();
  const [chefRef, chefInView] = useInViewFromReact<HTMLElement>();
  const [diningRef, diningInView] = useInViewFromReact<HTMLElement>();
  const [galleryRef, galleryInView] = useInViewFromReact<HTMLElement>();
  const [ctaRef, ctaInView] = useInViewFromReact<HTMLElement>();
  const [whatsappRef, whatsappInView] = useInViewFromReact<HTMLElement>();

  /* Hero parallax (framer-motion for scroll transforms) */
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(heroScroll, [0, 1], [1, 1.15]);
  const contentOpacity = useTransform(heroScroll, [0, 0.5], [1, 0]);
  const contentY = useTransform(heroScroll, [0, 0.5], [0, -80]);

  const openBooking = useCallback(() => {
    window.dispatchEvent(new Event("open-booking-modal"));
  }, []);

  const scrollToMenu = useCallback(() => {
    document.getElementById("menu-section")?.scrollIntoView({ behavior: "smooth" });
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
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')",
            }}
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
              <UtensilsCrossed className="w-4 h-4 text-gold" />
              <span className="text-gold font-sans-body text-sm font-medium">
                {restaurantData.tagline}
              </span>
            </motion.div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif-display font-bold mb-6">
              <span className="inline-block text-gold-gradient transition-all duration-1000">
                The Restaurant at
              </span>
              <br />
              <span className="inline-block text-text-primary transition-all duration-1000">
                Hotel Himalayan
              </span>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-text-secondary font-sans-body text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              A culinary destination where local Himalayan flavours meet global
              techniques, crafted with passion and served with warmth.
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
                Book a Table
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={scrollToMenu}
                className="px-8 py-3.5 rounded-full border border-gold/30 text-gold font-semibold font-sans-body text-sm uppercase tracking-wider hover:bg-gold/10 transition-all duration-300 hover:scale-105"
              >
                View Menu
              </button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-bg to-transparent" />
      </section>

      {/* ============================================================ */}
      {/* 2. ABOUT RESTAURANT                                          */}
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
            label="Our Restaurant"
            title="A Culinary Journey Through Flavours"
            description={restaurantData.description}
            inView={aboutInView}
          />

          {/* Decorative Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={aboutInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex items-center justify-center gap-3 mb-16"
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/40" />
            <Sparkles className="w-5 h-5 text-gold" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/40" />
          </motion.div>

          {/* Extended Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <p className="text-text-secondary font-sans-body text-base md:text-lg leading-relaxed">
              Nestled within the elegant surroundings of Hotel Himalayan in
              Jolly Grant, Dehradun, our restaurant is a celebration of
              culinary artistry and heartfelt hospitality. We believe that a
              great meal is more than just food on a plate — it is an
              experience that brings people together, sparks conversation, and
              creates lasting memories. Our chefs draw inspiration from the
              rich culinary heritage of Uttarakhand and the broader Indian
              subcontinent, while also embracing contemporary global techniques
              to offer a menu that is diverse, exciting, and deeply satisfying.
              Every ingredient is carefully selected, every recipe
              thoughtfully crafted, and every plate presented with an attention
              to detail that reflects our unwavering commitment to excellence.
            </p>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={aboutInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {restaurantData.features.map((feature, idx) => {
              const Icon = featureIconMap[feature.icon] || UtensilsCrossed;
              const colors = featureColors[idx % featureColors.length];
              return (
                <motion.div key={feature.title} variants={itemVariants}>
                  <div
                    className="rounded-2xl p-6 glass-card gold-glow hover:scale-[1.03] transition-all duration-300 h-full"
                    style={{
                      borderColor: colors.border,
                      boxShadow: `0 0 30px ${colors.glow}`,
                    }}
                  >
                    <div
                      className="w-14 h-14 rounded-xl mb-5 flex items-center justify-center"
                      style={{ backgroundColor: colors.bg }}
                    >
                      <Icon className="w-7 h-7" style={{ color: colors.accent }} />
                    </div>
                    <h3
                      className="font-sans-body font-bold text-lg mb-2"
                      style={{ color: colors.accent }}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-text-secondary font-sans-body text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. MENU HIGHLIGHTS                                           */}
      {/* ============================================================ */}
      <section
        id="menu-section"
        ref={menuRef}
        className="relative section-padding dark-secondary-bg overflow-hidden"
      >
        {/* Ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />

        <div className="section-max relative z-10">
          <SectionHeading
            label="Our Menu"
            title="Menu Highlights"
            description="Discover our most loved dishes, each one a masterpiece of flavour, presentation, and passion crafted by our expert culinary team."
            inView={menuInView}
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={menuInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {restaurantData.menuHighlights.map((item, idx) => {
              const colors = menuItemColors[idx % menuItemColors.length];
              return (
                <motion.div key={item.name} variants={itemVariants}>
                  <div className="group rounded-2xl overflow-hidden glass-card shimmer-effect gold-border-glow hover:scale-[1.02] transition-all duration-300">
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url('${item.image}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 to-transparent" />
                      {/* Category Badge */}
                      <span
                        className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider font-sans-body"
                        style={{
                          backgroundColor: `${colors.accent}20`,
                          color: colors.accent,
                          border: `1px solid ${colors.accent}30`,
                        }}
                      >
                        {item.category}
                      </span>
                      {/* Price */}
                      <span
                        className="absolute top-3 right-3 px-3 py-1 rounded-full text-sm font-bold font-sans-body"
                        style={{
                          backgroundColor: `${colors.accent}25`,
                          color: colors.accent,
                        }}
                      >
                        {item.price}
                      </span>
                    </div>
                    {/* Content */}
                    <div className="p-5">
                      <h3 className="font-sans-body font-bold text-lg text-text-primary mb-2">
                        {item.name}
                      </h3>
                      <p className="text-text-secondary font-sans-body text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. CHEF'S SPECIAL                                            */}
      {/* ============================================================ */}
      <section ref={chefRef} className="relative section-padding overflow-hidden">
        {/* Floating Orbs */}
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] rounded-full bg-gold/2 blur-[100px] pointer-events-none" />

        <div className="section-max relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50, filter: "blur(8px)" }}
              animate={chefInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden gold-border-glow">
                <div
                  className="w-full h-[400px] md:h-[500px] bg-cover bg-center"
                  style={{ backgroundImage: `url('${restaurantData.chefSpecial.image}')` }}
                />
              </div>
              {/* Today's Special Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={chefInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="absolute -bottom-4 -right-4 md:bottom-6 md:right-6"
              >
                <div className="px-5 py-3 rounded-2xl bg-gold-gradient text-dark-bg">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    <span className="font-sans-body font-bold text-sm uppercase tracking-wider">
                      Today&apos;s Special
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50, filter: "blur(8px)" }}
              animate={chefInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] border border-gold/20 text-gold bg-gold/5 mb-6">
                Chef&apos;s Recommendation
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-display font-bold text-text-primary mb-4">
                <span className="text-gold-gradient">{restaurantData.chefSpecial.name}</span>
              </h2>
              <p className="text-text-secondary font-sans-body text-base md:text-lg leading-relaxed mb-6">
                {restaurantData.chefSpecial.description}
              </p>
              <p className="text-text-secondary font-sans-body text-base leading-relaxed mb-8">
                This signature dish is a labour of love, prepared using age-old recipes
                passed down through generations of Himalayan cooks. Each element of the
                thali is made fresh daily, from the hand-rolled rotis to the slow-simmered
                curries that capture the authentic taste of Uttarakhand. Our chefs take
                immense pride in presenting this culinary heritage on your plate, ensuring
                that every bite transports you to the misty mountain kitchens of the region.
              </p>

              {/* Price */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-serif-display font-bold text-gold-gradient">
                  {restaurantData.chefSpecial.price}
                </span>
                <span className="text-text-muted font-sans-body text-sm">per person</span>
              </div>

              {/* View Full Menu Button */}
              <button
                onClick={scrollToMenu}
                className="group px-8 py-3.5 rounded-full border border-gold/30 text-gold font-semibold font-sans-body text-sm uppercase tracking-wider hover:bg-gold/10 transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
              >
                View Full Menu
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. DINING EXPERIENCE                                          */}
      {/* ============================================================ */}
      <section ref={diningRef} className="relative section-padding dark-secondary-bg overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gold/3 blur-[150px] pointer-events-none" />

        <div className="section-max relative z-10">
          <SectionHeading
            label="The Experience"
            title="More Than Just a Meal"
            description="Dining at Hotel Himalayan is an immersive experience that engages all your senses, from the warm glow of ambient lighting to the attentive care of our dedicated team."
            inView={diningInView}
          />

          {/* Decorative Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={diningInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex items-center justify-center gap-3 mb-16"
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/40" />
            <Sparkles className="w-5 h-5 text-gold" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/40" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={diningInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {diningCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div key={card.title} variants={itemVariants}>
                  <div className="rounded-2xl p-8 glass-card gold-glow h-full hover:scale-[1.03] transition-all duration-300"
                    style={{
                      borderColor: `${card.color}25`,
                      boxShadow: `0 0 30px ${card.color}15`,
                    }}
                  >
                    <div
                      className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center"
                      style={{ backgroundColor: `${card.color}12` }}
                    >
                      <Icon className="w-7 h-7" style={{ color: card.color }} />
                    </div>
                    <h3
                      className="font-sans-body font-bold text-xl mb-4"
                      style={{ color: card.color }}
                    >
                      {card.title}
                    </h3>
                    <p className="text-text-secondary font-sans-body text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. FOOD GALLERY                                              */}
      {/* ============================================================ */}
      <section ref={galleryRef} className="relative section-padding overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />

        <div className="section-max relative z-10">
          <SectionHeading
            label="Visual Feast"
            title="Food Gallery"
            description="A glimpse into the artistry and passion that goes into every dish we serve at The Restaurant at Hotel Himalayan."
            inView={galleryInView}
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={galleryInView ? "visible" : "hidden"}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
          >
            {foodGalleryImages.map((img, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={idx === 0 || idx === 5 ? "row-span-2" : ""}
              >
                <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-full"
                  style={{ minHeight: idx === 0 || idx === 5 ? "100%" : "240px" }}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${img.src}')` }}
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-dark-bg/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-text-primary font-sans-body text-sm font-medium">
                      {img.alt}
                    </p>
                    <div className="mt-2 flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-gold text-gold" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. RESERVATION CTA                                           */}
      {/* ============================================================ */}
      <section ref={ctaRef} className="relative section-padding overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gold/4 blur-[150px]" />
          <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-gold/2 blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-gold/2 blur-[100px]" />
        </div>

        <div className="section-max relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96, filter: "blur(8px)" }}
            animate={ctaInView ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center rounded-3xl p-10 md:p-16 glass-card border border-gold/15"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
              animate={ctaInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] border border-gold/20 text-gold bg-gold/5 mb-6"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Open Daily</span>
            </motion.div>

            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl font-serif-display font-bold mb-4"
            >
              Reserve Your{" "}
              <span className="text-gold-gradient">Table</span>
            </motion.h2>
            <p className="text-text-secondary font-sans-body text-lg max-w-xl mx-auto mb-6 leading-relaxed">
              Whether it is a romantic dinner for two, a family celebration, or a
              business lunch, we would love to host you. Reserve your table today and
              let us create an unforgettable dining experience tailored just for you.
            </p>

            {/* Business Hours */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <div className="text-left">
                  <p className="text-text-muted font-sans-body text-xs uppercase tracking-wider">Restaurant Hours</p>
                  <p className="text-text-primary font-sans-body text-sm font-semibold">
                    {brandData.businessHours.restaurant}
                  </p>
                </div>
              </div>
              <div className="hidden sm:block w-px h-10 bg-gold/20" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <UtensilsCrossed className="w-5 h-5 text-gold" />
                </div>
                <div className="text-left">
                  <p className="text-text-muted font-sans-body text-xs uppercase tracking-wider">Cuisine</p>
                  <p className="text-text-primary font-sans-body text-sm font-semibold">
                    Multi-Cuisine
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={openBooking}
              className="group px-10 py-4 rounded-full bg-gold-gradient text-dark-bg font-semibold font-sans-body text-base uppercase tracking-wider hover:shadow-xl hover:shadow-gold/30 transition-all duration-300 hover:scale-105 flex items-center gap-3 mx-auto"
            >
              Reserve a Table Now
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. WHATSAPP CTA                                              */}
      {/* ============================================================ */}
      <section ref={whatsappRef} className="relative section-padding dark-secondary-bg overflow-hidden">
        <div className="section-max relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={whatsappInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <p className="text-text-secondary font-sans-body text-lg mb-6">
              Prefer to book via WhatsApp?
            </p>
            <a
              href={brandData.socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-green-500/30 text-green-400 font-semibold font-sans-body text-sm uppercase tracking-wider hover:bg-green-500/10 transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              Chat with Us on WhatsApp
            </a>
            <p className="text-text-muted font-sans-body text-sm mt-4">
              Quick, easy, and we typically respond within minutes.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}