"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Eye, Target, ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { storyContent } from "@/data/site-data";
import SectionHeading from "./common/SectionHeading";
import Card3D from "./Card3D";

/* ===== HELPERS ===== */

function truncateSentences(text: string, count: number): string {
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  const truncated = sentences.slice(0, count).join("").trim();
  if (sentences.length > count) {
    return `${truncated}...`;
  }
  return truncated;
}

/* ===== GOLD SHADE PALETTE ===== */

const goldShades = [
  "#D4AF37",
  "#E8C84A",
  "#c9a227",
  "#B8962E",
  "#f5d77a",
  "#d4b63a",
  "#e0c44f",
  "#b89930",
];

/* ===== Framer Motion Variants ===== */

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const cardReveal = {
  hidden: { opacity: 0, rotateX: 20, z: -80 },
  visible: {
    opacity: 1,
    rotateX: 0,
    z: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

/* ===== PROPS ===== */

interface AboutSectionProps {
  variant?: "full" | "preview";
}

export default function AboutSection({ variant = "preview" }: AboutSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const isPreview = variant === "preview";
  const displayStory = isPreview
    ? truncateSentences(storyContent.ourStory, 3)
    : storyContent.ourStory;
  const displayValues = isPreview
    ? storyContent.coreValues.slice(0, 4)
    : storyContent.coreValues;

  return (
    <section id="about" ref={ref} className="section-padding relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-20 -left-40 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-20 -right-40 w-[400px] h-[400px] rounded-full bg-gold/5 blur-[100px]" />
      </div>

      <div className="section-max relative z-10">
        {/* ========== SECTION HEADER ========== */}
        <SectionHeading
          title={isPreview ? "About BA Hospitality" : "Our Story"}
          subtitle="Who We Are"
          align="center"
        />

        {/* ========== OUR STORY TEXT ========== */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="max-w-3xl mx-auto mb-12 pl-4 border-l-2 border-gold/60"
          style={{ boxShadow: "inset 3px 0 15px -5px rgba(212,175,55,0.3)" }}
        >
          <p className="text-text-secondary font-sans-body text-base md:text-lg leading-relaxed">
            {displayStory}
          </p>
        </motion.div>

        {/* Learn More CTA (preview only) */}
        {isPreview && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mb-16"
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-gold font-sans-body text-sm uppercase tracking-wider hover:gap-3 transition-all duration-300 group"
            >
              Learn More About Us
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        )}

        {/* ========== FULL VARIANT ONLY: VISION & MISSION ========== */}
        {!isPreview && (
          <>
            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="max-w-3xl mx-auto mb-10"
            >
              <Card3D className="rounded-2xl overflow-hidden border border-gold/20 relative">
                <div className="absolute top-0 left-0 w-1 h-full bg-gold" />
                <div className="glass-card p-6 md:p-8 pl-8 md:pl-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                      <Eye className="w-5 h-5 text-gold" />
                    </div>
                    <h3 className="font-serif-display text-xl md:text-2xl font-bold text-text-primary">
                      Our Vision
                    </h3>
                  </div>
                  <p className="text-text-secondary font-sans-body text-base leading-relaxed">
                    {storyContent.vision}
                  </p>
                </div>
              </Card3D>
            </motion.div>

            {/* Mission Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="max-w-4xl mx-auto mb-20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-serif-display text-xl md:text-2xl font-bold text-text-primary">
                  Our Mission
                </h3>
              </div>

              <motion.div
                variants={staggerContainer as never}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="space-y-4"
                style={{ perspective: "1200px" }}
              >
                {storyContent.mission.map((item, i) => (
                  <motion.div key={i} variants={staggerItem as never}>
                    <Card3D
                      className="glass-card rounded-xl p-4 md:p-5 relative overflow-hidden"
                      glowColor={`${goldShades[i % goldShades.length]}10`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-serif-display font-bold text-sm"
                          style={{
                            backgroundColor: `${goldShades[i % goldShades.length]}15`,
                            color: goldShades[i % goldShades.length],
                          }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="text-text-secondary font-sans-body text-sm md:text-base leading-relaxed">
                          {item}
                        </p>
                      </div>
                    </Card3D>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </>
        )}

        {/* ========== CORE VALUES ========== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <SectionHeading
            title="Our Core Values"
            subtitle="What Drives Us"
            align="center"
            className="mb-10"
          />
        </motion.div>

        <motion.div
          variants={staggerContainer as never}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className={`grid gap-5 ${
            isPreview
              ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          }`}
          style={{ perspective: "1200px" }}
        >
          {displayValues.map((value, i) => {
            const accent = goldShades[i % goldShades.length];
            return (
              <motion.div key={value.title} variants={cardReveal as never}>
                <Card3D
                  className="glass-card rounded-xl p-5 relative overflow-hidden h-full"
                  glowColor={`${accent}10`}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl"
                    style={{ background: accent }}
                  />
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${accent}12` }}
                  >
                    <span className="text-xs font-sans-body font-medium uppercase tracking-wider" style={{ color: accent }}>
                      {value.icon}
                    </span>
                  </div>
                  <h4
                    className="font-serif-display text-base font-bold mb-2"
                    style={{ color: accent }}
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

        {/* ========== FULL VARIANT ONLY: WHY CHOOSE US ========== */}
        {!isPreview && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-20"
          >
            <SectionHeading
              title="Why Choose BA Hospitality"
              subtitle="The BA Difference"
              align="center"
              className="mb-10"
            />

            <motion.div
              variants={staggerContainer as never}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {storyContent.whyChooseUs.map((item, i) => (
                <motion.div key={item.title} variants={staggerItem as never}>
                  <Card3D
                    className="glass-card rounded-xl p-6 relative overflow-hidden h-full"
                    glowColor={`${goldShades[i % goldShades.length]}10`}
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl"
                      style={{ background: goldShades[i % goldShades.length] }}
                    />
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                      style={{
                        backgroundColor: `${goldShades[i % goldShades.length]}12`,
                      }}
                    >
                      <Star
                        className="w-5 h-5"
                        style={{ color: goldShades[i % goldShades.length] }}
                      />
                    </div>
                    <h4 className="font-serif-display text-lg font-bold text-text-primary mb-2">
                      {item.title}
                    </h4>
                    <p className="text-text-secondary font-sans-body text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </Card3D>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}