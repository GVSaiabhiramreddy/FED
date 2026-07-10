"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  Wifi,
  Car,
  ConciergeBell,
  Shield,
  UtensilsCrossed,
  Wine,
  Music,
  Users,
  MapPin,
  Phone,
  Star,
  Clock,
  ArrowRight,
  ExternalLink,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import { brandData, hotelData } from "@/data/site-data";
import { galleryImages } from "@/data/gallery-data";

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

/* ===== ROOM COLORS ===== */
const roomColors = [
  { gradient: "from-amber-400 via-yellow-300 to-amber-500", border: "#D4AF37", glow: "rgba(212,175,55,0.15)", accent: "#D4AF37", bg: "rgba(212,175,55,0.06)" },
  { gradient: "from-yellow-500 via-amber-300 to-yellow-600", border: "#E8C84A", glow: "rgba(232,200,74,0.15)", accent: "#E8C84A", bg: "rgba(232,200,74,0.06)" },
  { gradient: "from-amber-600 via-yellow-400 to-amber-700", border: "#B8962E", glow: "rgba(184,150,46,0.15)", accent: "#B8962E", bg: "rgba(184,150,46,0.06)" },
];

/* ===== DISH COLORS ===== */
const dishColors = [
  { accent: "#D4AF37", glow: "rgba(212,175,55,0.12)", bg: "rgba(212,175,55,0.05)" },
  { accent: "#E8C84A", glow: "rgba(232,200,74,0.12)", bg: "rgba(232,200,74,0.05)" },
  { accent: "#c9a227", glow: "rgba(201,162,39,0.12)", bg: "rgba(201,162,39,0.05)" },
  { accent: "#B8962E", glow: "rgba(184,150,46,0.12)", bg: "rgba(184,150,46,0.05)" },
  { accent: "#f5d77a", glow: "rgba(245,215,122,0.12)", bg: "rgba(245,215,122,0.05)" },
  { accent: "#d4b63a", glow: "rgba(212,182,58,0.12)", bg: "rgba(212,182,58,0.05)" },
];

/* ===== DRINK COLORS ===== */
const drinkColors = [
  { accent: "#D4AF37", glow: "rgba(212,175,55,0.15)", bg: "rgba(212,175,55,0.06)", border: "rgba(212,175,55,0.3)" },
  { accent: "#E8C84A", glow: "rgba(232,200,74,0.15)", bg: "rgba(232,200,74,0.06)", border: "rgba(232,200,74,0.3)" },
  { accent: "#c9a227", glow: "rgba(201,162,39,0.15)", bg: "rgba(201,162,39,0.06)", border: "rgba(201,162,39,0.3)" },
  { accent: "#B8962E", glow: "rgba(184,150,46,0.15)", bg: "rgba(184,150,46,0.06)", border: "rgba(184,150,46,0.3)" },
];

/* ===== FACILITY ICON MAP ===== */
const facilityIconMap: Record<string, React.ElementType> = {
  wifi: Wifi,
  car: Car,
  concierge: ConciergeBell,
  shield: Shield,
  coffee: UtensilsCrossed,
  wine: Wine,
  music: Music,
  users: Users,
};

/* ===== FACILITY COLORS ===== */
const facilityColors = [
  { accent: "#D4AF37", glow: "rgba(212,175,55,0.12)", bg: "rgba(212,175,55,0.06)", border: "rgba(212,175,55,0.25)" },
  { accent: "#E8C84A", glow: "rgba(232,200,74,0.12)", bg: "rgba(232,200,74,0.06)", border: "rgba(232,200,74,0.25)" },
  { accent: "#c9a227", glow: "rgba(201,162,39,0.12)", bg: "rgba(201,162,39,0.06)", border: "rgba(201,162,39,0.25)" },
  { accent: "#B8962E", glow: "rgba(184,150,46,0.12)", bg: "rgba(184,150,46,0.06)", border: "rgba(184,150,46,0.25)" },
  { accent: "#f5d77a", glow: "rgba(245,215,122,0.12)", bg: "rgba(245,215,122,0.06)", border: "rgba(245,215,122,0.25)" },
  { accent: "#d4b63a", glow: "rgba(212,182,58,0.12)", bg: "rgba(212,182,58,0.06)", border: "rgba(212,182,58,0.25)" },
  { accent: "#e0c44f", glow: "rgba(224,196,79,0.12)", bg: "rgba(224,196,79,0.06)", border: "rgba(224,196,79,0.25)" },
  { accent: "#b89930", glow: "rgba(184,153,48,0.12)", bg: "rgba(184,153,48,0.06)", border: "rgba(184,153,48,0.25)" },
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

/* ===== GALLERY IMAGES FOR PREVIEW ===== */
const previewGalleryImages = galleryImages.slice(0, 6);

/* ================================================================ */
/*                      MAIN HOTEL PAGE                             */
/* ================================================================ */
export default function HotelPage() {
  /* Refs */
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const roomsRef = useRef<HTMLElement>(null);
  const restaurantRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const facilitiesRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const locationRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  /* Hero parallax */
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(heroScroll, [0, 1], [1, 1.15]);
  const contentOpacity = useTransform(heroScroll, [0, 0.5], [1, 0]);
  const contentY = useTransform(heroScroll, [0, 0.5], [0, -80]);

  /* InView hooks */
  const aboutInView = useInView(aboutRef, { once: true, margin: "-80px" });
  const roomsInView = useInView(roomsRef, { once: true, margin: "-80px" });
  const restaurantInView = useInView(restaurantRef, { once: true, margin: "-80px" });
  const barInView = useInView(barRef, { once: true, margin: "-80px" });
  const facilitiesInView = useInView(facilitiesRef, { once: true, margin: "-80px" });
  const galleryInView = useInView(galleryRef, { once: true, margin: "-80px" });
  const locationInView = useInView(locationRef, { once: true, margin: "-80px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  /* Cycling gradient for hero heading */
  const [headingGrad, setHeadingGrad] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setHeadingGrad((p) => (p + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const heroGradientColors = [
    "linear-gradient(135deg, #D4AF37 0%, #f5d77a 50%, #D4AF37 100%)",
    "linear-gradient(135deg, #E8C84A 0%, #fef3c7 50%, #E8C84A 100%)",
    "linear-gradient(135deg, #B8962E 0%, #d4b63a 50%, #B8962E 100%)",
  ];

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
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80')" }}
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
            {/* Location Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-gold/20 mb-8"
            >
              <MapPin className="w-4 h-4 text-gold" />
              <span className="text-gold font-sans-body text-sm font-medium">{hotelData.location}</span>
            </motion.div>

            {/* Heading with cycling gradient */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif-display font-bold mb-6">
              <span
                className="inline-block transition-all duration-1000"
                style={{
                  backgroundImage: heroGradientColors[headingGrad],
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {hotelData.name}
              </span>
            </h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-text-secondary font-sans-body text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              {hotelData.tagline}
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
              <Link
                href={brandData.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full border border-gold/30 text-gold font-semibold font-sans-body text-sm uppercase tracking-wider hover:bg-gold/10 transition-all duration-300 hover:scale-105"
              >
                Contact Us
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-bg to-transparent" />
      </section>

      {/* ============================================================ */}
      {/* 2. ABOUT HOTEL                                               */}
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
            label="About Us"
            title="Welcome to Hotel Himalayan"
            description={hotelData.description}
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

          {/* Info Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={aboutInView ? "visible" : "hidden"}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          >
            {[
              { icon: MapPin, label: "Location", value: "Jolly Grant, Dehradun", color: "#D4AF37" },
              { icon: Clock, label: "Service", value: "24/7 Available", color: "#E8C84A" },
              { icon: Star, label: "Rating", value: "4.5+ Stars", color: "#D4AF37" },
              { icon: Phone, label: "Contact", value: brandData.phone, color: "#B8962E" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.label} variants={fadeUp}>
                  <TiltCard glowColor={`${item.color}22`}>
                    <div className="rounded-2xl p-6 glass-card border text-center hover:scale-105 transition-transform duration-300"
                      style={{ borderColor: `${item.color}25` }}
                    >
                      <div
                        className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center"
                        style={{ backgroundColor: `${item.color}15` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: item.color }} />
                      </div>
                      <p className="text-text-muted font-sans-body text-xs uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-text-primary font-sans-body text-sm font-semibold">{item.value}</p>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. ROOMS SECTION                                             */}
      {/* ============================================================ */}
      <section ref={roomsRef} className="relative section-padding dark-secondary-bg overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />

        <div className="section-max relative z-10">
          <SectionHeading
            label="Accommodations"
            title="Our Rooms & Suites"
            description="Choose from our carefully curated room options, each designed for your comfort and convenience."
            inView={roomsInView}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={roomsInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {hotelData.rooms.map((room, idx) => (
              <motion.div key={room.type} variants={fadeUp}>
                <TiltCard
                  glowColor={roomColors[idx].glow}
                  tiltAmount={10}
                >
                  <motion.div
                    className="relative rounded-2xl overflow-hidden group cursor-pointer"
                    whileHover={{ scale: 1.04, transition: { duration: 0.4 } }}
                  >
                    {/* Gradient border wrapper */}
                    <div
                      className="absolute inset-0 rounded-2xl p-[2px]"
                      style={{
                        background: `linear-gradient(135deg, ${roomColors[idx].border} 0%, transparent 50%, ${roomColors[idx].border} 100%)`,
                      }}
                    />

                    {/* Card content */}
                    <div className="relative rounded-2xl glass-card p-8 h-full">
                      {/* Glow background on hover */}
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: `radial-gradient(circle at 50% 0%, ${roomColors[idx].glow} 0%, transparent 60%)`,
                        }}
                      />

                      <div className="relative z-10">
                        {/* Room color badge */}
                        <div
                          className="inline-flex px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
                          style={{
                            backgroundColor: `${roomColors[idx].bg}`,
                            color: roomColors[idx].accent,
                            border: `1px solid ${roomColors[idx].border}30`,
                          }}
                        >
                          Room {idx + 1}
                        </div>

                        <h3 className="text-2xl font-serif-display font-bold text-text-primary mb-3">
                          {room.type}
                        </h3>
                        <p className="text-text-secondary font-sans-body text-sm leading-relaxed mb-6">
                          {room.description}
                        </p>

                        {/* Price */}
                        <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: `${roomColors[idx].border}20` }}>
                          <span className="text-lg font-sans-body font-bold" style={{ color: roomColors[idx].accent }}>
                            {room.price}
                          </span>
                          <button
                            onClick={openBooking}
                            className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105"
                            style={{
                              backgroundColor: `${roomColors[idx].bg}`,
                              color: roomColors[idx].accent,
                              border: `1px solid ${roomColors[idx].border}30`,
                            }}
                          >
                            Book Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. RESTAURANT SECTION                                        */}
      {/* ============================================================ */}
      <section ref={restaurantRef} className="relative section-padding overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-orange-500/3 blur-[120px] pointer-events-none" />

        <div className="section-max relative z-10">
          <SectionHeading
            label="Dining"
            title={hotelData.restaurant.name}
            description={hotelData.restaurant.description}
            inView={restaurantInView}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={restaurantInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {hotelData.restaurant.signatureDishes.map((dish, idx) => {
              const color = dishColors[idx % dishColors.length];
              return (
                <motion.div key={dish.name} variants={fadeUp}>
                  <TiltCard glowColor={color.glow} tiltAmount={8}>
                    <motion.div
                      className="rounded-2xl overflow-hidden glass-card group cursor-pointer"
                      whileHover={{ scale: 1.03, transition: { duration: 0.35 } }}
                    >
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden">
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                          style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80')`,
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/30 to-transparent" />
                        {/* Category badge */}
                        <div
                          className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md"
                          style={{
                            backgroundColor: `${color.accent}20`,
                            color: color.accent,
                            border: `1px solid ${color.accent}30`,
                          }}
                        >
                          {dish.category}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h4 className="text-lg font-serif-display font-bold text-text-primary mb-2">{dish.name}</h4>
                        <p className="text-text-secondary font-sans-body text-sm leading-relaxed">{dish.description}</p>
                        {/* Accent line */}
                        <div className="mt-4 h-0.5 rounded-full" style={{ background: `linear-gradient(90deg, ${color.accent}60, transparent)` }} />
                      </div>
                    </motion.div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. BAR SECTION                                               */}
      {/* ============================================================ */}
      <section ref={barRef} className="relative section-padding dark-secondary-bg overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full bg-purple-500/4 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-amber-500/3 blur-[100px] pointer-events-none" />

        <div className="section-max relative z-10">
          <SectionHeading
            label="Bar & Lounge"
            title={hotelData.bar.name}
            description={hotelData.bar.description}
            inView={barInView}
          />

          {/* Drinks Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={barInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {hotelData.bar.signatureDrinks.map((drink, idx) => {
              const color = drinkColors[idx % drinkColors.length];
              return (
                <motion.div key={drink.name} variants={fadeUp}>
                  <TiltCard glowColor={color.glow} tiltAmount={10}>
                    <motion.div
                      className="rounded-2xl overflow-hidden group cursor-pointer"
                      whileHover={{ scale: 1.05, transition: { duration: 0.35 } }}
                    >
                      {/* Gradient border */}
                      <div
                        className="absolute inset-0 rounded-2xl p-[2px]"
                        style={{
                          background: `linear-gradient(180deg, ${color.accent}40 0%, transparent 40%, transparent 60%, ${color.accent}40 100%)`,
                        }}
                      />
                      <div className="relative rounded-2xl glass-card p-6 text-center">
                        {/* Glow on hover */}
                        <div
                          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{
                            background: `radial-gradient(circle at 50% 50%, ${color.glow} 0%, transparent 70%)`,
                          }}
                        />

                        <div className="relative z-10">
                          {/* Drink visual circle */}
                          <div
                            className="w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center"
                            style={{
                              background: `radial-gradient(circle, ${color.accent}25 0%, ${color.accent}05 100%)`,
                              border: `1px solid ${color.border}`,
                            }}
                          >
                            <Wine className="w-8 h-8" style={{ color: color.accent }} />
                          </div>

                          <h4 className="text-lg font-serif-display font-bold text-text-primary mb-2">{drink.name}</h4>
                          <p className="text-text-secondary font-sans-body text-sm leading-relaxed mb-4">{drink.description}</p>
                          <span
                            className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                            style={{
                              backgroundColor: `${color.accent}15`,
                              color: color.accent,
                              border: `1px solid ${color.accent}25`,
                            }}
                          >
                            {drink.type}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Offers */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={barInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h3 className="text-2xl font-serif-display font-bold text-center text-text-primary mb-8">
              Special <span className="text-gold-gradient">Offers</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {hotelData.bar.offers.map((offer, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={barInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + idx * 0.1 }}
                  className="relative rounded-xl p-5 glass-card border border-gold/10 group hover:border-gold/25 transition-all duration-300"
                >
                  {/* Gold accent line */}
                  <motion.div
                    className="absolute top-0 left-4 right-4 h-0.5 rounded-full"
                    style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.7 + idx * 0.1 }}
                    viewport={{ once: true }}
                  />
                  <p className="text-gold font-sans-body font-semibold text-sm mb-1">{offer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. FACILITIES SECTION                                        */}
      {/* ============================================================ */}
      <section ref={facilitiesRef} className="relative section-padding overflow-hidden">
        {/* Ambient orbs */}
        <div className="absolute top-20 right-10 w-[300px] h-[300px] rounded-full bg-blue-500/3 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-[350px] h-[350px] rounded-full bg-green-500/3 blur-[100px] pointer-events-none" />

        <div className="section-max relative z-10">
          <SectionHeading
            label="Amenities"
            title="Hotel Facilities"
            description="Everything you need for a comfortable and memorable stay, all under one roof."
            inView={facilitiesInView}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={facilitiesInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {hotelData.facilities.map((facility, idx) => {
              const Icon = facilityIconMap[facility.icon] || Shield;
              const color = facilityColors[idx % facilityColors.length];
              return (
                <motion.div key={facility.title} variants={fadeUp}>
                  <TiltCard glowColor={color.glow} tiltAmount={8}>
                    <motion.div
                      className="relative rounded-2xl overflow-hidden group cursor-pointer"
                      whileHover={{ scale: 1.05, transition: { duration: 0.35 } }}
                    >
                      {/* Gradient border */}
                      <div
                        className="absolute inset-0 rounded-2xl p-[1.5px]"
                        style={{
                          background: `linear-gradient(135deg, ${color.accent}50 0%, transparent 50%, ${color.accent}30 100%)`,
                        }}
                      />
                      <div className="relative rounded-2xl glass-card p-6 h-full">
                        {/* Glow on hover */}
                        <div
                          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{
                            background: `radial-gradient(circle at 30% 30%, ${color.glow} 0%, transparent 60%)`,
                          }}
                        />

                        <div className="relative z-10">
                          <div
                            className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                            style={{
                              backgroundColor: `${color.accent}12`,
                              border: `1px solid ${color.border}`,
                            }}
                          >
                            <Icon className="w-6 h-6" style={{ color: color.accent }} />
                          </div>
                          <h4 className="text-base font-sans-body font-bold text-text-primary mb-2">{facility.title}</h4>
                          <p className="text-text-secondary font-sans-body text-sm leading-relaxed">{facility.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. GALLERY PREVIEW                                           */}
      {/* ============================================================ */}
      <section ref={galleryRef} className="relative section-padding dark-secondary-bg overflow-hidden">
        <div className="section-max relative z-10">
          <SectionHeading
            label="Gallery"
            title="A Glimpse of Hotel Himalayan"
            description="Explore the elegance and beauty of our property through these curated images."
            inView={galleryInView}
          />

          {/* Masonry-style grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={galleryInView ? "visible" : "hidden"}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {previewGalleryImages.map((img, idx) => (
              <motion.div
                key={img.id}
                variants={fadeUp}
                className={idx % 3 === 0 ? "row-span-2" : ""}
              >
                <TiltCard glowColor="rgba(212,175,55,0.08)" tiltAmount={6}>
                  <motion.div
                    className="rounded-2xl overflow-hidden group cursor-pointer relative"
                    whileHover={{ scale: 1.03, transition: { duration: 0.35 } }}
                    style={{ height: idx % 3 === 0 ? "100%" : "280px" }}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url('${img.src}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-dark-bg/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-text-primary font-sans-body text-sm font-medium">{img.alt}</p>
                    </div>
                  </motion.div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>

          {/* View All Link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={galleryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="text-center mt-12"
          >
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-gold/30 text-gold font-semibold font-sans-body text-sm uppercase tracking-wider hover:bg-gold/10 transition-all duration-300 hover:scale-105"
            >
              View Full Gallery
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. LOCATION & CONTACT                                        */}
      {/* ============================================================ */}
      <section ref={locationRef} className="relative section-padding overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-gold/3 blur-[120px] pointer-events-none -translate-y-1/2" />

        <div className="section-max relative z-10">
          <SectionHeading
            label="Find Us"
            title="Location & Contact"
            description="Conveniently located near Jolly Grant Airport in Dehradun, we are easily accessible for all travellers."
            inView={locationInView}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -40, filter: "blur(6px)" }}
              animate={locationInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl overflow-hidden border border-dark-border h-[400px]"
            >
              <iframe
                src={brandData.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "brightness(0.8) contrast(1.1) saturate(0.8)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Hotel Himalayan Location"
              />
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 40, filter: "blur(6px)" }}
              animate={locationInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-center gap-6"
            >
              {/* Address Card */}
              <div className="rounded-2xl p-6 glass-card border border-dark-border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-sans-body font-bold text-text-primary mb-1">Address</h4>
                    <p className="text-text-secondary font-sans-body text-sm leading-relaxed">{brandData.address}</p>
                  </div>
                </div>
              </div>

              {/* Phone Card */}
              <div className="rounded-2xl p-6 glass-card border border-dark-border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-sans-body font-bold text-text-primary mb-1">Phone</h4>
                    <p className="text-text-secondary font-sans-body text-sm">{brandData.phone}</p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="rounded-2xl p-6 glass-card border border-dark-border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-sans-body font-bold text-text-primary mb-2">Business Hours</h4>
                    <div className="space-y-1.5">
                      {Object.entries(brandData.businessHours).map(([key, value]) => (
                        <div key={key} className="flex items-center gap-3">
                          <span className="text-text-muted font-sans-body text-sm capitalize min-w-[80px]">{key}</span>
                          <span className="text-text-secondary font-sans-body text-sm">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Get Directions Button */}
              <a
                href={brandData.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gold-gradient text-dark-bg font-semibold font-sans-body text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-gold/25 transition-all duration-300 hover:scale-105 w-fit"
              >
                Get Directions
                <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 9. CTA SECTION                                               */}
      {/* ============================================================ */}
      <section ref={ctaRef} className="relative section-padding overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gold/4 blur-[150px]" />
          <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-purple-500/3 blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-blue-500/3 blur-[100px]" />
        </div>

        <div className="section-max relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96, filter: "blur(8px)" }}
            animate={ctaInView ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center rounded-3xl p-12 md:p-16 glass-card border border-gold/15 aurora-border"
          >
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl font-serif-display font-bold mb-4"
            >
              Experience{" "}
              <span className="text-gold-gradient">Hotel Himalayan</span>
            </motion.h2>
            <p className="text-text-secondary font-sans-body text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Whether it&apos;s a relaxing stay, a delightful meal, or an evening of fine drinks — your perfect experience awaits.
            </p>
            <button
              onClick={openBooking}
              className="group px-10 py-4 rounded-full bg-gold-gradient text-dark-bg font-semibold font-sans-body text-base uppercase tracking-wider hover:shadow-xl hover:shadow-gold/30 transition-all duration-300 hover:scale-105 flex items-center gap-3 mx-auto"
            >
              Book a Table
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}