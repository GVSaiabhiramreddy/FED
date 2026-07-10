"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, MapPin, Clock, ArrowUpRight, Users } from "lucide-react";
import { careersData, brandData } from "@/data/site-data";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const headerVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const departmentColors: Record<string, string> = {
  Operations: "#D4AF37",
  Kitchen: "#E8C84A",
  Marketing: "#c9a227",
  Bar: "#B8962E",
  Events: "#f5d77a",
};

function getDepartmentColor(dept: string): string {
  return departmentColors[dept] || "#D4AF37";
}

export default function CareersSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const handleApply = (title: string) => {
    const message = encodeURIComponent(
      `Hi BA Hospitality! I'm interested in the "${title}" position. I'd love to learn more about this opportunity.`
    );
    window.open(`https://wa.me/${brandData.whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="careers" ref={ref} className="section-padding relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-10 left-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-10 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      <div className="section-max relative z-10">
        {/* Header */}
        <motion.div
          variants={headerVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 text-gold text-xs font-sans-body uppercase tracking-[0.2em] mb-4 border border-gold/20">
            <Users className="w-3.5 h-3.5" />
            Join Our Team
          </span>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-4">
            Build Your Career with BA Hospitality
          </h2>
          <p className="text-text-muted font-sans-body max-w-2xl mx-auto">
            We are a growing team passionate about hospitality, innovation, and creating exceptional guest experiences. Join us and grow with BA Hospitality.
          </p>
        </motion.div>

        {/* Job Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {careersData.map((job) => {
            const deptColor = getDepartmentColor(job.department);
            return (
              <motion.div
                key={job.title}
                variants={cardVariant}
                whileHover={{
                  scale: 1.02,
                  boxShadow: `0 8px 40px ${deptColor}25`,
                }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-2xl p-6 group relative overflow-hidden"
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 w-full h-0.5 opacity-60"
                  style={{ background: `linear-gradient(90deg, ${deptColor}, transparent)` }}
                />

                {/* Department & Type badges */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span
                    className="text-[10px] font-sans-body font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: `${deptColor}15`,
                      color: deptColor,
                    }}
                  >
                    {job.department}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-sans-body font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-text-secondary border border-white/10">
                    <Clock className="w-3 h-3" />
                    {job.type}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif-display text-xl font-bold text-text-primary mb-2 group-hover:text-gold transition-colors duration-300">
                  {job.title}
                </h3>

                {/* Location */}
                <div className="flex items-center gap-1.5 text-text-muted mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-xs font-sans-body">{job.location}</span>
                </div>

                {/* Description */}
                <p className="text-text-muted font-sans-body text-sm leading-relaxed mb-5 line-clamp-3">
                  {job.description}
                </p>

                {/* Apply Button */}
                <motion.button
                  onClick={() => handleApply(job.title)}
                  whileHover={{ scale: 1.03, boxShadow: "0 4px 20px rgba(212, 175, 55, 0.2)" }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-2.5 rounded-xl border border-gold/30 bg-gold/5 text-gold font-sans-body font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-gold/10 hover:border-gold/50 transition-all"
                >
                  Apply Now
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>

                {/* Subtle corner icon */}
                <Briefcase
                  className="absolute bottom-4 right-4 w-16 h-16 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500"
                  style={{ color: deptColor }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}