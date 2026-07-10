"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Instagram, Facebook, Send, MapPin, Phone, Mail } from "lucide-react";
import { brandData, navLinks } from "@/data/site-data";

const socialLinks = [
  { icon: Instagram, href: brandData.socialLinks.instagram, color: "#ec4899", label: "Instagram" },
  { icon: Facebook, href: brandData.socialLinks.facebook, color: "#3b82f6", label: "Facebook" },
  { icon: Send, href: brandData.socialLinks.whatsapp, color: "#25D366", label: "WhatsApp" },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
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
    <footer ref={ref} className="relative border-t border-dark-border bg-dark-surface/50">
      <div className="section-max px-4 md:px-8 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <img src="/images/ba-logo.svg" alt="BA Hospitality" className="h-10 w-10" />
              <span className="text-lg font-serif-display">
                <span className="text-gold-gradient font-bold">BA</span>{" "}
                <span className="text-text-secondary">Hospitality</span>
              </span>
            </div>
            <p className="text-text-muted font-sans-body text-sm leading-relaxed mb-6">
              {brandData.tagline}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-lg glass-card flex items-center justify-center transition-all hover:scale-110"
                    style={{ color: s.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-sans-body font-semibold text-text-primary text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-text-muted font-sans-body text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-sans-body font-semibold text-text-primary text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                <span className="text-text-muted font-sans-body text-sm">{brandData.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span className="text-text-muted font-sans-body text-sm">{brandData.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                <span className="text-text-muted font-sans-body text-sm">{brandData.address}</span>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-sans-body font-semibold text-text-primary text-sm uppercase tracking-wider mb-4">
              Newsletter
            </h4>
            <p className="text-text-muted font-sans-body text-sm mb-4">
              Stay updated with our latest offers and events.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-dark-bg border border-dark-border rounded-lg px-3 py-2.5 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-text-muted"
              />
              <motion.button
                type="submit"
                className="px-4 py-2.5 rounded-lg bg-gold-gradient text-dark-bg font-sans-body font-bold text-sm hover:shadow-lg hover:shadow-gold/20 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {subscribed ? "✓" : "→"}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-8 border-t border-dark-border text-center"
        >
          <p className="text-text-muted font-sans-body text-xs">
            © {new Date().getFullYear()} BA Hospitality. All rights reserved. Crafted with excellence.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}