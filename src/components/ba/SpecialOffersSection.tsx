"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Percent, Calendar, Copy, ArrowRight, Tag } from "lucide-react";
import { specialOffersData } from "@/data/site-data";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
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

export default function SpecialOffersSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code).catch(() => {
      /* fallback: no-op */
    });
  };

  return (
    <section id="special-offers" ref={ref} className="section-padding relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-10 right-1/3 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-10 left-1/3 w-[400px] h-[400px] rounded-full bg-amber-500/5 blur-[100px]" />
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
            <Tag className="w-3.5 h-3.5" />
            Special Offers
          </span>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-4">
            Exclusive Deals & Packages
          </h2>
          <p className="text-text-muted font-sans-body max-w-2xl mx-auto">
            Take advantage of our curated offers designed to make your experience even more memorable.
          </p>
        </motion.div>

        {/* Offers Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {specialOffersData.map((offer) => (
            <motion.div
              key={offer.title}
              variants={cardVariant}
              whileHover={{ scale: 1.02, boxShadow: "0 8px 40px rgba(212, 175, 55, 0.15)" }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-2xl overflow-hidden group relative"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div className="relative sm:w-2/5 h-48 sm:h-auto min-h-[180px] overflow-hidden flex-shrink-0">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dark-bg/60 hidden sm:block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent sm:hidden" />

                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-flex items-center gap-1.5 bg-gold-gradient text-dark-bg text-xs font-sans-body font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg shadow-gold/20">
                      <Percent className="w-3 h-3" />
                      {offer.discount}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif-display text-xl font-bold text-text-primary mb-2">
                      {offer.title}
                    </h3>
                    <p className="text-text-muted font-sans-body text-sm leading-relaxed mb-4 line-clamp-3">
                      {offer.description}
                    </p>
                  </div>

                  {/* Meta */}
                  <div className="space-y-3">
                    {/* Valid Till */}
                    <div className="flex items-center gap-2 text-text-secondary">
                      <Calendar className="w-3.5 h-3.5 text-gold/70" />
                      <span className="text-xs font-sans-body">
                        Valid till <span className="text-gold font-semibold">{offer.validTill}</span>
                      </span>
                    </div>

                    {/* Promo Code */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1 flex items-center gap-2 bg-dark-bg/60 border border-gold/15 rounded-lg px-3 py-2">
                        <span className="text-text-muted text-xs font-sans-body">Code:</span>
                        <span className="text-gold font-sans-body font-bold text-sm tracking-widest flex-1">
                          {offer.code}
                        </span>
                        <button
                          onClick={() => handleCopyCode(offer.code)}
                          className="text-gold/60 hover:text-gold transition-colors"
                          aria-label="Copy promo code"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* CTA */}
                    <motion.button
                      onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
                      whileHover={{ scale: 1.03, boxShadow: "0 4px 20px rgba(212, 175, 55, 0.25)" }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-2.5 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all mt-1"
                    >
                      Book Now
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}