"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { foundersData } from "@/data/site-data";
import Card3D from "./Card3D";

const founderColors = [
  { accent: "#D4AF37", glow: "rgba(212,175,55,0.15)", ring: "rgba(212,175,55,0.2)" },
  { accent: "#E8C84A", glow: "rgba(232,200,74,0.15)", ring: "rgba(232,200,74,0.2)" },
  { accent: "#c9a227", glow: "rgba(201,162,39,0.15)", ring: "rgba(201,162,39,0.2)" },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const cardReveal = {
  hidden: { opacity: 0, rotateX: 25, rotateY: -10, z: -100 },
  visible: (delay: number) => ({
    opacity: 1,
    rotateX: 0,
    rotateY: 0,
    z: 0,
    transition: { duration: 0.7, delay },
  }),
};

export default function FoundersSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="founders" ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-10 left-1/3 w-[400px] h-[400px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-10 right-1/3 w-[350px] h-[350px] rounded-full bg-blue-600/5 blur-[100px]" />
      </div>

      <div className="section-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block">
            Leadership
          </span>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-4">
            Meet Our Founders
          </h2>
          <div className="w-20 h-1 bg-gold-gradient mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto" style={{ perspective: "1200px" }}>
          {foundersData.map((founder, i) => {
            const colors = founderColors[i % founderColors.length];
            return (
              <motion.div
                key={founder.name}
                custom={i * 0.15}
                variants={cardReveal}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <Card3D className="glass-card rounded-2xl p-8 text-center h-full relative overflow-hidden" glowColor={colors.glow}>
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1" style={{ background: `linear-gradient(to right, transparent, ${colors.accent}, transparent)` }} />

                  {/* Avatar with floating ring */}
                  <div className="relative inline-block mb-6">
                    <motion.div
                      className="absolute -inset-3 rounded-full"
                      style={{ border: `2px solid ${colors.ring}` }}
                      animate={{ scale: [1, 1.08, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ type: "tween", duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                    />
                    <motion.div
                      className="absolute -inset-6 rounded-full"
                      style={{ border: `1px solid ${colors.ring}` }}
                      animate={{ scale: [1.05, 1.15, 1.05], opacity: [0.2, 0.5, 0.2] }}
                      transition={{ type: "tween", duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 + 0.3 }}
                    />
                    <div
                      className="w-24 h-24 rounded-full flex items-center justify-center text-2xl font-bold font-serif-display"
                      style={{
                        backgroundColor: `${colors.accent}20`,
                        color: colors.accent,
                        boxShadow: `0 0 30px ${colors.glow}`,
                      }}
                    >
                      {getInitials(founder.name)}
                    </div>
                  </div>

                  <h3 className="font-serif-display text-xl font-bold text-text-primary mb-1">
                    {founder.name}
                  </h3>
                  <p className="font-sans-body text-sm uppercase tracking-wider mb-4" style={{ color: colors.accent }}>
                    {founder.role}
                  </p>
                  <p className="text-text-secondary font-sans-body text-sm leading-relaxed">
                    {founder.description}
                  </p>
                </Card3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}