"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Calendar,
  Clock,
  Music,
  Mic,
  PartyPopper,
  Users,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { eventsData, brandData } from "@/data/site-data";

/* ─── helpers ─── */
function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return {
    day: d.getDate().toString().padStart(2, "0"),
    month: d.toLocaleString("en-US", { month: "short" }).toUpperCase(),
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

export default function EventsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const todayEvent = eventsData.todaysEvents?.[0] ?? null;

  return (
    <section
      id="events"
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: "#0F0F0F" }}
    >
      {/* ─── Ambient glow blobs ─── */}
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
        {/* ─── Section Header ─── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span
            className="font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block"
            style={{ color: "#D4AF37" }}
          >
            Events &amp; Entertainment
          </span>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-5">
            Unforgettable Evenings
          </h2>
          <div
            className="w-20 h-1 mx-auto rounded-full"
            style={{ background: "linear-gradient(90deg, #D4AF37, #f5d76e, #D4AF37)" }}
          />
          <p className="mt-6 max-w-2xl mx-auto text-text-secondary font-sans-body text-base md:text-lg leading-relaxed">
            From soulful live music performances and vibrant open mic nights to high-energy DJ
            Saturdays and intimate acoustic evenings, BA Hospitality transforms every night into an
            experience worth remembering. Whether you are celebrating a special occasion with loved
            ones, unwinding after a long week, or simply looking for a place that pulses with great
            energy and even better company — our curated events calendar has something for everyone.
            Each evening is thoughtfully designed to blend world-class entertainment with the warm,
            welcoming spirit that defines us, ensuring that long after the last note fades, the
            memories linger on.
          </p>
        </motion.div>

        {/* ─── Today's Events Banner ─── */}
        {todayEvent && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass-card gold-glow rounded-2xl p-5 md:p-6 mb-14 relative overflow-hidden"
          >
            {/* Shimmer overlay */}
            <div className="shimmer-effect absolute inset-0 rounded-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Pulsing live dot */}
              <div className="flex items-center gap-3 shrink-0">
                <span className="relative flex h-3 w-3">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ backgroundColor: "#D4AF37" }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-3 w-3"
                    style={{ backgroundColor: "#D4AF37" }}
                  />
                </span>
                <span
                  className="font-sans-body text-xs font-semibold uppercase tracking-[0.2em]"
                  style={{ color: "#D4AF37" }}
                >
                  Live Today
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="font-serif-display text-lg md:text-xl font-bold text-text-primary truncate">
                  {todayEvent.title}
                </h4>
                <p className="text-text-muted font-sans-body text-sm mt-1">
                  {todayEvent.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Clock className="w-4 h-4 text-text-muted" />
                <span className="font-sans-body text-sm text-text-secondary whitespace-nowrap">
                  {todayEvent.time}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {!todayEvent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-xl p-4 mb-14 text-center"
          >
            <p className="font-sans-body text-sm text-text-muted">
              No events scheduled for today. Check our upcoming events below or follow us on social
              media for the latest updates.
            </p>
          </motion.div>
        )}

        {/* ─── Upcoming Events ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-8">
            <Calendar className="w-5 h-5" style={{ color: "#D4AF37" }} />
            <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-text-primary">
              Upcoming Events
            </h3>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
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
                    <div className="relative h-52 md:h-56 overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      {/* Gradient overlay on image */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to top, rgba(15,15,15,0.85) 0%, rgba(15,15,15,0.2) 50%, transparent 100%)",
                        }}
                      />

                      {/* Date badge */}
                      <div
                        className="absolute top-4 left-4 rounded-xl px-3 py-2 text-center shadow-lg"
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

                      {/* Weekday at bottom-left of image */}
                      <div className="absolute bottom-3 left-4">
                        <span className="font-sans-body text-xs text-text-muted/80">
                          {dateInfo.weekday}
                        </span>
                      </div>
                    </div>

                    {/* Card content */}
                    <div className="p-5 flex flex-col flex-1">
                      <h4 className="font-serif-display text-lg md:text-xl font-bold text-text-primary mb-2 group-hover:text-gold transition-colors duration-300">
                        {event.title}
                      </h4>

                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-text-muted" />
                          <span className="font-sans-body text-sm text-text-secondary">
                            {event.time}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-text-muted" />
                          <span className="font-sans-body text-sm text-text-secondary">
                            Hotel Himalayan
                          </span>
                        </div>
                      </div>

                      <p className="font-sans-body text-sm text-text-muted leading-relaxed flex-1">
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
        </motion.div>

        {/* ─── Event Categories ─── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.35 }}
          className="mb-14"
        >
          <h3 className="font-sans-body text-xs font-semibold uppercase tracking-[0.25em] text-text-muted mb-5">
            Browse by Category
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-thin" style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(212,175,55,0.3) transparent" }}>
            {eventsData.categories.map((cat) => {
              const CatIcon = getCategoryIcon(cat);
              return (
                <div
                  key={cat}
                  className="flex items-center gap-2 rounded-full px-5 py-2.5 shrink-0 cursor-default transition-all duration-300 hover:scale-105"
                  style={{
                    backgroundColor: "rgba(212,175,55,0.08)",
                    border: "1px solid rgba(212,175,55,0.2)",
                  }}
                >
                  <CatIcon className="w-4 h-4" style={{ color: "#D4AF37" }} />
                  <span
                    className="font-sans-body text-sm font-medium whitespace-nowrap"
                    style={{ color: "#D4AF37" }}
                  >
                    {cat}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ─── Private Events CTA ─── */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="glass-card gold-glow rounded-2xl p-8 md:p-10 relative overflow-hidden"
        >
          {/* Decorative corner accents */}
          <div
            className="absolute top-0 left-0 w-24 h-24 opacity-20"
            style={{
              background: "radial-gradient(circle at top left, rgba(212,175,55,0.4), transparent 70%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 right-0 w-32 h-32 opacity-15"
            style={{
              background: "radial-gradient(circle at bottom right, rgba(212,175,55,0.35), transparent 70%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "rgba(212,175,55,0.12)" }}
                >
                  <Users className="w-5 h-5" style={{ color: "#D4AF37" }} />
                </div>
                <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-gold-gradient">
                  Planning a Private Event?
                </h3>
              </div>
              <p className="font-sans-body text-base text-text-secondary leading-relaxed max-w-2xl">
                Whether it is an intimate birthday celebration, a grand wedding reception, a corporate
                team-building event, or a festive gathering with friends and family, BA Hospitality
                offers bespoke event experiences tailored to your vision. Our dedicated events team
                works closely with you to curate every detail — from custom menus and themed decor to
                live entertainment and personalised service — ensuring your occasion is nothing short
                of extraordinary. Let us transform your ideas into an event that your guests will talk
                about for years to come. Get in touch today and let the celebrations begin.
              </p>
            </div>

            <button
              onClick={() => {
                const contactEl = document.getElementById("contact");
                if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
              }}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl px-7 py-3 font-sans-body text-sm font-semibold transition-all duration-300 hover:shadow-lg"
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
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}