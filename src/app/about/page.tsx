"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Quote } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import { brandData, storyContent } from "@/data/site-data";

/* ===== GOLD-ONLY GRADIENT PALETTES ===== */
const gradientColors = [
  ["#fef3c7", "#fbbf24", "#ffffff", "#D4AF37", "#fef3c7"],
  ["#fef9e7", "#E8C84A", "#fffdf5", "#c9a227", "#fef9e7"],
  ["#fef3c7", "#B8962E", "#fffbeb", "#D4AF37", "#fef3c7"],
  ["#fef9e7", "#d4b63a", "#fffdf5", "#E8C84A", "#fef9e7"],
  ["#fef3c7", "#b89930", "#fffbeb", "#c9a227", "#fef3c7"],
];

/* ===== CORE VALUES COLOR PALETTE (gold shades) ===== */
const valueColors = [
  "#D4AF37",
  "#E8C84A",
  "#c9a227",
  "#B8962E",
  "#f5d77a",
  "#d4b63a",
  "#e0c44f",
  "#b89930",
];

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

/* ===== FLOATING RINGS ===== */
const floatingRings = [
  { size: 200, color: "#D4AF37", opacity: 0.06, duration: 20, delay: 0, x: "-10%", y: "15%" },
  { size: 150, color: "#E8C84A", opacity: 0.04, duration: 16, delay: 3, x: "70%", y: "25%" },
  { size: 250, color: "#c9a227", opacity: 0.03, duration: 22, delay: 6, x: "55%", y: "60%" },
  { size: 120, color: "#B8962E", opacity: 0.04, duration: 18, delay: 2, x: "15%", y: "65%" },
];

/* ===== ANIMATION VARIANTS ===== */
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 50, scale: 0.96, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const fadeUpLight = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

/* ===== STORY PARAGRAPHS ===== */
function splitStoryIntoParagraphs(text: string): string[] {
  // Split on periods that end sentences, grouping ~2-3 sentences per paragraph
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const paragraphs: string[] = [];
  for (let i = 0; i < sentences.length; i += 3) {
    paragraphs.push(sentences.slice(i, i + 3).join(" ").trim());
  }
  return paragraphs;
}

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLElement>(null);
  const valuesRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScrollProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(heroScrollProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(heroScrollProgress, [0, 1], [1, 1.15]);
  const contentOpacity = useTransform(heroScrollProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(heroScrollProgress, [0, 0.5], [0, -80]);

  const storyInView = useInView(storyRef, { once: true, margin: "-80px" });
  const visionInView = useInView(visionRef, { once: true, margin: "-80px" });
  const missionInView = useInView(missionRef, { once: true, margin: "-80px" });
  const valuesInView = useInView(valuesRef, { once: true, margin: "-80px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  const [mounted, setMounted] = useState(false);
  const [headingGrad, setHeadingGrad] = useState(0);
  const currentGrad = gradientColors[headingGrad];

  // Vision 3D tilt state
  const [visionTiltStyle, setVisionTiltStyle] = useState<React.CSSProperties>({});
  const [visionGlareStyle, setVisionGlareStyle] = useState<React.CSSProperties>({ opacity: 0, left: '50%', top: '50%' });


  const handleVisionMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!visionRef.current) return;
    const rect = visionRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * 16;
    const rotateY = (px - 0.5) * 16;
    setVisionTiltStyle({
      transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
    });
    setVisionGlareStyle({ opacity: 1, left: `${px * 100}%`, top: `${py * 100}%` });
  }, []);

  const handleVisionMouseLeave = useCallback(() => {
    setVisionHovered(false);
    setVisionTiltStyle({
      transform: 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    });
    setVisionGlareStyle({ opacity: 0, left: '50%', top: '50%' });
  }, []);

  useEffect(() => setMounted(true), []);

  // Cycle heading gradient
  useEffect(() => {
    const iv = setInterval(() => {
      setHeadingGrad((p) => (p + 1) % gradientColors.length);
    }, 3000);
    return () => clearInterval(iv);
  }, []);

  const storyParagraphs = splitStoryIntoParagraphs(storyContent.ourStory);

  const openBooking = () => {
    window.dispatchEvent(new Event("open-booking-modal"));
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-text-primary">
      <Navbar />

      <main className="flex-1">
        {/* ============================================= */}
        {/*  SECTION 1: HERO BANNER                       */}
        {/* ============================================= */}
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ paddingTop: "80px" }}>
          {/* Background Image + Parallax */}
          <motion.div className="absolute inset-0 z-0" style={{ y: bgY, scale: bgScale }}>
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
              alt="BA Hospitality luxury hotel"
              className="w-full h-full object-cover"
            />
            <motion.div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(180deg, rgba(15,15,15,0.85) 0%, rgba(15,15,15,0.6) 30%, rgba(15,15,15,0.7) 60%, rgba(15,15,15,0.95) 85%, #0F0F0F 100%)",
              }}
            />
          </motion.div>

          {/* Aurora Effect */}
          <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
            <motion.div
              className="absolute top-[-20%] left-[-10%] w-[120%] h-[80%]"
              style={{
                background: "conic-gradient(from 230deg at 50% 80%, transparent 0deg, #D4AF37 50deg, #E8C84A 100deg, #c9a227 160deg, #B8962E 220deg, #f5d77a 280deg, #d4b63a 320deg, transparent 360deg)",
                filter: "blur(80px)",
                opacity: 0.06,
              }}
              animate={{ opacity: [0.04, 0.09, 0.05, 0.08, 0.04], scale: [1, 1.05, 1, 1.03, 1] }}
              transition={{ type: "tween", duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[60%]"
              style={{
                background: "conic-gradient(from 60deg at 50% 20%, transparent 0deg, #D4AF37 70deg, #E8C84A 130deg, #B8962E 190deg, transparent 250deg)",
                filter: "blur(90px)",
                opacity: 0.05,
              }}
              animate={{ opacity: [0.03, 0.07, 0.04, 0.06, 0.03], rotate: [0, 5, -3, 2, 0] }}
              transition={{ type: "tween", duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* Floating Rings */}
          <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
            {floatingRings.map((ring, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: ring.size,
                  height: ring.size,
                  left: ring.x,
                  top: ring.y,
                  border: `1.5px solid ${ring.color}`,
                  opacity: ring.opacity,
                }}
                animate={{
                  scale: [1, 1.15, 1],
                  rotate: [0, 180, 360],
                  opacity: [ring.opacity, ring.opacity * 1.8, ring.opacity],
                }}
                transition={{ type: "tween", duration: ring.duration, repeat: Infinity, ease: "easeInOut", delay: ring.delay }}
              />
            ))}
          </div>

          {/* Ambient Orbs */}
          <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
            <div
              className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full morphing-blob"
              style={{ background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 65%)", filter: "blur(30px)" }}
            />
            <div
              className="absolute -bottom-36 -right-36 w-[450px] h-[450px] rounded-full morphing-blob"
              style={{ background: "radial-gradient(circle, rgba(184,150,46,0.09) 0%, transparent 65%)", animationDelay: "2s", filter: "blur(30px)" }}
            />
          </div>

          {/* Sparkle Particles */}
          {mounted &&
            sparkles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute z-[2] rounded-full pointer-events-none"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  boxShadow: `0 0 ${p.size * 5}px ${p.color}, 0 0 ${p.size * 10}px ${p.color}44`,
                }}
                animate={{
                  y: [0, -p.drift, p.drift * 0.5, -p.drift * 0.8, 0],
                  x: [0, p.drift * 0.6, -p.drift * 0.4, p.drift * 0.7, 0],
                  opacity: [0.1, 0.8, 0.3, 0.7, 0.1],
                  scale: [0.8, 1.2, 0.9, 1.1, 0.8],
                }}
                transition={{ type: "tween", duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}

          {/* Vignette */}
          <div
            className="absolute inset-0 z-[3] pointer-events-none"
            style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(15,15,15,0.4) 80%, rgba(15,15,15,0.8) 100%)" }}
          />

          {/* Hero Content */}
          <motion.div
            className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full"
            style={{ opacity: contentOpacity, y: contentY }}
          >
            <motion.div variants={staggerContainer} initial="hidden" animate="visible">
              {/* Sparkle Badge */}
              <motion.div variants={fadeUp} className="flex justify-center mb-6">
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full relative overflow-hidden"
                  style={{
                    background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(184,150,46,0.1))",
                    border: "1.5px solid rgba(212,175,55,0.35)",
                    backdropFilter: "blur(16px)",
                  }}>
                  <motion.span animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.25, 1] }}
                    transition={{ type: "tween", duration: 3, repeat: Infinity, ease: "easeInOut" }}>
                    <Sparkles size={15} style={{ color: "#fbbf24", filter: "drop-shadow(0 0 8px rgba(251,191,36,0.7))" }} />
                  </motion.span>
                  <span className="font-sans-body text-xs md:text-sm font-bold uppercase tracking-[0.35em] relative z-10"
                    style={{ color: "#fcd34d", textShadow: "0 0 30px rgba(251,191,36,0.6)" }}>
                    Our Story
                  </span>
                  <motion.span animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.2, 1] }}
                    transition={{ type: "tween", duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}>
                    <Sparkles size={15} style={{ color: "#E8C84A", filter: "drop-shadow(0 0 8px rgba(232,200,74,0.6))" }} />
                  </motion.span>
                </div>
              </motion.div>

              {/* Heading with Cycling Gold Gradient */}
              <motion.div variants={fadeUp} className="mb-4 overflow-hidden">
                <motion.h1
                  className="font-serif-display text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] font-black leading-[1.08]"
                  key={headingGrad}
                  initial={{ y: 40, opacity: 0, filter: "blur(14px)", scale: 0.96 }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)", scale: 1 }}
                  exit={{ y: -40, opacity: 0, filter: "blur(14px)", scale: 0.96 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${currentGrad[0]} 0%, ${currentGrad[1]} 25%, ${currentGrad[2]} 50%, ${currentGrad[3]} 75%, ${currentGrad[4]} 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    filter: "drop-shadow(0 0 50px rgba(251,191,36,0.3)) drop-shadow(0 0 100px rgba(251,191,36,0.1))",
                    letterSpacing: "-0.02em",
                  }}>
                  About BA Hospitality
                </motion.h1>
              </motion.div>

              {/* Tagline with Sparkle Effects */}
              <motion.div variants={fadeUp} className="mb-6 overflow-hidden">
                <motion.p
                  className="font-sans-body text-lg md:text-xl lg:text-2xl font-semibold"
                  style={{
                    color: "#cbd5e1",
                    textShadow: "0 2px 10px rgba(0,0,0,0.8)",
                  }}>
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ type: "tween", duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-block mr-2"
                    style={{ filter: "drop-shadow(0 0 10px rgba(251,191,36,0.8))" }}>
                    <Sparkles size={20} style={{ color: "#fbbf24" }} />
                  </motion.span>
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
                        textShadow: `0 0 25px ${currentGrad[1]}66, 0 0 50px ${currentGrad[1]}33`,
                      }}>
                      Elevating Experiences
                    </motion.span>
                  </AnimatePresence>
                  <motion.span
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ type: "tween", duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                    className="inline-block ml-2"
                    style={{ filter: "drop-shadow(0 0 10px rgba(212,175,55,0.8))" }}>
                    <Sparkles size={20} style={{ color: "#D4AF37" }} />
                  </motion.span>
                </motion.p>
              </motion.div>

              {/* Scroll indicator */}
              <motion.div variants={fadeUp} className="flex justify-center mt-8">
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ type: "tween", duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="flex flex-col items-center gap-2 opacity-60"
                >
                  <span className="text-xs uppercase tracking-[0.3em] text-gold/60">Scroll to explore</span>
                  <div className="w-[1px] h-10" style={{ background: "linear-gradient(to bottom, #D4AF37, transparent)" }} />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* ============================================= */}
        {/*  SECTION 2: OUR STORY                         */}
        {/* ============================================= */}
        <section ref={storyRef} className="section-padding relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full morphing-blob"
              style={{ background: "radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 65%)", filter: "blur(40px)" }} />
            <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] rounded-full morphing-blob"
              style={{ background: "radial-gradient(circle, rgba(184,150,46,0.04) 0%, transparent 65%)", animationDelay: "3s", filter: "blur(40px)" }} />
          </div>

          <div className="section-max relative z-10">
            {/* Section Label */}
            <motion.div
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={storyInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-12 md:mb-16"
            >
              <span className="font-sans-body text-xs md:text-sm font-bold uppercase tracking-[0.35em] text-gold/70 mb-4 block">
                Our Journey
              </span>
              <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-black text-gold-gradient mb-4"
                style={{ filter: "drop-shadow(0 0 30px rgba(212,175,55,0.2))" }}>
                Our Story
              </h2>
              <div className="w-24 h-[2px] mx-auto" style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }} />
            </motion.div>

            {/* Story Paragraphs */}
            <div className="max-w-3xl mx-auto space-y-8">
              {storyParagraphs.map((paragraph, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
                  animate={storyInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                  transition={{
                    duration: 0.8,
                    delay: 0.2 + index * 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <p className="text-text-secondary text-base md:text-lg lg:text-xl leading-relaxed font-light">
                    {paragraph}
                  </p>
                  {index < storyParagraphs.length - 1 && (
                    <motion.div
                      className="mt-8 flex justify-center"
                      initial={{ scaleX: 0 }}
                      animate={storyInView ? { scaleX: 1 } : {}}
                      transition={{ duration: 0.8, delay: 0.4 + index * 0.25 }}
                    >
                      <div className="w-16 h-[1px]" style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)" }} />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================= */}
        {/*  SECTION 3: VISION                            */}
        {/* ============================================= */}
        <section className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full morphing-blob"
              style={{ background: "radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 65%)", filter: "blur(40px)" }} />
          </div>

          <div className="section-max relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={visionInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-12 md:mb-16"
            >
              <span className="font-sans-body text-xs md:text-sm font-bold uppercase tracking-[0.35em] text-gold/70 mb-4 block">
                Looking Ahead
              </span>
              <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-black text-gold-gradient mb-4"
                style={{ filter: "drop-shadow(0 0 30px rgba(212,175,55,0.2))" }}>
                Our Vision
              </h2>
              <div className="w-24 h-[2px] mx-auto" style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }} />
            </motion.div>

            {/* Vision 3D Card */}
            <div className="flex justify-center max-w-4xl mx-auto" style={{ perspective: "1200px" }}>
              <motion.div
                ref={visionRef}
                onMouseMove={handleVisionMouseMove}
                onMouseEnter={() => {}}
                onMouseLeave={handleVisionMouseLeave}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={visionInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="relative w-full rounded-2xl p-1 overflow-hidden cursor-default"
                style={{
                  transformStyle: "preserve-3d",
                  background: "conic-gradient(from 0deg, #D4AF37, #E8C84A, #D4AF37, #B8962E, #D4AF37)",
                  transition: "transform 0.2s ease-out",
                  ...visionTiltStyle,
                }}
              >
                {/* Glowing border animation */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  animate={{
                    boxShadow: [
                      "0 0 30px rgba(212,175,55,0.15), 0 0 60px rgba(212,175,55,0.05)",
                      "0 0 50px rgba(184,150,46,0.2), 0 0 80px rgba(184,150,46,0.08)",
                      "0 0 30px rgba(212,175,55,0.15), 0 0 60px rgba(212,175,55,0.05)",
                    ],
                  }}
                  transition={{ type: "tween", duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Glare overlay */}
                <div
                  className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none"
                  style={{ zIndex: 10, ...visionGlareStyle, width: '200px', height: '200px', transform: 'translate(-50%, -50%)', position: 'absolute', background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)', transition: 'opacity 0.3s, left 0.1s, top 0.1s' }}
                />

                {/* Card inner content */}
                <div
                  className="relative z-[5] rounded-2xl p-8 md:p-12 lg:p-16"
                  style={{
                    background: "linear-gradient(135deg, rgba(15,15,15,0.95) 0%, rgba(17,34,64,0.95) 100%)",
                    backdropFilter: "blur(20px)",
                  }}
                >
                  {/* Quote icon */}
                  <motion.div
                    className="mb-6 flex justify-center"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ type: "tween", duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Quote size={48} style={{ color: "#D4AF37", filter: "drop-shadow(0 0 20px rgba(212,175,55,0.4))" }} />
                  </motion.div>

                  {/* Vision text */}
                  <p
                    className="font-serif-display text-xl md:text-2xl lg:text-3xl text-center leading-relaxed font-medium"
                    style={{
                      color: "#e2e8f0",
                      textShadow: "0 2px 15px rgba(0,0,0,0.5)",
                    }}
                  >
                    &ldquo;{storyContent.vision}&rdquo;
                  </p>

                  {/* Decorative bottom line */}
                  <div className="mt-8 flex justify-center">
                    <div className="w-32 h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #D4AF37, #E8C84A, transparent)" }} />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================= */}
        {/*  SECTION 4: MISSION                           */}
        {/* ============================================= */}
        <section ref={missionRef} className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute bottom-1/4 left-0 w-[450px] h-[450px] rounded-full morphing-blob"
              style={{ background: "radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 65%)", filter: "blur(40px)" }} />
            <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full morphing-blob"
              style={{ background: "radial-gradient(circle, rgba(184,150,46,0.04) 0%, transparent 65%)", animationDelay: "2s", filter: "blur(40px)" }} />
          </div>

          <div className="section-max relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={missionInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-12 md:mb-16"
            >
              <span className="font-sans-body text-xs md:text-sm font-bold uppercase tracking-[0.35em] text-gold/70 mb-4 block">
                What Drives Us
              </span>
              <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-black text-gold-gradient mb-4"
                style={{ filter: "drop-shadow(0 0 30px rgba(212,175,55,0.2))" }}>
                Our Mission
              </h2>
              <div className="w-24 h-[2px] mx-auto" style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }} />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {storyContent.mission.map((item, index) => {
                const num = String(index + 1).padStart(2, "0");
                return (
                  <MissionCard
                    key={index}
                    number={num}
                    text={item}
                    index={index}
                    inView={missionInView}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================= */}
        {/*  SECTION 5: CORE VALUES                       */}
        {/* ============================================= */}
        <section ref={valuesRef} className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 right-1/3 w-[500px] h-[500px] rounded-full morphing-blob"
              style={{ background: "radial-gradient(circle, rgba(34,197,94,0.04) 0%, transparent 65%)", filter: "blur(40px)" }} />
            <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full morphing-blob"
              style={{ background: "radial-gradient(circle, rgba(6,182,212,0.04) 0%, transparent 65%)", animationDelay: "4s", filter: "blur(40px)" }} />
          </div>

          <div className="section-max relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={valuesInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-12 md:mb-16"
            >
              <span className="font-sans-body text-xs md:text-sm font-bold uppercase tracking-[0.35em] text-gold/70 mb-4 block">
                What We Stand For
              </span>
              <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-black text-gold-gradient mb-4"
                style={{ filter: "drop-shadow(0 0 30px rgba(212,175,55,0.2))" }}>
                Core Values
              </h2>
              <div className="w-24 h-[2px] mx-auto" style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }} />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {storyContent.coreValues.map((value, index) => {
                const color = valueColors[index % valueColors.length];
                return (
                  <ValueCard
                    key={index}
                    title={value.title}
                    description={value.description}
                    color={color}
                    index={index}
                    inView={valuesInView}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================= */}
        {/*  SECTION 6: CTA                               */}
        {/* ============================================= */}
        <section ref={ctaRef} className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
              style={{ background: "radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 65%)", filter: "blur(60px)" }} />
          </div>

          <div className="section-max relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={ctaInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl overflow-hidden p-10 md:p-16 lg:p-20 text-center"
              style={{
                background: "linear-gradient(135deg, rgba(17,34,64,0.8) 0%, rgba(15,15,15,0.9) 100%)",
                border: "1px solid rgba(212,175,55,0.15)",
                backdropFilter: "blur(20px)",
              }}
            >
              {/* Animated border glow */}
              <motion.div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                animate={{
                  boxShadow: [
                    "0 0 40px rgba(212,175,55,0.08), inset 0 0 40px rgba(212,175,55,0.03)",
                    "0 0 60px rgba(184,150,46,0.12), inset 0 0 60px rgba(184,150,46,0.05)",
                    "0 0 40px rgba(212,175,55,0.08), inset 0 0 40px rgba(212,175,55,0.03)",
                  ],
                }}
                transition={{ type: "tween", duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Aurora border ring */}
              <motion.div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  padding: "1px",
                  background: "conic-gradient(from 0deg, #D4AF37, #E8C84A, #c9a227, #B8962E, #f5d77a, #D4AF37)",
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                  opacity: 0.3,
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative z-10">
                <motion.div
                  animate={{ scale: [1, 1.15, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ type: "tween", duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="flex justify-center mb-6"
                >
                  <Sparkles size={32} style={{ color: "#fbbf24", filter: "drop-shadow(0 0 15px rgba(251,191,36,0.6))" }} />
                </motion.div>

                <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-black mb-6 text-gold-gradient"
                  style={{ filter: "drop-shadow(0 0 30px rgba(212,175,55,0.2))" }}>
                  Ready to Experience?
                </h2>
                <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                  Discover the perfect blend of luxury, comfort, and warm hospitality.
                  Your unforgettable experience awaits at {brandData.name}.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  {/* Book a Table Button */}
                  <motion.button
                    onClick={openBooking}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-sans-body font-bold text-base md:text-lg transition-all duration-300"
                    style={{
                      background: "linear-gradient(135deg, #D4AF37 0%, #f5d77a 100%)",
                      color: "#0F0F0F",
                      boxShadow: "0 0 30px rgba(212,175,55,0.3), 0 4px 15px rgba(0,0,0,0.3)",
                    }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 0 50px rgba(212,175,55,0.5), 0 6px 20px rgba(0,0,0,0.3)",
                    }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Book a Table
                    <ArrowRight size={18} />
                  </motion.button>

                  {/* Explore Hotel Link */}
                  <Link href="/hotel">
                    <motion.div
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-sans-body font-bold text-base md:text-lg transition-all duration-300"
                      style={{
                        background: "transparent",
                        border: "1.5px solid rgba(212,175,55,0.4)",
                        color: "#fbbf24",
                      }}
                      whileHover={{
                        scale: 1.05,
                        borderColor: "rgba(212,175,55,0.7)",
                        boxShadow: "0 0 30px rgba(212,175,55,0.15)",
                      }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Explore Hotel
                      <ArrowRight size={18} />
                    </motion.div>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/* ================================================================ */
/*  MISSION CARD COMPONENT (with 3D tilt, glare, gradient border)   */
/* ================================================================ */
function MissionCard({
  number,
  text,
  index,
  inView,
}: {
  number: string;
  text: string;
  index: number;
  inView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * 16;
    const rotateY = (px - 0.5) * 16;
    setTiltStyle({
      transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`,
    });
    setGlareStyle({
      opacity: 1,
      left: `${px * 100}%`,
      top: `${py * 100}%`,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTiltStyle({
      transform: "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    });
    setGlareStyle({ opacity: 0, left: "50%", top: "50%" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{
        duration: 0.8,
        delay: 0.15 + index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        ref={cardRef}
        className="relative rounded-2xl p-[2px] overflow-hidden cursor-default transition-shadow duration-500"
        style={{
          background: "linear-gradient(135deg, #D4AF37, #E8C84A, #B8962E, #D4AF37)",
          backgroundSize: "300% 300%",
          animation: hovered ? "missionBorderGlow 3s ease infinite" : "none",
          boxShadow: hovered
            ? "0 0 35px rgba(212,175,55,0.25), 0 0 70px rgba(184,150,46,0.15)"
            : "0 0 15px rgba(212,175,55,0.08)",
          transition: "box-shadow 0.5s ease",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Dynamic Glare Overlay */}
        <div
          className="absolute rounded-2xl pointer-events-none transition-opacity duration-300"
          style={{
            ...glareStyle,
            width: "200px",
            height: "200px",
            transform: "translate(-50%, -50%)",
            background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
            zIndex: 20,
          }}
        />

        {/* Card inner */}
        <div
          className="relative z-10 rounded-2xl p-6 md:p-8 h-full"
          style={{
            background: "linear-gradient(135deg, rgba(15,15,15,0.97) 0%, rgba(17,34,64,0.97) 100%)",
            backdropFilter: "blur(20px)",
            transformStyle: "preserve-3d",
            transition: "transform 0.2s ease-out",
            ...tiltStyle,
          }}
        >
          {/* Number */}
          <motion.span
            className="font-serif-display text-4xl md:text-5xl font-black block mb-4"
            style={{
              color: "#D4AF37",
              textShadow: "0 0 25px rgba(212,175,55,0.3), 0 0 50px rgba(212,175,55,0.1)",
              transform: "translateZ(30px)",
            }}
            animate={hovered ? { scale: 1.1 } : { scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {number}
          </motion.span>

          {/* Text */}
          <p
            className="text-text-secondary text-base md:text-lg leading-relaxed font-light"
            style={{ transform: "translateZ(15px)" }}
          >
            {text}
          </p>
        </div>
      </div>

      {/* Keyframe for border animation */}
      <style jsx global>{`
        @keyframes missionBorderGlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </motion.div>
  );
}

/* ================================================================ */
/*  VALUE CARD COMPONENT (with unique color, 3D tilt, glow)        */
/* ================================================================ */
function ValueCard({
  title,
  description,
  color,
  index,
  inView,
}: {
  title: string;
  description: string;
  color: string;
  index: number;
  inView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * 14;
    const rotateY = (px - 0.5) * 14;
    setTiltStyle({
      transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTiltStyle({
      transform: "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    });
  };

  const firstLetter = title.charAt(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 45, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{
        duration: 0.8,
        delay: 0.1 + index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        ref={cardRef}
        className="relative rounded-2xl p-6 cursor-default overflow-hidden transition-shadow duration-500"
        style={{
          background: "linear-gradient(135deg, rgba(17,34,64,0.7) 0%, rgba(15,15,15,0.8) 100%)",
          border: `1px solid ${color}22`,
          backdropFilter: "blur(12px)",
          transformStyle: "preserve-3d",
          transition: "transform 0.2s ease-out, border-color 0.4s, box-shadow 0.4s",
          boxShadow: hovered
            ? `0 0 30px ${color}30, 0 0 60px ${color}15, inset 0 0 30px ${color}08`
            : "none",
          borderColor: hovered ? `${color}55` : `${color}22`,
          ...tiltStyle,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Subtle gradient accent at top */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-500"
          style={{
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            opacity: hovered ? 1 : 0.3,
          }}
        />

        {/* Background glow orb */}
        <div
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle, ${color}15 0%, transparent 70%)`,
            filter: "blur(20px)",
            opacity: hovered ? 1 : 0.5,
          }}
        />

        {/* Icon circle with first letter */}
        <motion.div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
          style={{
            background: `linear-gradient(135deg, ${color}30 0%, ${color}15 100%)`,
            border: `1px solid ${color}40`,
            transform: "translateZ(25px)",
          }}
          animate={hovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <span
            className="font-serif-display text-xl font-black"
            style={{ color, textShadow: `0 0 15px ${color}66` }}
          >
            {firstLetter}
          </span>
        </motion.div>

        {/* Title */}
        <h3
          className="font-serif-display text-lg md:text-xl font-bold mb-2"
          style={{
            color: hovered ? color : "#e2e8f0",
            transition: "color 0.3s",
            textShadow: hovered ? `0 0 20px ${color}44` : "none",
            transform: "translateZ(15px)",
          }}
        >
          {title}
        </h3>

        {/* Description */}
        <p
          className="text-text-secondary text-sm leading-relaxed font-light"
          style={{ transform: "translateZ(10px)" }}
        >
          {description}
        </p>
      </div>
    </motion.div>
  );
}