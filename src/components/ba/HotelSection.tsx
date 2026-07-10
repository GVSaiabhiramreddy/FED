"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Wifi, Car, Coffee, Shield, Wine, Music, Users, CheckCircle2,
} from "lucide-react";
import { hotelData } from "@/data/site-data";
import Card3D from "./Card3D";

const facilityIcons: Record<string, React.ElementType> = {
  wifi: Wifi,
  car: Car,
  concierge: Coffee,
  shield: Shield,
  coffee: Coffee,
  wine: Wine,
  music: Music,
  users: Users,
};

const facilityColors = [
  "#3b82f6", "#22c55e", "#D4AF37", "#ef4444", "#f59e0b", "#a855f7", "#ec4899", "#06b6d4",
];

const dishColors = [
  "from-amber-500/20 to-amber-600/5",
  "from-rose-500/20 to-rose-600/5",
  "from-emerald-500/20 to-emerald-600/5",
  "from-violet-500/20 to-violet-600/5",
  "from-yellow-500/20 to-yellow-600/5",
  "from-sky-500/20 to-sky-600/5",
];

const drinkColors = [
  { accent: "#ec4899", bg: "bg-pink-500/10" },
  { accent: "#22c55e", bg: "bg-green-500/10" },
  { accent: "#f59e0b", bg: "bg-amber-500/10" },
  { accent: "#3b82f6", bg: "bg-blue-500/10" },
];

const roomAccents = [
  { accent: "#3b82f6", label: "Deluxe Room", icon: "🛏️" },
  { accent: "#D4AF37", label: "Premium Room", icon: "✨" },
  { accent: "#a855f7", label: "Suite", icon: "👑" },
];

const offerColors = ["#D4AF37", "#3b82f6", "#22c55e", "#a855f7"];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

const card3DReveal = {
  hidden: { opacity: 0, rotateX: 20, z: -80 },
  visible: { opacity: 1, rotateX: 0, z: 0, transition: { duration: 0.6 } },
};

export default function HotelSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="hotel" ref={ref} className="section-padding relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-40 right-0 w-[400px] h-[400px] rounded-full bg-gold/5 blur-[100px]" />
        <div className="absolute bottom-40 left-0 w-[300px] h-[300px] rounded-full bg-blue-600/5 blur-[100px]" />
      </div>

      <div className="section-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-gold/10 text-gold text-xs font-sans-body uppercase tracking-[0.2em] mb-4 border border-gold/20">
            Our Flagship Property
          </span>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-4">
            Hotel Himalayan
          </h2>
          <p className="text-text-muted font-sans-body">{hotelData.location}</p>
        </motion.div>

        {/* Hotel Image + Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid lg:grid-cols-2 gap-8 mb-20"
        >
          <Card3D className="relative overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
              alt="Hotel Himalayan"
              className="w-full h-80 lg:h-full object-cover"
            />
            {/* Gold corner accents */}
            <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-gold/60 rounded-tl-lg" />
            <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-gold/60 rounded-tr-lg" />
            <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-gold/60 rounded-bl-lg" />
            <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-gold/60 rounded-br-lg" />
          </Card3D>

          <div className="flex flex-col justify-center">
            <p className="text-gold font-sans-body text-sm uppercase tracking-[0.2em] mb-2">
              {hotelData.tagline}
            </p>
            <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-text-primary mb-4">
              Where Comfort Meets Elegance
            </h3>
            <p className="text-text-secondary font-sans-body leading-relaxed mb-6">
              {hotelData.description}
            </p>
            <button
              onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
              className="self-start px-8 py-3 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold uppercase tracking-wider text-sm hover:shadow-lg hover:shadow-gold/20 transition-all hover:scale-105"
            >
              Book a Table
            </button>
          </div>
        </motion.div>

        {/* Facilities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-center mb-12"
        >
          <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-text-primary">
            Facilities & Amenities
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {hotelData.facilities.map((f, i) => {
            const Icon = facilityIcons[f.icon] || Shield;
            const color = facilityColors[i];
            return (
              <motion.div
                key={f.title}
                custom={i * 0.07}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <Card3D className="glass-card rounded-xl p-5 text-center h-full" glowColor={`${color}20`}>
                  <div
                    className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                    style={{ backgroundColor: `${color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <h4 className="font-sans-body font-semibold text-text-primary text-sm mb-1">
                    {f.title}
                  </h4>
                  <p className="text-text-muted font-sans-body text-xs leading-relaxed">
                    {f.description}
                  </p>
                </Card3D>
              </motion.div>
            );
          })}
        </div>

        {/* Restaurant */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <span className="text-gold font-sans-body text-sm uppercase tracking-[0.2em] block mb-2">
              Dining
            </span>
            <h3 className="font-serif-display text-2xl md:text-4xl font-bold text-text-primary mb-4">
              {hotelData.restaurant.name}
            </h3>
            <p className="text-text-secondary font-sans-body max-w-2xl mx-auto">
              {hotelData.restaurant.description}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {hotelData.restaurant.signatureDishes.map((dish, i) => (
              <motion.div
                key={dish.name}
                custom={i * 0.07}
                variants={card3DReveal}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <Card3D className="glass-card rounded-xl overflow-hidden h-full">
                  <div className={`h-1 bg-gradient-to-r ${dishColors[i % dishColors.length]}`} />
                  <div className="p-5">
                    <span className="text-xs font-sans-body text-text-muted uppercase tracking-wider">
                      {dish.category}
                    </span>
                    <h4 className="font-serif-display text-lg font-bold text-text-primary mt-1 mb-2">
                      {dish.name}
                    </h4>
                    <p className="text-text-secondary font-sans-body text-sm leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </Card3D>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <span className="text-gold font-sans-body text-sm uppercase tracking-[0.2em] block mb-2">
              Drinks
            </span>
            <h3 className="font-serif-display text-2xl md:text-4xl font-bold text-text-primary mb-4">
              {hotelData.bar.name}
            </h3>
            <p className="text-text-secondary font-sans-body max-w-2xl mx-auto">
              {hotelData.bar.description}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {hotelData.bar.signatureDrinks.map((drink, i) => {
              const dc = drinkColors[i % drinkColors.length];
              return (
                <motion.div
                  key={drink.name}
                  custom={i * 0.07}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                >
                  <Card3D className="glass-card rounded-xl p-5 h-full text-center" glowColor={`${dc.accent}20`}>
                    <div
                      className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl"
                      style={{ backgroundColor: `${dc.accent}15` }}
                    >
                      {drink.type === "Cocktail" ? "🍸" : "🍹"}
                    </div>
                    <h4 className="font-serif-display text-base font-bold text-text-primary mb-1">
                      {drink.name}
                    </h4>
                    <span
                      className="text-xs font-sans-body uppercase tracking-wider"
                      style={{ color: dc.accent }}
                    >
                      {drink.type}
                    </span>
                    <p className="text-text-muted font-sans-body text-xs mt-2 leading-relaxed">
                      {drink.description}
                    </p>
                  </Card3D>
                </motion.div>
              );
            })}
          </div>

          {/* Special Offers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card rounded-2xl p-6 md:p-8 max-w-2xl mx-auto"
          >
            <h4 className="font-serif-display text-xl font-bold text-text-primary mb-6 text-center">
              Special Offers
            </h4>
            <div className="space-y-3">
              {hotelData.bar.offers.map((offer, i) => {
                const color = offerColors[i % offerColors.length];
                return (
                  <div key={offer} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color }} />
                    <span className="text-text-secondary font-sans-body text-sm">{offer}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* Rooms */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-text-primary">
            Room Types
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {hotelData.rooms.map((room, i) => {
            const rc = roomAccents[i];
            return (
              <motion.div
                key={room.type}
                custom={i * 0.1}
                variants={card3DReveal}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <Card3D
                  className="glass-card rounded-2xl overflow-hidden h-full"
                  glowColor={`${rc.accent}15`}
                >
                  <div
                    className="h-1.5"
                    style={{ background: `linear-gradient(to right, ${rc.accent}, ${rc.accent}60)` }}
                  />
                  <div className="p-6">
                    <span className="text-3xl mb-3 block">{rc.icon}</span>
                    <h4 className="font-serif-display text-xl font-bold text-text-primary mb-2">
                      {room.type}
                    </h4>
                    <p className="text-text-secondary font-sans-body text-sm leading-relaxed mb-4">
                      {room.description}
                    </p>
                    <p className="font-sans-body font-bold text-sm" style={{ color: rc.accent }}>
                      {room.price}
                    </p>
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