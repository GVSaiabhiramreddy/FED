"use client";

import { motion } from "framer-motion";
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
  visible: {
    transition: { staggerChildren: 0.08 },
  },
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
/*  Dish colour palette (for image placeholders)                       */
/* ------------------------------------------------------------------ */
const dishColors = [
  "from-amber-900/40 to-orange-900/20",
  "from-rose-900/40 to-red-900/20",
  "from-emerald-900/40 to-teal-900/20",
  "from-violet-900/40 to-purple-900/20",
  "from-yellow-900/40 to-amber-900/20",
  "from-sky-900/40 to-cyan-900/20",
];

/* ------------------------------------------------------------------ */
/*  Room icon mapping                                                  */
/* ------------------------------------------------------------------ */
const roomIconMap: Record<string, React.ElementType> = {
  Deluxe: BedDouble,
  Premium: BedDouble,
  Suite: BedDouble,
};

/* ================================================================== */
/*  Component                                                          */
/* ================================================================== */
export default function HotelSection() {
  return (
    <section id="hotel" className="section-padding bg-dark-bg">
      <div className="section-max space-y-20 md:space-y-28">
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
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Our Flagship Property
          </span>
          <h2 className="mt-3 font-serif-display text-3xl md:text-5xl text-white">
            Hotel Himalayan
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
          {/* Left – Image */}
          <div className="relative overflow-hidden rounded-2xl gold-border-glow">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
              alt="Hotel Himalayan exterior"
              className="w-full h-[340px] md:h-[420px] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 to-transparent" />
          </div>

          {/* Right – Description + CTA */}
          <div className="space-y-6">
            <p className="text-lg text-text-secondary leading-relaxed">
              {hotelData.description}
            </p>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("open-booking-modal"))
              }
              className="inline-flex items-center gap-2 rounded-full bg-gold/10 border border-gold/30 px-7 py-3 text-gold font-medium transition-all duration-300 hover:bg-gold/20 hover:border-gold/50 hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]"
            >
              Book a Table
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* ---------------------------------------------------------- */}
        {/*  3. Facilities & Amenities                                  */}
        {/* ---------------------------------------------------------- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={2}
          variants={sectionVariant}
        >
          <h3 className="text-center font-serif-display text-2xl md:text-3xl text-white mb-10">
            Facilities &amp; Amenities
          </h3>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {hotelData.facilities.map((facility) => {
              const Icon = facilityIconMap[facility.icon] ?? Coffee;
              return (
                <motion.div
                  key={facility.title}
                  className="group"
                  variants={itemVariant}
                  style={{ transformStyle: 'preserve-3d', perspective: '800px' }}
                >
                  <Card3D className="glass-card p-5 flex flex-col items-start gap-3 h-full" glowColor="rgba(212,175,55,0.1)">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10 text-gold transition-colors group-hover:bg-gold/20">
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
          {/* Restaurant Header */}
          <div className="text-center space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              The Restaurant
            </span>
            <h3 className="font-serif-display text-2xl md:text-3xl text-white">
              {hotelData.restaurant.name}
            </h3>
            <p className="max-w-3xl mx-auto text-text-secondary leading-relaxed">
              {hotelData.restaurant.description}
            </p>
          </div>

          {/* Signature Dishes */}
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
                className="group overflow-hidden rounded-2xl"
                variants={itemVariant}
                style={{ transformStyle: 'preserve-3d', perspective: '800px' }}
              >
                {/* Image placeholder */}
                <div
                  className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${dishColors[idx % dishColors.length]}`}
                >
                  <UtensilsCrossed className="h-12 w-12 text-gold/40 group-hover:text-gold/60 transition-colors duration-300" />
                  <span className="absolute bottom-2 right-3 rounded-full bg-gold/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {dish.category}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <h4 className="font-serif-display text-white text-lg">
                    {dish.name}
                  </h4>
                  <p className="text-sm text-text-muted leading-snug">
                    {dish.description}
                  </p>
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
          {/* Bar Header */}
          <div className="text-center space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              The Bar
            </span>
            <h3 className="font-serif-display text-2xl md:text-3xl text-white">
              {hotelData.bar.name}
            </h3>
            <p className="max-w-3xl mx-auto text-text-secondary leading-relaxed">
              {hotelData.bar.description}
            </p>
          </div>

          {/* Signature Drinks */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {hotelData.bar.signatureDrinks.map((drink) => (
              <motion.div
                key={drink.name}
                className="group"
                variants={itemVariant}
                style={{ transformStyle: 'preserve-3d', perspective: '800px' }}
              >
                <Card3D className="glass-card p-5 space-y-3 h-full" glowColor="rgba(212,175,55,0.12)">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gold/10 text-gold group-hover:bg-gold/20 transition-colors">
                  <WineIcon className="h-4.5 w-4.5" />
                </span>
                <h4 className="font-serif-display text-white text-base">
                  {drink.name}
                </h4>
                <p className="text-sm text-text-muted leading-snug">
                  {drink.description}
                </p>
                <span className="inline-block rounded-full bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                  {drink.type}
                </span>
                </Card3D>
              </motion.div>
            ))}
          </motion.div>

          {/* Offers List */}
          <div className="mx-auto max-w-2xl rounded-2xl border border-white/5 bg-dark-surface/50 p-6 md:p-8 space-y-4">
            <h4 className="font-serif-display text-lg text-white mb-4">
              Special Offers &amp; Events
            </h4>
            <ul className="space-y-3">
              {hotelData.bar.offers.map((offer) => (
                <li key={offer} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-text-secondary text-sm md:text-base leading-snug">
                    {offer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* ---------------------------------------------------------- */}
        {/*  6. Accommodation / Rooms                                   */}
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
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Accommodation
            </span>
            <h3 className="mt-3 font-serif-display text-2xl md:text-3xl text-white">
              Rooms &amp; Suites
            </h3>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {hotelData.rooms.map((room) => {
              const RoomIcon = roomIconMap[room.type.split(" ")[0]] ?? BedDouble;
              return (
                <motion.div
                  key={room.type}
                  className="group"
                  variants={itemVariant}
                  style={{ transformStyle: 'preserve-3d', perspective: '800px' }}
                >
                  <Card3D className="glass-card p-6 flex flex-col items-start gap-4 h-full" glowColor="rgba(212,175,55,0.12)">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold group-hover:bg-gold/20 transition-colors">
                    <RoomIcon className="h-6 w-6" />
                  </span>

                  <div className="space-y-2 flex-1">
                    <h4 className="font-serif-display text-white text-xl">
                      {room.type}
                    </h4>
                    <p className="text-sm text-text-muted leading-snug">
                      {room.description}
                    </p>
                  </div>

                  <p className="text-gold font-bold text-lg">{room.price}</p>
                  </Card3D>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}