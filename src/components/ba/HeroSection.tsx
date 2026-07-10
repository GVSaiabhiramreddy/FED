"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, useInView } from "framer-motion";
import { ChevronDown, Star, Clock, Phone, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { brandData } from "@/data/site-data";

const particles = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 2,
  color: ["#D4AF37", "#a855f7", "#3b82f6", "#22c55e", "#f59e0b", "#ec4899", "#06b6d4"][i % 7],
  delay: Math.random() * 5,
  duration: Math.random() * 4 + 6,
}));

const infoChips = [
  { icon: Star, emoji: "\u2B50", label: "4.8 Rating", color: "#D4AF37", bg: "rgba(212,175,55,0.15)", border: "rgba(212,175,55,0.4)", sublabel: "Google Reviews", glow: "0 0 20px rgba(212,175,55,0.3)" },
  { icon: Clock, emoji: "\uD83D\uDD50", label: "24/7 Service", color: "#4ade80", bg: "rgba(74,222,128,0.18)", border: "rgba(74,222,128,0.5)", sublabel: "Always Available", glow: "0 0 25px rgba(74,222,128,0.35)" },
  { icon: Phone, emoji: "\uD83D\uDCDE", label: brandData.phone, color: "#3b82f6", bg: "rgba(59,130,246,0.15)", border: "rgba(59,130,246,0.4)", sublabel: "Call Us Now", glow: "0 0 20px rgba(59,130,246,0.3)" },
  { icon: MapPin, emoji: "\uD83D\uDCCD", label: "Jolly Grant", color: "#a855f7", bg: "rgba(168,85,247,0.15)", border: "rgba(168,85,247,0.4)", sublabel: "Dehradun, UK", glow: "0 0 20px rgba(168,85,247,0.3)" },
];

/* ---------- 3D tilt hook for buttons ---------- */
function useTilt(intensity = 12) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const spring = { stiffness: 200, damping: 20, mass: 0.5 };
  const rX = useSpring(useTransform(y, [0, 1], [intensity, -intensity]), spring);
  const rY = useSpring(useTransform(x, [0, 1], [-intensity, intensity]), spring);
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  }, [x, y]);
  const onLeave = useCallback(() => { x.set(0.5); y.set(0.5); }, [x, y]);
  return { rotateX: rX, rotateY: rY, onMove, onLeave, style: { rotateX: rX, rotateY: rY, transformStyle: "preserve-3d" as const } };
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -80]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.4], [0.7, 0.95]);

  const [mounted, setMounted] = useState(false);
  const [hoveredChip, setHoveredChip] = useState<number | null>(null);
  useEffect(() => setMounted(true), []);

  const bookTilt = useTilt(14);
  const exploreTilt = useTilt(14);

  return (
    <section id="home" ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* ===== BACKGROUND LAYERS ===== */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY, scale: bgScale }}>
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
          alt="Luxury Hotel"
          className="w-full h-full object-cover"
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-[#0a192f]/80 via-[#0a192f]/70 to-[#0a192f]"
          style={{ opacity: overlayOpacity }}
        />
      </motion.div>

      {/* ===== COLORFUL AMBIENT ORBS ===== */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-[15%] left-[20%] w-[500px] h-[500px] rounded-full morphing-blob" style={{ background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)" }} />
        <div className="absolute bottom-[15%] right-[15%] w-[450px] h-[450px] rounded-full morphing-blob" style={{ background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)", animationDelay: "2s" }} />
        <div className="absolute top-[40%] left-[60%] w-[400px] h-[400px] rounded-full morphing-blob" style={{ background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)", animationDelay: "4s" }} />
        <div className="absolute top-[60%] left-[10%] w-[350px] h-[350px] rounded-full morphing-blob" style={{ background: "radial-gradient(circle, rgba(236,72,153,0.06) 0%, transparent 70%)", animationDelay: "3s" }} />
      </div>

      {/* ===== FLOATING PARTICLES ===== */}
      {mounted && particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute z-[2] rounded-full pointer-events-none"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, backgroundColor: p.color, boxShadow: `0 0 ${p.size * 4}px ${p.color}` }}
          animate={{ y: [0, -40, 15, -25, 0], x: [0, 20, -15, 25, 0], opacity: [0.2, 0.9, 0.4, 0.8, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* ===== MAIN CONTENT ===== */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        {/* ---- LOGO ---- */}
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.2, filter: "blur(10px)" }}
            animate={isInView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-[120px] h-[120px] md:w-[150px] md:h-[150px] flex items-center justify-center cursor-pointer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Spinning conic ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ background: "conic-gradient(from 0deg, #D4AF37, #ec4899, #a855f7, #3b82f6, #22c55e, #D4AF37)", padding: "3px", WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
            {/* Outer glow */}
            <div className="absolute inset-0 rounded-full" style={{ boxShadow: "0 0 50px rgba(212,175,55,0.25), 0 0 100px rgba(212,175,55,0.1), 0 0 150px rgba(168,85,247,0.08)" }} />
            {/* Pulsing ring */}
            <motion.div className="absolute rounded-full border-2 border-gold/25" style={{ inset: "-8px" }} animate={{ scale: [1, 1.07, 1], opacity: [0.15, 0.45, 0.15] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
            {/* Second ring */}
            <motion.div className="absolute rounded-full border border-purple-400/15" style={{ inset: "-16px" }} animate={{ scale: [1.05, 1.12, 1.05], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} />
            {/* Logo image */}
            <img src="/images/ba-logo.svg" alt="BA Hospitality" className="w-full h-full object-contain relative z-10" style={{ filter: "drop-shadow(0 0 35px rgba(212,175,55,0.4))" }} />
          </motion.div>
        </div>

        {/* ---- PREMIUM BADGE ---- */}
        <motion.div
          initial={{ opacity: 0, y: 15, scale: 0.8 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(212,175,55,0.3)" }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 cursor-default"
          style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.2) 0%, rgba(168,85,247,0.15) 50%, rgba(59,130,246,0.15) 100%)", border: "1px solid rgba(212,175,55,0.35)", backdropFilter: "blur(12px)" }}
        >
          <motion.span className="text-base" animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}><Sparkles size={14} style={{ color: "#D4AF37" }} /></motion.span>
          <span className="text-sm font-sans-body font-semibold uppercase tracking-[0.25em]" style={{ color: "#f5d77a", textShadow: "0 0 15px rgba(212,175,55,0.4)" }}>
            Premium Hospitality
          </span>
        </motion.div>

        {/* ---- SUBTITLE ---- */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="font-sans-body text-base md:text-lg uppercase tracking-[0.35em] mb-5 font-medium"
          style={{ color: "#e2e8f0", textShadow: "0 0 20px rgba(255,255,255,0.15), 0 2px 10px rgba(0,0,0,0.8)" }}
        >
          BA Hospitality
        </motion.p>

        {/* ---- MAIN HEADING ---- */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="font-serif-display text-5xl md:text-7xl lg:text-8xl font-bold mb-5 leading-tight"
          style={{ background: "linear-gradient(135deg, #f5d77a 0%, #D4AF37 30%, #ffffff 50%, #D4AF37 70%, #f5d77a 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", filter: "drop-shadow(0 0 30px rgba(212,175,55,0.3))" }}
        >
          Elevating Experiences
        </motion.h1>

        {/* ---- DESCRIPTION ---- */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="font-sans-body text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed px-2"
          style={{ color: "#f1f5f9", textShadow: "0 2px 15px rgba(0,0,0,0.9), 0 0 30px rgba(0,0,0,0.7)" }}
        >
          Where Luxury Meets Warm Hospitality — crafting unforgettable moments
          at Hotel Himalayan, Dehradun
        </motion.p>

        {/* ---- INFO CHIPS (Colorful, 3D, Interactive) ---- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12"
        >
          {infoChips.map((chip, i) => (
            <motion.a
              key={chip.label}
              href={chip.icon === Phone ? `tel:${brandData.phone.replace(/\s/g, "")}` : chip.icon === MapPin ? brandData.socialLinks.whatsapp : undefined}
              target={chip.icon === MapPin ? "_blank" : undefined}
              rel={chip.icon === MapPin ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 1.2 + i * 0.12, duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
              whileHover={{
                scale: 1.1,
                y: -4,
                rotateY: -5,
                rotateX: 3,
                boxShadow: chip.glow,
              }}
              whileTap={{ scale: 0.95 }}
              onHoverStart={() => setHoveredChip(i)}
              onHoverEnd={() => setHoveredChip(null)}
              className="flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-2xl cursor-pointer group relative overflow-hidden"
              style={{
                background: hoveredChip === i ? chip.bg.replace("0.15", "0.3") : chip.bg,
                border: `1.5px solid ${chip.border}`,
                backdropFilter: "blur(16px)",
                transformStyle: "preserve-3d",
                perspective: "800px",
              }}
            >
              {/* Shimmer on hover */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(105deg, transparent 30%, ${chip.color}15 45%, ${chip.color}25 55%, transparent 70%)`, transform: "translateX(-100%)", animation: "shimmer 2.5s ease-in-out infinite" }}
              />
              <motion.span
                className="text-lg sm:text-xl relative z-10"
                animate={hoveredChip === i ? { scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                {chip.emoji}
              </motion.span>
              <div className="flex flex-col items-start relative z-10">
                <span className="font-sans-body text-sm sm:text-base font-bold leading-tight" style={{ color: chip.color, textShadow: `0 0 12px ${chip.color}50` }}>
                  {chip.label}
                </span>
                <span className="font-sans-body text-[10px] sm:text-xs leading-tight sm:block" style={{ color: `${chip.color}bb` }}>
                  {chip.sublabel}
                </span>
              </div>
              {/* Arrow icon on hover */}
              <motion.div className="relative z-10 ml-1" animate={hoveredChip === i ? { x: [0, 4, 0] } : { x: 0 }} transition={{ duration: 0.6, repeat: hoveredChip === i ? Infinity : 0 }}>
                <ArrowRight size={14} style={{ color: chip.color, opacity: hoveredChip === i ? 1 : 0 }} />
              </motion.div>
            </motion.a>
          ))}
        </motion.div>

        {/* ---- CTA BUTTONS (3D Tilt) ---- */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.4, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          style={{ perspective: "1200px" }}
        >
          {/* Book a Table */}
          <motion.div
            onMouseMove={bookTilt.onMove}
            onMouseLeave={bookTilt.onLeave}
            style={bookTilt.style}
            className="cursor-pointer"
          >
            <motion.button
              onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
              className="relative px-10 py-4 rounded-2xl font-sans-body font-bold uppercase tracking-wider text-sm overflow-hidden group"
              style={{ background: "linear-gradient(135deg, #D4AF37 0%, #f5d77a 50%, #D4AF37 100%)", color: "#0a192f", boxShadow: "0 8px 30px rgba(212,175,55,0.3)" }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Animated shine */}
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.3) 45%, rgba(255,255,255,0.5) 55%, transparent 70%)", animation: "shimmer 2s ease-in-out infinite" }} />
              <span className="relative z-10 flex items-center gap-2">
                Book a Table
                <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}><ArrowRight size={16} /></motion.span>
              </span>
            </motion.button>
          </motion.div>

          {/* Explore Hotel */}
          <motion.div
            onMouseMove={exploreTilt.onMove}
            onMouseLeave={exploreTilt.onLeave}
            style={exploreTilt.style}
            className="cursor-pointer"
          >
            <motion.button
              onClick={() => document.getElementById("hotel")?.scrollIntoView({ behavior: "smooth" })}
              className="px-10 py-4 rounded-2xl font-sans-body font-bold uppercase tracking-wider text-sm overflow-hidden group relative"
              style={{ border: "2px solid rgba(212,175,55,0.5)", color: "#f5d77a", background: "rgba(212,175,55,0.05)", backdropFilter: "blur(8px)" }}
              whileHover={{ boxShadow: "0 0 30px rgba(212,175,55,0.2), 0 0 60px rgba(212,175,55,0.1)" }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Border glow on hover */}
              <span className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.15), transparent, rgba(168,85,247,0.15))" }} />
              <span className="relative z-10 flex items-center gap-2">
                Explore Hotel
                <motion.span animate={{ y: [0, 3, 0] }} transition={{ duration: 1.5, repeat: Infinity }}><ChevronDown size={16} style={{ rotate: "-90deg" }} /></motion.span>
              </span>
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ===== SCROLL INDICATOR ===== */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <span className="text-xs uppercase tracking-[0.3em] font-sans-body font-semibold px-4 py-1.5 rounded-full" style={{ color: "#f5d77a", background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.25)", textShadow: "0 0 10px rgba(212,175,55,0.3)" }}>
          Scroll Down
        </span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} style={{ color: "#D4AF37", filter: "drop-shadow(0 0 8px rgba(212,175,55,0.5))" }}>
          <ChevronDown size={22} />
        </motion.div>
      </motion.div>
    </section>
  );
}