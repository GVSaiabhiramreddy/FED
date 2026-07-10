"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Navigation, CheckCircle, AlertCircle } from "lucide-react";
import { brandData } from "@/data/site-data";
import Card3D from "./Card3D";

const HOTEL_LAT = 30.192;
const HOTEL_LNG = 77.684;

const contactCards = [
  { icon: Phone, label: "Phone", value: brandData.phone, color: "#22c55e", href: `tel:${brandData.phone}` },
  { icon: Mail, label: "Email", value: brandData.email, color: "#3b82f6", href: `mailto:${brandData.email}` },
  { icon: MapPin, label: "Address", value: "Hotel Himalayan, Jolly Grant", color: "#ef4444", href: brandData.mapDirectionsUrl, target: "_blank" as const },
  { icon: Clock, label: "Hours", value: `Restaurant: ${brandData.businessHours.restaurant}`, color: "#f59e0b", href: "#" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30, rotateX: 10, z: -50 },
  visible: (delay: number) => ({
    opacity: 1, y: 0, rotateX: 0, z: 0,
    transition: { duration: 0.6, delay },
  }),
};

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [directionsState, setDirectionsState] = useState<"idle" | "locating" | "opening" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello BA Hospitality!%0A%0A*Name:* ${form.name}%0A*Phone:* ${form.phone}%0A%0A${form.message}`;
    window.open(`https://wa.me/${brandData.whatsappNumber}?text=${text}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", phone: "", message: "" });
  };

  const getDirections = useCallback(() => {
    if (!navigator.geolocation) {
      setDirectionsState("error");
      setErrorMsg("Geolocation is not supported by your browser.");
      setTimeout(() => setDirectionsState("idle"), 3500);
      return;
    }

    setDirectionsState("locating");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setDirectionsState("opening");
        // Open Google Maps directions from user location to hotel
        const url = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${HOTEL_LAT},${HOTEL_LNG}&destination_place_id=Hotel+Himalayan+Jolly+Grant+Dehradun&travelmode=driving`;
        window.open(url, "_blank");
        setTimeout(() => setDirectionsState("idle"), 2000);
      },
      (error) => {
        setDirectionsState("error");
        let msg = "Unable to get your location.";
        if (error.code === error.PERMISSION_DENIED) {
          msg = "Location permission denied. Please enable location access.";
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = "Location unavailable. Please try again.";
        } else if (error.code === error.TIMEOUT) {
          msg = "Location request timed out. Please try again.";
        }
        setErrorMsg(msg);
        // Fallback: open Google Maps without origin (user can type their location)
        setTimeout(() => {
          const fallbackUrl = `https://www.google.com/maps/dir/?api=1&destination=${HOTEL_LAT},${HOTEL_LNG}&destination_place_id=Hotel+Himalayan+Jolly+Grant+Dehradun&travelmode=driving`;
          window.open(fallbackUrl, "_blank");
          setDirectionsState("idle");
        }, 2500);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }, []);

  const directionsBtnColors = {
    idle: { bg: "linear-gradient(135deg, #D4AF37, #fde68a, #D4AF37)", text: "#0a192f", icon: "#0a192f" },
    locating: { bg: "linear-gradient(135deg, #3b82f6, #60a5fa, #3b82f6)", text: "#ffffff", icon: "#ffffff" },
    opening: { bg: "linear-gradient(135deg, #22c55e, #4ade80, #22c55e)", text: "#ffffff", icon: "#ffffff" },
    error: { bg: "linear-gradient(135deg, #ef4444, #f87171, #ef4444)", text: "#ffffff", icon: "#ffffff" },
  };

  return (
    <section id="contact" ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full bg-green-600/5 blur-[120px]" />
        <div className="absolute bottom-20 left-0 w-[350px] h-[350px] rounded-full bg-blue-600/5 blur-[100px]" />
      </div>

      <div className="section-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block">
            Get in Touch
          </span>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-4">
            Contact Us
          </h2>
          <div className="w-20 h-1 bg-gold-gradient mx-auto rounded-full" />
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {contactCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.a
                key={card.label}
                href={card.href}
                target={"target" in card ? (card.target as string) : undefined}
                rel={"target" in card ? "noopener noreferrer" : undefined}
                custom={i * 0.08}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="block"
              >
                <Card3D className="glass-card rounded-xl p-5 text-center h-full" glowColor={`${card.color}15`}>
                  <div
                    className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                    style={{ backgroundColor: `${card.color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: card.color }} />
                  </div>
                  <h4 className="font-sans-body font-semibold text-text-primary text-sm mb-1">
                    {card.label}
                  </h4>
                  <p className="text-text-muted font-sans-body text-xs leading-relaxed">
                    {card.value}
                  </p>
                </Card3D>
              </motion.a>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Card3D className="glass-card rounded-2xl p-6 md:p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <MessageCircle className="w-5 h-5 text-green-400" />
                <h3 className="font-serif-display text-xl font-bold text-text-primary">Send a Message</h3>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-text-secondary font-sans-body text-sm mb-1.5">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-text-muted"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-text-secondary font-sans-body text-sm mb-1.5">Phone</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-text-muted"
                    placeholder="Your phone number"
                  />
                </div>
                <div>
                  <label className="block text-text-secondary font-sans-body text-sm mb-1.5">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors resize-none placeholder:text-text-muted"
                    placeholder="Your message"
                  />
                </div>
                <motion.button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold uppercase tracking-wider text-sm shimmer-effect"
                  whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(212,175,55,0.2)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  {submitted ? "Sent! ✓" : "Send via WhatsApp"}
                </motion.button>
              </form>
            </Card3D>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Card3D className="glass-card rounded-2xl overflow-hidden h-full">
              <div className="h-full min-h-[400px] relative">
                <iframe
                  src={brandData.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 400, filter: "invert(90%) hue-rotate(180deg) saturate(0.8) brightness(0.9)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Hotel Himalayan Location"
                  className="rounded-2xl"
                />
              </div>
            </Card3D>
          </motion.div>
        </div>

        {/* ===== GET DIRECTIONS BUTTON ===== */}
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mb-10"
        >
          <motion.button
            onClick={getDirections}
            disabled={directionsState === "locating" || directionsState === "opening"}
            className="relative inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-sans-body font-extrabold uppercase tracking-[0.12em] text-[15px] overflow-hidden group cursor-pointer disabled:cursor-wait"
            style={{
              background: directionsBtnColors[directionsState].bg,
              color: directionsBtnColors[directionsState].text,
              boxShadow: directionsState === "idle"
                ? "0 10px 40px rgba(212,175,55,0.35), 0 0 0 1px rgba(212,175,55,0.2)"
                : directionsState === "locating"
                  ? "0 10px 40px rgba(59,130,246,0.35), 0 0 0 1px rgba(59,130,246,0.3)"
                  : directionsState === "opening"
                    ? "0 10px 40px rgba(34,197,94,0.35), 0 0 0 1px rgba(34,197,94,0.3)"
                    : "0 10px 40px rgba(239,68,68,0.35), 0 0 0 1px rgba(239,68,68,0.3)",
            }}
            whileHover={directionsState === "idle" ? { scale: 1.04, boxShadow: "0 14px 50px rgba(212,175,55,0.45), 0 0 0 1px rgba(212,175,55,0.35)" } : {}}
            whileTap={directionsState === "idle" ? { scale: 0.97 } : {}}
          >
            {/* Shimmer overlay */}
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: "linear-gradient(120deg, transparent 25%, rgba(255,255,255,0.3) 45%, rgba(255,255,255,0.45) 55%, transparent 75%)" }} />
            {/* Animated icon */}
            <motion.span
              className="relative z-10"
              animate={directionsState === "locating" ? { rotate: [0, 360] } : directionsState === "idle" ? { x: [0, 3, 0] } : {}}
              transition={directionsState === "locating" ? { duration: 1, repeat: Infinity, ease: "linear" } : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {directionsState === "opening" ? (
                <CheckCircle size={20} />
              ) : directionsState === "error" ? (
                <AlertCircle size={20} />
              ) : (
                <Navigation size={20} />
              )}
            </motion.span>
            <span className="relative z-10">
              {directionsState === "idle" && "Get Directions"}
              {directionsState === "locating" && "Detecting Your Location..."}
              {directionsState === "opening" && "Opening Maps!"}
              {directionsState === "error" && errorMsg.slice(0, 35) + "..."}
            </span>
          </motion.button>
          <p className="text-text-muted font-sans-body text-xs mt-3 opacity-70">
            Uses your location to show route to Hotel Himalayan, Jolly Grant
          </p>
        </motion.div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <a
            href={`https://wa.me/${brandData.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#25D366] text-white font-sans-body font-semibold text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-green-500/20 transition-all hover:scale-105"
          >
            <Send className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}