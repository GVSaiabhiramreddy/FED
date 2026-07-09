"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { reviewsData } from "@/data/site-data";
import Card3D from "./Card3D";

const reviewColors = [
  { border: "rgba(212,175,55,0.2)", glow: "rgba(212,175,55,0.08)", star: "#D4AF37" },
  { border: "rgba(59,130,246,0.2)", glow: "rgba(59,130,246,0.08)", star: "#3B82F6" },
  { border: "rgba(168,85,247,0.2)", glow: "rgba(168,85,247,0.08)", star: "#A855F7" },
  { border: "rgba(34,197,94,0.2)", glow: "rgba(34,197,94,0.08)", star: "#22C55E" },
];

function Stars({ rating, color }: { rating: number; color: string }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
        >
          <Star
            className={`w-4 h-4 ${i < rating ? "fill-current" : "text-text-muted/40"}`}
            style={i < rating ? { color } : {}}
          />
        </motion.div>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section className="section-padding section-max overflow-hidden relative">
      {/* Ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,175,55,0.02) 0%, transparent 70%)",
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
          className="text-center mb-12"
        >
          <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
            Testimonials
          </span>
          <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-white mt-3">
            What Our <span className="text-gold-gradient">Guests</span> Say
          </h2>
        </motion.div>

        {/* 3D Review Cards */}
        <div
          className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto snap-x snap-mandatory md:overflow-x-visible pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
          style={{ perspective: "1200px" }}
        >
          {reviewsData.map((review, index) => {
            const c = reviewColors[index % reviewColors.length];
            return (
              <motion.div
                key={review.name}
                initial={{
                  opacity: 0,
                  y: 50,
                  rotateX: 20,
                  rotateY: index % 2 === 0 ? -6 : 6,
                  z: -80,
                }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, z: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="min-w-[280px] md:min-w-0 snap-start shrink-0"
              >
                <Card3D
                  className="glass-card p-6 h-full relative overflow-hidden"
                  glowColor={c.glow}
                >
                  {/* Quote icon */}
                  <Quote
                    className="absolute top-4 right-4 w-8 h-8 opacity-10"
                    style={{ color: c.star }}
                  />
                  {/* Top color line */}
                  <div
                    className="absolute top-0 left-0 w-full h-0.5"
                    style={{ background: `linear-gradient(90deg, ${c.star}60, transparent)` }}
                  />
                  <Stars rating={review.rating} color={c.star} />
                  <p className="text-text-secondary text-sm italic leading-relaxed mb-6 relative z-10">
                    {review.text}
                  </p>
                  <div className="relative z-10">
                    <div className="w-8 h-0.5 rounded-full mb-3" style={{ background: `${c.star}40` }} />
                    <p className="text-white font-medium text-sm">{review.name}</p>
                    <p className="text-text-muted text-xs">{review.source}</p>
                  </div>
                </Card3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}