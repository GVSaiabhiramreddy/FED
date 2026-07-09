"use client";

import { motion } from "framer-motion";
import { storyContent, brandData } from "@/data/site-data";
import Card3D from "./Card3D";

export default function AboutSection() {
  return (
    <section id="about" className="section-padding section-max">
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
          About {brandData.name}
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
        <div className="border-l-2 border-gold/30 pl-6 md:pl-8 max-w-3xl">
          <p className="text-text-secondary text-lg leading-relaxed font-sans-body">
            {storyContent.ourStory}
          </p>
        </div>
      </motion.div>

      {/* Vision & Mission — 3D cards */}
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, x: -40, rotateY: 10, z: -80 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0, z: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
        >
          <Card3D className="glass-card rounded-2xl p-6 md:p-8" glowColor="rgba(212,175,55,0.12)">
            <h3 className="font-serif-display text-gold text-xl md:text-2xl mb-4">
              Our Vision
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
          <Card3D className="glass-card rounded-2xl p-6 md:p-8" glowColor="rgba(212,175,55,0.12)">
            <h3 className="font-serif-display text-gold text-xl md:text-2xl mb-4">
              Our Mission
            </h3>
            <ul className="space-y-3">
              {storyContent.mission.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  <span className="text-text-secondary leading-relaxed font-sans-body text-sm md:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Card3D>
        </motion.div>
      </div>

      {/* Core Values — 3D staggered grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
      >
        <h3 className="font-serif-display text-gold text-xl md:text-2xl mb-8 md:mb-10 text-center">
          Our Core Values
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          style={{ perspective: "1200px" }}
        >
          {storyContent.coreValues.map((value, idx) => (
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
                className="glass-card rounded-xl p-5 md:p-6 text-center transition-all duration-300 hover:border-gold/30"
                glowColor="rgba(212,175,55,0.15)"
              >
                <h4 className="font-serif-display text-gold text-base md:text-lg mb-2">
                  {value.title}
                </h4>
                <p className="text-text-muted text-sm font-sans-body leading-relaxed">
                  {value.description}
                </p>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}