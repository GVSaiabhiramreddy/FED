"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  Music,
  Mic,
  PartyPopper,
  Users,
  ArrowRight,
  MapPin,
  Sparkles,
  MessageCircle,
  Star,
  Volume2,
  Cake,
  Briefcase,
  ChevronDown,
  ExternalLink,
  Image as ImageIcon,
  Phone,
  Mail,
} from "lucide-react";
import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import { eventsData, brandData } from "@/data/site-data";

/* ─── helpers ─── */
function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return {
    day: d.getDate().toString().padStart(2, "0"),
    month: d
      .toLocaleString("en-US", { month: "short" })
      .toUpperCase(),
    weekday: d.toLocaleString("en-US", { weekday: "short" }),
  };
}

function getCategoryIcon(cat: string) {
  switch (cat) {
    case "Live Music":
      return Music;
    case "Open Mic":
      return Mic;
    case "DJ Night":
      return PartyPopper;
    case "Private Party":
    case "Birthday":
      return PartyPopper;
    case "Corporate":
      return Users;
    default:
      return Calendar;
  }
}

/* ─── animation variants ─── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 44, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/* ─── Sparkle particles ─── */
const heroSparkles = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1.5,
  delay: Math.random() * 4,
  duration: Math.random() * 3 + 4,
  drift: Math.random() * 20 + 8,
  color: ["#D4AF37", "#E8C84A", "#c9a227", "#B8962E", "#f5d77a"][i % 5],
}));

/* ─── Event types data ─── */
const eventTypes = [
  {
    title: "Live Music",
    icon: Music,
    description:
      "Experience the magic of live performances featuring talented local and regional artists. From soulful acoustic sets and classical Indian renditions to high-energy rock bands and smooth jazz ensembles, our live music nights bring the stage to life. Every performance is curated to deliver an electrifying atmosphere that resonates with music lovers of all genres and ages. Whether you prefer to sit back and soak in the melodies or get up and dance, our live music events create unforgettable evenings filled with rhythm, soul, and pure entertainment.",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&q=80",
  },
  {
    title: "Open Mic",
    icon: Mic,
    description:
      "Unleash your inner artist at our beloved Open Mic Nights — the perfect platform for singers, poets, comedians, and instrumentalists to showcase their talent in front of a warm and encouraging audience. Whether you are a seasoned performer looking to try something new or a first-timer gathering the courage to take the stage, our open mic events provide a supportive, judgment-free space where creativity thrives. Join us for an evening of raw, unfiltered talent, spontaneous collaborations, and the joy of discovering hidden gems within our community of artists and art lovers.",
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=500&q=80",
  },
  {
    title: "DJ Night",
    icon: Volume2,
    description:
      "When the sun goes down, the beats come alive. Our DJ Nights are the ultimate weekend escape, featuring resident and guest DJs spinning an electrifying mix of Bollywood chartbusters, international hits, deep house, and retro remixes that keep the dance floor packed until midnight. Paired with our signature cocktails, vibrant lighting, and an unbeatable ambience, DJ Night at Hotel Himalayan is where Dehradun comes to party. Grab your friends, hit the floor, and let the music take over for a night of non-stop energy, rhythm, and celebration.",
    image:
      "https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=500&q=80",
  },
  {
    title: "Private Party",
    icon: PartyPopper,
    description:
      "Celebrate life's special moments with a private party crafted exclusively for you and your guests. Whether it is an anniversary, a reunion, a farewell, or simply a desire to gather your favourite people for an extraordinary evening, our dedicated events team handles every detail — from personalized menus and bespoke decor to curated playlists and flawless service. Our elegant banquet spaces and outdoor areas provide the perfect backdrop for intimate gatherings and grand celebrations alike, ensuring every private party at BA Hospitality becomes a cherished memory that your guests will talk about for years to come.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=500&q=80",
  },
  {
    title: "Birthday",
    icon: Cake,
    description:
      "Make your birthday truly unforgettable with a celebration designed around your unique personality and preferences. From themed decor and custom cakes to surprise elements curated by our creative team, we transform your special day into a magical experience filled with joy, laughter, and love. Our birthday packages include complimentary decorations, a dedicated event coordinator, a specially curated menu featuring your favourite dishes, and the warm hospitality that BA Hospitality is known for. Whether it is a milestone birthday or a casual get-together with friends, let us make it the best one yet.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=500&q=80",
  },
  {
    title: "Corporate",
    icon: Briefcase,
    description:
      "Elevate your corporate events with BA Hospitality's professional event management and sophisticated venues. From product launches, team-building retreats, and annual celebrations to client dinners, award ceremonies, and networking mixers, we provide end-to-end solutions that reflect your brand's excellence. Our state-of-the-art banquet facilities, customizable catering menus, audio-visual equipment, and experienced event coordinators ensure that every corporate gathering is executed with precision and professionalism. Impress your stakeholders, motivate your team, and create impactful experiences at Hotel Himalayan's premium event spaces.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&q=80",
  },
];

/* ─── Gallery images ─── */
const eventGalleryImages = [
  {
    src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80",
    alt: "Live band performing on stage with golden lighting",
  },
  {
    src: "https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=600&q=80",
    alt: "Energetic DJ night with colourful lights",
  },
  {
    src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80",
    alt: "Intimate open mic night with audience",
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",
    alt: "Elegant private party celebration with decor",
  },
  {
    src: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&q=80",
    alt: "Retro music evening with classic hits",
  },
  {
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    alt: "Corporate event with professional setup",
  },
];

export default function EventsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const todaysRef = useRef<HTMLElement>(null);
  const upcomingRef = useRef<HTMLElement>(null);
  const typesRef = useRef<HTMLElement>(null);
  const privateRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const bookingRef = useRef<HTMLElement>(null);

  const heroInView = useInView(heroRef, { once: true });
  const todaysInView = useInView(todaysRef, { once: true, margin: "-80px" });
  const upcomingInView = useInView(upcomingRef, {
    once: true,
    margin: "-80px",
  });
  const typesInView = useInView(typesRef, { once: true, margin: "-80px" });
  const privateInView = useInView(privateRef, { once: true, margin: "-80px" });
  const galleryInView = useInView(galleryRef, {
    once: true,
    margin: "-80px",
  });
  const bookingInView = useInView(bookingRef, {
    once: true,
    margin: "-80px",
  });

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScrollProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(heroScrollProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(heroScrollProgress, [0, 0.8], [1, 1.08]);

  const todayEvent = eventsData.todaysEvents?.[0] ?? null;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#0F0F0F" }}>
      <Navbar />
      <main className="flex-1 pt-24">
        {/* ═══════════════════════════════════════════════════════════
            SECTION 1: HERO BANNER
        ═══════════════════════════════════════════════════════════ */}
        <div ref={heroRef} className="relative overflow-hidden">
          {/* Hero background image */}
          <motion.div
            style={{ y: heroY, scale: heroScale }}
            className="absolute inset-0 z-0"
          >
            <img
              src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&q=80"
              alt="Events and entertainment at Hotel Himalayan"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15,15,15,0.7) 0%, rgba(15,15,15,0.5) 40%, rgba(15,15,15,0.85) 80%, #0F0F0F 100%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 30%, rgba(212,175,55,0.08) 0%, transparent 60%)",
              }}
            />
          </motion.div>

          {/* Sparkle particles */}
          <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
            {heroSparkles.map((s) => (
              <motion.div
                key={s.id}
                className="absolute rounded-full"
                style={{
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  width: s.size,
                  height: s.size,
                  backgroundColor: s.color,
                }}
                animate={{
                  y: [0, -s.drift, 0],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: s.duration,
                  delay: s.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* Ambient glow blobs */}
          <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
            <div
              className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[160px]"
              style={{ background: "rgba(212,175,55,0.07)" }}
            />
            <div
              className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full blur-[140px]"
              style={{ background: "rgba(212,175,55,0.05)" }}
            />
          </div>

          {/* Hero content */}
          <motion.div
            style={{ opacity: heroOpacity }}
            className="relative z-10 section-padding flex flex-col items-center justify-center text-center min-h-[85vh]"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              <span
                className="font-sans-body text-sm uppercase tracking-[0.3em] mb-6 block"
                style={{ color: "#D4AF37" }}
              >
                Hotel Himalayan, Dehradun
              </span>
              <h1 className="font-serif-display text-4xl sm:text-5xl md:text-7xl font-bold text-gold-gradient mb-6 leading-tight">
                Events &amp; Entertainment
              </h1>
              <div
                className="w-24 h-1 mx-auto rounded-full mb-8"
                style={{
                  background:
                    "linear-gradient(90deg, #D4AF37, #f5d76e, #D4AF37)",
                }}
              />
              <p className="font-sans-body text-base md:text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto mb-10"
                style={{ color: "#C8C8C8" }}
              >
                Immerse yourself in a world of curated experiences at BA Hospitality. From
                electrifying live music performances and soulful open mic nights to pulsating DJ
                weekends and bespoke private celebrations, every event at Hotel Himalayan is
                thoughtfully designed to create moments that linger long after the last note fades.
                Our passion for exceptional entertainment, combined with warm hospitality, gourmet
                cuisine, and an ambience that radiates sophistication, ensures that whether you are a
                local resident or a visiting traveller, your evenings with us become cherished
                memories. Discover our upcoming events, explore our diverse event categories, and let
                us transform your ordinary nights into extraordinary experiences that celebrate life,
                music, and togetherness in the heart of Dehradun.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#upcoming"
                  className="inline-flex items-center gap-2 rounded-xl px-8 py-3.5 font-sans-body text-sm font-semibold transition-all duration-300 hover:shadow-lg"
                  style={{ backgroundColor: "#D4AF37", color: "#0F0F0F" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f5d76e";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#D4AF37";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  Explore Events
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20know%20about%20upcoming%20events."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-8 py-3.5 font-sans-body text-sm font-semibold transition-all duration-300"
                  style={{
                    border: "1px solid rgba(212,175,55,0.4)",
                    color: "#D4AF37",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(212,175,55,0.1)";
                    e.currentTarget.style.borderColor = "rgba(212,175,55,0.7)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.borderColor = "rgba(212,175,55,0.4)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-6 h-6" style={{ color: "#D4AF37", opacity: 0.6 }} />
            </motion.div>
          </motion.div>
        </div>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 2: TODAY'S EVENTS
        ═══════════════════════════════════════════════════════════ */}
        <section
          ref={todaysRef}
          className="section-padding relative overflow-hidden"
          style={{ backgroundColor: "#0F0F0F" }}
        >
          {/* Ambient glow blobs */}
          <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
            <div
              className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full blur-[120px]"
              style={{ background: "rgba(212,175,55,0.05)" }}
            />
            <div
              className="absolute bottom-0 right-1/4 w-[350px] h-[350px] rounded-full blur-[110px]"
              style={{ background: "rgba(212,175,55,0.04)" }}
            />
          </div>

          <div className="section-max relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={todaysInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-10"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "rgba(212,175,55,0.12)" }}
                >
                  <Sparkles className="w-5 h-5" style={{ color: "#D4AF37" }} />
                </div>
                <h2 className="font-serif-display text-2xl md:text-4xl font-bold text-gold-gradient">
                  Happening Today
                </h2>
              </div>
              <p className="font-sans-body text-base leading-relaxed max-w-3xl" style={{ color: "#C8C8C8" }}>
                Stay in the moment with our live event updates. Whether it is an impromptu acoustic
                session, a scheduled DJ set, or a special performance by a visiting artist, this
                section keeps you informed about what is unfolding at Hotel Himalayan right now. Our
                events are designed to surprise and delight, turning an ordinary evening into something
                truly special. Check back frequently for real-time updates, and if you see something
                happening today that catches your eye, simply walk in and be part of the experience.
                No reservations needed for our regular events — just bring your enthusiasm and love
                for great entertainment.
              </p>
            </motion.div>

            {todayEvent ? (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={todaysInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="glass-card gold-glow rounded-2xl p-6 md:p-8 relative overflow-hidden"
              >
                {/* Shimmer overlay */}
                <div className="shimmer-effect absolute inset-0 rounded-2xl pointer-events-none" />

                <div className="relative z-10">
                  {/* Pulsing live dot header */}
                  <div className="flex items-center gap-3 mb-5">
                    <span className="relative flex h-3.5 w-3.5">
                      <span
                        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                        style={{ backgroundColor: "#D4AF37" }}
                      />
                      <span
                        className="relative inline-flex rounded-full h-3.5 w-3.5"
                        style={{ backgroundColor: "#D4AF37" }}
                      />
                    </span>
                    <span
                      className="font-sans-body text-xs font-semibold uppercase tracking-[0.2em]"
                      style={{ color: "#D4AF37" }}
                    >
                      Live Now
                    </span>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center gap-5">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif-display text-xl md:text-2xl font-bold text-text-primary mb-2">
                        {todayEvent.title}
                      </h3>
                      <p className="font-sans-body text-sm md:text-base leading-relaxed" style={{ color: "#94a3b8" }}>
                        {todayEvent.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 glass-card rounded-xl px-5 py-3">
                      <Clock className="w-4 h-4" style={{ color: "#D4AF37" }} />
                      <span className="font-sans-body text-sm font-medium" style={{ color: "#D4AF37" }}>
                        {todayEvent.time}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2" style={{ color: "#94a3b8" }}>
                    <MapPin className="w-3.5 h-3.5" />
                    <span className="font-sans-body text-xs">
                      Hotel Himalayan, Jolly Grant, Dehradun
                    </span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={todaysInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-card rounded-2xl p-8 text-center"
              >
                <Calendar
                  className="w-10 h-10 mx-auto mb-4"
                  style={{ color: "rgba(212,175,55,0.4)" }}
                />
                <h3 className="font-serif-display text-lg font-bold text-text-primary mb-2">
                  No Events Today
                </h3>
                <p className="font-sans-body text-sm max-w-lg mx-auto" style={{ color: "#94a3b8" }}>
                  There are no events scheduled for today at Hotel Himalayan. However, our restaurant
                  and bar remain open with their usual operating hours. Feel free to visit us for a
                  delightful dining experience or explore our upcoming events below to plan your next
                  visit. Follow us on social media for real-time event announcements and surprise
                  pop-up performances that could happen any day.
                </p>
                <div className="flex items-center justify-center gap-6 mt-6">
                  <div className="text-center">
                    <p className="font-sans-body text-xs uppercase tracking-wider mb-1" style={{ color: "#94a3b8" }}>
                      Restaurant
                    </p>
                    <p className="font-sans-body text-sm font-medium" style={{ color: "#D4AF37" }}>
                      11 AM – 11 PM
                    </p>
                  </div>
                  <div
                    className="w-px h-8"
                    style={{ background: "rgba(255,255,255,0.1)" }}
                  />
                  <div className="text-center">
                    <p className="font-sans-body text-xs uppercase tracking-wider mb-1" style={{ color: "#94a3b8" }}>
                      Bar
                    </p>
                    <p className="font-sans-body text-sm font-medium" style={{ color: "#D4AF37" }}>
                      12 PM – 11:30 PM
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 3: UPCOMING EVENTS
        ═══════════════════════════════════════════════════════════ */}
        <section
          id="upcoming"
          ref={upcomingRef}
          className="section-padding relative overflow-hidden"
          style={{ backgroundColor: "#0F0F0F" }}
        >
          {/* Ambient glow blobs */}
          <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
            <div
              className="absolute -top-32 -left-40 w-[550px] h-[550px] rounded-full blur-[140px]"
              style={{ background: "rgba(212,175,55,0.06)" }}
            />
            <div
              className="absolute bottom-10 -right-48 w-[480px] h-[480px] rounded-full blur-[130px]"
              style={{ background: "rgba(212,175,55,0.04)" }}
            />
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[160px]"
              style={{ background: "rgba(15,15,15,0.5)" }}
            />
          </div>

          <div className="section-max relative z-10">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={upcomingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-center mb-14"
            >
              <span
                className="font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block"
                style={{ color: "#D4AF37" }}
              >
                Mark Your Calendar
              </span>
              <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-5">
                Upcoming Events
              </h2>
              <div
                className="w-20 h-1 mx-auto rounded-full mb-6"
                style={{
                  background:
                    "linear-gradient(90deg, #D4AF37, #f5d76e, #D4AF37)",
                }}
              />
              <p className="mt-6 max-w-2xl mx-auto font-sans-body text-base md:text-lg leading-relaxed" style={{ color: "#C8C8C8" }}>
                Discover our carefully curated lineup of upcoming events at Hotel Himalayan. Each
                event is designed to offer a unique experience — from mesmerizing live music
                performances and engaging open mic nights where local talent shines, to high-energy
                DJ weekends that transform our venue into the ultimate party destination in Dehradun.
                We update our events calendar regularly, so be sure to check back often and register
                early to secure your spot. Every event promises an evening filled with exceptional
                entertainment, delectable food and beverages, and the warm, inviting hospitality that
                BA Hospitality is renowned for. Click on any event to register via WhatsApp and let
                us know you are coming.
              </p>
            </motion.div>

            {/* Event cards grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={upcomingInView ? "visible" : "hidden"}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {eventsData.upcoming.map((event, idx) => {
                const dateInfo = formatDate(event.date);
                const CatIcon = getCategoryIcon(event.category);
                const whatsappMsg = encodeURIComponent(
                  `Hi, I'd like to register for ${event.title} on ${event.date}.`
                );
                const whatsappLink = `https://wa.me/${brandData.whatsappNumber}?text=${whatsappMsg}`;

                return (
                  <motion.div key={event.title + idx} variants={cardVariant}>
                    <div className="glass-card rounded-2xl overflow-hidden group hover:shadow-lg transition-shadow duration-500 h-full flex flex-col">
                      {/* Event image */}
                      <div className="relative h-52 md:h-60 overflow-hidden">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        {/* Gradient overlay */}
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(to top, rgba(15,15,15,0.85) 0%, rgba(15,15,15,0.2) 50%, transparent 100%)",
                          }}
                        />

                        {/* Date badge */}
                        <div
                          className="absolute top-4 left-4 rounded-xl px-3.5 py-2.5 text-center shadow-lg"
                          style={{
                            backgroundColor: "rgba(15,15,15,0.8)",
                            border: "1px solid rgba(212,175,55,0.3)",
                            backdropFilter: "blur(12px)",
                          }}
                        >
                          <div
                            className="font-sans-body text-xl font-bold leading-none"
                            style={{ color: "#D4AF37" }}
                          >
                            {dateInfo.day}
                          </div>
                          <div
                            className="font-sans-body text-[10px] font-semibold uppercase tracking-wider mt-0.5"
                            style={{ color: "#D4AF37" }}
                          >
                            {dateInfo.month}
                          </div>
                        </div>

                        {/* Category badge */}
                        <div
                          className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 shadow-md"
                          style={{
                            backgroundColor: "rgba(15,15,15,0.75)",
                            border: "1px solid rgba(212,175,55,0.25)",
                            backdropFilter: "blur(10px)",
                          }}
                        >
                          <CatIcon className="w-3.5 h-3.5" style={{ color: "#D4AF37" }} />
                          <span
                            className="font-sans-body text-xs font-medium"
                            style={{ color: "#D4AF37" }}
                          >
                            {event.category}
                          </span>
                        </div>

                        {/* Weekday label */}
                        <div className="absolute bottom-3 left-4">
                          <span className="font-sans-body text-xs" style={{ color: "rgba(148,163,184,0.8)" }}>
                            {dateInfo.weekday}
                          </span>
                        </div>
                      </div>

                      {/* Card content */}
                      <div className="p-5 md:p-6 flex flex-col flex-1">
                        <h4 className="font-serif-display text-lg md:text-xl font-bold text-text-primary mb-3 group-hover:text-gold transition-colors duration-300">
                          {event.title}
                        </h4>

                        <div className="flex flex-wrap items-center gap-4 mb-3">
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" style={{ color: "#94a3b8" }} />
                            <span className="font-sans-body text-sm" style={{ color: "#C8C8C8" }}>
                              {event.time}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" style={{ color: "#94a3b8" }} />
                            <span className="font-sans-body text-sm" style={{ color: "#C8C8C8" }}>
                              Hotel Himalayan
                            </span>
                          </div>
                        </div>

                        <p className="font-sans-body text-sm leading-relaxed flex-1" style={{ color: "#94a3b8" }}>
                          {event.description}
                        </p>

                        {/* Register button */}
                        <a
                          href={whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-sans-body text-sm font-semibold transition-all duration-300 hover:shadow-lg"
                          style={{
                            backgroundColor: "#D4AF37",
                            color: "#0F0F0F",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "#f5d76e";
                            e.currentTarget.style.transform = "translateY(-1px)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "#D4AF37";
                            e.currentTarget.style.transform = "translateY(0)";
                          }}
                        >
                          Register
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 4: EVENT TYPES
        ═══════════════════════════════════════════════════════════ */}
        <section
          ref={typesRef}
          className="section-padding relative overflow-hidden"
          style={{ backgroundColor: "#0F0F0F" }}
        >
          {/* Ambient glow blobs */}
          <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
            <div
              className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full blur-[150px]"
              style={{ background: "rgba(212,175,55,0.05)" }}
            />
            <div
              className="absolute bottom-20 left-0 w-[450px] h-[450px] rounded-full blur-[130px]"
              style={{ background: "rgba(212,175,55,0.04)" }}
            />
          </div>

          <div className="section-max relative z-10">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={typesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-center mb-14"
            >
              <span
                className="font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block"
                style={{ color: "#D4AF37" }}
              >
                What We Offer
              </span>
              <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-5">
                Event Categories
              </h2>
              <div
                className="w-20 h-1 mx-auto rounded-full mb-6"
                style={{
                  background:
                    "linear-gradient(90deg, #D4AF37, #f5d76e, #D4AF37)",
                }}
              />
              <p className="mt-6 max-w-2xl mx-auto font-sans-body text-base md:text-lg leading-relaxed" style={{ color: "#C8C8C8" }}>
                At BA Hospitality, we believe that every occasion deserves its own unique flavour. Our
                diverse range of event categories ensures that no matter what you are celebrating —
                whether it is a love for live music, the thrill of performing on stage, the energy of
                a dance floor, or the warmth of a private gathering — we have the perfect setting, the
                right ambience, and the expertise to bring your vision to life. Explore our six event
                categories below, each crafted with meticulous attention to detail and a deep
                understanding of what makes a truly memorable experience. When you find the one that
                speaks to you, reach out via WhatsApp and let us start planning an event that exceeds
                your expectations.
              </p>
            </motion.div>

            {/* Event type cards */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={typesInView ? "visible" : "hidden"}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {eventTypes.map((type) => {
                const Icon = type.icon;
                const whatsappMsg = encodeURIComponent(
                  `Hi, I'm interested in booking a ${type.title} event. Could you share more details?`
                );
                const whatsappLink = `https://wa.me/${brandData.whatsappNumber}?text=${whatsappMsg}`;

                return (
                  <motion.div key={type.title} variants={cardVariant}>
                    <div className="glass-card rounded-2xl overflow-hidden group hover:shadow-lg transition-all duration-500 h-full flex flex-col">
                      {/* Card image */}
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={type.image}
                          alt={type.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(to top, rgba(15,15,15,0.9) 0%, rgba(15,15,15,0.3) 50%, transparent 100%)",
                          }}
                        />
                        {/* Icon badge on image */}
                        <div
                          className="absolute bottom-4 left-4 w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{
                            backgroundColor: "rgba(212,175,55,0.15)",
                            border: "1px solid rgba(212,175,55,0.3)",
                            backdropFilter: "blur(10px)",
                          }}
                        >
                          <Icon className="w-6 h-6" style={{ color: "#D4AF37" }} />
                        </div>
                      </div>

                      {/* Card content */}
                      <div className="p-5 flex flex-col flex-1">
                        <h4 className="font-serif-display text-lg font-bold text-text-primary mb-2 group-hover:text-gold transition-colors duration-300">
                          {type.title}
                        </h4>
                        <p className="font-sans-body text-sm leading-relaxed flex-1 mb-4" style={{ color: "#94a3b8" }}>
                          {type.description}
                        </p>

                        <a
                          href={whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-sans-body text-sm font-semibold transition-all duration-300"
                          style={{ color: "#D4AF37" }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.gap = "12px";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.gap = "8px";
                          }}
                        >
                          Book Now
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 5: PRIVATE EVENTS CTA
        ═══════════════════════════════════════════════════════════ */}
        <section
          ref={privateRef}
          className="section-padding relative overflow-hidden"
          style={{ backgroundColor: "#0F0F0F" }}
        >
          {/* Ambient glow blobs */}
          <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[180px]"
              style={{ background: "rgba(212,175,55,0.06)" }}
            />
            <div
              className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full blur-[140px]"
              style={{ background: "rgba(212,175,55,0.04)" }}
            />
          </div>

          <div className="section-max relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={privateInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="glass-card gold-glow rounded-3xl p-8 md:p-12 lg:p-14 relative overflow-hidden"
            >
              {/* Shimmer overlay */}
              <div className="shimmer-effect absolute inset-0 rounded-3xl pointer-events-none" />

              {/* Decorative corner accents */}
              <div
                className="absolute top-0 left-0 w-32 h-32 opacity-20"
                style={{
                  background:
                    "radial-gradient(circle at top left, rgba(212,175,55,0.5), transparent 70%)",
                }}
                aria-hidden="true"
              />
              <div
                className="absolute bottom-0 right-0 w-40 h-40 opacity-15"
                style={{
                  background:
                    "radial-gradient(circle at bottom right, rgba(212,175,55,0.4), transparent 70%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10">
                {/* Icon + heading */}
                <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: "rgba(212,175,55,0.12)" }}
                      >
                        <Users className="w-6 h-6" style={{ color: "#D4AF37" }} />
                      </div>
                      <h2 className="font-serif-display text-2xl md:text-4xl font-bold text-gold-gradient">
                        Planning a Private Event?
                      </h2>
                    </div>

                    <p className="font-sans-body text-base md:text-lg leading-relaxed mb-6" style={{ color: "#C8C8C8" }}>
                      Transform your vision into reality with BA Hospitality's bespoke private event
                      services. Whether you are dreaming of an intimate birthday dinner under the
                      stars, a lavish wedding reception with hundreds of guests, a corporate gala that
                      leaves a lasting impression, or a casual get-together with your closest friends,
                      our dedicated events team is here to make it happen. We bring together years of
                      hospitality expertise, creative flair, and an unwavering commitment to
                      excellence to deliver events that are as unique as you are.
                    </p>

                    <p className="font-sans-body text-base leading-relaxed mb-6" style={{ color: "#C8C8C8" }}>
                      Our bespoke event packages include custom-designed menus crafted by our
                      expert chefs using the finest locally sourced and premium ingredients, ensuring
                      every dish is a culinary masterpiece that delights your guests. From traditional
                      Indian feasts and Himalayan specialities to international cuisines and
                      innovative fusion creations, our menus are tailored to your taste preferences,
                      dietary requirements, and the theme of your celebration. Every plate is a
                      reflection of our passion for gastronomic excellence.
                    </p>

                    <p className="font-sans-body text-base leading-relaxed mb-6" style={{ color: "#C8C8C8" }}>
                      Themed decor is another hallmark of our private events. Whether you envision a
                      rustic garden party, a glamorous black-tie affair, a vibrant festival-themed
                      celebration, or a minimalist elegant soiree, our decor partners work closely
                      with you to transform our versatile banquet spaces and outdoor areas into
                      stunning settings that perfectly capture the mood and aesthetic you desire.
                      Every floral arrangement, lighting fixture, table setting, and decorative
                      element is chosen with care to create a cohesive and visually breathtaking
                      environment.
                    </p>

                    <p className="font-sans-body text-base leading-relaxed mb-8" style={{ color: "#C8C8C8" }}>
                      To elevate your event further, we offer live entertainment options including
                      professional live bands, solo instrumentalists, DJs, dance performers, and even
                      cultural acts that add a unique touch to your celebration. Our in-house
                      technical team ensures flawless sound, lighting, and audio-visual support, so
                      every performance is experienced at its best. Combined with our signature
                      cocktails, premium beverage packages, and attentive service staff, a private
                      event at Hotel Himalayan is not just an occasion — it is an experience that
                      your guests will cherish forever.
                    </p>
                  </div>

                  {/* Contact card */}
                  <div className="lg:w-80 shrink-0">
                    <div
                      className="rounded-2xl p-6 lg:sticky lg:top-28"
                      style={{
                        backgroundColor: "rgba(212,175,55,0.06)",
                        border: "1px solid rgba(212,175,55,0.2)",
                      }}
                    >
                      <h3
                        className="font-serif-display text-xl font-bold mb-4"
                        style={{ color: "#D4AF37" }}
                      >
                        Get in Touch
                      </h3>
                      <p className="font-sans-body text-sm leading-relaxed mb-5" style={{ color: "#94a3b8" }}>
                        Share your event requirements with us and our team will get back to you
                        within 24 hours with a personalised proposal and quotation. Whether you have a
                        clear plan or just a rough idea, we are here to help you every step of the
                        way.
                      </p>
                      <a
                        href="https://wa.me/919876543210?text=Hi%2C%20I%27m%20planning%20a%20private%20event%20and%20would%20like%20to%20discuss%20details."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-sans-body text-sm font-semibold transition-all duration-300 hover:shadow-lg"
                        style={{
                          backgroundColor: "#D4AF37",
                          color: "#0F0F0F",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "#f5d76e";
                          e.currentTarget.style.transform = "translateY(-2px)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "#D4AF37";
                          e.currentTarget.style.transform = "translateY(0)";
                        }}
                      >
                        <MessageCircle className="w-4 h-4" />
                        Contact on WhatsApp
                      </a>
                      <div className="mt-5 space-y-3">
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5" style={{ color: "#D4AF37" }} />
                          <span className="font-sans-body text-xs" style={{ color: "#94a3b8" }}>
                            {brandData.phone}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5" style={{ color: "#D4AF37" }} />
                          <span className="font-sans-body text-xs" style={{ color: "#94a3b8" }}>
                            {brandData.email}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 6: EVENT GALLERY
        ═══════════════════════════════════════════════════════════ */}
        <section
          ref={galleryRef}
          className="section-padding relative overflow-hidden"
          style={{ backgroundColor: "#0F0F0F" }}
        >
          {/* Ambient glow blobs */}
          <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
            <div
              className="absolute top-0 right-1/4 w-[450px] h-[450px] rounded-full blur-[140px]"
              style={{ background: "rgba(212,175,55,0.05)" }}
            />
            <div
              className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full blur-[120px]"
              style={{ background: "rgba(212,175,55,0.04)" }}
            />
          </div>

          <div className="section-max relative z-10">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={galleryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-center mb-14"
            >
              <span
                className="font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block"
                style={{ color: "#D4AF37" }}
              >
                Moments Captured
              </span>
              <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-5">
                Event Gallery
              </h2>
              <div
                className="w-20 h-1 mx-auto rounded-full mb-6"
                style={{
                  background:
                    "linear-gradient(90deg, #D4AF37, #f5d76e, #D4AF37)",
                }}
              />
              <p className="mt-6 max-w-2xl mx-auto font-sans-body text-base md:text-lg leading-relaxed" style={{ color: "#C8C8C8" }}>
                A picture speaks a thousand words, and our event gallery tells the story of countless
                unforgettable evenings at Hotel Himalayan. From the electrifying energy of packed DJ
                nights and the intimate charm of acoustic performances to the elegance of private
                celebrations and the joy on our guests' faces, these images capture the essence of
                what makes BA Hospitality's events truly special. Browse through our collection and
                imagine yourself as part of these magical moments. Every photograph represents a night
                of exceptional entertainment, meticulous planning, and the genuine warmth that defines
                our hospitality. We invite you to be the subject of our next gallery-worthy event.
              </p>
            </motion.div>

            {/* Gallery grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={galleryInView ? "visible" : "hidden"}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {eventGalleryImages.map((img, idx) => (
                <motion.div
                  key={img.alt + idx}
                  variants={scaleIn}
                  className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-[4/3]"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 transition-all duration-300 opacity-0 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(15,15,15,0.85) 0%, rgba(15,15,15,0.2) 50%, transparent 100%)",
                    }}
                  />
                  {/* Hover content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="font-sans-body text-sm font-medium text-text-primary">
                      {img.alt}
                    </p>
                  </div>
                  {/* Top gold line */}
                  <div
                    className="absolute top-0 left-0 w-full h-0.5 transition-all duration-300"
                    style={{
                      background: "linear-gradient(90deg, transparent, #D4AF37, transparent)",
                      opacity: 0,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.opacity = "0.6";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.opacity = "0";
                    }}
                  />
                  {/* Group hover - top line */}
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-gold/0 group-hover:bg-gold/60 transition-all duration-300" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 7: BOOKING CTA
        ═══════════════════════════════════════════════════════════ */}
        <section
          ref={bookingRef}
          className="section-padding relative overflow-hidden"
          style={{ backgroundColor: "#0F0F0F" }}
        >
          {/* Ambient glow blobs */}
          <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[200px]"
              style={{ background: "rgba(212,175,55,0.07)" }}
            />
          </div>

          <div className="section-max relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={bookingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="glass-card gold-glow rounded-3xl p-8 md:p-12 lg:p-16 text-center relative overflow-hidden"
            >
              {/* Shimmer overlay */}
              <div className="shimmer-effect absolute inset-0 rounded-3xl pointer-events-none" />

              {/* Decorative elements */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 opacity-10"
                style={{
                  background:
                    "radial-gradient(circle, rgba(212,175,55,0.6), transparent 70%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 max-w-3xl mx-auto">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: "rgba(212,175,55,0.12)" }}
                >
                  <MessageCircle className="w-8 h-8" style={{ color: "#D4AF37" }} />
                </div>

                <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-6">
                  Book Your Private Event
                </h2>
                <div
                  className="w-20 h-1 mx-auto rounded-full mb-8"
                  style={{
                    background:
                      "linear-gradient(90deg, #D4AF37, #f5d76e, #D4AF37)",
                  }}
                />
                <p className="font-sans-body text-base md:text-lg leading-relaxed mb-6" style={{ color: "#C8C8C8" }}>
                  Ready to host an event that your guests will remember for a lifetime? Booking your
                  private event at BA Hospitality is as easy as sending a message. Our dedicated
                  events coordination team is available on WhatsApp to discuss your requirements,
                  answer your questions, and guide you through every step of the planning process.
                  From selecting the perfect venue space and curating a custom menu to arranging
                  entertainment and finalizing decor, we handle everything so you can focus on
                  enjoying your celebration.
                </p>
                <p className="font-sans-body text-base md:text-lg leading-relaxed mb-8" style={{ color: "#C8C8C8" }}>
                  Whether you are planning weeks in advance or need a last-minute arrangement, our
                  team's flexibility and expertise ensure that every detail is handled with care and
                  precision. We offer competitive pricing, transparent packages with no hidden costs,
                  and the assurance of BA Hospitality's signature quality in every aspect of your
                  event. Join the growing list of satisfied guests who have trusted us with their most
                  important celebrations. Tap the button below, send us a message, and let us start
                  creating something extraordinary together. Your perfect event is just one WhatsApp
                  message away.
                </p>

                <a
                  href="https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20book%20a%20private%20event.%20Please%20share%20available%20packages%20and%20details."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl px-10 py-4 font-sans-body text-base font-semibold transition-all duration-300 hover:shadow-lg"
                  style={{
                    backgroundColor: "#D4AF37",
                    color: "#0F0F0F",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f5d76e";
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 10px 30px rgba(212,175,55,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#D4AF37";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <MessageCircle className="w-5 h-5" />
                  Book via WhatsApp
                  <ArrowRight className="w-5 h-5" />
                </a>

                <p className="mt-6 font-sans-body text-xs" style={{ color: "#94a3b8" }}>
                  We typically respond within 1-2 hours during business hours
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}