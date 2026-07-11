"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Wifi,
  Car,
  ConciergeBell,
  ShieldCheck,
  Coffee,
  Wine,
  Music,
  Users,
} from "lucide-react";
import { hotelData } from "@/data/site-data";
import SectionHeading from "@/components/ba/common/SectionHeading";
import SecondaryButton from "@/components/ba/common/SecondaryButton";

/* ── Icon map for facility string keys → Lucide components ── */
const facilityIconMap: Record<string, React.ElementType> = {
  wifi: Wifi,
  car: Car,
  concierge: ConciergeBell,
  shield: ShieldCheck,
  coffee: Coffee,
  wine: Wine,
  music: Music,
  users: Users,
};

/* ── Animation variants ── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function HotelPreview() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const previewFacilities = hotelData.facilities.slice(0, 4);

  return (
    <section ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full opacity-15"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.35) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <div className="section-max relative z-10">
        <SectionHeading
          title="Hotel Himalayan"
          subtitle="Your Gateway to Comfort & Elegance"
        />

        {/* ── 2-column: Description + Hero Image ── */}
        <motion.div
          className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12 md:mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Left — Text */}
          <div className="flex flex-col justify-center">
            <p className="font-sans-body text-base leading-relaxed text-text-secondary md:text-lg">
              {hotelData.description}
            </p>
            <div className="mt-8">
              <SecondaryButton href="/hotel">
                Explore Hotel
              </SecondaryButton>
            </div>
          </div>

          {/* Right — Hero Image */}
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={hotelData.heroImage}
              alt={hotelData.name}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/40 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span
                className="inline-block rounded-full px-4 py-1.5 text-xs font-semibold font-sans-body uppercase tracking-wider"
                style={{
                  backgroundColor: "rgba(212,175,55,0.2)",
                  color: "#D4AF37",
                  border: "1px solid rgba(212,175,55,0.3)",
                  backdropFilter: "blur(8px)",
                }}
              >
                {hotelData.location}
              </span>
            </div>
          </div>
        </motion.div>

        {/* ── 4 Facility Cards ── */}
        <motion.div
          className="grid grid-cols-2 gap-4 md:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {previewFacilities.map((facility, index) => {
            const Icon = facilityIconMap[facility.icon] || ShieldCheck;
            return (
              <motion.div
                key={index}
                className="glass-card group rounded-xl p-4 md:p-5 transition-all duration-300 hover:scale-[1.02]"
                variants={itemVariants}
              >
                <div
                  className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg"
                  style={{ backgroundColor: "rgba(212,175,55,0.1)" }}
                >
                  <Icon
                    className="h-5 w-5"
                    style={{ color: "#D4AF37" }}
                  />
                </div>
                <h3 className="font-serif-display mb-1 text-sm font-semibold text-text-primary md:text-base">
                  {facility.title}
                </h3>
                <p className="font-sans-body text-xs leading-relaxed text-text-muted">
                  {facility.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}