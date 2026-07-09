"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { reviewsData } from "@/data/site-data";
import Card3D from "./Card3D";

function Stars({ rating }: { rating: number }) {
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
            className={`w-4 h-4 ${
              i < rating ? "text-gold fill-gold" : "text-text-muted"
            }`}
          />
        </motion.div>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section className="section-padding section-max">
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
          What Our Guests Say
        </h2>
      </motion.div>

      {/* 3D Review Cards */}
      <div
        className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto snap-x snap-mandatory md:overflow-x-visible pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
        style={{ perspective: "1200px" }}
      >
        {reviewsData.map((review, index) => (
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
              className="glass-card p-6 h-full"
              glowColor="rgba(212,175,55,0.1)"
            >
              <Stars rating={review.rating} />
              <p className="text-text-secondary text-sm italic leading-relaxed mb-6">
                <span className="text-gold">&ldquo;</span>
                {review.text}
                <span className="text-gold">&rdquo;</span>
              </p>
              <div>
                <p className="text-white font-medium text-sm">{review.name}</p>
                <p className="text-text-muted text-xs">{review.source}</p>
              </div>
            </Card3D>
          </motion.div>
        ))}
      </div>
    </section>
  );
}