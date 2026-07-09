"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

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
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80')",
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

      {/* Gold ambient light effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(212,175,55,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Content with 3D depth */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex flex-col items-center text-center px-4 md:px-8"
      >
        {/* 3D Logo with perspective rotation */}
        <motion.div
          initial={{ opacity: 0, rotateY: -90, scale: 0.7 }}
          animate={{ opacity: 1, rotateY: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="mb-8 md:mb-10"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="relative group cursor-pointer">
            {/* 3D glow ring behind logo */}
            <motion.div
              className="absolute -inset-3 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent, rgba(212,175,55,0.2), transparent, rgba(212,175,55,0.2), transparent)",
                filter: "blur(8px)",
                transform: "translateZ(-20px)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <motion.img
              src="/images/ba-logo.jpg"
              alt="BA Hospitality Logo"
              width={80}
              height={80}
              className="relative h-20 w-20 md:h-24 md:w-24 object-contain rounded-lg drop-shadow-[0_0_30px_rgba(212,175,55,0.3)]"
              whileHover={{
                rotateY: 15,
                rotateX: -5,
                scale: 1.08,
                transition: { duration: 0.4, ease: "easeOut" },
              }}
              style={{ transformStyle: "preserve-3d" }}
            />
          </div>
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

        {/* Description fade */}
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
              boxShadow: "0 0 40px rgba(212,175,55,0.4)",
            }}
            whileTap={{ scale: 0.97, rotateY: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-gold text-dark-bg font-semibold px-8 py-3.5 rounded-full font-sans-body cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}
          >
            Book a Table
          </motion.button>

          <motion.button
            onClick={handleExplore}
            whileHover={{
              rotateY: 8,
              rotateX: 5,
              scale: 1.05,
              boxShadow: "0 0 25px rgba(212,175,55,0.15)",
            }}
            whileTap={{ scale: 0.97, rotateY: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="border border-gold/60 text-gold font-semibold px-8 py-3.5 rounded-full font-sans-body cursor-pointer"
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
          animate={{
            y: [0, 8, 0],
            rotateX: [0, 10, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <ChevronDown className="w-5 h-5 text-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}