"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { reviewsData } from "@/data/site-data";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating
              ? "text-gold fill-gold"
              : "text-text-muted"
          }`}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section className="section-padding section-max">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
          Testimonials
        </span>
        <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-white mt-3">
          What Our Guests Say
        </h2>
      </div>

      {/* Mobile: horizontal scroll, Desktop: grid */}
      <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto snap-x snap-mandatory md:overflow-x-visible pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
        {reviewsData.map((review, index) => (
          <motion.div
            key={review.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-6 min-w-[280px] md:min-w-0 snap-start shrink-0"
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
          </motion.div>
        ))}
      </div>
    </section>
  );
}