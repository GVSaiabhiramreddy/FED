"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform, useCallback } from "framer-motion";
import { Flame, Leaf, Globe, UtensilsCrossed, ArrowRight } from "lucide-react";
import { signatureDishesData } from "@/data/site-data";
import SectionHeading from "@/components/ba/common/SectionHeading";
import Card3D from "@/components/ba/Card3D";

/* ===== COLORFUL CATEGORY THEMES ===== */
const categoryThemes: Record<string, { accent: string; accentRgb: string; icon: React.ElementType }> = {
  "North Indian": { accent: "#F97316", accentRgb: "249,115,22", icon: Flame },
  "Continental": { accent: "#3B82F6", accentRgb: "59,130,246", icon: Globe },
  "Starter": { accent: "#10B981", accentRgb: "16,185,129", icon: Leaf },
  "Special": { accent: "#D4AF37", accentRgb: "212,175,55", icon: UtensilsCrossed },
};

const defaultTheme = { accent: "#D4AF37", accentRgb: "212,175,55", icon: UtensilsCrossed };

/* ===== ANIMATION VARIANTS ===== */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

/* ===== SHIMMER KEYFRAMES (via framer) ===== */
const shimmer = {
  x: ["-100%", "200%"],
  transition: { duration: 2.5, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" as const },
};

export default function MenuHighlightsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 md:py-24 relative overflow-hidden dark-secondary-bg">
      {/* Colorful ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 top-10 h-[400px] w-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)", filter: "blur(100px)" }} />
        <div className="absolute -left-40 bottom-10 h-[400px] w-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)", filter: "blur(100px)" }} />
        <div className="absolute left-1/3 top-1/2 h-[300px] w-[300px] rounded-full" style={{ background: "radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)", filter: "blur(80px)" }} />
      </div>

      <div className="section-max relative z-10">
        <SectionHeading
          overline="From Our Kitchen"
          title="Signature Dishes"
          subtitle="Crafted with passion, served with pride"
        />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{ perspective: "1200px" }}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {signatureDishesData.map((dish, i) => {
            const theme = categoryThemes[dish.category] || defaultTheme;
            const Icon = theme.icon;

            return (
              <motion.div key={dish.name} variants={cardVariants}>
                <Card3D className="relative rounded-2xl overflow-hidden h-full flex flex-col group" tiltDeg={5} glowColor={`rgba(${theme.accentRgb},0.08)`}>
                  {/* Card glass background */}
                  <div className="absolute inset-0 rounded-2xl" style={{ background: `linear-gradient(135deg, rgba(${theme.accentRgb},0.08) 0%, transparent 50%)`, border: `1px solid rgba(${theme.accentRgb},0.15)` }} />

                  {/* Image */}
                  <div className="relative h-52 md:h-56 overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 30%, rgba(15,15,15,0.85) 100%)` }} />

                    {/* Chef Special badge */}
                    {dish.isChefSpecial && (
                      <motion.div
                        className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                        style={{ background: "rgba(212,175,55,0.2)", border: "1px solid rgba(212,175,55,0.35)", backdropFilter: "blur(10px)" }}
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ type: "tween", duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <span className="text-[10px]">⭐</span>
                        <span className="text-[10px] font-bold font-sans-body uppercase tracking-wider" style={{ color: "#D4AF37" }}>Chef Special</span>
                      </motion.div>
                    )}

                    {/* Category badge */}
                    <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: `rgba(${theme.accentRgb},0.2)`, border: `1px solid rgba(${theme.accentRgb},0.3)`, backdropFilter: "blur(10px)" }}>
                      <Icon size={10} style={{ color: theme.accent }} />
                      <span className="text-[10px] font-semibold font-sans-body" style={{ color: theme.accent }}>
                        {dish.category}
                      </span>
                    </div>

                    {/* Price tag floating on image */}
                    <motion.div
                      className="absolute bottom-3 right-3 z-10"
                      animate={{ y: [0, -3, 0] }}
                      transition={{ type: "tween", duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                    >
                      <div className="px-4 py-2 rounded-xl" style={{ background: `rgba(${theme.accentRgb},0.2)`, border: `1px solid rgba(${theme.accentRgb},0.35)`, backdropFilter: "blur(16px)" }}>
                        <span className="font-serif-display text-lg font-bold" style={{ color: theme.accent }}>
                          {dish.price}
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex-1 flex flex-col p-5">
                    <h3 className="font-serif-display text-lg font-bold text-text-primary mb-2">
                      {dish.name}
                    </h3>
                    <p className="font-sans-body text-sm leading-relaxed text-text-secondary flex-1">
                      {dish.description}
                    </p>

                    {/* Bottom bar with shimmer */}
                    <div className="mt-4 pt-4" style={{ borderTop: `1px solid rgba(${theme.accentRgb},0.12)` }}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.accent, boxShadow: `0 0 8px rgba(${theme.accentRgb},0.5)` }} />
                          <span className="text-xs font-sans-body text-text-muted">Available Now</span>
                        </div>
                        <motion.div className="flex items-center gap-1 text-xs font-sans-body font-semibold cursor-pointer group/btn" style={{ color: theme.accent }}>
                          <span>Order</span>
                          <ArrowRight size={12} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}