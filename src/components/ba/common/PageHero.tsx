"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

/* Reusable gold particle data — 8 subtle particles */
const particles = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  color:
    i % 3 === 0
      ? "#D4AF37"
      : i % 3 === 1
        ? "rgba(212,175,55,0.5)"
        : "rgba(255,255,255,0.25)",
  delay: Math.random() * 5,
  duration: Math.random() * 4 + 7,
  drift: Math.random() * 18 + 6,
}));

interface PageHeroProps {
  title: string;
  subtitle?: string;
  overline?: string;
  backgroundImage?: string;
}

export default function PageHero({
  title,
  subtitle,
  overline,
  backgroundImage,
}: PageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[50vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background image with parallax */}
      {backgroundImage && (
        <motion.div
          className="absolute inset-0 z-0"
          style={{ y: bgY, scale: bgScale }}
        >
          <img
            src={backgroundImage}
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
          {/* Dark overlay gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,20,45,0.85) 0%, rgba(15,15,15,1) 100%)",
            }}
          />
        </motion.div>
      )}

      {/* Gold particles (only show when there's a background image) */}
      {backgroundImage &&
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
              boxShadow:
                p.color === "#D4AF37"
                  ? `0 0 ${p.size * 4}px rgba(212,175,55,0.3)`
                  : "none",
            }}
            animate={{
              y: [0, -p.drift, p.drift * 0.3, -p.drift * 0.6, 0],
              x: [0, p.drift * 0.4, -p.drift * 0.2, p.drift * 0.5, 0],
              opacity: [0, 0.5, 0.15, 0.4, 0],
            }}
            transition={{
              type: "tween",
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

      {/* Ambient glow for no-image variant */}
      {!backgroundImage && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-gold/8 blur-[100px]" />
        </div>
      )}

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto py-32 md:py-40"
      >
        {overline && (
          <motion.span
            className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          >
            {overline}
          </motion.span>
        )}

        <motion.h1
          className={`font-serif-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight ${
            backgroundImage ? "text-white" : "text-gold-gradient"
          }`}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            className="font-sans-body text-sm md:text-base lg:text-lg text-text-secondary mt-4 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={
              isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Bottom fade into page content */}
      <div className="absolute bottom-0 left-0 right-0 h-24 z-[5] pointer-events-none bg-gradient-to-t from-dark-bg to-transparent" />
    </section>
  );
}