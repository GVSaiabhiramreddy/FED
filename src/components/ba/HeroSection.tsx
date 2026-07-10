"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Star, Clock, Phone, MapPin } from "lucide-react";
import { brandData } from "@/data/site-data";

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1.5,
  color: ["#D4AF37", "#a855f7", "#3b82f6", "#22c55e", "#f59e0b"][i % 5],
  delay: Math.random() * 5,
  duration: Math.random() * 4 + 6,
}));

const infoChips = [
  { icon: Star, emoji: "\u2B50", label: "4.8 Rating", color: "#D4AF37", sublabel: "Google Reviews" },
  { icon: Clock, emoji: "\uD83D\uDD50", label: "24/7 Service", color: "#22c55e", sublabel: "Always Available" },
  { icon: Phone, emoji: "\uD83D\uDCDE", label: brandData.phone, color: "#3b82f6", sublabel: "Call Us Now" },
  { icon: MapPin, emoji: "\uD83D\uDCCD", label: "Jolly Grant", color: "#a855f7", sublabel: "Dehradun, UK" },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], [0, -60]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.65, 0.9]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY, scale: bgScale }}
      >
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
          alt="Luxury Hotel"
          className="w-full h-full object-cover"
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-dark-bg/70 via-dark-bg/60 to-dark-bg"
          style={{ opacity: overlayOpacity }}
        />
      </motion.div>

      {/* Multi-color ambient lights */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gold/10 blur-[120px] morphing-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-600/8 blur-[100px] morphing-blob" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/5 blur-[140px] morphing-blob" style={{ animationDelay: "4s" }} />
      </div>

      {/* Floating Particles */}
      {mounted &&
        particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute z-[2] rounded-full pointer-events-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            }}
            animate={{
              y: [0, -30, 10, -20, 0],
              x: [0, 15, -10, 20, 0],
              opacity: [0.3, 0.8, 0.5, 0.9, 0.3],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

      {/* Main Content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        style={{ opacity: contentOpacity, y: contentY, perspective: "1200px" }}
      >
        {/* Logo - perfectly centered */}
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-28 h-28 md:w-36 md:h-36 flex items-center justify-center"
          >
            {/* Conic gradient spinning ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 0deg, #D4AF37, #a855f7, #3b82f6, #22c55e, #D4AF37)",
                padding: "2.5px",
                WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full" style={{ boxShadow: "0 0 40px rgba(212,175,55,0.2), 0 0 80px rgba(212,175,55,0.1)" }} />
            {/* Inner pulsing ring */}
            <motion.div
              className="absolute rounded-full border border-gold/30"
              style={{ inset: "-6px" }}
              animate={{ scale: [1, 1.06, 1], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Logo image */}
            <motion.img
              src="/images/ba-logo.svg"
              alt="BA Hospitality"
              className="w-full h-full object-contain relative z-10"
              style={{ filter: "drop-shadow(0 0 30px rgba(212,175,55,0.35))" }}
              animate={{
                boxShadow: [
                  "0 0 30px rgba(212,175,55,0.3)",
                  "0 0 50px rgba(212,175,55,0.5)",
                  "0 0 30px rgba(212,175,55,0.3)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>

        {/* Premium Hospitality Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 mb-5"
        >
          <span className="text-sm">{"\u2728"}</span>
          <span className="text-gold text-xs uppercase tracking-[0.25em] font-sans-body font-medium">
            Premium Hospitality
          </span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-text-secondary font-sans-body text-sm md:text-base uppercase tracking-[0.3em] mb-4"
        >
          BA Hospitality
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="font-serif-display text-4xl md:text-6xl lg:text-7xl font-bold text-gold-gradient text-glow-gold mb-4 leading-tight"
        >
          Elevating Experiences
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="text-text-secondary font-sans-body text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Where Luxury Meets Warm Hospitality — crafting unforgettable moments
          at Hotel Himalayan, Dehradun
        </motion.p>

        {/* Info Chips Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
        >
          {infoChips.map((chip, i) => (
            <motion.a
              key={chip.label}
              href={chip.icon === Phone ? `tel:${brandData.phone.replace(/\s/g, "")}` : chip.icon === MapPin ? brandData.socialLinks.whatsapp : undefined}
              target={chip.icon === MapPin ? "_blank" : undefined}
              rel={chip.icon === MapPin ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1.2 + i * 0.1, duration: 0.5 }}
              whileHover={{
                scale: 1.08,
                y: -2,
                boxShadow: `0 4px 20px ${chip.color}30`,
              }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full glass-card cursor-pointer transition-all duration-300 group"
              style={{ borderColor: `${chip.color}20` }}
            >
              <span className="text-sm">{chip.emoji}</span>
              <div className="flex flex-col items-start">
                <span
                  className="font-sans-body text-xs sm:text-sm font-semibold leading-tight"
                  style={{ color: chip.color }}
                >
                  {chip.label}
                </span>
                <span className="text-text-muted text-[9px] sm:text-[10px] leading-tight hidden sm:block">
                  {chip.sublabel}
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          style={{ perspective: "1200px" }}
        >
          {/* Book a Table - Gold Gradient */}
          <motion.button
            onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
            className="relative px-8 py-4 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold uppercase tracking-wider text-sm overflow-hidden shimmer-effect"
            whileHover={{
              scale: 1.05,
              rotateY: -5,
              rotateX: 2,
              boxShadow: "0 20px 40px rgba(212,175,55,0.3)",
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ perspective: "1200px" }}
          >
            Book a Table
          </motion.button>

          {/* Explore Hotel - Outlined */}
          <motion.button
            onClick={() =>
              document
                .getElementById("hotel")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-4 rounded-xl border border-gold/40 text-gold font-sans-body font-bold uppercase tracking-wider text-sm hover:bg-gold/10 transition-colors"
            whileHover={{
              scale: 1.05,
              rotateY: 5,
              rotateX: -2,
              boxShadow: "0 20px 40px rgba(212,175,55,0.1)",
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ perspective: "1200px" }}
          >
            Explore Hotel
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <span className="text-text-muted text-xs uppercase tracking-widest font-sans-body">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-gold"
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}