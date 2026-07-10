"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 2,
  color: ["#D4AF37", "#a855f7", "#3b82f6", "#22c55e", "#f59e0b"][i % 5],
  delay: Math.random() * 5,
  duration: Math.random() * 4 + 6,
}));

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], [0, -80]);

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
        style={{ y: bgY }}
      >
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80"
          alt="Luxury Hotel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/80 via-dark-bg/70 to-dark-bg" />
      </motion.div>

      {/* Multi-color ambient lights */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gold/10 blur-[120px] morphing-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-600/10 blur-[100px] morphing-blob" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/8 blur-[140px] morphing-blob" style={{ animationDelay: "4s" }} />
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
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        style={{ opacity: contentOpacity, y: contentY, perspective: "1200px" }}
      >
        {/* 3D Logo Reveal */}
        <motion.div
          initial={{ rotateY: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotateY: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative inline-block mb-8"
          style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
        >
          {/* Conic gradient ring */}
          <motion.div
            className="absolute -inset-4 rounded-full"
            style={{
              background: "conic-gradient(from 0deg, #D4AF37, #a855f7, #3b82f6, #22c55e, #D4AF37)",
              padding: "2px",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          <img
            src="/images/ba-logo.svg"
            alt="BA Hospitality"
            className="relative w-24 h-24 md:w-32 md:h-32 rounded-full bg-dark-surface p-2"
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-text-secondary font-sans-body text-sm md:text-base uppercase tracking-[0.3em] mb-4"
        >
          BA Hospitality
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-serif-display text-4xl md:text-6xl lg:text-7xl font-bold text-gold-gradient text-glow-gold mb-6 leading-tight"
        >
          Elevating Experiences
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="text-text-secondary font-sans-body text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Where Luxury Meets Warm Hospitality — crafting unforgettable moments
          at Hotel Himalayan, Dehradun
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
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
        transition={{ delay: 1.5, duration: 0.8 }}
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