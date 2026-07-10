"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ChevronDown, ArrowRight, Sparkles, Clock, Phone, MapPin, Star, UtensilsCrossed } from "lucide-react";
import { brandData } from "@/data/site-data";

/* ===== SUBTLE PARTICLE DATA (gold/white only) ===== */
const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  color: i % 3 === 0 ? "#D4AF37" : i % 3 === 1 ? "rgba(212,175,55,0.5)" : "rgba(255,255,255,0.25)",
  delay: Math.random() * 6,
  duration: Math.random() * 5 + 8,
  drift: Math.random() * 20 + 8,
}));

/* ===== COLORFUL INFO CARDS — inspired by the reference design ===== */
const infoCards = [
  {
    icon: Star,
    label: "4.8 Rating",
    sub: "Google Reviews",
    gradient: "linear-gradient(135deg, rgba(212,175,55,0.2) 0%, rgba(245,215,122,0.1) 100%)",
    border: "rgba(212,175,55,0.35)",
    iconBg: "rgba(212,175,55,0.2)",
    iconColor: "#D4AF37",
    textColor: "#FFFFFF",
    subColor: "rgba(255,255,255,0.7)",
    shadow: "0 8px 32px rgba(212,175,55,0.15), 0 2px 8px rgba(0,0,0,0.3)",
    hoverShadow: "0 12px 40px rgba(212,175,55,0.25), 0 4px 12px rgba(0,0,0,0.4)",
  },
  {
    icon: Clock,
    label: "24/7 Service",
    sub: "Always Available",
    gradient: "linear-gradient(135deg, rgba(59,130,246,0.2) 0%, rgba(96,165,250,0.1) 100%)",
    border: "rgba(59,130,246,0.3)",
    iconBg: "rgba(59,130,246,0.2)",
    iconColor: "#60A5FA",
    textColor: "#FFFFFF",
    subColor: "rgba(255,255,255,0.7)",
    shadow: "0 8px 32px rgba(59,130,246,0.12), 0 2px 8px rgba(0,0,0,0.3)",
    hoverShadow: "0 12px 40px rgba(59,130,246,0.2), 0 4px 12px rgba(0,0,0,0.4)",
  },
  {
    icon: Phone,
    label: "Call Us",
    sub: brandData.phone,
    gradient: "linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(52,211,153,0.1) 100%)",
    border: "rgba(16,185,129,0.3)",
    iconBg: "rgba(16,185,129,0.2)",
    iconColor: "#34D399",
    textColor: "#FFFFFF",
    subColor: "rgba(255,255,255,0.7)",
    shadow: "0 8px 32px rgba(16,185,129,0.12), 0 2px 8px rgba(0,0,0,0.3)",
    hoverShadow: "0 12px 40px rgba(16,185,129,0.2), 0 4px 12px rgba(0,0,0,0.4)",
  },
  {
    icon: MapPin,
    label: "Jolly Grant",
    sub: "Dehradun, India",
    gradient: "linear-gradient(135deg, rgba(168,85,247,0.2) 0%, rgba(192,132,252,0.1) 100%)",
    border: "rgba(168,85,247,0.3)",
    iconBg: "rgba(168,85,247,0.2)",
    iconColor: "#C084FC",
    textColor: "#FFFFFF",
    subColor: "rgba(255,255,255,0.7)",
    shadow: "0 8px 32px rgba(168,85,247,0.12), 0 2px 8px rgba(0,0,0,0.3)",
    hoverShadow: "0 12px 40px rgba(168,85,247,0.2), 0 4px 12px rgba(0,0,0,0.4)",
  },
];

/* ===== 3D TILT HOOK — expert-level smooth tilt with dynamic shadow ===== */
function useTilt3D(deg = 8) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sp = { stiffness: 180, damping: 22, mass: 0.5 };

  const rX = useSpring(useTransform(my, [0, 1], [deg, -deg]), sp);
  const rY = useSpring(useTransform(mx, [0, 1], [-deg, deg]), sp);

  /* Glare position follows mouse */
  const glareX = useSpring(useTransform(mx, [0, 1], [0, 100]), { stiffness: 250, damping: 28 });
  const glareY = useSpring(useTransform(my, [0, 1], [0, 100]), { stiffness: 250, damping: 28 });
  const glareOpacity = useSpring(0, { stiffness: 250, damping: 28 });

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }, [mx, my]);

  const onEnter = useCallback(() => {
    glareOpacity.set(0.6);
  }, [glareOpacity]);

  const onLeave = useCallback(() => {
    mx.set(0.5);
    my.set(0.5);
    glareOpacity.set(0);
  }, [mx, my, glareOpacity]);

  return {
    ref, rX, rY, glareX, glareY, glareOpacity,
    onMove, onEnter, onLeave,
    css: { rotateX: rX, rotateY: rY, transformStyle: "preserve-3d" as const },
  };
}

/* ===== CTA BUTTON 3D TILT (smaller angle) ===== */
function useButtonTilt(deg = 4) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sp = { stiffness: 250, damping: 20, mass: 0.4 };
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

/* ===== ANIMATION VARIANTS ===== */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.85, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

/* ===== 3D INFO CARD COMPONENT ===== */
function InfoCard3D({ card, index }: { card: typeof infoCards[0]; index: number }) {
  const tilt = useTilt3D(10);
  const Icon = card.icon;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={tilt.ref}
      variants={scaleIn}
      onMouseMove={tilt.onMove}
      onMouseEnter={(e) => { tilt.onEnter(); setIsHovered(true); }}
      onMouseLeave={() => { tilt.onLeave(); setIsHovered(false); }}
      style={{
        ...tilt.css,
        perspective: "1000px",
        boxShadow: isHovered ? card.hoverShadow : card.shadow,
      }}
      className="relative flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 px-5 py-4 sm:px-6 sm:py-5 rounded-2xl cursor-default overflow-hidden backdrop-blur-md"
    >
      {/* Card gradient background */}
      <div className="absolute inset-0 rounded-2xl" style={{ background: card.gradient }} />

      {/* Card border */}
      <div className="absolute inset-0 rounded-2xl" style={{ border: `1px solid ${card.border}` }} />

      {/* 3D Glare/shine effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden"
        style={{ opacity: tilt.glareOpacity }}
      >
        <motion.div
          className="absolute w-32 h-32 rounded-full"
          style={{
            left: tilt.glareX,
            top: tilt.glareY,
            x: "-50%",
            y: "-50%",
            background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Icon circle */}
      <motion.div
        className="relative z-10 flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center"
        style={{ background: card.iconBg }}
        animate={isHovered ? { scale: 1.1, rotate: [0, 5, -5, 0] } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
      >
        <Icon size={20} style={{ color: card.iconColor }} strokeWidth={2} />
      </motion.div>

      {/* Text content */}
      <div className="relative z-10 text-center sm:text-left min-w-0">
        <p className="font-sans-body text-sm sm:text-base font-bold leading-tight" style={{ color: card.textColor }}>
          {card.label}
        </p>
        <p className="font-sans-body text-xs sm:text-sm mt-1 leading-tight" style={{ color: card.subColor }}>
          {card.sub}
        </p>
      </div>

      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none">
        <div className="absolute top-2 right-2 w-3 h-3 rounded-full" style={{ background: card.iconColor, opacity: 0.15 }} />
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -50]);

  const [mounted, setMounted] = useState(false);
  const btn1 = useButtonTilt(4);
  const btn2 = useButtonTilt(4);

  useEffect(() => setMounted(true), []);

  return (
    <section id="home" ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ paddingTop: "80px" }}>

      {/* ===== BACKGROUND IMAGE + DARK BLUE OVERLAY (like the reference) ===== */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY, scale: bgScale }}>
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
          alt="Hotel Interior"
          className="w-full h-full object-cover"
        />
        {/* Dark blue overlay matching the reference design */}
        <div className="absolute inset-0" style={{
          background: "linear-gradient(180deg, rgba(10,20,45,0.85) 0%, rgba(10,20,45,0.65) 30%, rgba(10,20,45,0.70) 55%, rgba(10,20,45,0.90) 80%, rgba(15,15,15,1) 100%)",
        }} />
      </motion.div>

      {/* ===== AMBIENT COLOR GLOWS (colorful, matching card colors) ===== */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        {/* Gold glow top-left */}
        <div className="absolute top-[5%] left-[10%] w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 65%)", filter: "blur(60px)" }} />
        {/* Blue glow center-right */}
        <div className="absolute top-[30%] right-[5%] w-[350px] h-[350px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 65%)", filter: "blur(50px)" }} />
        {/* Green glow bottom-left */}
        <div className="absolute bottom-[15%] left-[15%] w-[300px] h-[300px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 65%)", filter: "blur(50px)" }} />
        {/* Purple glow bottom-right */}
        <div className="absolute bottom-[10%] right-[10%] w-[280px] h-[280px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 65%)", filter: "blur(40px)" }} />
      </div>

      {/* ===== SUBTLE PARTICLES ===== */}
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
            opacity: [0, 0.5, 0.15, 0.4, 0],
          }}
          transition={{ type: "tween", duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* ===== VIGNETTE ===== */}
      <div className="absolute inset-0 z-[3] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 35%, rgba(10,20,45,0.3) 70%, rgba(10,20,45,0.8) 100%)" }} />

      {/* ===== MAIN CONTENT ===== */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-6xl mx-auto w-full pt-4 pb-6 md:pt-6 md:pb-10"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <motion.div variants={stagger} initial="hidden" animate="visible">

          {/* ===== 1. LOGO ===== */}
          <motion.div variants={fadeUp} className="flex justify-center mb-3 md:mb-4">
            <motion.div
              className="relative w-[72px] h-[72px] md:w-[100px] md:h-[100px] flex items-center justify-center cursor-pointer"
              style={{ perspective: "1000px" }}
              whileHover={{ scale: 1.06, rotateY: 5 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
            >
              {/* Outer glow ring */}
              <div className="absolute -inset-3 rounded-full"
                style={{
                  background: "radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)",
                  filter: "blur(15px)",
                }} />
              {/* Gold border ring */}
              <div className="absolute inset-0 rounded-full border-2 border-gold/40"
                style={{ boxShadow: "0 0 20px rgba(212,175,55,0.2), inset 0 0 20px rgba(212,175,55,0.05)" }} />
              {/* Pulse ring */}
              <motion.div className="absolute rounded-full pointer-events-none" style={{ inset: "-8px" }}>
                <motion.div className="absolute inset-0 rounded-full border border-gold/20"
                  animate={{ scale: [1, 1.06, 1], opacity: [0.15, 0.35, 0.15] }}
                  transition={{ type: "tween", duration: 3.5, repeat: Infinity, ease: "easeInOut" }} />
              </motion.div>
              {/* Logo image */}
              <img src="/images/ba-logo.svg" alt="BA Hospitality"
                className="w-full h-full object-contain relative z-10"
                style={{ filter: "drop-shadow(0 0 25px rgba(212,175,55,0.4))" }} />
            </motion.div>
          </motion.div>

          {/* ===== 2. PREMIUM BADGE ===== */}
          <motion.div variants={fadeUp} className="flex justify-center mb-3 md:mb-4">
            <motion.div
              className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full cursor-default"
              style={{
                background: "rgba(212,175,55,0.1)",
                border: "1px solid rgba(212,175,55,0.25)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 4px 15px rgba(212,175,55,0.1)",
              }}
              whileHover={{ borderColor: "rgba(212,175,55,0.5)", boxShadow: "0 4px 20px rgba(212,175,55,0.2)" }}
              transition={{ duration: 0.3 }}
            >
              <motion.span animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
                transition={{ type: "tween", duration: 3.5, repeat: Infinity, ease: "easeInOut" }}>
                <Sparkles size={14} style={{ color: "#D4AF37" }} />
              </motion.span>
              <span className="font-sans-body text-[11px] md:text-xs font-semibold uppercase tracking-[0.35em]"
                style={{ color: "#D4AF37" }}>
                Premium Hospitality
              </span>
            </motion.div>
          </motion.div>

          {/* ===== 3. HEADING (white text like reference) ===== */}
          <motion.div variants={fadeUp} className="mb-2 md:mb-3">
            <h1 className="font-serif-display text-[2.4rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.1] tracking-tight"
              style={{ color: "#FFFFFF", textShadow: "0 2px 20px rgba(0,0,0,0.3)" }}>
              Experience the Finest
              <br />
              <span className="text-gold-gradient">Dining & Stays</span>
            </h1>
          </motion.div>

          {/* ===== 4. SUBHEADING ===== */}
          <motion.div variants={fadeUp} className="mb-8 md:mb-10">
            <p className="font-sans-body text-sm md:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
              style={{ color: "rgba(255,255,255,0.8)" }}>
              Hotel Himalayan, Dehradun — Where luxury meets warm hospitality.
              Exceptional food, premium stays, and unforgettable moments.
            </p>
          </motion.div>

          {/* ===== 5. COLORFUL 3D INFO CARDS (like the reference design) ===== */}
          <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-8 md:mb-10 max-w-5xl mx-auto">
            {infoCards.map((card, i) => (
              <InfoCard3D key={card.label} card={card} index={i} />
            ))}
          </motion.div>

          {/* ===== 6. CTA BUTTONS (Book a Table + Explore) ===== */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 md:mb-12">
            {/* BOOK A TABLE — Primary gold gradient button */}
            <motion.button
              onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
              onMouseMove={btn1.onMove} onMouseLeave={btn1.onLeave}
              style={{ ...btn1.css, perspective: "800px" }}
              whileHover={{
                scale: 1.06,
                boxShadow: "0 12px 40px rgba(212,175,55,0.35), 0 4px 12px rgba(212,175,55,0.2)",
              }}
              whileTap={{ scale: 0.97 }}
              className="relative px-8 md:px-10 py-3.5 md:py-4 rounded-2xl font-sans-body font-bold uppercase tracking-[0.15em] text-sm md:text-base text-dark-bg overflow-hidden group"
            >
              {/* Button background gradient */}
              <div className="absolute inset-0 bg-gold-gradient" />
              {/* Shine sweep effect */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <motion.div
                  className="absolute w-40 h-full -top-1"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)" }}
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
                />
              </div>
              <span className="relative z-10 flex items-center gap-2">
                <UtensilsCrossed size={18} strokeWidth={2.5} />
                Book a Table
              </span>
            </motion.button>

            {/* EXPLORE — Outlined button */}
            <motion.button
              onMouseMove={btn2.onMove} onMouseLeave={btn2.onLeave}
              style={{ ...btn2.css, perspective: "800px", border: "1.5px solid rgba(212,175,55,0.35)", color: "#D4AF37" }}
              whileHover={{
                scale: 1.06,
                borderColor: "rgba(212,175,55,0.6)",
                boxShadow: "0 8px 30px rgba(212,175,55,0.15)",
              }}
              whileTap={{ scale: 0.97 }}
              className="relative px-8 md:px-10 py-3.5 md:py-4 rounded-2xl font-sans-body font-semibold uppercase tracking-[0.15em] text-sm md:text-base flex items-center gap-2 bg-transparent transition-colors"
            >
              <span>Explore</span>
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight size={16} />
              </motion.span>
            </motion.button>
          </motion.div>

          {/* ===== 7. SCROLL INDICATOR ===== */}
          <motion.div variants={fadeUp} className="flex flex-col items-center gap-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ type: "tween", duration: 2, repeat: Infinity, ease: "easeInOut" }}>
              <ChevronDown size={20} className="text-gold/50" />
            </motion.div>
            <span className="font-sans-body text-[10px] uppercase tracking-[0.3em]" style={{ color: "rgba(255,255,255,0.35)" }}>
              Scroll
            </span>
          </motion.div>

        </motion.div>
      </motion.div>
    </section>
  );
}