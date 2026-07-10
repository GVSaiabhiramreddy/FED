"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Eye, Target, Users, Award, Lightbulb, Heart, Shield, Zap, TrendingUp } from "lucide-react";
import { storyContent } from "@/data/site-data";
import Card3D from "./Card3D";

const valueColors = [
  { accent: "#D4AF37", icon: Heart, glow: "rgba(212,175,55,0.15)" },
  { accent: "#3b82f6", icon: Award, glow: "rgba(59,130,246,0.15)" },
  { accent: "#a855f7", icon: Shield, glow: "rgba(168,85,247,0.15)" },
  { accent: "#22c55e", icon: Users, glow: "rgba(34,197,94,0.15)" },
  { accent: "#ef4444", icon: Target, glow: "rgba(239,68,68,0.15)" },
  { accent: "#f59e0b", icon: Lightbulb, glow: "rgba(245,158,11,0.15)" },
  { accent: "#ec4899", icon: TrendingUp, glow: "rgba(236,72,153,0.15)" },
  { accent: "#06b6d4", icon: Zap, glow: "rgba(6,182,212,0.15)" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, rotateX: 25, rotateY: -10, z: -100 },
  visible: {
    opacity: 1,
    rotateX: 0,
    rotateY: 0,
    z: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-padding relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-20 -left-40 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-20 -right-40 w-[400px] h-[400px] rounded-full bg-purple-600/5 blur-[100px]" />
      </div>

      <div className="section-max relative z-10" style={{ perspective: "1200px" }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block">
            Our Story
          </span>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-4">
            About BA Hospitality
          </h2>
          <div className="w-20 h-1 bg-gold-gradient mx-auto rounded-full" />
        </motion.div>

        {/* Story Paragraph */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-16 pl-4 border-l-2 border-gold/60"
          style={{ boxShadow: "inset 3px 0 15px -5px rgba(212,175,55,0.3)" }}
        >
          <p className="text-text-secondary font-sans-body text-base md:text-lg leading-relaxed">
            {storyContent.ourStory}
          </p>
        </motion.div>

        {/* Vision & Mission Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20"
        >
          <Card3D className="glass-card rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
            <div className="pl-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="font-serif-display text-xl font-bold text-text-primary">Our Vision</h3>
              </div>
              <p className="text-text-secondary font-sans-body leading-relaxed text-sm">
                {storyContent.vision}
              </p>
            </div>
          </Card3D>

          <Card3D className="glass-card rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-purple-500" />
            <div className="pl-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="font-serif-display text-xl font-bold text-text-primary">Our Mission</h3>
              </div>
              <ul className="space-y-2">
                {storyContent.mission.map((m, i) => (
                  <li
                    key={i}
                    className="text-text-secondary font-sans-body text-sm leading-relaxed flex items-start gap-2"
                  >
                    <span className="text-purple-400 mt-1 shrink-0">•</span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </Card3D>
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-center mb-12"
        >
          <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-text-primary">
            Our Core Values
          </h3>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          style={{ perspective: "1200px" }}
        >
          {storyContent.coreValues.map((value, i) => {
            const color = valueColors[i];
            const Icon = color.icon;
            return (
              <motion.div key={value.title} variants={cardVariants}>
                <Card3D
                  className="glass-card rounded-xl p-5 relative overflow-hidden h-full"
                  glowColor={color.glow}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl"
                    style={{ background: color.accent }}
                  />
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${color.accent}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: color.accent }} />
                  </div>
                  <h4
                    className="font-serif-display text-base font-bold mb-2"
                    style={{ color: color.accent }}
                  >
                    {value.title}
                  </h4>
                  <p className="text-text-muted font-sans-body text-sm leading-relaxed">
                    {value.description}
                  </p>
                </Card3D>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}