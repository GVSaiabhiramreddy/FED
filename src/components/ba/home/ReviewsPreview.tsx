"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { reviewsData } from "@/data/site-data";
import SectionHeading from "@/components/ba/common/SectionHeading";
import Card3D from "@/components/ba/Card3D";

/* ── Gold colour variations per card ── */
const starColors = ["#D4AF37", "#E8C84A", "#c9a227", "#B8962E"];

/* ── Stagger fade-in variant ── */
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function ReviewsPreview() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />

      <div className="section-max relative z-10">
        <SectionHeading
          title="Guest Reviews"
          subtitle="What our guests say about us"
        />

        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          style={{ perspective: "1200px" }}
        >
          {reviewsData.map((review, i) => {
            const color = starColors[i % starColors.length];
            return (
              <motion.div
                key={review.name}
                custom={i * 0.12}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <Card3D
                  className="glass-card rounded-2xl p-5 relative overflow-hidden h-full flex flex-col"
                  tiltDeg={3}
                  glowColor={`${color}15`}
                >
                  {/* Coloured top accent line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5"
                    style={{ background: color }}
                  />

                  {/* Quote icon */}
                  <Quote
                    className="mb-3 h-7 w-7 shrink-0"
                    style={{ color: `${color}40` }}
                  />

                  {/* Star rating */}
                  <div className="mb-4 flex gap-1 shrink-0">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <motion.div
                        key={si}
                        initial={{ opacity: 0, scale: 0, rotate: -180 }}
                        animate={
                          isInView
                            ? { opacity: 1, scale: 1, rotate: 0 }
                            : {}
                        }
                        transition={{
                          delay: i * 0.12 + si * 0.05 + 0.3,
                          duration: 0.4,
                          type: "spring",
                        }}
                      >
                        <Star
                          size={16}
                          className={
                            si < review.rating
                              ? "fill-current"
                              : "text-text-muted"
                          }
                          style={{
                            color:
                              si < review.rating ? color : undefined,
                          }}
                        />
                      </motion.div>
                    ))}
                  </div>

                  {/* Review text */}
                  <p className="font-sans-body mb-5 flex-1 text-sm leading-relaxed text-text-secondary italic">
                    &ldquo;{review.text}&rdquo;
                  </p>

                  {/* Reviewer info */}
                  <div className="mt-auto flex items-center justify-between">
                    <div>
                      <h4 className="font-sans-body text-sm font-semibold text-text-primary">
                        {review.name}
                      </h4>
                      <span className="inline-block mt-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold font-sans-body uppercase tracking-wider"
                        style={{
                          backgroundColor: `${color}15`,
                          color: `${color}`,
                          border: `1px solid ${color}25`,
                        }}
                      >
                        {review.source}
                      </span>
                    </div>
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold font-sans-body"
                      style={{ backgroundColor: `${color}20`, color }}
                    >
                      {review.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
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