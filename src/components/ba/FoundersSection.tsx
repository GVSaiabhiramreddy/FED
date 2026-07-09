"use client";

import { motion } from "framer-motion";
import { foundersData } from "@/data/site-data";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function FoundersSection() {
  return (
    <section id="founders" className="section-padding section-max bg-dark-surface">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
          The Team
        </span>
        <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-white mt-3">
          Meet Our Founders
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {foundersData.map((founder, index) => (
          <motion.div
            key={founder.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-8 text-center"
          >
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-dark-bg border-2 border-gold/30 flex items-center justify-center mx-auto mb-6">
              <span className="text-gold text-xl font-semibold font-serif-display">
                {getInitials(founder.name)}
              </span>
            </div>

            {/* Name */}
            <h3 className="font-serif-display text-xl text-white mb-2">
              {founder.name}
            </h3>

            {/* Role */}
            <p className="text-gold text-sm uppercase tracking-wider mb-4">
              {founder.role}
            </p>

            {/* Divider */}
            <div className="w-12 h-px bg-gold/30 mx-auto my-4" />

            {/* Description */}
            <p className="text-text-secondary text-sm leading-relaxed">
              {founder.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}