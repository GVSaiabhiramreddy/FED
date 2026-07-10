"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // 3D parallax transforms
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.6, 0.85]);

  const handleBookTable = () => {
    window.dispatchEvent(new Event("open-booking-modal"));
  };

  const handleExplore = () => {
    const el = document.querySelector("#hotel");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      {/* Background Image with 3D parallax */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80')",
          y: bgY,
          scale: bgScale,
        }}
        aria-hidden="true"
      />

      {/* Animated dark overlay */}
      <motion.div
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
        aria-hidden="true"
      />

      {/* Multi-color ambient light effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 50% 40%, rgba(212,175,55,0.06) 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 20% 80%, rgba(168,85,247,0.03) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 80% 20%, rgba(59,130,246,0.03) 0%, transparent 60%)
          `,
        }}
        aria-hidden="true"
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${10 + (i * 7.5) % 80}%`,
              top: `${20 + (i * 13) % 60}%`,
              background: i % 3 === 0 ? "rgba(212,175,55,0.5)" : i % 3 === 1 ? "rgba(168,85,247,0.3)" : "rgba(59,130,246,0.3)",
              boxShadow: `0 0 6px ${i % 3 === 0 ? "rgba(212,175,55,0.3)" : i % 3 === 1 ? "rgba(168,85,247,0.2)" : "rgba(59,130,246,0.2)"}`,
            }}
            animate={{
              y: [0, -30, 0, 15, 0],
              x: [0, 10, -5, 8, 0],
              opacity: [0.3, 0.8, 0.4, 0.7, 0.3],
              scale: [0.8, 1.2, 0.9, 1.1, 0.8],
            }}
            transition={{
              duration: 6 + i * 0.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Content with 3D depth */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex flex-col items-center text-center px-4 md:px-8"
      >
        {/* 3D Logo with dramatic reveal */}
        <motion.div
          initial={{ opacity: 0, rotateY: -90, scale: 0.5, z: -100 }}
          animate={{ opacity: 1, rotateY: 0, scale: 1, z: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="mb-8 md:mb-10"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="relative group cursor-pointer">
            {/* Animated conic gradient ring */}
            <motion.div
              className="absolute -inset-4 rounded-2xl opacity-60 group-hover:opacity-100"
              style={{
                background: "conic-gradient(from 0deg, rgba(212,175,55,0.3), rgba(168,85,247,0.15), rgba(59,130,246,0.15), rgba(212,175,55,0.3))",
                filter: "blur(12px)",
                transform: "translateZ(-20px)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            {/* Inner ring pulse */}
            <motion.div
              className="absolute -inset-2 rounded-full border border-gold/20"
              animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.img
              src="/images/ba-logo.svg"
              alt="BA Hospitality Logo"
              width={80}
              height={80}
              className="relative h-24 w-24 md:h-32 md:w-32 object-contain drop-shadow-[0_0_50px_rgba(212,175,55,0.4)]"
              whileHover={{
                rotateY: 360,
                scale: 1.15,
                transition: { duration: 0.8, ease: "easeInOut" },
              }}
              style={{ transformStyle: "preserve-3d" }}
            />
          </div>
        </motion.div>

        {/* Sparkle badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 mb-5"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="text-gold/80 text-xs uppercase tracking-[0.25em] font-sans-body">
            Premium Hospitality
          </span>
        </motion.div>

        {/* Subtitle with 3D slide */}
        <motion.p
          initial={{ opacity: 0, y: 20, rotateX: -15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="tracking-[0.3em] uppercase text-sm text-gold/70 mb-4 md:mb-6 font-sans-body"
          style={{ transformStyle: "preserve-3d" }}
        >
          BA Hospitality
        </motion.p>

        {/* Main Heading with 3D reveal */}
        <motion.h1
          initial={{ opacity: 0, y: 40, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif-display text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6 md:mb-8"
          style={{ transformStyle: "preserve-3d" }}
        >
          <span className="text-gold-gradient">Elevating</span> Experiences
        </motion.h1>

        {/* Description with depth */}
        <motion.p
          initial={{ opacity: 0, y: 20, z: -50 }}
          animate={{ opacity: 1, y: 0, z: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: "easeOut" }}
          className="text-text-secondary max-w-xl text-base md:text-lg leading-relaxed mb-10 md:mb-12 font-sans-body"
          style={{ transformStyle: "preserve-3d" }}
        >
          Discover the art of premium hospitality at Hotel Himalayan, Jolly
          Grant — where every moment is crafted to perfection.
        </motion.p>

        {/* CTA Buttons with 3D hover */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-4"
          style={{ perspective: "800px" }}
        >
          <motion.button
            onClick={handleBookTable}
            whileHover={{
              rotateY: -8,
              rotateX: 5,
              scale: 1.05,
              boxShadow: "0 0 40px rgba(212,175,55,0.4), 0 10px 30px rgba(0,0,0,0.3)",
            }}
            whileTap={{ scale: 0.97, rotateY: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-gold-gradient text-dark-bg font-semibold px-8 py-3.5 rounded-full font-sans-body cursor-pointer relative overflow-hidden"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 -translate-x-full"
              animate={{ translateX: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
              }}
            />
            <span className="relative z-10">Book a Table</span>
          </motion.button>

          <motion.button
            onClick={handleExplore}
            whileHover={{
              rotateY: 8,
              rotateX: 5,
              scale: 1.05,
              boxShadow: "0 0 25px rgba(212,175,55,0.15), 0 10px 20px rgba(0,0,0,0.2)",
            }}
            whileTap={{ scale: 0.97, rotateY: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="border border-gold/60 text-gold font-semibold px-8 py-3.5 rounded-full font-sans-body cursor-pointer hover:bg-gold/5 transition-colors duration-300"
            style={{ transformStyle: "preserve-3d" }}
          >
            Explore Hotel
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator with 3D float */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-text-muted text-xs tracking-wider uppercase font-sans-body">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0], rotateX: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <ChevronDown className="w-5 h-5 text-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}