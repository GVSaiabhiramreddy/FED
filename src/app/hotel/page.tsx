"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import {
  Wifi,
  Car,
  ConciergeBell,
  Shield,
  Coffee,
  Wine,
  Music,
  Users,
  Phone,
  Mail,
  MapPin,
  Clock,
  UtensilsCrossed,
  Leaf,
  ChefHat,
  ArrowRight,
  Sparkles,
  CalendarHeart,
  Volume2,
  Mic,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import BookingModal from "@/components/ba/BookingModal";
import WhatsAppButton from "@/components/ba/WhatsAppButton";
import Card3D from "@/components/ba/Card3D";
import PageHero from "@/components/ba/common/PageHero";
import SectionHeading from "@/components/ba/common/SectionHeading";
import PrimaryButton from "@/components/ba/common/PrimaryButton";
import SecondaryButton from "@/components/ba/common/SecondaryButton";
import GoogleMap from "@/components/ba/common/GoogleMap";
import ContactCard from "@/components/ba/common/ContactCard";
import { brandData, hotelData, signatureDishesData } from "@/data/site-data";
import { galleryImages } from "@/data/gallery-data";

/* ============================================================
   FACILITY ICON MAPPER
   ============================================================ */
function getFacilityIcon(iconName: string) {
  const map: Record<string, ReactNode> = {
    wifi: <Wifi size={28} strokeWidth={1.5} />,
    car: <Car size={28} strokeWidth={1.5} />,
    concierge: <ConciergeBell size={28} strokeWidth={1.5} />,
    shield: <Shield size={28} strokeWidth={1.5} />,
    coffee: <Coffee size={28} strokeWidth={1.5} />,
    wine: <Wine size={28} strokeWidth={1.5} />,
    music: <Music size={28} strokeWidth={1.5} />,
    users: <Users size={28} strokeWidth={1.5} />,
  };
  return map[iconName] ?? <Sparkles size={28} strokeWidth={1.5} />;
}

/* ============================================================
   RESTAURANT FEATURE ICON MAPPER
   ============================================================ */
function getRestaurantFeatureIcon(iconName: string) {
  const map: Record<string, ReactNode> = {
    utensils: <UtensilsCrossed size={26} strokeWidth={1.5} />,
    leaf: <Leaf size={26} strokeWidth={1.5} />,
    "chef-hat": <ChefHat size={26} strokeWidth={1.5} />,
    clock: <Clock size={26} strokeWidth={1.5} />,
  };
  return map[iconName] ?? <Sparkles size={26} strokeWidth={1.5} />;
}

/* ============================================================
   ANIMATION HELPERS
   ============================================================ */
const easeOut = [0.22, 1, 0.36, 1] as const;
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: easeOut },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ============================================================
   SECTION WRAPPER — handles scroll-triggered fade-in
   ============================================================ */
function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: easeOut }}
      className={`py-16 md:py-24 px-4 ${className}`}
    >
      <div className="section-max">{children}</div>
    </motion.section>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */
export default function HotelPage() {
  const chefSpecials = signatureDishesData.filter((d) => d.isChefSpecial).slice(0, 3);

  return (
    <>
      {/* ── 1. Navbar ──────────────────────────────────── */}
      <Navbar />

      {/* ── 2. Page Hero ───────────────────────────────── */}
      <PageHero
        title="Hotel Himalayan"
        subtitle="Your Gateway to Comfort & Elegance"
        backgroundImage={hotelData.heroImage}
      />

      {/* ── 3. About the Hotel ─────────────────────────── */}
      <Section>
        <SectionHeading title="About the Hotel" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text column */}
          <div>
            <p className="font-sans-body text-text-secondary text-base md:text-lg leading-relaxed">
              {hotelData.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="glass-card rounded-xl px-5 py-3 border border-dark-border text-center">
                <p className="text-gold font-serif-display text-2xl font-bold">24/7</p>
                <p className="text-text-muted font-sans-body text-xs uppercase tracking-wider mt-1">
                  Service
                </p>
              </div>
              <div className="glass-card rounded-xl px-5 py-3 border border-dark-border text-center">
                <p className="text-gold font-serif-display text-2xl font-bold">3+</p>
                <p className="text-text-muted font-sans-body text-xs uppercase tracking-wider mt-1">
                  Room Types
                </p>
              </div>
              <div className="glass-card rounded-xl px-5 py-3 border border-dark-border text-center">
                <p className="text-gold font-serif-display text-2xl font-bold">4.5★</p>
                <p className="text-text-muted font-sans-body text-xs uppercase tracking-wider mt-1">
                  Rated
                </p>
              </div>
            </div>
          </div>
          {/* Image column */}
          <div className="relative">
            <Card3D className="rounded-2xl overflow-hidden" tiltDeg={4}>
              <img
                src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80"
                alt="Hotel Himalayan"
                className="w-full h-72 sm:h-80 lg:h-96 object-cover"
              />
            </Card3D>
            {/* Decorative gold accent */}
            <div className="absolute -bottom-3 -right-3 w-24 h-24 border border-gold/20 rounded-2xl -z-10" />
            <div className="absolute -top-3 -left-3 w-16 h-16 border border-gold/10 rounded-xl -z-10" />
          </div>
        </div>
      </Section>

      {/* ── 4. Restaurant ──────────────────────────────── */}
      <Section className="dark-secondary-bg">
        <SectionHeading
          title="Restaurant"
          subtitle="A Culinary Journey Through Flavours"
        />
        <p className="text-center text-text-secondary font-sans-body text-base md:text-lg max-w-3xl mx-auto mb-12 leading-relaxed">
          {hotelData.restaurant.description}
        </p>

        {/* 4 Feature Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {hotelData.restaurant.features.map((f, i) => (
            <motion.div key={f.title} custom={i} variants={fadeUp}>
              <Card3D
                className="glass-card rounded-2xl border border-dark-border p-6 h-full text-center"
                tiltDeg={3}
              >
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 text-gold">
                  {getRestaurantFeatureIcon(f.icon)}
                </div>
                <h3 className="font-serif-display text-lg font-semibold text-text-primary mb-2">
                  {f.title}
                </h3>
                <p className="font-sans-body text-sm text-text-muted leading-relaxed">
                  {f.description}
                </p>
              </Card3D>
            </motion.div>
          ))}
        </motion.div>

        {/* Menu Highlights (3 items) */}
        <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-center text-gold-gradient mb-8">
          Menu Highlights
        </h3>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {hotelData.restaurant.menuHighlights.slice(0, 3).map((item, i) => (
            <motion.div key={item.name} custom={i} variants={fadeUp}>
              <Card3D className="glass-card rounded-2xl border border-dark-border overflow-hidden h-full" tiltDeg={4}>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 bg-gold/90 text-dark-bg font-sans-body text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-serif-display text-lg font-semibold text-text-primary">
                      {item.name}
                    </h4>
                    <span className="text-gold font-sans-body font-bold text-sm">
                      {item.price}
                    </span>
                  </div>
                  <p className="font-sans-body text-sm text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </motion.div>

        {/* Chef's Special Card (full-width) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7 }}
        >
          <Card3D
            className="glass-card rounded-2xl border border-dark-border overflow-hidden"
            glowColor="rgba(212,175,55,0.18)"
            tiltDeg={3}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Image */}
              <div className="relative h-64 md:h-auto min-h-[280px]">
                <img
                  src={hotelData.restaurant.chefSpecial.image}
                  alt={hotelData.restaurant.chefSpecial.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dark-surface/30 hidden md:block" />
                <div className="absolute top-4 left-4 bg-gold text-dark-bg font-sans-body text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <ChefHat size={14} /> Chef&apos;s Special
                </div>
              </div>
              {/* Text */}
              <div className="p-6 md:p-10 flex flex-col justify-center">
                <span className="text-gold font-sans-body text-xs uppercase tracking-[0.25em] mb-3">
                  Exclusively at Hotel Himalayan
                </span>
                <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-gold-gradient mb-3">
                  {hotelData.restaurant.chefSpecial.name}
                </h3>
                <p className="font-sans-body text-text-secondary text-sm md:text-base leading-relaxed mb-6">
                  {hotelData.restaurant.chefSpecial.description}
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-gold font-serif-display text-2xl font-bold">
                    {hotelData.restaurant.chefSpecial.price}
                  </span>
                  <PrimaryButton
                    onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
                  >
                    Book a Table
                  </PrimaryButton>
                </div>
              </div>
            </div>
          </Card3D>
        </motion.div>
      </Section>

      {/* ── 5. Bar & Lounge ────────────────────────────── */}
      <Section>
        <SectionHeading
          title="Bar & Lounge"
          subtitle="Where Every Sip Tells a Story"
        />
        <p className="text-center text-text-secondary font-sans-body text-base md:text-lg max-w-3xl mx-auto mb-12 leading-relaxed">
          {hotelData.bar.description}
        </p>

        {/* 4 Signature Drinks */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {hotelData.bar.signatureDrinks.map((drink, i) => (
            <motion.div key={drink.name} custom={i} variants={fadeUp}>
              <Card3D className="glass-card rounded-2xl border border-dark-border overflow-hidden h-full" tiltDeg={4}>
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span
                    className={`absolute top-3 right-3 font-sans-body text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
                      drink.type === "Cocktail"
                        ? "bg-gold/90 text-dark-bg"
                        : "bg-white/90 text-dark-bg"
                    }`}
                  >
                    {drink.type}
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="font-serif-display text-lg font-semibold text-text-primary mb-1">
                    {drink.name}
                  </h4>
                  <p className="font-sans-body text-sm text-text-muted leading-relaxed mb-3">
                    {drink.description}
                  </p>
                  <span className="text-gold font-sans-body font-bold">{drink.price}</span>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </motion.div>

        {/* 4 Weekly Offers */}
        <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-center text-gold-gradient mb-8">
          Weekly Offers
        </h3>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {hotelData.bar.offers.map((offer, i) => (
            <motion.div key={offer.title} custom={i} variants={fadeUp}>
              <Card3D className="glass-card rounded-2xl border border-dark-border p-6 h-full flex flex-col" tiltDeg={3}>
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mb-4 text-gold">
                  {i === 0 && <Clock size={20} strokeWidth={1.5} />}
                  {i === 1 && <Music size={20} strokeWidth={1.5} />}
                  {i === 2 && <Sparkles size={20} strokeWidth={1.5} />}
                  {i === 3 && <Mic size={20} strokeWidth={1.5} />}
                </div>
                <h4 className="font-serif-display text-lg font-semibold text-text-primary mb-1">
                  {offer.title}
                </h4>
                <p className="font-sans-body text-sm text-text-muted mb-3">
                  {offer.description}
                </p>
                <p className="text-gold font-sans-body text-sm font-semibold mt-auto">
                  {offer.highlight}
                </p>
              </Card3D>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* ── 6. Signature Experiences ───────────────────── */}
      <Section className="dark-secondary-bg">
        <SectionHeading title="Signature Experiences" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {chefSpecials.map((dish, i) => (
            <motion.div key={dish.name} custom={i} variants={fadeUp}>
              <Card3D className="glass-card rounded-2xl border border-dark-border overflow-hidden h-full" tiltDeg={4}>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 bg-gold/90 text-dark-bg font-sans-body text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                    {dish.category}
                  </span>
                  <div className="absolute bottom-3 left-3 bg-dark-bg/70 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1.5">
                    <Sparkles size={12} className="text-gold" />
                    <span className="font-sans-body text-xs text-gold font-semibold">
                      Chef&apos;s Special
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-serif-display text-xl font-bold text-text-primary">
                      {dish.name}
                    </h4>
                    <span className="text-gold font-sans-body font-bold">{dish.price}</span>
                  </div>
                  <p className="font-sans-body text-sm text-text-muted leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* ── 7. Rooms & Stays ───────────────────────────── */}
      <Section>
        <SectionHeading title="Rooms & Stays" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {hotelData.rooms.map((room, i) => (
            <motion.div key={room.type} custom={i} variants={fadeUp}>
              <Card3D className="glass-card rounded-2xl border border-dark-border overflow-hidden h-full flex flex-col" tiltDeg={4}>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.type}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-dark-surface to-transparent" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="font-serif-display text-xl font-bold text-text-primary mb-2">
                    {room.type}
                  </h4>
                  <p className="font-sans-body text-sm text-text-muted leading-relaxed mb-4 flex-1">
                    {room.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-dark-border">
                    <div>
                      <span className="text-gold font-serif-display text-xl font-bold">
                        {room.price}
                      </span>
                    </div>
                    <PrimaryButton
                      onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
                    >
                      Book Now
                    </PrimaryButton>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* ── 8. Facilities ──────────────────────────────── */}
      <Section className="dark-secondary-bg">
        <SectionHeading title="Facilities" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {hotelData.facilities.map((facility, i) => (
            <motion.div key={facility.title} custom={i} variants={fadeUp}>
              <Card3D
                className="glass-card rounded-2xl border border-dark-border p-6 h-full transition-all duration-300 hover:border-gold/25"
                tiltDeg={3}
              >
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-4 text-gold transition-all duration-300 group-hover:bg-gold/20">
                  {getFacilityIcon(facility.icon)}
                </div>
                <h4 className="font-serif-display text-lg font-semibold text-text-primary mb-2">
                  {facility.title}
                </h4>
                <p className="font-sans-body text-sm text-text-muted leading-relaxed">
                  {facility.description}
                </p>
              </Card3D>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* ── 9. Gallery ─────────────────────────────────── */}
      <Section>
        <SectionHeading title="Gallery" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {galleryImages.slice(0, 6).map((img, i) => (
            <motion.div
              key={img.id}
              custom={i}
              variants={fadeUp}
              className="relative group rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-sans-body text-sm text-white font-medium">
                  {img.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-10 text-center">
          <SecondaryButton href="/gallery">
            View Full Gallery
            <ArrowRight size={16} className="ml-2 inline-block" />
          </SecondaryButton>
        </div>
      </Section>

      {/* ── 10. Location / Google Map ──────────────────── */}
      <Section className="dark-secondary-bg">
        <SectionHeading title="Location" />
        <GoogleMap
          embedUrl={brandData.mapEmbedUrl}
          directionsUrl={brandData.mapDirectionsUrl}
        />
      </Section>

      {/* ── 11. Contact Info ───────────────────────────── */}
      <Section>
        <SectionHeading title="Get in Touch" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ContactCard
            icon={Phone}
            title="Phone"
            value={brandData.phone}
            href={`tel:${brandData.phone.replace(/\s/g, "")}`}
          />
          <ContactCard
            icon={Mail}
            title="Email"
            value={brandData.email}
            href={`mailto:${brandData.email}`}
          />
          <ContactCard
            icon={MapPin}
            title="Address"
            value={brandData.address}
            href={brandData.mapDirectionsUrl}
          />
          <ContactCard
            icon={Clock}
            title="Restaurant Hours"
            value={brandData.businessHours.restaurant}
          />
        </div>
      </Section>

      {/* ── 12. Book a Table CTA ───────────────────────── */}
      <section className="relative py-20 md:py-28 px-4 overflow-hidden">
        {/* Dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-dark-surface to-dark-bg" />
        {/* Decorative gold glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-gold/3 blur-[100px] pointer-events-none" />

        <div className="relative z-10 section-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block">
              Reserve Your Experience
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold text-gold-gradient mb-4">
              Ready to Experience Luxury?
            </h2>
            <p className="font-sans-body text-text-secondary text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              Book a table at our restaurant or reserve your stay. We look
              forward to welcoming you.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <PrimaryButton
                onClick={() =>
                  window.dispatchEvent(new Event("open-booking-modal"))
                }
              >
                <CalendarHeart size={18} className="mr-2" />
                Book a Table
              </PrimaryButton>
              <SecondaryButton href={`tel:${brandData.phone.replace(/\s/g, "")}`}>
                <Phone size={16} className="mr-2" />
                Call Us
              </SecondaryButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 13. Footer ─────────────────────────────────── */}
      <Footer />

      {/* ── Global Overlays ────────────────────────────── */}
      <BookingModal />
      <WhatsAppButton />
    </>
  );
}