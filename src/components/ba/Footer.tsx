"use client";

import { useState, useEffect, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Instagram, ArrowRight, MapPin, Phone, Mail, ChevronRight, Heart } from "lucide-react";
import { brandData, navLinks } from "@/data/site-data";

function FooterYear() {
  const [year, setYear] = useState("");
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    setYear(new Date().getFullYear().toString());
  }, []);
  if (!mounted) return <span suppressHydrationWarning>{"\u00A0"}</span>;
  return <span suppressHydrationWarning>{year}</span>;
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-dark-surface border-t border-dark-border relative overflow-hidden">
      {/* Ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 40% at 20% 0%, rgba(212,175,55,0.03) 0%, transparent 60%)",
        }}
      />

      <div className="section-max section-padding pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-5">
              <motion.img
                src="/images/ba-logo.svg"
                alt="BA Hospitality Logo"
                className="h-12 w-12 object-contain drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]"
                whileHover={{ rotate: 360, transition: { duration: 0.8 } }}
              />
              <div className="flex flex-col leading-none">
                <span className="font-serif-display text-lg">
                  <span className="text-gold">BA</span>
                  <span className="text-white"> Hospitality</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-text-muted mt-1">
                  Elevating Experiences
                </span>
              </div>
            </div>
            <p className="text-text-muted text-sm leading-relaxed mb-5">
              {brandData.description.slice(0, 150)}...
            </p>
            <div className="flex items-center gap-3">
              {[
                { href: brandData.socialLinks.instagram, icon: <Instagram className="w-4 h-4" />, label: "Instagram", color: "#E4405F" },
                { href: brandData.socialLinks.facebook, icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                ), label: "Facebook", color: "#1877F2" },
                { href: brandData.socialLinks.whatsapp, icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                ), label: "WhatsApp", color: "#25D366" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-9 h-9 rounded-full border border-dark-border flex items-center justify-center text-text-muted hover:text-white transition-all duration-300"
                  aria-label={social.label}
                  style={{ "--hover-color": social.color } as React.CSSProperties}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-serif-display text-white text-sm uppercase tracking-wider mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <motion.button
                    onClick={() => scrollToSection(link.href)}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-2 text-text-muted text-sm hover:text-gold transition-colors duration-300 group cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3 text-gold/50 group-hover:text-gold transition-colors" />
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-serif-display text-white text-sm uppercase tracking-wider mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span className="text-text-muted text-sm leading-relaxed">{brandData.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span className="text-text-muted text-sm">{brandData.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span className="text-text-muted text-sm">{brandData.email}</span>
              </li>
            </ul>
            <div className="mt-5 pt-5 border-t border-dark-border">
              <p className="text-text-muted text-xs mb-1">Business Hours</p>
              <p className="text-text-secondary text-sm">Restaurant: {brandData.businessHours.restaurant}</p>
              <p className="text-text-secondary text-sm">Bar: {brandData.businessHours.bar}</p>
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-serif-display text-white text-sm uppercase tracking-wider mb-5">
              Newsletter
            </h4>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              Subscribe for exclusive offers, event updates, and hospitality insights.
            </p>
            <form onSubmit={handleNewsletter} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-xl text-white placeholder-text-muted text-sm focus:outline-none focus:border-gold/50 transition-all"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 bg-gold-gradient rounded-lg flex items-center justify-center cursor-pointer"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-4 h-4 text-dark-bg" />
                </motion.button>
              </div>
              {subscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-gold text-xs"
                >
                  Thank you for subscribing!
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-border">
        <div className="section-max px-4 md:px-8 lg:px-16 py-5 flex flex-col md:flex-row items-center justify-between gap-3 relative z-10">
          <p className="text-text-muted text-xs text-center md:text-left">
            &copy; <FooterYear /> BA Hospitality. All rights reserved.
          </p>
          <p className="text-text-muted text-xs flex items-center gap-1">
            Crafted with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> by{" "}
            <span className="text-gold font-serif-display">BA Hospitality</span>
          </p>
        </div>
      </div>
    </footer>
  );
}