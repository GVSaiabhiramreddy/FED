"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Crown, Gem, Star, ArrowRight, Check, Sparkles } from "lucide-react";
import { hotelData } from "@/data/site-data";
import SectionHeading from "@/components/ba/common/SectionHeading";
import Card3D from "@/components/ba/Card3D";

/* ===== COLOR THEMES PER ROOM ===== */
const roomThemes = [
  {
    accent: "#D4AF37",
    accentRgb: "212,175,55",
    gradient: "linear-gradient(135deg, rgba(212,175,55,0.15) 0%, rgba(245,215,122,0.05) 100%)",
    border: "rgba(212,175,55,0.3)",
    badge: "rgba(212,175,55,0.15)",
    shadow: "0 8px 40px rgba(212,175,55,0.12)",
    hoverShadow: "0 16px 60px rgba(212,175,55,0.25)",
    icon: Crown,
    popular: false,
  },
  {
    accent: "#3B82F6",
    accentRgb: "59,130,246",
    gradient: "linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(96,165,250,0.05) 100%)",
    border: "rgba(59,130,246,0.35)",
    badge: "rgba(59,130,246,0.15)",
    shadow: "0 8px 40px rgba(59,130,246,0.12)",
    hoverShadow: "0 16px 60px rgba(59,130,246,0.25)",
    icon: Gem,
    popular: true,
  },
  {
    accent: "#A855F7",
    accentRgb: "168,85,247",
    gradient: "linear-gradient(135deg, rgba(168,85,247,0.15) 0%, rgba(192,132,252,0.05) 100%)",
    border: "rgba(168,85,247,0.3)",
    badge: "rgba(168,85,247,0.15)",
    shadow: "0 8px 40px rgba(168,85,247,0.12)",
    hoverShadow: "0 16px 60px rgba(168,85,247,0.25)",
    icon: Star,
    popular: false,
  },
];

/* ===== AMENITY LIST ===== */
const roomAmenities = [
  ["Free Wi-Fi", "City View", "AC", "LED TV"],
  ["Free Wi-Fi", "Premium View", "AC", "Mini Bar", "LED TV"],
  ["Free Wi-Fi", "Panoramic View", "AC", "Mini Bar", "Living Area", "LED TV", "Butler Service"],
];

/* ===== CARD VARIANTS ===== */
const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

/* ===== FLOATING BADGE ANIMATION ===== */
const floatBadge = {
  animate: {
    y: [0, -6, 0],
    rotate: [0, 2, -2, 0],
  },
  transition: {
    type: "tween" as const,
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export default function PricingSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const openBooking = () => window.dispatchEvent(new Event("open-booking-modal"));

  return (
    <section ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Colorful ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(212,175,55,0.1) 0%, transparent 70%)", filter: "blur(120px)" }} />
        <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)", filter: "blur(100px)" }} />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full" style={{ background: "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)", filter: "blur(140px)" }} />
      </div>

      <div className="section-max relative z-10">
        <SectionHeading
          overline="Accommodation"
          title="Rooms & Suites"
          subtitle="Choose your perfect stay"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8" style={{ perspective: "1200px" }}>
          {hotelData.rooms.map((room, i) => {
            const theme = roomThemes[i % roomThemes.length];
            const Icon = theme.icon;
            return (
              <motion.div
                key={room.type}
                custom={i * 0.15}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <Card3D className="relative rounded-2xl overflow-hidden h-full flex flex-col" tiltDeg={6} glowColor={`rgba(${theme.accentRgb},0.1)`}>
                  {/* Card background */}
                  <div className="absolute inset-0 rounded-2xl" style={{ background: theme.gradient, border: `1px solid ${theme.border}` }} />

                  {/* Popular badge */}
                  {theme.popular && (
                    <motion.div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: theme.badge, border: `1px solid ${theme.border}`, backdropFilter: "blur(12px)" }} {...floatBadge}>
                      <Sparkles size={12} style={{ color: theme.accent }} />
                      <span className="text-[10px] font-bold font-sans-body uppercase tracking-wider" style={{ color: theme.accent }}>Most Popular</span>
                    </motion.div>
                  )}

                  {/* Room Image */}
                  <div className="relative h-56 md:h-64 overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.type}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, rgba(15,15,15,0.9) 100%)` }} />

                    {/* Room type label */}
                    <div className="absolute bottom-4 left-4 z-10">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={16} style={{ color: theme.accent }} />
                        <span className="text-[10px] font-bold font-sans-body uppercase tracking-[0.2em]" style={{ color: theme.accent }}>
                          {room.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex-1 flex flex-col p-5 md:p-6">
                    {/* Price */}
                    <div className="mb-4">
                      <div className="flex items-baseline gap-1">
                        <span className="font-serif-display text-2xl md:text-3xl font-bold" style={{ color: theme.accent }}>
                          {room.price.replace("From ", "")}
                        </span>
                      </div>
                      <span className="text-[11px] font-sans-body text-text-muted uppercase tracking-wider">Per Night</span>
                    </div>

                    {/* Description */}
                    <p className="font-sans-body text-sm leading-relaxed text-text-secondary mb-5">
                      {room.description}
                    </p>

                    {/* Amenities */}
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-2 mb-5">
                        {roomAmenities[i].map((amenity) => (
                          <span key={amenity} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-sans-body font-medium text-text-secondary" style={{ backgroundColor: `rgba(${theme.accentRgb},0.08)`, border: `1px solid rgba(${theme.accentRgb},0.15)` }}>
                            <Check size={10} style={{ color: theme.accent }} />
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Book CTA */}
                    <motion.button
                      onClick={openBooking}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-3 rounded-xl font-sans-body font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300"
                      style={{
                        background: `linear-gradient(135deg, rgba(${theme.accentRgb},0.2) 0%, rgba(${theme.accentRgb},0.1) 100%)`,
                        color: theme.accent,
                        border: `1.5px solid rgba(${theme.accentRgb},0.3)`,
                      }}
                    >
                      Book Now
                      <ArrowRight size={14} />
                    </motion.button>
                  </div>
                </Card3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}