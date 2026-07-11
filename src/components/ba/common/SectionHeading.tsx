"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  overline?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  overline,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const alignClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  const barAlign = {
    left: "mx-0",
    center: "mx-auto",
    right: "mx-0 ml-auto",
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`flex flex-col gap-3 mb-12 ${alignClasses[align]} ${className}`}
    >
      {overline && (
        <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em]">
          {overline}
        </span>
      )}
      {subtitle && (
        <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em]">
          {subtitle}
        </span>
      )}
      <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-bold text-gold-gradient">
        {title}
      </h2>
      <div className={`w-20 h-1 bg-gold-gradient rounded-full ${barAlign[align]}`} />
    </motion.div>
  );
}