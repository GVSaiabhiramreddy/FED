"use client";

import { motion, useRef, useScroll, useTransform } from "framer-motion";
import {
  Wifi,
  Car,
  ConciergeBell,
  Shield,
  Coffee,
  Wine,
  Music,
  UsersRound,
  UtensilsCrossed,
  Wine as WineIcon,
  BedDouble,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { hotelData } from "@/data/site-data";
import Card3D from "./Card3D";

/* ------------------------------------------------------------------ */
/*  Icon mapping for facility cards                                    */
/* ------------------------------------------------------------------ */
const facilityIconMap: Record<string, React.ElementType> = {
  wifi: Wifi,
  car: Car,
  concierge: ConciergeBell,
  shield: Shield,
  coffee: Coffee,
  wine: Wine,
  music: Music,
  users: UsersRound,
};

/* Color palette for facilities */
const facilityColors = [
  "rgba(59,130,246,0.15)",   // blue
  "rgba(34,197,94,0.15)",    // green
  "rgba(212,175,55,0.15)",   // gold
  "rgba(239,68,68,0.15)",    // red
  "rgba(245,158,11,0.15)",   // amber
  "rgba(168,85,247,0.15)",   // purple
  "rgba(236,72,153,0.15)",   // pink
  "rgba(6,182,212,0.15)",    // cyan
];
const facilityIconColors = [
  "#3B82F6", "#22C55E", "#D4AF37", "#EF4444",
  "#F59E0B", "#A855F7", "#EC4899", "#06B6D4",
];

/* ------------------------------------------------------------------ */
/*  Framer-motion variants                                             */
/* ------------------------------------------------------------------ */
const sectionVariant = {
  hidden: { opacity: 0, y: 40, rotateX: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariant = {
  hidden: { opacity: 0, y: 24, rotateX: 10, z: -40 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    z: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ------------------------------------------------------------------ */
/*  Dish colour palette                                                */
/* ------------------------------------------------------------------ */
const dishColors = [
  "from-amber-900/40 to-orange-900/20",
  "from-rose-900/40 to-red-900/20",
  "from-emerald-900/40 to-teal-900/20",
  "from-violet-900/40 to-purple-900/20",
  "from-yellow-900/40 to-amber-900/20",
  "from-sky-900/40 to-cyan-900/20",
];
const dishAccentColors = ["#F59E0B", "#EF4444", "#22C55E", "#A855F7", "#EAB308", "#06B6D4"];

/* Room accent colors */
const roomColors = ["#3B82F6", "#D4AF37", "#A855F7"];

/* ================================================================== */
/*  Component                                                          */
/* ================================================================== */
export default function HotelSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);

  return (
    <section id="hotel" ref={sectionRef} className="section-padding bg-dark-bg relative overflow-hidden">
      {/* Ambient gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          y: bgY,
          background: "radial-gradient(ellipse 60% 50% at 80% 10%, rgba(212,175,55,0.03) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 10% 90%, rgba(59,130,246,0.02) 0%, transparent 60%)",
        }}
      />

      <div className="section-max space-y-20 md:space-y-28 relative z-10">
        {/* ---------------------------------------------------------- */}
        {/*  1. Section Header                                         */}
        {/* ---------------------------------------------------------- */}
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
          variants={sectionVariant}
        >
          <motion.span
            className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gold px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5"
            whileHover={{ boxShadow: "0 0 20px rgba(212,175,55,0.15)" }}
          >
            Our Flagship Property
          </motion.span>
          <h2 className="mt-4 font-serif-display text-3xl md:text-5xl text-white">
            Hotel <span className="text-gold-gradient">Himalayan</span>
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            {hotelData.tagline}
          </p>
        </motion.div>

        {/* ---------------------------------------------------------- */}
        {/*  2. About Hotel                                            */}
        {/* ---------------------------------------------------------- */}
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          custom={1}
          variants={sectionVariant}
        >
          {/* Left – Image with 3D hover */}
          <motion.div
            className="relative overflow-hidden rounded-2xl"
            whileHover={{
              rotateY: 3,
              rotateX: -2,
              boxShadow: "0 0 40px rgba(212,175,55,0.15), 0 20px 60px rgba(0,0,0,0.4)",
              transition: { duration: 0.4 },
            }}
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          >
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
              alt="Hotel Himalayan exterior"
              className="w-full h-[340px] md:h-[420px] object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 to-transparent" />
            {/* Gold corner accents */}
            <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-gold/50 rounded-tl-2xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-gold/50 rounded-br-2xl pointer-events-none" />
          </motion.div>

          {/* Right – Description + CTA */}
          <div className="space-y-6">
            <p className="text-lg text-text-secondary leading-relaxed">
              {hotelData.description}
            </p>
            <motion.button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 0 25px rgba(212,175,55,0.2)",
              }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-gold/10 border border-gold/30 px-7 py-3 text-gold font-medium transition-all duration-300 hover:bg-gold/20 hover:border-gold/50 cursor-pointer"
            >
              Book a Table
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>

        {/* ---------------------------------------------------------- */}
        {/*  3. Facilities & Amenities (colorful)                       */}
        {/* ---------------------------------------------------------- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={2}
          variants={sectionVariant}
        >
          <h3 className="text-center font-serif-display text-2xl md:text-3xl text-white mb-10">
            Facilities &amp; <span className="text-gold-gradient">Amenities</span>
          </h3>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {hotelData.facilities.map((facility, idx) => {
              const Icon = facilityIconMap[facility.icon] ?? Coffee;
              const bgColor = facilityColors[idx % facilityColors.length];
              const iconColor = facilityIconColors[idx % facilityIconColors.length];
              return (
                <motion.div
                  key={facility.title}
                  className="group"
                  variants={itemVariant}
                  style={{ transformStyle: "preserve-3d", perspective: "800px" }}
                >
                  <Card3D className="glass-card p-5 flex flex-col items-start gap-3 h-full" glowColor={bgColor}>
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-110"
                      style={{ background: bgColor, color: iconColor }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h4 className="font-serif-display text-white text-base">
                      {facility.title}
                    </h4>
                    <p className="text-sm text-text-muted leading-snug">
                      {facility.description}
                    </p>
                  </Card3D>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* ---------------------------------------------------------- */}
        {/*  4. Restaurant                                              */}
        {/* ---------------------------------------------------------- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={3}
          variants={sectionVariant}
          className="space-y-10"
        >
          <div className="text-center space-y-3">
            <motion.span
              className="inline-block text-xs font-semibold uppercase tracking-[0.25em] px-4 py-1.5 rounded-full border border-red-500/20 bg-red-500/5 text-red-400"
              whileHover={{ boxShadow: "0 0 15px rgba(239,68,68,0.15)" }}
            >
              The Restaurant
            </motion.span>
            <h3 className="font-serif-display text-2xl md:text-3xl text-white">
              {hotelData.restaurant.name}
            </h3>
            <p className="max-w-3xl mx-auto text-text-secondary leading-relaxed">
              {hotelData.restaurant.description}
            </p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {hotelData.restaurant.signatureDishes.map((dish, idx) => (
              <motion.div
                key={dish.name}
                className="group overflow-hidden rounded-2xl border border-transparent hover:border-dark-border transition-all duration-400"
                variants={itemVariant}
                style={{ transformStyle: "preserve-3d", perspective: "800px" }}
                whileHover={{
                  rotateY: 3,
                  z: 20,
                  boxShadow: `0 0 30px ${dishAccentColors[idx]}20, 0 15px 40px rgba(0,0,0,0.3)`,
                  transition: { duration: 0.3 },
                }}
              >
                <div
                  className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${dishColors[idx % dishColors.length]}`}
                >
                  <UtensilsCrossed
                    className="h-12 w-12 transition-colors duration-300"
                    style={{ color: `${dishAccentColors[idx]}60` }}
                  />
                  <span
                    className="absolute bottom-2 right-3 rounded-full px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider"
                    style={{ background: `${dishAccentColors[idx]}20`, color: dishAccentColors[idx] }}
                  >
                    {dish.category}
                  </span>
                </div>
                <div className="p-5 space-y-2 bg-dark-surface/30">
                  <h4 className="font-serif-display text-white text-lg">{dish.name}</h4>
                  <p className="text-sm text-text-muted leading-snug">{dish.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* ---------------------------------------------------------- */}
        {/*  5. Bar                                                     */}
        {/* ---------------------------------------------------------- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={4}
          variants={sectionVariant}
          className="space-y-10"
        >
          <div className="text-center space-y-3">
            <motion.span
              className="inline-block text-xs font-semibold uppercase tracking-[0.25em] px-4 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 text-purple-400"
              whileHover={{ boxShadow: "0 0 15px rgba(168,85,247,0.15)" }}
            >
              The Bar
            </motion.span>
            <h3 className="font-serif-display text-2xl md:text-3xl text-white">
              {hotelData.bar.name}
            </h3>
            <p className="max-w-3xl mx-auto text-text-secondary leading-relaxed">
              {hotelData.bar.description}
            </p>
          </div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {hotelData.bar.signatureDrinks.map((drink, idx) => {
              const drinkColors = ["rgba(236,72,153,0.15)", "rgba(34,197,94,0.15)", "rgba(245,158,11,0.15)", "rgba(59,130,246,0.15)"];
              const drinkIconColors = ["#EC4899", "#22C55E", "#F59E0B", "#3B82F6"];
              return (
                <motion.div
                  key={drink.name}
                  className="group"
                  variants={itemVariant}
                  style={{ transformStyle: "preserve-3d", perspective: "800px" }}
                >
                  <Card3D className="glass-card p-5 space-y-3 h-full" glowColor={drinkColors[idx]}>
                    <span
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-110"
                      style={{ background: drinkColors[idx], color: drinkIconColors[idx] }}
                    >
                      <WineIcon className="h-4.5 w-4.5" />
                    </span>
                    <h4 className="font-serif-display text-white text-base">{drink.name}</h4>
                    <p className="text-sm text-text-muted leading-snug">{drink.description}</p>
                    <span
                      className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                      style={{ background: `${drinkIconColors[idx]}15`, color: drinkIconColors[idx] }}
                    >
                      {drink.type}
                    </span>
                  </Card3D>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Offers List with color accent */}
          <div className="mx-auto max-w-2xl rounded-2xl border border-white/5 bg-dark-surface/50 p-6 md:p-8 space-y-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500/40 via-gold/40 to-blue-500/40" />
            <h4 className="font-serif-display text-lg text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold" />
              Special Offers &amp; Events
            </h4>
            <ul className="space-y-3">
              {hotelData.bar.offers.map((offer, idx) => {
                const offerColors = ["#22C55E", "#A855F7", "#EC4899", "#3B82F6"];
                return (
                  <li key={offer} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: offerColors[idx % offerColors.length] }} />
                    <span className="text-text-secondary text-sm md:text-base leading-snug">{offer}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>

        {/* ---------------------------------------------------------- */}
        {/*  6. Rooms & Suites                                          */}
        {/* ---------------------------------------------------------- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={5}
          variants={sectionVariant}
          className="space-y-10"
        >
          <div className="text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400">
              Accommodation
            </span>
            <h3 className="mt-3 font-serif-display text-2xl md:text-3xl text-white">
              Rooms &amp; <span className="text-gold-gradient">Suites</span>
            </h3>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {hotelData.rooms.map((room, idx) => (
              <motion.div
                key={room.type}
                className="group"
                variants={itemVariant}
                style={{ transformStyle: "preserve-3d", perspective: "800px" }}
                whileHover={{
                  rotateY: 4,
                  z: 30,
                  transition: { duration: 0.3 },
                }}
              >
                <Card3D className="glass-card p-6 flex flex-col items-start gap-4 h-full relative overflow-hidden" glowColor={`${roomColors[idx]}20`}>
                  {/* Top accent bar */}
                  <div className="absolute top-0 left-0 w-full h-1" style={{ background: `linear-gradient(90deg, ${roomColors[idx]}60, transparent)` }} />
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110"
                    style={{ background: `${roomColors[idx]}15`, color: roomColors[idx] }}
                  >
                    <BedDouble className="h-6 w-6" />
                  </span>

                  <div className="space-y-2 flex-1">
                    <h4 className="font-serif-display text-white text-xl">{room.type}</h4>
                    <p className="text-sm text-text-muted leading-snug">{room.description}</p>
                  </div>

                  <p className="text-lg font-bold" style={{ color: roomColors[idx] }}>{room.price}</p>
                </Card3D>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}