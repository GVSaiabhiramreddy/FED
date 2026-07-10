"use client";

import { motion } from "framer-motion";
import { foundersData } from "@/data/site-data";
import Card3D from "./Card3D";

const founderColors = [
  { accent: "#D4AF37", glow: "rgba(212,175,55,0.12)", bg: "rgba(212,175,55,0.08)" },
  { accent: "#3B82F6", glow: "rgba(59,130,246,0.12)", bg: "rgba(59,130,246,0.08)" },
  { accent: "#A855F7", glow: "rgba(168,85,247,0.12)", bg: "rgba(168,85,247,0.08)" },
];

function getInitials(name: string): string {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

export default function FoundersSection() {
  return (
    <section id="founders" className="section-padding section-max bg-dark-surface relative overflow-hidden">
      {/* Ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(212,175,55,0.02) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 80% 70%, rgba(59,130,246,0.02) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10">
        {/* Header — 3D reveal */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d", perspective: "800px" }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
            The Team
          </span>
          <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-white mt-3">
            Meet Our <span className="text-gold-gradient">Founders</span>
          </h2>
        </motion.div>

        {/* 3D Cards Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          style={{ perspective: "1200px" }}
        >
          {foundersData.map((founder, index) => {
            const c = founderColors[index % founderColors.length];
            return (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 50, rotateX: 18, rotateY: index % 2 === 0 ? -8 : 8, z: -100 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, z: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Card3D
                  className="glass-card p-8 text-center relative overflow-hidden"
                  glowColor={c.glow}
                >
                  {/* Top accent */}
                  <div className="absolute top-0 left-0 w-full h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${c.accent}60, transparent)` }} />

                  {/* 3D Avatar with floating effect */}
                  <motion.div
                    className="relative w-24 h-24 mx-auto mb-6"
                    style={{ transformStyle: "preserve-3d" }}
                    whileHover={{
                      rotateY: 360,
                      transition: { duration: 0.8, ease: "easeInOut" },
                    }}
                  >
                    <div
                      className="w-24 h-24 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: `${c.accent}50`, background: c.bg }}
                    >
                      <span className="text-xl font-semibold font-serif-display" style={{ color: c.accent }}>
                        {getInitials(founder.name)}
                      </span>
                    </div>
                    {/* Floating ring */}
                    <motion.div
                      className="absolute -inset-2 rounded-full"
                      style={{ border: `1px solid ${c.accent}15` }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    />
                    {/* Glow */}
                    <div
                      className="absolute -inset-3 rounded-full blur-xl opacity-20 pointer-events-none"
                      style={{ background: c.accent }}
                    />
                  </motion.div>

                  <h3 className="font-serif-display text-xl text-white mb-2">{founder.name}</h3>
                  <p className="text-sm uppercase tracking-wider mb-4" style={{ color: c.accent }}>
                    {founder.role}
                  </p>

                  <div className="w-12 h-px mx-auto my-4" style={{ background: `${c.accent}30` }} />

                  <p className="text-text-secondary text-sm leading-relaxed">{founder.description}</p>
                </Card3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}