"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, ArrowUpRight } from "lucide-react";
import { brandData } from "@/data/site-data";
import Card3D from "./Card3D";

const contactCards = [
  {
    icon: Phone,
    title: "Phone",
    value: brandData.phone,
    href: `tel:${brandData.phone.replace(/\s/g, "")}`,
    color: "rgba(34,197,94,0.15)",
    iconColor: "#22C55E",
  },
  {
    icon: Mail,
    title: "Email",
    value: brandData.email,
    href: `mailto:${brandData.email}`,
    color: "rgba(59,130,246,0.15)",
    iconColor: "#3B82F6",
  },
  {
    icon: MapPin,
    title: "Address",
    value: brandData.address,
    href: brandData.mapEmbedUrl,
    color: "rgba(239,68,68,0.15)",
    iconColor: "#EF4444",
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: [
      `Restaurant: ${brandData.businessHours.restaurant}`,
      `Bar: ${brandData.businessHours.bar}`,
      `Hotel: ${brandData.businessHours.hotel}`,
    ],
    href: "",
    color: "rgba(245,158,11,0.15)",
    iconColor: "#F59E0B",
  },
];

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Name: ${name}%0APhone: ${phone}%0AMessage: ${message}`;
    window.open(`https://wa.me/${brandData.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <section ref={sectionRef} id="contact" className="section-padding section-max relative overflow-hidden">
      {/* Ambient background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          y: bgY,
          background: "radial-gradient(ellipse 70% 60% at 20% 30%, rgba(212,175,55,0.04) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 80% 70%, rgba(59,130,246,0.03) 0%, transparent 60%)",
        }}
      />

      {/* Header — 3D reveal */}
      <motion.div
        initial={{ opacity: 0, y: 50, rotateX: 15 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d", perspective: "800px" }}
        className="text-center mb-14 relative z-10"
      >
        <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
          Get In Touch
        </span>
        <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-white mt-3">
          Contact <span className="text-gold-gradient">Us</span>
        </h2>
        <p className="text-text-muted max-w-md mx-auto mt-4 text-sm md:text-base">
          We&apos;d love to hear from you. Reach out for reservations, inquiries, or just to say hello.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 relative z-10">
        {/* Left: Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, x: -40, rotateY: 8 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          className="space-y-4"
        >
          {contactCards.map((item, idx) => {
            const Icon = item.icon;
            const values = Array.isArray(item.value) ? item.value : [item.value];
            const Wrapper = item.href ? "a" : "div";

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -30, z: -40 }}
                whileInView={{ opacity: 1, x: 0, z: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Wrapper
                  {...(item.href ? { href: item.href, target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-start gap-4 p-4 rounded-xl border border-transparent hover:border-dark-border transition-all duration-300 hover:bg-dark-surface/50"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <motion.div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: item.color }}
                    whileHover={{
                      scale: 1.1,
                      rotate: 5,
                      boxShadow: `0 0 20px ${item.color}`,
                      transition: { duration: 0.3 },
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: item.iconColor }} />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm">{item.title}</p>
                    {values.map((v, i) => (
                      <p key={i} className="text-text-secondary text-sm mt-0.5">
                        {v}
                      </p>
                    ))}
                  </div>
                  {item.href && (
                    <ArrowUpRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity duration-300 shrink-0 mt-1" />
                  )}
                </Wrapper>
              </motion.div>
            );
          })}

          {/* WhatsApp Button with 3D hover */}
          <motion.a
            href={`https://wa.me/${brandData.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.03,
              rotateX: -2,
              rotateY: 3,
              boxShadow: "0 8px 30px rgba(37,211,102,0.25)",
              transition: { duration: 0.3 },
            }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium px-6 py-3.5 rounded-xl transition-colors duration-300 mt-4"
            style={{ transformStyle: "preserve-3d", perspective: "600px" }}
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </motion.a>
        </motion.div>

        {/* Right: Form + Map */}
        <motion.div
          initial={{ opacity: 0, x: 40, rotateY: -8 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          className="space-y-6"
        >
          {/* Contact Form with 3D Card */}
          <Card3D className="glass-card p-6 md:p-8" glowColor="rgba(212,175,55,0.08)">
            <h3 className="font-serif-display text-xl text-white mb-5">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-text-secondary text-sm mb-2">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white text-sm placeholder-text-muted focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-text-secondary text-sm mb-2">
                  Phone
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your phone number"
                  className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white text-sm placeholder-text-muted focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-text-secondary text-sm mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white text-sm placeholder-text-muted focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 0 25px rgba(212,175,55,0.3)",
                  rotateX: -1,
                }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gold hover:bg-gold-light text-dark-bg font-semibold py-3.5 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
                style={{ transformStyle: "preserve-3d" }}
              >
                <Send className="w-4 h-4" />
                Send Message
              </motion.button>
            </form>
          </Card3D>

          {/* Google Maps with 3D frame */}
          <motion.div
            className="rounded-2xl overflow-hidden border border-dark-border"
            style={{ perspective: "1000px" }}
            whileHover={{
              rotateX: -1,
              rotateY: 1,
              boxShadow: "0 0 30px rgba(212,175,55,0.1), 0 20px 40px rgba(0,0,0,0.3)",
              transition: { duration: 0.4 },
            }}
          >
            <div className="w-full h-64 relative">
              <iframe
                src={brandData.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BA Hospitality Location"
                className="w-full h-full"
              />
              {/* Gold corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold/40 rounded-tl-2xl pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold/40 rounded-br-2xl pointer-events-none" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}