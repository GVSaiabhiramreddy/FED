"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Wifi, Car, Coffee, Shield, Wine, Music, Users, CheckCircle2,
  UtensilsCrossed, BedDouble,
} from "lucide-react";
import { hotelData, brandData } from "@/data/site-data";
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

const dishImages = [
  "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80",
  "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
  "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
  "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80",
  "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80",
  "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600&q=80",
];

const dishAccentColors = ["#f59e0b", "#ef4444", "#22c55e", "#a855f7", "#eab308", "#06b6d4"];

const drinkImages = [
  "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80",
  "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&q=80",
  "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80",
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80",
];

const drinkColors = [
  { accent: "#ec4899", bg: "rgba(236,72,153,0.1)" },
  { accent: "#22c55e", bg: "rgba(34,197,94,0.1)" },
  { accent: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
  { accent: "#3b82f6", bg: "rgba(59,130,246,0.1)" },
];

const roomImages = [
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
];

const roomAccents = [
  { accent: "#3b82f6", label: "Deluxe Room", emoji: "\uD83C\uDFE9" },
  { accent: "#D4AF37", label: "Premium Room", emoji: "\u2728" },
  { accent: "#a855f7", label: "Suite", emoji: "\uD83D\uDC51" },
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

const cardReveal = {
  hidden: { opacity: 0, y: 30, rotateX: 10, z: -60 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    z: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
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
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          style={{ transformStyle: "preserve-3d", perspective: "800px" }}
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
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid lg:grid-cols-2 gap-8 mb-20"
        >
          <Card3D className="relative overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
              alt="Hotel Himalayan Exterior"
              className="w-full h-80 lg:h-[420px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 via-transparent to-transparent" />
            {/* Gold corner accents */}
            <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-gold/60 rounded-tl-lg" />
            <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-gold/60 rounded-tr-lg" />
            <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-gold/60 rounded-bl-lg" />
            <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-gold/60 rounded-br-lg" />
            {/* Location badge on image */}
            <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full glass-effect border border-gold/20">
              <span className="text-xs">{"\uD83D\uDCCD"}</span>
              <span className="text-white text-xs font-sans-body font-medium">{hotelData.location}</span>
            </div>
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
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
                className="px-8 py-3 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold uppercase tracking-wider text-sm hover:shadow-lg hover:shadow-gold/20 transition-all hover:scale-105"
              >
                Book a Table
              </button>
              <a
                href={`tel:${brandData.phone.replace(/\s/g, "")}`}
                className="px-6 py-3 rounded-xl border border-gold/30 text-gold font-sans-body font-medium text-sm hover:bg-gold/10 transition-all flex items-center gap-2"
              >
                {"\uD83D\uDCDE"} Call Now
              </a>
            </div>
          </div>
        </motion.div>

        {/* Facilities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-center mb-12"
        >
          <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-text-primary">
            Facilities & <span className="text-gold-gradient">Amenities</span>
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
                whileInView="visible"
                viewport={{ once: true }}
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
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-rose-400 font-sans-body text-xs uppercase tracking-[0.2em] mb-2 border border-rose-500/20 bg-rose-500/5 rounded-full px-4 py-1.5">
              {"\uD83C\uDF7D\uFE0F"} Dining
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
                custom={i * 0.08}
                variants={cardReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Card3D className="glass-card rounded-xl overflow-hidden h-full group" glowColor={`${dishAccentColors[i]}15`}>
                  {/* Dish Image */}
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={dishImages[i % dishImages.length]}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/30 to-transparent" />
                    {/* Category badge */}
                    <span
                      className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                      style={{ background: `${dishAccentColors[i]}25`, color: dishAccentColors[i] }}
                    >
                      {dish.category}
                    </span>
                    {/* Price */}
                    <div className="absolute bottom-3 right-3">
                      <span className="font-sans-body font-bold text-sm text-white bg-dark-bg/70 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                        {"\u20B9"}{[350, 380, 650, 550, 280, 420][i]}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-1">
                      <UtensilsCrossed className="w-3.5 h-3.5" style={{ color: dishAccentColors[i] }} />
                      <h4 className="font-serif-display text-lg font-bold text-text-primary">
                        {dish.name}
                      </h4>
                    </div>
                    <p className="text-text-muted font-sans-body text-sm leading-relaxed">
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
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-purple-400 font-sans-body text-xs uppercase tracking-[0.2em] mb-2 border border-purple-500/20 bg-purple-500/5 rounded-full px-4 py-1.5">
              {"\uD83C\uDF78"} Drinks & Cocktails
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
                  custom={i * 0.08}
                  variants={cardReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <Card3D className="glass-card rounded-xl overflow-hidden h-full" glowColor={`${dc.accent}15`}>
                    {/* Drink image */}
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={drinkImages[i % drinkImages.length]}
                        alt={drink.name}
                        className="w-full h-full object-cover transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/50 to-transparent" />
                      {/* Price on drink */}
                      <div className="absolute bottom-2 right-2">
                        <span className="font-sans-body font-bold text-xs text-white bg-dark-bg/70 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
                          {"\u20B9"}{[450, 250, 550, 200][i]}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 text-center">
                      <span
                        className="text-xs font-sans-body uppercase tracking-wider font-semibold"
                        style={{ color: dc.accent }}
                      >
                        {drink.type}
                      </span>
                      <h4 className="font-serif-display text-base font-bold text-text-primary mt-1 mb-1">
                        {drink.name}
                      </h4>
                      <p className="text-text-muted font-sans-body text-xs leading-relaxed">
                        {drink.description}
                      </p>
                    </div>
                  </Card3D>
                </motion.div>
              );
            })}
          </div>

          {/* Special Offers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-6 md:p-8 max-w-2xl mx-auto relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold/60 via-purple-500/40 to-blue-500/40" />
            <h4 className="font-serif-display text-xl font-bold text-text-primary mb-6 text-center flex items-center justify-center gap-2">
              {"\u2728"} Special Offers & Events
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
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          style={{ transformStyle: "preserve-3d", perspective: "800px" }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-sans-body uppercase tracking-[0.2em] mb-2 border border-blue-500/20 bg-blue-500/5 text-blue-400 rounded-full px-4 py-1.5">
            {"\uD83C\uDFE8"} Accommodation
          </span>
          <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-text-primary">
            Rooms & <span className="text-gold-gradient">Suites</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {hotelData.rooms.map((room, i) => {
            const rc = roomAccents[i];
            return (
              <motion.div
                key={room.type}
                custom={i * 0.1}
                variants={cardReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Card3D
                  className="glass-card rounded-2xl overflow-hidden h-full"
                  glowColor={`${rc.accent}15`}
                >
                  {/* Room Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={roomImages[i % roomImages.length]}
                      alt={room.type}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-transparent" />
                    {/* Emoji badge */}
                    <div className="absolute top-3 left-3 text-2xl drop-shadow-lg">{rc.emoji}</div>
                    {/* Price badge */}
                    <div className="absolute bottom-3 right-3">
                      <span
                        className="font-sans-body font-bold text-sm bg-dark-bg/80 backdrop-blur-sm px-3 py-1.5 rounded-full border"
                        style={{ borderColor: `${rc.accent}40`, color: rc.accent }}
                      >
                        {room.price}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <BedDouble className="w-4 h-4" style={{ color: rc.accent }} />
                      <h4 className="font-serif-display text-xl font-bold text-text-primary">
                        {room.type}
                      </h4>
                    </div>
                    <p className="text-text-secondary font-sans-body text-sm leading-relaxed">
                      {room.description}
                    </p>
                    <motion.button
                      onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
                      whileHover={{ scale: 1.03, boxShadow: `0 4px 20px ${rc.accent}30` }}
                      whileTap={{ scale: 0.98 }}
                      className="mt-4 w-full py-2.5 rounded-lg text-sm font-sans-body font-semibold border transition-all"
                      style={{ borderColor: `${rc.accent}40`, color: rc.accent, backgroundColor: `${rc.accent}08` }}
                    >
                      Book Now
                    </motion.button>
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