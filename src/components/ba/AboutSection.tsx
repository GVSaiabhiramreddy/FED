"use client";

import { motion } from "framer-motion";
import { storyContent, brandData } from "@/data/site-data";

const scrollReveal = (delay: number = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, delay, ease: "easeOut" },
});

export default function AboutSection() {
  return (
    <section id="about" className="section-padding section-max">
      {/* Section Header */}
      <motion.div {...scrollReveal(0)} className="mb-16 md:mb-20">
        <p className="tracking-[0.2em] text-gold text-xs uppercase mb-3 font-sans-body">
          Our Story
        </p>
        <h2 className="font-serif-display text-3xl md:text-5xl text-text-primary">
          About {brandData.name}
        </h2>
      </motion.div>

      {/* Our Story Block */}
      <motion.div
        {...scrollReveal(0.1)}
        className="mb-16 md:mb-24"
      >
        <div className="border-l-2 border-gold/30 pl-6 md:pl-8 max-w-3xl">
          <p className="text-text-secondary text-lg leading-relaxed font-sans-body">
            {storyContent.ourStory}
          </p>
        </div>
      </motion.div>

      {/* Vision & Mission */}
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24">
        {/* Vision Card */}
        <motion.div {...scrollReveal(0.15)} className="glass-card rounded-2xl p-6 md:p-8">
          <h3 className="font-serif-display text-gold text-xl md:text-2xl mb-4">
            Our Vision
          </h3>
          <p className="text-text-secondary leading-relaxed font-sans-body">
            {storyContent.vision}
          </p>
        </motion.div>

        {/* Mission Card */}
        <motion.div {...scrollReveal(0.25)} className="glass-card rounded-2xl p-6 md:p-8">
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
        </motion.div>
      </div>

      {/* Core Values */}
      <motion.div {...scrollReveal(0.1)}>
        <h3 className="font-serif-display text-gold text-xl md:text-2xl mb-8 md:mb-10 text-center">
          Our Core Values
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {storyContent.coreValues.map((value, idx) => (
            <motion.div
              key={value.title}
              {...scrollReveal(0.05 * idx)}
              className="glass-card rounded-xl p-5 md:p-6 text-center transition-all duration-300 hover:border-gold/30 hover:gold-border-glow cursor-default"
            >
              <h4 className="font-serif-display text-gold text-base md:text-lg mb-2">
                {value.title}
              </h4>
              <p className="text-text-muted text-sm font-sans-body leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}