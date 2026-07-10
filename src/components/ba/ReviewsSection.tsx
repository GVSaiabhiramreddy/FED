"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { reviewsData } from "@/data/site-data";
import Card3D from "./Card3D";

const starColors = ["#D4AF37", "#E8C84A", "#c9a227", "#B8962E"];

const cardReveal = {
  hidden: { opacity: 0, rotateX: 20, rotateY: -8, z: -60 },
  visible: (delay: number) => ({
    opacity: 1,
    rotateX: 0,
    rotateY: 0,
    z: 0,
    transition: { duration: 0.7, delay },
  }),
};

export default function ReviewsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="reviews" ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <div className="section-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block">
            Testimonials
          </span>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-4">
            What Our Guests Say
          </h2>
          <div className="w-20 h-1 bg-gold-gradient mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto" style={{ perspective: "1200px" }}>
          {reviewsData.map((review, i) => {
            const color = starColors[i % starColors.length];
            return (
              <motion.div
                key={review.name}
                custom={i * 0.12}
                variants={cardReveal}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <Card3D className="glass-card rounded-2xl p-6 relative overflow-hidden h-full" glowColor={`${color}15`}>
                  {/* Colored top line */}
                  <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: color }} />

                  {/* Quote icon */}
                  <Quote className="w-8 h-8 mb-4" style={{ color: `${color}40` }} />

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <motion.div
                        key={si}
                        initial={{ opacity: 0, scale: 0, rotate: -180 }}
                        animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                        transition={{ delay: i * 0.12 + si * 0.05 + 0.3, duration: 0.4, type: "spring" }}
                      >
                        <Star
                          size={18}
                          className={si < review.rating ? "fill-current" : "text-text-muted"}
                          style={{ color: si < review.rating ? color : undefined }}
                        />
                      </motion.div>
                    ))}
                  </div>

                  {/* Review text */}
                  <p className="text-text-secondary font-sans-body text-sm leading-relaxed mb-6 italic">
                    &ldquo;{review.text}&rdquo;
                  </p>

                  {/* Reviewer */}
                  <div className="mt-auto">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-sans-body font-semibold text-text-primary text-sm">
                          {review.name}
                        </h4>
                        <span className="text-text-muted font-sans-body text-xs">{review.source}</span>
                      </div>
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-sans-body"
                        style={{ backgroundColor: `${color}20`, color }}
                      >
                        {review.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                    </div>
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