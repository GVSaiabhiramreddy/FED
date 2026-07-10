"use client";

import { motion, useScroll, useTransform, useRef } from "framer-motion";
import { storyContent, brandData } from "@/data/site-data";
import Card3D from "./Card3D";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);

  return (
    <section id="about" className="section-padding section-max relative overflow-hidden" ref={sectionRef}>
      {/* Ambient background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          y: bgY,
          background: "radial-gradient(ellipse 60% 50% at 70% 20%, rgba(168,85,247,0.03) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(212,175,55,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10">
        {/* Section Header — 3D reveal */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 15 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d", perspective: "800px" }}
          className="mb-16 md:mb-20"
        >
          <p className="tracking-[0.2em] text-gold text-xs uppercase mb-3 font-sans-body">
            Our Story
          </p>
          <h2 className="font-serif-display text-3xl md:text-5xl text-text-primary">
            About <span className="text-gold-gradient">{brandData.name}</span>
          </h2>
        </motion.div>

        {/* Our Story — 3D slide from left */}
        <motion.div
          initial={{ opacity: 0, x: -60, rotateY: 12 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          className="mb-16 md:mb-24"
        >
          <div className="relative border-l-2 border-gold/30 pl-6 md:pl-8 max-w-3xl">
            {/* Gradient line glow */}
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-gold/60 via-gold/30 to-transparent" />
            <p className="text-text-secondary text-lg leading-relaxed font-sans-body relative z-10">
              {storyContent.ourStory}
            </p>
          </div>
        </motion.div>

        {/* Vision & Mission — 3D cards with color accents */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -40, rotateY: 10, z: -80 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, z: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          >
            <Card3D className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden" glowColor="rgba(59,130,246,0.12)">
              {/* Color accent bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/60 via-blue-400/40 to-transparent" />
              <h3 className="font-serif-display text-xl md:text-2xl mb-4">
                <span className="text-blue-400">Our</span> Vision
              </h3>
              <p className="text-text-secondary leading-relaxed font-sans-body">
                {storyContent.vision}
              </p>
            </Card3D>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, rotateY: -10, z: -80 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, z: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          >
            <Card3D className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden" glowColor="rgba(168,85,247,0.12)">
              {/* Color accent bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500/60 via-purple-400/40 to-transparent" />
              <h3 className="font-serif-display text-xl md:text-2xl mb-4">
                <span className="text-purple-400">Our</span> Mission
              </h3>
              <ul className="space-y-3">
                {storyContent.mission.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                    <span className="text-text-secondary leading-relaxed font-sans-body text-sm md:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Card3D>
          </motion.div>
        </div>

        {/* Core Values — 3D staggered grid with rainbow accents */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="font-serif-display text-gold text-xl md:text-2xl mb-8 md:mb-10 text-center">
            Our Core Values
          </h3>
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
            style={{ perspective: "1200px" }}
          >
            {storyContent.coreValues.map((value, idx) => {
              const colors = [
                { accent: "rgba(212,175,55,0.8)", glow: "rgba(212,175,55,0.12)", border: "rgba(212,175,55,0.3)" },
                { accent: "rgba(59,130,246,0.8)", glow: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.3)" },
                { accent: "rgba(168,85,247,0.8)", glow: "rgba(168,85,247,0.12)", border: "rgba(168,85,247,0.3)" },
                { accent: "rgba(34,197,94,0.8)", glow: "rgba(34,197,94,0.12)", border: "rgba(34,197,94,0.3)" },
                { accent: "rgba(239,68,68,0.8)", glow: "rgba(239,68,68,0.12)", border: "rgba(239,68,68,0.3)" },
                { accent: "rgba(245,158,11,0.8)", glow: "rgba(245,158,11,0.12)", border: "rgba(245,158,11,0.3)" },
                { accent: "rgba(236,72,153,0.8)", glow: "rgba(236,72,153,0.12)", border: "rgba(236,72,153,0.3)" },
                { accent: "rgba(6,182,212,0.8)", glow: "rgba(6,182,212,0.12)", border: "rgba(6,182,212,0.3)" },
              ];
              const c = colors[idx % colors.length];

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 40, rotateX: 15, z: -60 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0, z: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <Card3D
                    className="glass-card rounded-xl p-5 md:p-6 text-center transition-all duration-300 hover:border-opacity-60 relative overflow-hidden"
                    glowColor={c.glow}
                  >
                    {/* Top color accent */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-0.5 rounded-full" style={{ background: c.accent }} />
                    <h4 className="font-serif-display text-base md:text-lg mb-2" style={{ color: c.accent }}>
                      {value.title}
                    </h4>
                    <p className="text-text-muted text-sm font-sans-body leading-relaxed">
                      {value.description}
                    </p>
                  </Card3D>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}