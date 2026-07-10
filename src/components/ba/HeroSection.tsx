"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ChevronDown, ArrowRight, Sparkles, Clock, Phone, MapPin, Star } from "lucide-react";
import { brandData } from "@/data/site-data";

/* ===== SUBTLE PARTICLE DATA (gold/white only, smaller, fewer) ===== */
const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  color: i % 3 === 0 ? "#D4AF37" : i % 3 === 1 ? "rgba(212,175,55,0.5)" : "rgba(255,255,255,0.3)",
  delay: Math.random() * 6,
  duration: Math.random() * 5 + 8,
  drift: Math.random() * 20 + 8,
}));

/* ===== INFO CARDS — Unified gold-elegant palette ===== */
const infoCards = [
  {
    icon: Star, label: "4.8 Rating", sub: "Google Reviews",
    bg: "rgba(212,175,55,0.12)", border: "rgba(212,175,55,0.25)",
    textColor: "#D4AF37", iconColor: "#D4AF37",
  },
  {
    icon: Clock, label: "24/7 Service", sub: "Always Available",
    bg: "rgba(255,255,255,0.06)", border: "rgba(255,255,255,0.12)",
    textColor: "#FFFFFF", iconColor: "#C8C8C8",
  },
  {
    icon: Phone, label: "Call Us", sub: brandData.phone,
    bg: "rgba(255,255,255,0.06)", border: "rgba(255,255,255,0.12)",
    textColor: "#FFFFFF", iconColor: "#C8C8C8",
  },
  {
    icon: MapPin, label: "Jolly Grant", sub: "Dehradun, India",
    bg: "rgba(255,255,255,0.06)", border: "rgba(255,255,255,0.12)",
    textColor: "#FFFFFF", iconColor: "#C8C8C8",
  },
];

/* ===== SUBTLE 3D TILT (reduced from 14° to 5°) ===== */
function useTilt(deg = 5) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sp = { stiffness: 200, damping: 25, mass: 0.5 };
  const rX = useSpring(useTransform(my, [0, 1], [deg, -deg]), sp);
  const rY = useSpring(useTransform(mx, [0, 1], [-deg, deg]), sp);
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }, [mx, my]);
  const onLeave = useCallback(() => { mx.set(0.5); my.set(0.5); }, [mx, my]);
  return { rX, rY, onMove, onLeave, css: { rotateX: rX, rotateY: rY, transformStyle: "preserve-3d" as const } };
}

/* ===== SUBTLE PARALLAX (reduced range) ===== */
function useParallax() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sp = { stiffness: 60, damping: 30, mass: 1.5 };
  const tx = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), sp);
  const ty = useSpring(useTransform(my, [-0.5, 0.5], [-4, 4]), sp);
  const onMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    mx.set((e.clientX - cx) / cx);
    my.set((e.clientY - cy) / cy);
  }, [mx, my]);
  const onLeave = useCallback(() => { mx.set(0); my.set(0); }, [mx, my]);
  return { tx, ty, onMove, onLeave };
}

/* ===== ANIMATION VARIANTS (smooth, no blur) ===== */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);
  const overlayAlpha = useTransform(scrollYProgress, [0, 0.35], [0.78, 0.98]);

  const [mounted, setMounted] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const parallax = useParallax();
  const btn1 = useTilt(5);
  const btn2 = useTilt(5);

  useEffect(() => setMounted(true), []);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={parallax.onMove} onMouseLeave={parallax.onLeave}
      style={{ paddingTop: "80px" }}>

      {/* ===== BG IMAGE + OVERLAY ===== */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY, scale: bgScale }}>
        <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        <motion.div className="absolute inset-0" style={{
          background: "linear-gradient(180deg, rgba(15,15,15,0.88) 0%, rgba(15,15,15,0.65) 30%, rgba(15,15,15,0.75) 60%, rgba(15,15,15,0.95) 85%, #0F0F0F 100%)",
          opacity: overlayAlpha,
        }} />
      </motion.div>

      {/* ===== SUBTLE GOLD AMBIENT GLOW (replaces aurora) ===== */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 65%)", filter: "blur(60px)" }} />
        <div className="absolute bottom-[10%] right-[15%] w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 65%)", filter: "blur(50px)" }} />
        <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(212,175,55,0.05) 0%, transparent 70%)" }}
          animate={{ opacity: [0.8, 1, 0.8], scale: [1, 1.05, 1] }}
          transition={{ type: "tween", duration: 8, repeat: Infinity, ease: "easeInOut" }} />
      </div>

      {/* ===== SUBTLE PARTICLES (gold/white only) ===== */}
      {mounted && particles.map((p) => (
        <motion.div key={p.id} className="absolute z-[2] rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size,
            backgroundColor: p.color,
            boxShadow: p.color === "#D4AF37" ? `0 0 ${p.size * 4}px rgba(212,175,55,0.3)` : "none",
          }}
          animate={{
            y: [0, -p.drift, p.drift * 0.3, -p.drift * 0.6, 0],
            x: [0, p.drift * 0.4, -p.drift * 0.2, p.drift * 0.5, 0],
            opacity: [0, 0.6, 0.2, 0.5, 0],
          }}
          transition={{ type: "tween", duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* ===== VIGNETTE OVERLAY ===== */}
      <div className="absolute inset-0 z-[3] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(15,15,15,0.4) 80%, rgba(15,15,15,0.85) 100%)" }} />

      {/* ===== MAIN CONTENT (with subtle parallax) ===== */}
      <motion.div className="relative z-10 text-center px-4 max-w-6xl mx-auto w-full pt-2 pb-4 md:pt-3 md:pb-6"
        style={{ opacity: contentOpacity, y: contentY, x: parallax.tx }}>
        <motion.div variants={stagger} initial="hidden" animate="visible">

          {/* ===== 1. LOGO ===== */}
          <motion.div variants={fadeUp} className="flex justify-center mb-3 md:mb-4">
            <motion.div className="relative w-[80px] h-[80px] md:w-[110px] md:h-[110px] flex items-center justify-center cursor-pointer"
              style={{ perspective: "1000px" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}>

              {/* Subtle outer ring - gold pulse */}
              <div className="absolute rounded-full pointer-events-none" style={{ inset: "-10px" }}>
                <motion.div className="absolute inset-0 rounded-full border border-gold/15"
                  animate={{ scale: [1, 1.04, 1], opacity: [0.1, 0.3, 0.1] }}
                  transition={{ type: "tween", duration: 4, repeat: Infinity, ease: "easeInOut" }} />
              </div>

              {/* Gold border ring (static, elegant) */}
              <div className="absolute inset-0 rounded-full border border-gold/30" />

              {/* Ambient glow */}
              <div className="absolute -inset-4 rounded-full"
                style={{
                  background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)",
                  filter: "blur(20px)",
                }} />

              {/* Logo image */}
              <img src="/images/ba-logo.svg" alt="BA Hospitality"
                className="w-full h-full object-contain relative z-10"
                style={{
                  filter: "drop-shadow(0 0 30px rgba(212,175,55,0.4))",
                }} />
            </motion.div>
          </motion.div>

          {/* ===== 2. PREMIUM BADGE ===== */}
          <motion.div variants={fadeUp} className="flex justify-center mb-2.5 md:mb-3">
            <motion.div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full cursor-default"
              style={{
                background: "rgba(212,175,55,0.08)",
                border: "1px solid rgba(212,175,55,0.2)",
                backdropFilter: "blur(16px)",
              }}
              whileHover={{ borderColor: "rgba(212,175,55,0.4)" }}
              transition={{ duration: 0.4 }}>
              <motion.span animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.15, 1] }}
                transition={{ type: "tween", duration: 4, repeat: Infinity, ease: "easeInOut" }}>
                <Sparkles size={13} style={{ color: "#D4AF37" }} />
              </motion.span>
              <span className="font-sans-body text-[11px] md:text-xs font-semibold uppercase tracking-[0.35em]"
                style={{ color: "#D4AF37" }}>
                Premium Hospitality
              </span>
            </motion.div>
          </motion.div>

          {/* ===== 3. HEADING ===== */}
          <motion.div variants={fadeUp} className="mb-2 md:mb-3">
            <h1 className="font-serif-display text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.1] tracking-tight text-gold-gradient">
              BA Hospitality
            </h1>
          </motion.div>

          {/* ===== 4. SUBHEADING ===== */}
          <motion.div variants={fadeUp} className="mb-6 md:mb-8">
            <p className="font-sans-body text-sm md:text-base lg:text-lg text-text-secondary max-w-xl mx-auto leading-relaxed">
              Where Luxury Meets Warm Hospitality
            </p>
            <p className="font-sans-body text-xs md:text-sm text-text-muted mt-2 max-w-lg mx-auto">
              Experience the finest dining, premium stays, and unforgettable moments at Hotel Himalayan, Dehradun.
            </p>
          </motion.div>

          {/* ===== 5. INFO CARDS + CTA BUTTONS (same row on lg) ===== */}
          <motion.div variants={fadeUp} className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-6 mb-6 md:mb-8">
            {/* Info Cards Grid */}
            <div className="grid grid-cols-2 gap-2.5 md:gap-3 w-full max-w-[440px]">
              {infoCards.map((card, i) => {
                const Icon = card.icon;
                const isHovered = hoveredCard === i;
                return (
                  <motion.div
                    key={card.label}
                    className="relative flex items-center gap-2 px-3 py-2.5 md:py-3 rounded-xl cursor-default overflow-hidden"
                    style={{
                      background: isHovered ? "rgba(212,175,55,0.15)" : card.bg,
                      border: `1px solid ${isHovered ? "rgba(212,175,55,0.35)" : card.border}`,
                      minHeight: "68px",
                    }}
                    onMouseEnter={() => setHoveredCard(i)}
                    onMouseLeave={() => setHoveredCard(null)}
                    whileHover={{ y: -2, transition: { duration: 0.3 } }}
                  >
                    <motion.div
                      animate={isHovered ? { scale: 1.15 } : { scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                      <Icon size={15} style={{ color: isHovered ? "#D4AF37" : card.iconColor }} />
                    </motion.div>
                    <div className="text-left min-w-0">
                      <p className="font-sans-body text-[11px] md:text-xs font-bold leading-tight"
                        style={{ color: isHovered ? "#D4AF37" : card.textColor }}>
                        {card.label}
                      </p>
                      <p className="font-sans-body text-[8px] md:text-[10px] text-text-muted leading-tight truncate mt-0.5">
                        {card.sub}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA Buttons (stacked vertically on lg, horizontal on sm) */}
            <div className="flex flex-row sm:flex-col gap-2.5 shrink-0">
              <motion.button
                onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
                onMouseMove={btn1.onMove} onMouseLeave={btn1.onLeave}
                style={btn1.css}
                whileHover={{ scale: 1.04, boxShadow: "0 8px 30px rgba(212,175,55,0.25)" }}
                whileTap={{ scale: 0.97 }}
                className="px-6 md:px-8 py-2.5 md:py-3 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold uppercase tracking-[0.12em] text-xs md:text-sm whitespace-nowrap">
                Book a Table
              </motion.button>
              <motion.button
                onMouseMove={btn2.onMove} onMouseLeave={btn2.onLeave}
                style={btn2.css}
                whileHover={{ scale: 1.04, borderColor: "rgba(212,175,55,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="px-6 md:px-8 py-2.5 md:py-3 rounded-xl border border-gold/25 text-gold font-sans-body font-semibold uppercase tracking-[0.12em] text-xs md:text-sm flex items-center gap-2 whitespace-nowrap bg-transparent hover:bg-gold/5 transition-colors">
                Explore <ArrowRight size={14} />
              </motion.button>
            </div>
          </motion.div>

          {/* ===== 6. SCROLL INDICATOR ===== */}
          <motion.div variants={fadeUp} className="flex flex-col items-center gap-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ type: "tween", duration: 2, repeat: Infinity, ease: "easeInOut" }}>
              <ChevronDown size={20} className="text-gold/40" />
            </motion.div>
            <span className="font-sans-body text-[10px] uppercase tracking-[0.3em] text-text-muted/50">
              Scroll
            </span>
          </motion.div>

        </motion.div>
      </motion.div>
    </section>
  );
}