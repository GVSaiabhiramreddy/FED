"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UtensilsCrossed, Leaf, ChefHat, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { hotelData } from "@/data/site-data";
import SectionHeading from "@/components/ba/common/SectionHeading";
import Card3D from "@/components/ba/Card3D";

/* ── Icon map for restaurant feature string keys ── */
const featureIconMap: Record<string, React.ElementType> = {
  utensils: UtensilsCrossed,
  leaf: Leaf,
  "chef-hat": ChefHat,
  clock: Clock,
};

/* ── Colorful themes for feature cards ── */
const featureColors = [
  { accent: "#F97316", rgb: "249,115,22" },
  { accent: "#10B981", rgb: "16,185,129" },
  { accent: "#3B82F6", rgb: "59,130,246" },
];

/* ── Colorful themes for menu cards ── */
const menuCardColors = [
  { accent: "#D4AF37", rgb: "212,175,55" },
  { accent: "#F97316", rgb: "249,115,22" },
  { accent: "#10B981", rgb: "16,185,129" },
];

/* ── Animation variants ── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const featureVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function RestaurantPreview() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const previewFeatures = hotelData.restaurant.features.slice(0, 3);
  const previewMenu = hotelData.restaurant.menuHighlights.slice(0, 3);

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 relative overflow-hidden dark-secondary-bg"
    >
      {/* Colorful ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full" style={{ background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)", filter: "blur(100px)" }} />
        <div className="absolute -right-40 top-0 h-[400px] w-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)", filter: "blur(90px)" }} />
      </div>

      <div className="section-max relative z-10">
        <SectionHeading
          title="Restaurant"
          subtitle="A Culinary Journey Through Flavours"
        />

        {/* ── 3 Feature Cards ── */}
        <motion.div
          className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3 md:mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {previewFeatures.map((feature, index) => {
            const Icon = featureIconMap[feature.icon] || UtensilsCrossed;
            const color = featureColors[index % featureColors.length];
            return (
              <motion.div
                key={index}
                className="relative rounded-xl p-5 overflow-hidden group"
                variants={featureVariants}
                whileHover={{ scale: 1.04, rotateY: 2 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="absolute inset-0 rounded-xl" style={{ background: `linear-gradient(135deg, rgba(${color.rgb},0.1) 0%, rgba(${color.rgb},0.03) 100%)`, border: `1px solid rgba(${color.rgb},0.2)`, backdropFilter: "blur(12px)" }} />
                <div className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at center, rgba(${color.rgb},0.08) 0%, transparent 70%)`, filter: "blur(15px)" }} />
                <div className="relative z-10">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg" style={{ backgroundColor: `rgba(${color.rgb},0.15)` }}>
                    <Icon className="h-5 w-5" style={{ color: color.accent }} />
                  </div>
                  <h3 className="font-serif-display mb-1.5 text-base font-semibold text-text-primary">
                    {feature.title}
                  </h3>
                  <p className="font-sans-body text-sm leading-relaxed text-text-muted">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── 3 Menu Highlight Cards (Card3D) ── */}
        <motion.div
          className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {previewMenu.map((item, index) => {
            const mc = menuCardColors[index % menuCardColors.length];
            return (
              <motion.div key={index} variants={cardVariants}>
                <Card3D
                  className="group overflow-hidden rounded-xl h-full"
                  tiltDeg={5}
                  glowColor={`rgba(${mc.rgb},0.08)`}
                >
                  <div className="absolute inset-0 rounded-xl" style={{ background: `linear-gradient(160deg, rgba(${mc.rgb},0.06) 0%, rgba(15,15,15,0.9) 50%)`, border: `1px solid rgba(${mc.rgb},0.15)` }} />
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden md:h-52">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 30%, rgba(15,15,15,0.9) 100%)` }} />
                    <span
                      className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold font-sans-body"
                      style={{
                        backgroundColor: `rgba(${mc.rgb},0.2)`,
                        color: mc.accent,
                        border: `1px solid rgba(${mc.rgb},0.3)`,
                        backdropFilter: "blur(8px)",
                      }}
                    >
                      {item.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 p-4 md:p-5">
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <h4 className="font-serif-display text-base font-semibold text-text-primary md:text-lg">
                        {item.name}
                      </h4>
                      <span
                        className="font-serif-display shrink-0 text-base font-bold md:text-lg"
                        style={{ color: mc.accent }}
                      >
                        {item.price}
                      </span>
                    </div>
                    <p className="font-sans-body text-xs leading-relaxed text-text-muted md:text-sm">
                      {item.description}
                    </p>
                  </div>
                </Card3D>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── View Full Menu link ── */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link
            href="/hotel#restaurant"
            className="group inline-flex items-center gap-2 font-sans-body text-sm font-semibold text-gold uppercase tracking-[0.15em] transition-all duration-300 hover:gap-3"
          >
            View Full Menu
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}