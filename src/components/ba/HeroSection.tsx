"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Sparkles, Clock, Phone, MapPin, Star, Shield } from "lucide-react";
import { brandData } from "@/data/site-data";

/* ===== ENHANCED PARTICLE DATA (larger, brighter, more visible) ===== */
const particles = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 5 + 2,
  color: ["#D4AF37", "#a855f7", "#3b82f6", "#22c55e", "#f59e0b", "#ec4899", "#06b6d4", "#f43f5e", "#8b5cf6", "#14b8a6"][i % 10],
  delay: Math.random() * 5,
  duration: Math.random() * 4 + 6,
  drift: Math.random() * 35 + 12,
}));

/* ===== INFO CARDS — Expert 3D with unique vibrant palettes ===== */
const infoCards = [
  {
    icon: Star, label: "4.8 Rating", sub: "Google Reviews",
    bg: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)",
    text: "#0a192f", iconColor: "#0a192f",
    glow: "rgba(251,191,36,0.5)", ringColor: "#fbbf24",
    hoverBg: "linear-gradient(135deg, #fde68a 0%, #fbbf24 50%, #f59e0b 100%)",
    shadowColor: "rgba(251,191,36,0.45)",
  },
  {
    icon: Clock, label: "24/7 Service", sub: "Always Available",
    bg: "linear-gradient(135deg, #34d399 0%, #10b981 50%, #059669 100%)",
    text: "#ffffff", iconColor: "#ffffff",
    glow: "rgba(16,185,129,0.5)", ringColor: "#34d399",
    hoverBg: "linear-gradient(135deg, #6ee7b7 0%, #34d399 50%, #10b981 100%)",
    shadowColor: "rgba(16,185,129,0.45)",
  },
  {
    icon: Phone, label: "Call Us", sub: brandData.phone,
    bg: "linear-gradient(135deg, #60a5fa 0%, #3b82f6 50%, #2563eb 100%)",
    text: "#ffffff", iconColor: "#ffffff",
    glow: "rgba(59,130,246,0.5)", ringColor: "#60a5fa",
    hoverBg: "linear-gradient(135deg, #93c5fd 0%, #60a5fa 50%, #3b82f6 100%)",
    shadowColor: "rgba(59,130,246,0.45)",
  },
  {
    icon: MapPin, label: "Jolly Grant", sub: "Dehradun, UK",
    bg: "linear-gradient(135deg, #a78bfa 0%, #8b5cf6 50%, #7c3aed 100%)",
    text: "#ffffff", iconColor: "#ffffff",
    glow: "rgba(139,92,246,0.5)", ringColor: "#a78bfa",
    hoverBg: "linear-gradient(135deg, #c4b5fd 0%, #a78bfa 50%, #8b5cf6 100%)",
    shadowColor: "rgba(139,92,246,0.45)",
  },
];

/* ===== 3D TILT HOOK (enhanced with glare) ===== */
function useTilt(deg = 14) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const glareX = useTransform(mx, [0, 1], [-40, 40]);
  const glareY = useTransform(my, [0, 1], [-40, 40]);
  const sp = { stiffness: 280, damping: 20, mass: 0.35 };
  const rX = useSpring(useTransform(my, [0, 1], [deg, -deg]), sp);
  const rY = useSpring(useTransform(mx, [0, 1], [-deg, deg]), sp);
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }, [mx, my]);
  const onLeave = useCallback(() => { mx.set(0.5); my.set(0.5); }, [mx, my]);
  return { rX, rY, mx, my, glareX, glareY, onMove, onLeave, css: { rotateX: rX, rotateY: rY, transformStyle: "preserve-3d" as const } };
}

/* ===== MOUSE PARALLAX HOOK for entire hero content ===== */
function useParallax() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sp = { stiffness: 80, damping: 25, mass: 1.2 };
  const tx = useSpring(useTransform(mx, [-0.5, 0.5], [-15, 15]), sp);
  const ty = useSpring(useTransform(my, [-0.5, 0.5], [-10, 10]), sp);
  const onMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    mx.set((e.clientX - cx) / cx);
    my.set((e.clientY - cy) / cy);
  }, [mx, my]);
  const onLeave = useCallback(() => { mx.set(0); my.set(0); }, [mx, my]);
  return { tx, ty, onMove, onLeave };
}

/* ===== STAGGER ANIMATION VARIANTS ===== */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 50, scale: 0.95, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};
const fadeUpDelayed = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/* ===== COLORFUL GRADIENT PALETTES (gold → purple → blue → pink cycle) ===== */
const gradientColors = [
  ["#fef3c7", "#fbbf24", "#ffffff", "#D4AF37", "#fef3c7"],
  ["#f5d0fe", "#a855f7", "#fdf4ff", "#7c3aed", "#f5d0fe"],
  ["#bfdbfe", "#3b82f6", "#eff6ff", "#2563eb", "#bfdbfe"],
  ["#fecdd3", "#f43f5e", "#fff1f2", "#e11d48", "#fecdd3"],
  ["#a7f3d0", "#10b981", "#ecfdf5", "#059669", "#a7f3d0"],
];

/* ===== FLOATING RING CONFIG ===== */
const floatingRings = [
  { size: 260, color: "#D4AF37", opacity: 0.06, duration: 20, delay: 0, x: "-15%", y: "10%" },
  { size: 180, color: "#a855f7", opacity: 0.05, duration: 16, delay: 3, x: "75%", y: "20%" },
  { size: 320, color: "#3b82f6", opacity: 0.04, duration: 22, delay: 6, x: "60%", y: "65%" },
  { size: 200, color: "#ec4899", opacity: 0.05, duration: 18, delay: 2, x: "10%", y: "70%" },
  { size: 140, color: "#22c55e", opacity: 0.04, duration: 14, delay: 4, x: "85%", y: "45%" },
];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -80]);
  const overlayAlpha = useTransform(scrollYProgress, [0, 0.35], [0.75, 0.97]);

  const [mounted, setMounted] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [headingGrad, setHeadingGrad] = useState(0);
  const [logoHovered, setLogoHovered] = useState(false);

  const parallax = useParallax();
  const btn1 = useTilt(14);
  const btn2 = useTilt(14);
  const currentGrad = gradientColors[headingGrad];

  useEffect(() => setMounted(true), []);

  // Cycle heading gradient through gold → purple → blue → pink → green
  useEffect(() => {
    const iv = setInterval(() => {
      setHeadingGrad((p) => (p + 1) % gradientColors.length);
    }, 3000);
    return () => clearInterval(iv);
  }, []);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={parallax.onMove} onMouseLeave={parallax.onLeave}
      style={{ paddingTop: "80px" }}>

      {/* ===== BG IMAGE + OVERLAY ===== */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY, scale: bgScale }}>
        <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        <motion.div className="absolute inset-0" style={{
          background: "linear-gradient(180deg, rgba(10,25,47,0.85) 0%, rgba(10,25,47,0.6) 30%, rgba(10,25,47,0.7) 60%, rgba(10,25,47,0.95) 85%, #0a192f 100%)",
          opacity: overlayAlpha,
        }} />
      </motion.div>

      {/* ===== AURORA / NORTHERN LIGHTS EFFECT (animated) ===== */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <motion.div className="absolute top-[-20%] left-[-10%] w-[120%] h-[80%]"
          style={{ background: "conic-gradient(from 230deg at 50% 80%, transparent 0deg, #a855f7 50deg, #3b82f6 100deg, #06b6d4 160deg, #22c55e 220deg, #D4AF37 280deg, #ec4899 320deg, transparent 360deg)", filter: "blur(80px)", opacity: 0.06 }}
          animate={{ opacity: [0.04, 0.09, 0.05, 0.08, 0.04], scale: [1, 1.05, 1, 1.03, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[60%]"
          style={{ background: "conic-gradient(from 60deg at 50% 20%, transparent 0deg, #D4AF37 70deg, #ec4899 130deg, #a855f7 190deg, transparent 250deg)", filter: "blur(90px)", opacity: 0.05 }}
          animate={{ opacity: [0.03, 0.07, 0.04, 0.06, 0.03], rotate: [0, 5, -3, 2, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} />
      </div>

      {/* ===== FLOATING DECORATIVE RINGS ===== */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        {floatingRings.map((ring, i) => (
          <motion.div key={i} className="absolute rounded-full"
            style={{ width: ring.size, height: ring.size, left: ring.x, top: ring.y, border: `1.5px solid ${ring.color}`, opacity: ring.opacity }}
            animate={{ scale: [1, 1.15, 1], rotate: [0, 180, 360], opacity: [ring.opacity, ring.opacity * 1.8, ring.opacity] }}
            transition={{ duration: ring.duration, repeat: Infinity, ease: "easeInOut", delay: ring.delay }} />
        ))}
      </div>

      {/* ===== AMBIENT ORBS ===== */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[650px] h-[650px] rounded-full morphing-blob"
          style={{ background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 65%)", filter: "blur(30px)" }} />
        <div className="absolute -bottom-36 -right-36 w-[550px] h-[550px] rounded-full morphing-blob"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.09) 0%, transparent 65%)", animationDelay: "2s", filter: "blur(30px)" }} />
        <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] rounded-full morphing-blob"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 65%)", animationDelay: "3.5s", filter: "blur(30px)" }} />
        <div className="absolute bottom-1/4 left-1/5 w-[380px] h-[380px] rounded-full morphing-blob"
          style={{ background: "radial-gradient(circle, rgba(236,72,153,0.06) 0%, transparent 65%)", animationDelay: "5s", filter: "blur(30px)" }} />
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full morphing-blob"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 65%)", animationDelay: "7s", filter: "blur(40px)" }} />
      </div>

      {/* ===== PARTICLES (45 colorful, with trails) ===== */}
      {mounted && particles.map((p) => (
        <motion.div key={p.id} className="absolute z-[2] rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 6}px ${p.color}, 0 0 ${p.size * 12}px ${p.color}44`,
          }}
          animate={{
            y: [0, -p.drift, p.drift * 0.5, -p.drift * 0.8, 0],
            x: [0, p.drift * 0.6, -p.drift * 0.4, p.drift * 0.7, 0],
            opacity: [0.1, 0.9, 0.3, 0.8, 0.1],
            scale: [0.8, 1.2, 0.9, 1.1, 0.8],
          }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* ===== VIGNETTE OVERLAY for cinematic depth ===== */}
      <div className="absolute inset-0 z-[3] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(10,25,47,0.4) 80%, rgba(10,25,47,0.8) 100%)" }} />

      {/* ===== HORIZONTAL SCAN LINE for premium feel ===== */}
      <motion.div className="absolute inset-0 z-[3] pointer-events-none overflow-hidden"
        style={{ opacity: 0.03 }}>
        <motion.div className="absolute w-full h-[1px]"
          style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)", boxShadow: "0 0 20px rgba(212,175,55,0.5)" }}
          animate={{ y: ["-10%", "110%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }} />
      </motion.div>

      {/* ===== MAIN CONTENT (with mouse parallax) ===== */}
      <motion.div className="relative z-10 text-center px-5 max-w-5xl mx-auto w-full pt-8 pb-10 md:pt-14 md:pb-16"
        style={{ opacity: contentOpacity, y: contentY, x: parallax.tx, rotateY: parallax.ty * 0.3 }}>
        <motion.div variants={stagger} initial="hidden" animate="visible">

          {/* ===== 1. LOGO (below header, big centered emblem) ===== */}
          <motion.div variants={fadeUp} className="flex justify-center mb-8 md:mb-10"
            onMouseEnter={() => setLogoHovered(true)} onMouseLeave={() => setLogoHovered(false)}>
            <motion.div className="relative w-[130px] h-[130px] md:w-[170px] md:h-[170px] flex items-center justify-center cursor-pointer"
              style={{ perspective: "1000px" }}
              whileHover={{ scale: 1.08, rotateY: 10 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}>

              {/* Outermost ring - pulsing gold */}
              <div className="absolute rounded-full pointer-events-none" style={{ inset: "-14px" }}>
                <motion.div className="absolute inset-0 rounded-full border-2 border-gold/20"
                  animate={{ scale: [1, 1.06, 1], opacity: [0.15, 0.4, 0.15] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} />
              </div>

              {/* Second ring - purple pulse */}
              <div className="absolute rounded-full pointer-events-none" style={{ inset: "-24px" }}>
                <motion.div className="absolute inset-0 rounded-full border border-purple-400/15"
                  animate={{ scale: [1.02, 1.1, 1.02], opacity: [0.08, 0.25, 0.08], rotate: [0, 90, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }} />
              </div>

              {/* Third ring - blue pulse */}
              <div className="absolute rounded-full pointer-events-none" style={{ inset: "-34px" }}>
                <motion.div className="absolute inset-0 rounded-full border border-blue-400/10"
                  animate={{ scale: [1.05, 1.13, 1.05], opacity: [0.05, 0.18, 0.05], rotate: [0, -60, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }} />
              </div>

              {/* Conic rainbow spinning border */}
              <motion.div className="absolute inset-0 rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, #D4AF37, #ec4899, #a855f7, #3b82f6, #06b6d4, #22c55e, #f59e0b, #D4AF37)",
                  padding: "3.5px",
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }} />

              {/* Inner glow ring */}
              <motion.div className="absolute inset-[2px] rounded-full"
                style={{ border: "1px solid rgba(212,175,55,0.25)" }}
                animate={{ borderColor: logoHovered ? "rgba(168,85,247,0.4)" : "rgba(212,175,55,0.25)" }}
                transition={{ duration: 0.5 }} />

              {/* Ambient glow */}
              <div className="absolute -inset-4 rounded-full"
                style={{
                  background: "radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)",
                  filter: "blur(20px)",
                  transition: "all 0.5s",
                }} />

              {/* Logo image */}
              <img src="/images/ba-logo.svg" alt="BA Hospitality"
                className="w-full h-full object-contain relative z-10"
                style={{
                  filter: "drop-shadow(0 0 40px rgba(212,175,55,0.6)) drop-shadow(0 0 80px rgba(212,175,55,0.2))",
                  transition: "filter 0.5s",
                }} />
            </motion.div>
          </motion.div>

          {/* ===== 2. PREMIUM BADGE (enhanced with aurora border) ===== */}
          <motion.div variants={fadeUp} className="flex justify-center mb-6 md:mb-7">
            <motion.div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full cursor-default relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(168,85,247,0.1))",
                border: "1.5px solid rgba(212,175,55,0.35)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 0 30px rgba(212,175,55,0.1), inset 0 0 20px rgba(212,175,55,0.05)",
              }}
              whileHover={{ scale: 1.08, borderColor: "rgba(212,175,55,0.6)", boxShadow: "0 0 50px rgba(212,175,55,0.2), inset 0 0 30px rgba(212,175,55,0.08)" }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}>
              {/* Aurora border effect on badge */}
              <motion.div className="absolute inset-0 rounded-full"
                style={{ padding: "1.5px", background: "conic-gradient(from 0deg, #D4AF37, #a855f7, #3b82f6, #22c55e, #D4AF37)", WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude", opacity: 0.4 }}
                animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} />
              {/* Badge shimmer */}
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(120deg, transparent 20%, rgba(212,175,55,0.15) 40%, rgba(212,175,55,0.25) 50%, rgba(168,85,247,0.1) 60%, transparent 80%)", animation: "shimmer 3.5s ease-in-out infinite" }} />
              <motion.span animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.25, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
                <Sparkles size={15} style={{ color: "#fbbf24", filter: "drop-shadow(0 0 8px rgba(251,191,36,0.7))" }} />
              </motion.span>
              <span className="font-sans-body text-xs md:text-sm font-bold uppercase tracking-[0.4em] relative z-10"
                style={{ color: "#fcd34d", textShadow: "0 0 30px rgba(251,191,36,0.6), 0 0 60px rgba(251,191,36,0.25)" }}>
                Premium Hospitality
              </span>
              <motion.span animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}>
                <Shield size={14} style={{ color: "#c084fc", filter: "drop-shadow(0 0 8px rgba(168,85,247,0.6))" }} />
              </motion.span>
            </motion.div>
          </motion.div>

          {/* ===== 3. HEADING with colorful cycling gradient ===== */}
          <motion.div variants={fadeUp} className="mb-6 md:mb-7 overflow-hidden">
            <motion.h1
              className="font-serif-display text-[3rem] sm:text-6xl md:text-7xl lg:text-[5.8rem] font-black leading-[1.05]"
              key={headingGrad}
              initial={{ y: 40, opacity: 0, filter: "blur(14px)", scale: 0.96 }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)", scale: 1 }}
              exit={{ y: -40, opacity: 0, filter: "blur(14px)", scale: 0.96 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: `linear-gradient(135deg, ${currentGrad[0]} 0%, ${currentGrad[1]} 25%, ${currentGrad[2]} 50%, ${currentGrad[3]} 75%, ${currentGrad[4]} 100%)`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                filter: "drop-shadow(0 0 50px rgba(251,191,36,0.3)) drop-shadow(0 0 100px rgba(251,191,36,0.1))",
                letterSpacing: "-0.02em",
              }}>
              Elevating Hospitality
            </motion.h1>
          </motion.div>

          {/* ===== 4. SUBHEADING with color-synced highlight ===== */}
          <motion.div variants={fadeUp} className="mb-12 md:mb-14 overflow-hidden">
            <motion.p
              className="font-sans-body text-base md:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed font-medium px-2"
              style={{ color: "#cbd5e1", textShadow: "0 2px 10px rgba(0,0,0,0.8), 0 4px 20px rgba(0,0,0,0.5)" }}>
              Where Luxury Meets Warm Himalayan Hospitality — Crafting Unforgettable Moments in{" "}
              <AnimatePresence mode="wait">
                <motion.span
                  key={headingGrad}
                  className="font-extrabold inline-block"
                  initial={{ y: 15, opacity: 0, filter: "blur(8px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -15, opacity: 0, filter: "blur(8px)" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    color: currentGrad[1],
                    textShadow: `0 0 25px ${currentGrad[1]}66, 0 0 50px ${currentGrad[1]}33, 0 0 100px ${currentGrad[1]}1a`,
                  }}>
                  Dehradun
                </motion.span>
              </AnimatePresence>
            </motion.p>
          </motion.div>

          {/* ===== 5. CTA BUTTONS with 3D tilt + glare ===== */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-5 sm:gap-6 justify-center items-center mb-12 md:mb-14" style={{ perspective: "1200px" }}>
            {/* Book a Table — Gold solid with 3D */}
            <motion.div onMouseMove={btn1.onMove} onMouseLeave={btn1.onLeave} style={btn1.css} className="cursor-pointer">
              <motion.button onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
                className="relative px-11 py-[19px] rounded-2xl font-sans-body font-extrabold uppercase tracking-[0.15em] text-[15px] overflow-hidden group"
                style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #fde68a 40%, #D4AF37 80%, #B8962E 100%)",
                  color: "#0a192f",
                  boxShadow: "0 12px 45px rgba(212,175,55,0.4), 0 4px 15px rgba(212,175,55,0.2), 0 0 0 1px rgba(212,175,55,0.3)",
                  transformStyle: "preserve-3d",
                }}
                whileHover={{ boxShadow: "0 16px 60px rgba(212,175,55,0.5), 0 0 0 2px rgba(251,191,36,0.5), 0 0 80px rgba(212,175,55,0.15)" }}
                whileTap={{ scale: 0.95 }}>
                {/* Glare effect */}
                <motion.div className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)",
                    x: btn1.glareX, y: btn1.glareY, opacity: 0.6,
                  }} />
                {/* Shimmer sweep */}
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.4) 45%, rgba(255,255,255,0.6) 55%, transparent 80%)" }} />
                <span className="relative z-10 flex items-center gap-3 font-bold" style={{ transform: "translateZ(20px)" }}>
                  Book a Table
                  <motion.span animate={{ x: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
                    <ArrowRight size={18} strokeWidth={2.5} />
                  </motion.span>
                </span>
              </motion.button>
            </motion.div>

            {/* Explore Hotel — Glass outline with 3D */}
            <motion.div onMouseMove={btn2.onMove} onMouseLeave={btn2.onLeave} style={btn2.css} className="cursor-pointer">
              <motion.button onClick={() => document.getElementById("hotel")?.scrollIntoView({ behavior: "smooth" })}
                className="relative px-11 py-[19px] rounded-2xl font-sans-body font-extrabold uppercase tracking-[0.15em] text-[15px] overflow-hidden group"
                style={{
                  border: "2px solid rgba(251,191,36,0.5)",
                  color: "#fef3c7",
                  background: "rgba(212,175,55,0.06)",
                  backdropFilter: "blur(16px)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3), inset 0 0 20px rgba(212,175,55,0.04)",
                  transformStyle: "preserve-3d",
                }}
                whileHover={{
                  boxShadow: "0 0 50px rgba(212,175,55,0.3), 0 0 100px rgba(212,175,55,0.1), inset 0 0 40px rgba(212,175,55,0.08), 0 0 0 2px rgba(251,191,36,0.6)",
                  borderColor: "rgba(251,191,36,0.8)",
                }}
                whileTap={{ scale: 0.95 }}>
                {/* Glare */}
                <motion.div className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    background: "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.15) 0%, transparent 60%)",
                    x: btn2.glareX, y: btn2.glareY, opacity: 0.5,
                  }} />
                {/* Hover gradient fill */}
                <span className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.15), transparent 50%, rgba(168,85,247,0.12))" }} />
                <span className="relative z-10 flex items-center gap-3 font-bold" style={{ transform: "translateZ(20px)" }}>
                  Explore Hotel
                  <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
                    <ChevronDown size={18} strokeWidth={2.5} style={{ transform: "rotate(-90deg)" }} />
                  </motion.span>
                </span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* ===== 6. INFO CARDS — Expert 3D with per-card tilt, glare, glow ===== */}
          <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 max-w-3xl mx-auto w-full" style={{ perspective: "1200px" }}>
            {infoCards.map((card, i) => {
              const Icon = card.icon;
              const isHovered = hoveredCard === i;
              return (
                <motion.div key={card.label}
                  onClick={i === 2 ? () => window.open(`tel:${brandData.phone.replace(/\s/g, "")}`, "_self") : i === 3 ? () => window.open(brandData.mapDirectionsUrl || "#", "_blank") : undefined}
                  onMouseMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    const x = (e.clientX - r.left) / r.width - 0.5;
                    const y = (e.clientY - r.top) / r.height - 0.5;
                    e.currentTarget.style.transform = `perspective(800px) rotateY(${x * 18}deg) rotateX(${-y * 14}deg) scale(${isHovered ? 1.08 : 1.03}) translateY(${isHovered ? -10 : -4}px)`;
                    const glare = e.currentTarget.querySelector('.card-glare') as HTMLElement;
                    if (glare) { glare.style.background = `radial-gradient(circle at ${(x+0.5)*100}% ${(y+0.5)*100}%, rgba(255,255,255,0.35) 0%, transparent 60%)`; }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg) scale(1) translateY(0px)";
                    e.currentTarget.style.transition = "transform 0.5s cubic-bezier(0.22,1,0.36,1)";
                    const glare = e.currentTarget.querySelector('.card-glare') as HTMLElement;
                    if (glare) { glare.style.background = "radial-gradient(circle at 50% 50%, rgba(255,255,255,0) 0%, transparent 60%)"; }
                  }}
                  onMouseEnter={() => setHoveredCard(i)}
                  className="relative rounded-2xl cursor-pointer group overflow-hidden"
                  style={{
                    background: card.bg,
                    boxShadow: isHovered
                      ? `0 20px 60px ${card.shadowColor}, 0 0 0 2px rgba(255,255,255,0.25), 0 0 80px ${card.glow}`
                      : `0 6px 24px rgba(0,0,0,0.35), 0 0 40px ${card.glow.replace("0.5","0.1")}`,
                    transformStyle: "preserve-3d",
                    minHeight: "110px",
                    transition: "box-shadow 0.4s ease, background 0.4s ease",
                  }}
                  initial={{ opacity: 0, y: 60, scale: 0.7, rotateX: 25, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0, filter: "blur(0px)" }}
                  transition={{ delay: 1.2 + i * 0.12, type: "spring", stiffness: 180, damping: 16 }}>

                  {/* Dynamic glare overlay */}
                  <div className="card-glare absolute inset-0 rounded-2xl pointer-events-none z-20"
                    style={{ background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0) 0%, transparent 60%)", transition: "background 0.15s ease" }} />

                  {/* Top shine sweep on hover */}
                  <div className="absolute inset-0 rounded-2xl pointer-events-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-600"
                    style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.08) 100%)" }} />

                  {/* Bottom reflection glow */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[85%] h-[18px] rounded-full pointer-events-none blur-md"
                    style={{ background: card.glow, opacity: isHovered ? 0.7 : 0.25, transition: "opacity 0.4s ease" }} />

                  {/* Animated spinning ring behind icon */}
                  <div className="absolute top-2 right-2 w-8 h-8 rounded-full pointer-events-none"
                    style={{ border: `1.5px solid rgba(255,255,255,0.15)`, opacity: isHovered ? 1 : 0 }}>
                    <motion.div className="absolute inset-[-3px] rounded-full"
                      style={{ border: `1px dashed ${card.ringColor}60` }}
                      animate={isHovered ? { rotate: 360, scale: [1, 1.3, 1] } : { rotate: 0, scale: 1 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
                  </div>

                  {/* Corner accent dots */}
                  <div className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full pointer-events-none"
                    style={{ background: "rgba(255,255,255,0.35)", boxShadow: `0 0 6px ${card.ringColor}80`, opacity: isHovered ? 1 : 0.5, transition: "opacity 0.3s" }} />
                  <div className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full pointer-events-none"
                    style={{ background: "rgba(255,255,255,0.25)", boxShadow: `0 0 6px ${card.ringColor}60`, opacity: isHovered ? 1 : 0.4, transition: "opacity 0.3s" }} />

                  {/* Card content — perfectly centered, equal layout */}
                  <motion.div className="relative z-10 flex flex-col items-center justify-center text-center px-3 py-5 sm:py-6 w-full gap-2"
                    style={{ transform: "translateZ(30px)" }}>
                    {/* Icon with animated ring on hover */}
                    <motion.div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11"
                      animate={isHovered ? { scale: [1, 1.2, 1.1, 1.15, 1], rotate: [0, 8, -8, 4, 0] } : {}}
                      transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 12 }}>
                      <Icon size={22} style={{ color: card.iconColor, strokeWidth: 2.2, filter: isHovered ? `drop-shadow(0 0 10px ${card.iconColor}aa) drop-shadow(0 0 20px ${card.iconColor}44)` : "drop-shadow(0 2px 4px rgba(0,0,0,0.2))" }} />
                    </motion.div>
                    <span className="font-sans-body text-[13px] sm:text-[14px] font-extrabold leading-tight whitespace-nowrap tracking-wide"
                      style={{ color: card.text, textShadow: isHovered ? `0 0 20px ${card.text === "#0a192f" ? "rgba(251,191,36,0.4)" : "rgba(255,255,255,0.3)"}` : "none" }}>
                      {card.label}
                    </span>
                    <span className="font-sans-body text-[10px] sm:text-[11px] leading-tight font-semibold whitespace-nowrap opacity-80"
                      style={{ color: card.text }}>
                      {card.sub}
                    </span>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>

        </motion.div>
      </motion.div>

      {/* ===== SCROLL INDICATOR ===== */}
      <motion.div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5 cursor-pointer"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 0.9, type: "spring", stiffness: 200 }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        whileHover={{ scale: 1.15, y: -3 }}
        whileTap={{ scale: 0.9 }}>
        <span className="text-[11px] uppercase tracking-[0.4em] font-sans-body font-bold px-6 py-2.5 rounded-full relative overflow-hidden"
          style={{
            color: "#fde68a",
            background: "rgba(212,175,55,0.08)",
            border: "1.5px solid rgba(212,175,55,0.3)",
            textShadow: "0 0 15px rgba(212,175,55,0.4)",
          }}>
          {/* Pill shimmer */}
          <span className="absolute inset-0"
            style={{ background: "linear-gradient(120deg, transparent 25%, rgba(212,175,55,0.15) 45%, rgba(212,175,55,0.25) 55%, transparent 75%)", animation: "shimmer 3.5s ease-in-out infinite" }} />
          <span className="relative z-10">Scroll Down</span>
        </span>
        <motion.div animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ color: "#fbbf24", filter: "drop-shadow(0 0 12px rgba(251,191,36,0.7))" }}>
          <ChevronDown size={22} />
        </motion.div>
      </motion.div>
    </section>
  );
}