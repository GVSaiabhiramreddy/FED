"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Sparkles, Navigation } from "lucide-react";
import { brandData } from "@/data/site-data";

/* ===== DATA ===== */
const particles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3.5 + 1.5,
  color: ["#D4AF37", "#a855f7", "#3b82f6", "#22c55e", "#f59e0b", "#ec4899", "#06b6d4"][i % 7],
  delay: Math.random() * 5,
  duration: Math.random() * 4 + 6,
}));

const chips = [
  { emoji: "\u2B50", label: "4.8 Rating", sub: "Google Reviews", c: "#fbbf24", cLight: "#fef9c3" },
  { emoji: "\uD83D\uDD50", label: "24/7 Service", sub: "Always Available", c: "#4ade80", cLight: "#d1fae5" },
  { emoji: "\uD83D\uDCDE", label: brandData.phone, sub: "Call Us Now", c: "#60a5fa", cLight: "#dbeafe" },
  { emoji: "\uD83D\uDCCD", label: "Jolly Grant", sub: "Dehradun, UK", c: "#c084fc", cLight: "#ede9fe" },
];

/* ===== 3D TILT HOOK ===== */
function useTilt(deg = 10) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sp = { stiffness: 250, damping: 22, mass: 0.4 };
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

/* ===== STAGGER ===== */
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/* ===== ANIMATED GRADIENT TEXT (colorful cycling) ===== */
const gradientColors = [
  ["#fef3c7", "#fbbf24", "#ffffff", "#fbbf24", "#fef3c7"],
  ["#c4b5fd", "#a855f7", "#ffffff", "#ec4899", "#fda4af"],
  ["#7dd3fc", "#3b82f6", "#ffffff", "#22c55e", "#4ade80"],
];
let colorCycleFrame = 0;

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.55], [0, -70]);
  const overlayAlpha = useTransform(scrollYProgress, [0, 0.4], [0.78, 0.96]);

  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [headingGrad, setHeadingGrad] = useState(0);
  const [subGrad, setSubGrad] = useState(0);

  useEffect(() => setMounted(true), []);

  // Cycle heading gradient through gold → purple → blue palettes
  useEffect(() => {
    const iv = setInterval(() => {
      setHeadingGrad((p) => (p + 1) % gradientColors.length);
    }, 3500);
    return () => clearInterval(iv);
  }, []);

  // Cycle subtitle through accent colors
  const subColors = ["#F8FAFC", "#fde68a", "#c4b5fd", "#7dd3fc", "#86efac"];
  const [subColor, setSubColor] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => {
      setSubColor((p) => (p + 1) % subColors.length);
    }, 2800);
    return () => clearInterval(iv);
  }, []);

  const btn1 = useTilt(12);
  const btn2 = useTilt(12);

  const currentGrad = gradientColors[headingGrad];

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pb-24 md:pb-32">

      {/* ===== BG IMAGE + OVERLAY ===== */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY, scale: bgScale }}>
        <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80" alt="" className="w-full h-full object-cover" />
        <motion.div className="absolute inset-0" style={{
          background: "linear-gradient(180deg, rgba(10,25,47,0.82) 0%, rgba(10,25,47,0.68) 40%, rgba(10,25,47,0.88) 70%, #0a192f 100%)",
          opacity: overlayAlpha,
        }} />
      </motion.div>

      {/* ===== AMBIENT ORBS ===== */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-[600px] h-[600px] rounded-full morphing-blob" style={{ background: "radial-gradient(circle, rgba(212,175,55,0.14) 0%, transparent 65%)" }} />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full morphing-blob" style={{ background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 65%)", animationDelay: "2s" }} />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full morphing-blob" style={{ background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 65%)", animationDelay: "3.5s" }} />
        <div className="absolute bottom-1/3 left-1/5 w-[350px] h-[350px] rounded-full morphing-blob" style={{ background: "radial-gradient(circle, rgba(236,72,153,0.07) 0%, transparent 65%)", animationDelay: "5s" }} />
      </div>

      {/* ===== PARTICLES ===== */}
      {mounted && particles.map((p) => (
        <motion.div key={p.id} className="absolute z-[2] rounded-full pointer-events-none"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, backgroundColor: p.color, boxShadow: `0 0 ${p.size * 5}px ${p.color}` }}
          animate={{ y: [0, -45, 12, -28, 0], x: [0, 22, -18, 28, 0], opacity: [0.15, 0.85, 0.35, 0.75, 0.15] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* ===== CONTENT ===== */}
      <motion.div className="relative z-10 text-center px-5 max-w-5xl mx-auto w-full" style={{ opacity, y }}>
        <motion.div variants={stagger} initial="hidden" animate="visible">

          {/* ---- LOGO ---- */}
          <motion.div variants={fadeUp} className="flex justify-center mb-8 md:mb-10">
            <motion.div className="relative w-[120px] h-[120px] md:w-[150px] md:h-[150px] flex items-center justify-center cursor-pointer"
              whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}>
              {/* Outer rings — clipped to prevent overlap */}
              <div className="absolute rounded-full pointer-events-none" style={{ inset: "-8px", overflow: "visible" }}>
                <motion.div className="absolute inset-0 rounded-full border-2 border-gold/30"
                  animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.5, 0.15] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
              </div>
              <div className="absolute rounded-full pointer-events-none" style={{ inset: "-16px", overflow: "visible" }}>
                <motion.div className="absolute inset-0 rounded-full border border-purple-400/20"
                  animate={{ scale: [1.04, 1.12, 1.04], opacity: [0.08, 0.28, 0.08] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }} />
              </div>
              {/* Spinning conic ring */}
              <motion.div className="absolute inset-0 rounded-full"
                style={{ background: "conic-gradient(from 0deg, #D4AF37, #ec4899, #a855f7, #3b82f6, #06b6d4, #22c55e, #D4AF37)", padding: "3px", WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }}
                animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} />
              {/* Glow */}
              <div className="absolute inset-0 rounded-full" style={{ boxShadow: "0 0 50px rgba(212,175,55,0.3), 0 0 100px rgba(212,175,55,0.1)" }} />
              {/* Logo image */}
              <img src="/images/ba-logo.svg" alt="BA Hospitality" className="w-full h-full object-contain relative z-10"
                style={{ filter: "drop-shadow(0 0 35px rgba(212,175,55,0.5))" }} />
            </motion.div>
          </motion.div>

          {/* ---- PREMIUM BADGE ---- */}
          <motion.div variants={fadeUp} className="flex justify-center mb-6 md:mb-8">
            <motion.div className="inline-flex items-center gap-2 px-5 py-2 rounded-full cursor-default"
              style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)", backdropFilter: "blur(12px)" }}
              whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(212,175,55,0.2)" }}>
              <motion.span animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
                <Sparkles size={12} style={{ color: "#fbbf24" }} />
              </motion.span>
              <span className="font-sans-body text-xs md:text-[13px] font-semibold uppercase tracking-[0.3em]"
                style={{ color: "#fcd34d", textShadow: "0 0 15px rgba(251,191,36,0.3)" }}>
                Premium Hospitality
              </span>
            </motion.div>
          </motion.div>

          {/* ---- BRAND NAME with color transition ---- */}
          <motion.div variants={fadeUp} className="mb-5 md:mb-6 overflow-hidden">
            <motion.p
              className="font-sans-body text-lg md:text-xl lg:text-2xl uppercase tracking-[0.4em] font-bold"
              key={subColor}
              initial={{ y: 20, opacity: 0, filter: "blur(8px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -20, opacity: 0, filter: "blur(8px)" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ color: subColors[subColor], textShadow: `0 0 30px ${subColors[subColor]}33, 0 2px 15px rgba(0,0,0,0.95)` }}>
              BA Hospitality
            </motion.p>
          </motion.div>

          {/* ---- HEADING with cycling colorful gradient ---- */}
          <motion.div variants={fadeUp} className="mb-6 md:mb-7 overflow-hidden">
            <motion.h1
              className="font-serif-display text-[2.8rem] md:text-7xl lg:text-[5.5rem] font-extrabold leading-[1.1]"
              key={headingGrad}
              initial={{ y: 30, opacity: 0, filter: "blur(10px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: `linear-gradient(135deg, ${currentGrad[0]} 0%, ${currentGrad[1]} 20%, ${currentGrad[2]} 45%, ${currentGrad[3]} 65%, ${currentGrad[4]} 100%)`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                filter: "drop-shadow(0 0 40px rgba(251,191,36,0.25))",
              }}>
              Elevating Experiences
            </motion.h1>
          </motion.div>

          {/* ---- DESCRIPTION with highlight transition ---- */}
          <motion.div variants={fadeUp} className="mb-12 md:mb-14 overflow-hidden">
            <motion.p
              className="font-sans-body text-lg md:text-xl lg:text-[22px] max-w-2xl mx-auto leading-relaxed font-medium px-2"
              style={{ color: "#FFFFFF", textShadow: "0 1px 3px rgba(0,0,0,1), 0 4px 20px rgba(0,0,0,0.8), 0 0 40px rgba(0,0,0,0.6)" }}>
              Where Luxury Meets Warm Hospitality — crafting unforgettable moments
              at{" "}
              <AnimatePresence mode="wait">
                <motion.span
                  key={headingGrad}
                  className="font-extrabold inline-block"
                  initial={{ y: 12, opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -12, opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ color: currentGrad[1], textShadow: `0 0 20px ${currentGrad[1]}55, 0 0 40px ${currentGrad[1]}33` }}>
                  Hotel Himalayan
                </motion.span>
              </AnimatePresence>
              {", "}Dehradun
            </motion.p>
          </motion.div>

          {/* ---- INFO CHIPS ---- */}
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12 md:mb-14">
            {chips.map((chip, i) => (
              <motion.a key={chip.label}
                href={i === 2 ? `tel:${brandData.phone.replace(/\s/g, "")}` : i === 3 ? brandData.socialLinks.whatsapp : undefined}
                target={i === 3 ? "_blank" : undefined} rel={i === 3 ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-2xl cursor-pointer group relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${chip.c}22, ${chip.c}10)`,
                  border: `1.5px solid ${chip.c}55`,
                  backdropFilter: "blur(20px)",
                  transformStyle: "preserve-3d",
                  perspective: "800px",
                  boxShadow: hovered === i ? `0 8px 32px ${chip.c}45, 0 0 0 1px ${chip.c}35` : `0 2px 12px ${chip.c}20`,
                }}
                initial={{ opacity: 0, y: 25, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.12, type: "spring", stiffness: 220, damping: 22 }}
                whileHover={{ scale: 1.08, y: -5, rotateY: -6, rotateX: 4, transition: { type: "spring", stiffness: 300, damping: 18 } }}
                whileTap={{ scale: 0.94 }}
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}>
                {/* Hover shimmer */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ background: `linear-gradient(120deg, transparent 25%, ${chip.c}20 45%, ${chip.c}30 55%, transparent 75%)` }} />
                {/* Colored left accent bar */}
                <div className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full transition-all duration-300"
                  style={{ background: chip.c, opacity: hovered === i ? 1 : 0.4, boxShadow: hovered === i ? `0 0 10px ${chip.c}` : "none" }} />
                <motion.span className="text-xl sm:text-2xl relative z-10 pl-1"
                  animate={hovered === i ? { scale: [1, 1.25, 1], rotate: [0, 12, -12, 0] } : {}}
                  transition={{ duration: 0.45 }}>
                  {chip.emoji}
                </motion.span>
                <div className="flex flex-col items-start relative z-10">
                  <span className="font-sans-body text-sm sm:text-[15px] font-extrabold leading-tight transition-colors duration-300"
                    style={{ color: hovered === i ? chip.cLight : chip.c, textShadow: `0 0 18px ${chip.c}50, 0 0 4px ${chip.c}30` }}>
                    {chip.label}
                  </span>
                  <span className="font-sans-body text-[10px] sm:text-xs leading-tight font-semibold"
                    style={{ color: `${chip.c}bb` }}>
                    {chip.sub}
                  </span>
                </div>
                <motion.div className="relative z-10 ml-0.5" animate={hovered === i ? { x: [0, 5, 0] } : { x: 0, opacity: 0 }}
                  transition={{ duration: 0.5, repeat: hovered === i ? Infinity : 0 }}>
                  <ArrowRight size={13} style={{ color: chip.c }} />
                </motion.div>
              </motion.a>
            ))}
          </motion.div>

          {/* ---- CTA BUTTONS ---- */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-5 justify-center items-center" style={{ perspective: "1200px" }}>
            {/* Book a Table */}
            <motion.div onMouseMove={btn1.onMove} onMouseLeave={btn1.onLeave} style={btn1.css} className="cursor-pointer">
              <motion.button onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
                className="relative px-10 py-[18px] rounded-2xl font-sans-body font-extrabold uppercase tracking-[0.15em] text-[15px] overflow-hidden group"
                style={{ background: "linear-gradient(135deg, #D4AF37 0%, #fde68a 45%, #D4AF37 100%)", color: "#0a192f", boxShadow: "0 10px 40px rgba(212,175,55,0.35), 0 0 0 1px rgba(212,175,55,0.2)" }}
                whileTap={{ scale: 0.96 }}>
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(120deg, transparent 25%, rgba(255,255,255,0.35) 45%, rgba(255,255,255,0.5) 55%, transparent 75%)" }} />
                <span className="relative z-10 flex items-center gap-2.5 font-bold">
                  Book a Table
                  <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
                    <ArrowRight size={17} strokeWidth={2.5} />
                  </motion.span>
                </span>
              </motion.button>
            </motion.div>

            {/* Explore Hotel */}
            <motion.div onMouseMove={btn2.onMove} onMouseLeave={btn2.onLeave} style={btn2.css} className="cursor-pointer">
              <motion.button onClick={() => document.getElementById("hotel")?.scrollIntoView({ behavior: "smooth" })}
                className="relative px-10 py-[18px] rounded-2xl font-sans-body font-extrabold uppercase tracking-[0.15em] text-[15px] overflow-hidden group"
                style={{ border: "2px solid rgba(251,191,36,0.6)", color: "#fef3c7", background: "rgba(212,175,55,0.08)", backdropFilter: "blur(12px)" }}
                whileHover={{ boxShadow: "0 0 40px rgba(212,175,55,0.25), 0 0 80px rgba(212,175,55,0.1), inset 0 0 30px rgba(212,175,55,0.06)" }}
                whileTap={{ scale: 0.96 }}>
                <span className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.12), transparent 50%, rgba(168,85,247,0.1))" }} />
                <span className="relative z-10 flex items-center gap-2.5 font-bold">
                  Explore Hotel
                  <motion.span animate={{ y: [0, 3, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
                    <ChevronDown size={17} strokeWidth={2.5} style={{ transform: "rotate(-90deg)" }} />
                  </motion.span>
                </span>
              </motion.button>
            </motion.div>
          </motion.div>

        </motion.div>
      </motion.div>

      {/* ===== SCROLL INDICATOR ===== */}
      <motion.div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, duration: 0.8 }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        whileHover={{ scale: 1.12, y: -2 }} whileTap={{ scale: 0.9 }}>
        <span className="text-[11px] uppercase tracking-[0.35em] font-sans-body font-bold px-5 py-2 rounded-full"
          style={{ color: "#fde68a", background: "rgba(212,175,55,0.1)", border: "1.5px solid rgba(212,175,55,0.3)", textShadow: "0 0 12px rgba(212,175,55,0.35)" }}>
          Scroll Down
        </span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ color: "#fbbf24", filter: "drop-shadow(0 0 10px rgba(251,191,36,0.6))" }}>
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}