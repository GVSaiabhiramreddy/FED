"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UtensilsCrossed, Star, Sparkles } from "lucide-react";
import { signatureDishesData } from "@/data/site-data";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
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

export default function SignatureDishesSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="signature-dishes" ref={ref} className="section-padding relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] rounded-full bg-orange-500/5 blur-[100px]" />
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
            <UtensilsCrossed className="w-3.5 h-3.5" />
            Signature Dishes
          </span>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-4">
            Culinary Masterpieces
          </h2>
          <p className="text-text-muted font-sans-body max-w-2xl mx-auto">
            Each dish is a testament to our chef&apos;s artistry, crafted with the finest ingredients and served with passion.
          </p>
        </motion.div>

        {/* Dishes Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {signatureDishesData.map((dish) => (
            <motion.div
              key={dish.name}
              variants={cardVariant}
              whileHover={{ scale: 1.03, boxShadow: "0 8px 40px rgba(212, 175, 55, 0.2)" }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-2xl overflow-hidden group relative"
            >
              {/* Chef's Special Ribbon */}
              {dish.isChefSpecial && (
                <div className="absolute top-4 left-0 z-20 flex items-center">
                  <div className="bg-gold-gradient text-dark-bg text-[10px] font-sans-body font-bold uppercase tracking-wider px-3 py-1.5 rounded-r-full flex items-center gap-1 shadow-lg shadow-gold/30">
                    <Sparkles className="w-3 h-3" />
                    Chef&apos;s Special
                  </div>
                </div>
              )}

              {/* Dish Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent" />

                {/* Category Badge */}
                <span className="absolute top-4 right-4 text-[10px] font-sans-body font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-white/80 backdrop-blur-sm border border-white/10">
                  {dish.category}
                </span>

                {/* Price */}
                <div className="absolute bottom-4 right-4">
                  <span className="font-sans-body font-bold text-sm text-gold bg-dark-bg/80 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-gold/20">
                    {dish.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  {dish.isChefSpecial && (
                    <Star className="w-4 h-4 text-gold fill-gold" />
                  )}
                  <h3 className="font-serif-display text-lg font-bold text-text-primary">
                    {dish.name}
                  </h3>
                </div>
                <p className="text-text-muted font-sans-body text-sm leading-relaxed line-clamp-3">
                  {dish.description}
                </p>
              </div>

              {/* Bottom gold line accent */}
              <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}