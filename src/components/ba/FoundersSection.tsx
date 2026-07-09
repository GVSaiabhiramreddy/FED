"use client";

import { motion } from "framer-motion";
import { foundersData } from "@/data/site-data";
import Card3D from "./Card3D";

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
          Meet Our Founders
        </h2>
      </motion.div>

      {/* 3D Cards Grid */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        style={{ perspective: "1200px" }}
      >
        {foundersData.map((founder, index) => (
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
              className="glass-card p-8 text-center"
              glowColor="rgba(212,175,55,0.12)"
            >
              {/* 3D Avatar with floating effect */}
              <motion.div
                className="relative w-24 h-24 mx-auto mb-6"
                style={{ transformStyle: "preserve-3d" }}
                whileHover={{
                  rotateY: 360,
                  transition: { duration: 0.8, ease: "easeInOut" },
                }}
              >
                <div className="w-24 h-24 rounded-full bg-dark-bg border-2 border-gold/30 flex items-center justify-center">
                  <span className="text-gold text-xl font-semibold font-serif-display">
                    {getInitials(founder.name)}
                  </span>
                </div>
                {/* Floating ring */}
                <motion.div
                  className="absolute -inset-2 rounded-full border border-gold/10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  style={{ transform: "translateZ(-10px)" }}
                />
              </motion.div>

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
            </Card3D>
          </motion.div>
        ))}
      </div>
    </section>
  );
}