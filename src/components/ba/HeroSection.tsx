"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const fadeSlideUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, delay, ease: "easeOut" },
});

const fadeIn = (delay: number) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.8, delay, ease: "easeOut" },
});

export default function HeroSection() {
  const handleBookTable = () => {
    window.dispatchEvent(new Event("open-booking-modal"));
  };

  const handleExplore = () => {
    const el = document.querySelector("#hotel");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80')",
        }}
        aria-hidden="true"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 md:px-8">
        {/* Logo */}
        <motion.div
          {...fadeIn(0)}
          className="mb-8 md:mb-10"
        >
          <div className="w-[60px] h-[60px] rounded-full border-2 border-gold/60 flex items-center justify-center bg-dark-bg/40 backdrop-blur-sm">
            <span className="font-serif-display text-gold text-lg font-bold">
              BA
            </span>
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          {...fadeIn(0.4)}
          className="tracking-[0.3em] uppercase text-sm text-gold/70 mb-4 md:mb-6 font-sans-body"
        >
          BA Hospitality
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          {...fadeSlideUp(0.2)}
          className="font-serif-display text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6 md:mb-8"
        >
          <span className="text-gold-gradient">Elevating</span> Experiences
        </motion.h1>

        {/* Description */}
        <motion.p
          {...fadeIn(0.6)}
          className="text-text-secondary max-w-xl text-base md:text-lg leading-relaxed mb-10 md:mb-12 font-sans-body"
        >
          Discover the art of premium hospitality at Hotel Himalayan, Jolly
          Grant — where every moment is crafted to perfection.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          {...fadeSlideUp(0.8)}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={handleBookTable}
            className="group relative bg-gold text-dark-bg font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.35)] hover:scale-[1.03] active:scale-[0.98] font-sans-body cursor-pointer"
          >
            Book a Table
          </button>

          <button
            onClick={handleExplore}
            className="group border border-gold/60 text-gold font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:bg-gold/10 hover:border-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] hover:scale-[1.03] active:scale-[0.98] font-sans-body cursor-pointer"
          >
            Explore Hotel
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        {...fadeIn(1.2)}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-text-muted text-xs tracking-wider uppercase font-sans-body">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronDown className="w-5 h-5 text-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}