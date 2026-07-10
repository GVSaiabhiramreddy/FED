"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UtensilsCrossed, Leaf, ChefHat, Clock, ArrowRight, Star, Sparkles } from "lucide-react";
import { restaurantData } from "@/data/site-data";

const iconMap: Record<string, React.ElementType> = {
  utensils: UtensilsCrossed,
  leaf: Leaf,
  "chef-hat": ChefHat,
  clock: Clock,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function RestaurantSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="restaurant"
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: "#0F0F0F" }}
    >
      {/* Ambient background glow blobs */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(212,175,55,0.35) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,0.35) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[300px] w-[300px] -translate-x-1/2 rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div ref={ref} className="section-max relative z-10">
        {/* ── Section Header ── */}
        <motion.div
          className="mb-16 text-center md:mb-20 lg:mb-24"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em]"
            style={{ color: "#D4AF37" }}
          >
            Fine Dining
          </span>
          <h2 className="font-serif-display mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            <span className="text-gold-gradient">{restaurantData.name}</span>
          </h2>
          <p className="font-sans-body mx-auto max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">
            {restaurantData.description}
          </p>
          <p className="font-sans-body mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-text-muted">
            Nestled within the elegant interiors of Hotel Himalayan, our dining venue is designed to
            elevate every meal into a memorable occasion. From the warm glow of ambient lighting to
            the carefully curated table settings, every detail has been thoughtfully arranged to
            create an atmosphere of refined comfort. Our dedicated service team is trained to
            anticipate your needs, ensuring that each visit feels personal, unhurried, and
            thoroughly enjoyable.
          </p>
        </motion.div>

        {/* ── Features Row ── */}
        <motion.div
          className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mb-20 lg:mb-24"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {restaurantData.features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || UtensilsCrossed;
            return (
              <motion.div
                key={index}
                className="glass-card gold-glow group rounded-xl p-6 transition-all duration-300 hover:scale-[1.02]"
                variants={itemVariants}
              >
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg"
                  style={{ backgroundColor: "rgba(212,175,55,0.1)" }}
                >
                  <Icon className="h-6 w-6" style={{ color: "#D4AF37" }} />
                </div>
                <h3 className="font-serif-display mb-2 text-lg font-semibold text-text-primary">
                  {feature.title}
                </h3>
                <p className="font-sans-body text-sm leading-relaxed text-text-muted">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Menu Highlights ── */}
        <motion.div
          className="mb-16 md:mb-20 lg:mb-24"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-10 text-center md:mb-12">
            <span
              className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.25em]"
              style={{ color: "#D4AF37" }}
            >
              Curated Selection
            </span>
            <h3 className="font-serif-display text-3xl font-bold text-text-primary md:text-4xl">
              Menu <span className="text-gold-gradient">Highlights</span>
            </h3>
            <p className="font-sans-body mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-text-muted">
              Each dish on our menu is a labour of love — meticulously crafted by our team of
              seasoned chefs using time-honoured techniques and the finest seasonal ingredients
              sourced from trusted local farms and premium suppliers. Whether you crave the bold,
              aromatic spices of North Indian cuisine, the delicate subtlety of Continental fare, or
              the hearty warmth of traditional Himalayan recipes, our kitchen delivers an
              experience that delights every palate.
            </p>
          </div>

          <motion.div
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {restaurantData.menuHighlights.map((item, index) => (
              <motion.div
                key={index}
                className="glass-card shimmer-effect gold-border-glow group overflow-hidden rounded-xl"
                variants={cardVariants}
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="relative h-52 overflow-hidden md:h-56">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-60" />
                  <span
                    className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: "rgba(212,175,55,0.2)",
                      color: "#D4AF37",
                      border: "1px solid rgba(212,175,55,0.3)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h4 className="font-serif-display text-lg font-semibold text-text-primary">
                      {item.name}
                    </h4>
                    <span
                      className="font-serif-display shrink-0 text-lg font-bold"
                      style={{ color: "#D4AF37" }}
                    >
                      {item.price}
                    </span>
                  </div>
                  <p className="font-sans-body text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Chef's Special ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glass-card gold-glow relative overflow-hidden rounded-2xl">
            <div className="flex flex-col gap-0 lg:flex-row">
              {/* Image side */}
              <div className="relative h-64 w-full overflow-hidden lg:h-auto lg:w-2/5">
                <img
                  src={restaurantData.chefSpecial.image}
                  alt={restaurantData.chefSpecial.name}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[rgba(15,15,15,0.6)] hidden lg:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,15,15,0.7)] to-transparent lg:hidden" />

                {/* Today's Special badge */}
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full px-4 py-2"
                  style={{
                    backgroundColor: "rgba(212,175,55,0.15)",
                    border: "1px solid rgba(212,175,55,0.4)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <Sparkles className="h-4 w-4" style={{ color: "#D4AF37" }} />
                  <span
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: "#D4AF37" }}
                  >
                    Today&apos;s Special
                  </span>
                </div>
              </div>

              {/* Content side */}
              <div className="flex flex-1 flex-col justify-center p-6 md:p-8 lg:p-10">
                <div className="mb-3 flex items-center gap-2">
                  <Star className="h-5 w-5" style={{ color: "#D4AF37" }} />
                  <span
                    className="text-xs font-semibold uppercase tracking-[0.2em]"
                    style={{ color: "#D4AF37" }}
                  >
                    Chef&apos;s Special
                  </span>
                </div>

                <h3 className="font-serif-display mb-3 text-2xl font-bold text-text-primary md:text-3xl lg:text-4xl">
                  {restaurantData.chefSpecial.name}
                </h3>

                <p className="font-sans-body mb-6 text-sm leading-relaxed text-text-secondary md:text-base">
                  {restaurantData.chefSpecial.description}
                </p>

                <p className="font-sans-body mb-6 text-sm leading-relaxed text-text-muted">
                  This signature platter represents the very soul of Uttarakhand&apos;s rich culinary
                  heritage. Every element is prepared fresh each morning using age-old recipes that
                  have been lovingly preserved and perfected by our head chef. The Aloo Ke Gutke
                  brings a smoky, spiced warmth to the plate, while the Kafuli offers a vibrant,
                  nutrient-rich balance of local greens. Chainsoo, a protein-packed lentil
                  preparation, adds depth and earthiness, and the Jhangora Kheer provides a
                  delicately sweet conclusion. Served with freshly rolled rotis straight from the
                  tandoor, this thali is more than a meal — it is a journey through the mountains.
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <span
                    className="font-serif-display text-3xl font-bold md:text-4xl"
                    style={{ color: "#D4AF37" }}
                  >
                    {restaurantData.chefSpecial.price}
                  </span>

                  <button
                    className="gold-border-glow group flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-300 hover:scale-105"
                    style={{
                      backgroundColor: "transparent",
                      color: "#D4AF37",
                      border: "1px solid rgba(212,175,55,0.4)",
                    }}
                  >
                    View Full Menu
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}