"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Wine, Music, Clock, Sparkles, ArrowRight, CalendarDays } from "lucide-react";
import { barData, brandData } from "@/data/site-data";

const drinkColors: Record<string, string> = {
  Cocktail: "#D4AF37",
  Mocktail: "#E8C84A",
};

const offerIcons = [Music, Wine, Sparkles, CalendarDays];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function BarSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="bar" ref={ref} className="section-padding relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-20 -right-40 w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{ background: "rgba(168,85,247,0.06)" }} />
        <div className="absolute bottom-20 -left-40 w-[400px] h-[400px] rounded-full blur-[100px]"
          style={{ background: "rgba(212,175,55,0.05)" }} />
      </div>

      <div className="section-max relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block">
            The Bar
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gold-gradient">
            {barData.tagline}
          </h2>
          <p className="text-text-secondary font-sans-body text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            {barData.description}
          </p>
        </motion.div>

        {/* Signature Drinks */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-center mb-8 text-gold-gradient">
            Signature Drinks
          </h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {barData.signatureDrinks.map((drink, i) => {
              const typeColor = drinkColors[drink.type] || "#D4AF37";
              return (
                <motion.div
                  key={drink.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
                  style={{ transition: "box-shadow 0.3s ease" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px ${typeColor}22, 0 0 0 1px ${typeColor}33`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "";
                  }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={drink.image}
                      alt={drink.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent" />
                    <span
                      className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                      style={{
                        background: `${typeColor}20`,
                        color: typeColor,
                        border: `1px solid ${typeColor}40`,
                      }}
                    >
                      {drink.type}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-serif-display text-lg font-bold text-white">{drink.name}</h4>
                      <span className="text-gold font-bold text-lg whitespace-nowrap ml-3">{drink.price}</span>
                    </div>
                    <p className="text-text-muted font-sans-body text-sm leading-relaxed">{drink.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Weekly Offers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mb-12"
        >
          <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-center mb-8 text-gold-gradient">
            Weekly Offers
          </h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto"
          >
            {barData.offers.map((offer, i) => {
              const Icon = offerIcons[i % offerIcons.length];
              return (
                <motion.div
                  key={offer.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.04, y: -3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass-card rounded-xl p-5 text-center group shimmer-effect"
                >
                  <div className="w-10 h-10 rounded-full mx-auto mb-3 flex items-center justify-center"
                    style={{ background: "rgba(212,175,55,0.12)" }}>
                    <Icon size={18} className="text-gold" />
                  </div>
                  <h4 className="font-serif-display text-base font-bold text-white mb-1">{offer.title}</h4>
                  <p className="text-text-muted text-xs mb-2 font-sans-body">{offer.description}</p>
                  <p className="text-gold text-sm font-bold font-sans-body">{offer.highlight}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Business Hours + CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {/* Business Hours */}
          <div className="glass-card rounded-xl px-6 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "rgba(212,175,55,0.12)" }}>
              <Clock size={18} className="text-gold" />
            </div>
            <div>
              <p className="text-text-muted text-xs font-sans-body uppercase tracking-wider">Bar Hours</p>
              <p className="text-white font-bold font-sans-body">{brandData.businessHours.bar}</p>
            </div>
          </div>

          {/* CTA Button */}
          <motion.button
            onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
            whileHover={{ scale: 1.05, boxShadow: "0 16px 60px rgba(212,175,55,0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="relative px-8 py-3.5 rounded-xl font-sans-body font-extrabold uppercase tracking-[0.12em] text-sm overflow-hidden group cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #fde68a 40%, #D4AF37 100%)",
              color: "#0F0F0F",
            }}
          >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: "linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.4) 45%, rgba(255,255,255,0.6) 55%, transparent 80%)" }} />
            <span className="relative z-10 flex items-center gap-2 font-bold">
              Reserve a Table
              <ArrowRight size={14} />
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}