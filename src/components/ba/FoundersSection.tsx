"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { foundersData } from "@/data/site-data";
import SectionHeading from "./common/SectionHeading";
import FounderCard from "./common/FounderCard";
import Card3D from "./Card3D";

/* ===== HELPERS ===== */

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max).trimEnd() + "...";
}

/* ===== PREVIEW CARD COLORS ===== */

const previewAccents = [
  { accent: "#D4AF37", bg: "rgba(212,175,55,0.15)", ring: "rgba(212,175,55,0.2)" },
  { accent: "#E8C84A", bg: "rgba(232,200,74,0.15)", ring: "rgba(232,200,74,0.2)" },
  { accent: "#c9a227", bg: "rgba(201,162,39,0.15)", ring: "rgba(201,162,39,0.2)" },
];

/* ===== Framer Motion Variants ===== */

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/* ===== PROPS ===== */

interface FoundersSectionProps {
  variant?: "full" | "preview";
}

export default function FoundersSection({ variant = "preview" }: FoundersSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const isPreview = variant === "preview";

  return (
    <section id="founders" ref={ref} className="section-padding relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-10 left-1/3 w-[400px] h-[400px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-10 right-1/3 w-[350px] h-[350px] rounded-full bg-gold/5 blur-[100px]" />
      </div>

      <div className="section-max relative z-10">
        <SectionHeading
          title={isPreview ? "Meet Our Founders" : "Our Leadership Team"}
          subtitle="The Visionaries"
          align="center"
        />

        {isPreview ? (
          /* ========== PREVIEW: Compact Cards ========== */
          <motion.div
            variants={staggerContainer as never}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
            style={{ perspective: "1200px" }}
          >
            {foundersData.map((founder, i) => {
              const colors = previewAccents[i % previewAccents.length];
              return (
                <motion.div key={founder.name} variants={staggerItem as never}>
                  <Card3D
                    className="glass-card rounded-2xl p-6 text-center h-full relative overflow-hidden"
                    glowColor={colors.bg}
                  >
                    {/* Top accent line */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{
                        background: `linear-gradient(to right, transparent, ${colors.accent}, transparent)`,
                      }}
                    />

                    {/* Initials avatar */}
                    <div className="relative inline-block mb-5">
                      <div
                        className="w-20 h-20 rounded-full flex items-center justify-center text-xl font-bold font-serif-display"
                        style={{
                          backgroundColor: `${colors.accent}20`,
                          color: colors.accent,
                          boxShadow: `0 0 25px ${colors.bg}`,
                        }}
                      >
                        {getInitials(founder.name)}
                      </div>
                    </div>

                    <h3 className="font-serif-display text-lg font-bold text-text-primary mb-1">
                      {founder.name}
                    </h3>
                    <p
                      className="font-sans-body text-xs uppercase tracking-wider mb-3"
                      style={{ color: colors.accent }}
                    >
                      {founder.role}
                    </p>
                    <p className="text-text-secondary font-sans-body text-sm leading-relaxed">
                      {truncate(founder.description, 100)}
                    </p>
                  </Card3D>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          /* ========== FULL: Full Founder Cards ========== */
          <motion.div
            variants={staggerContainer as never}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            style={{ perspective: "1200px" }}
          >
            {foundersData.map((founder, i) => (
              <motion.div key={founder.name} variants={staggerItem as never}>
                <FounderCard
                  name={founder.name}
                  role={founder.role}
                  description={founder.description}
                  vision={founder.vision}
                  image={founder.image}
                  index={i}
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Preview: Meet Our Team link */}
        {isPreview && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-center mt-10"
          >
            <Link
              href="/founders"
              className="inline-flex items-center gap-2 text-gold font-sans-body text-sm uppercase tracking-wider hover:gap-3 transition-all duration-300 group"
            >
              Meet Our Team
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}