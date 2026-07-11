"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Instagram, Facebook, Send, MapPin, Phone, Mail, ArrowUp } from "lucide-react";
import { brandData, navLinks } from "@/data/site-data";

const socialLinks = [
  { icon: Instagram, href: brandData.socialLinks.instagram, color: "#ec4899", label: "Instagram" },
  { icon: Facebook, href: brandData.socialLinks.facebook, color: "#3b82f6", label: "Facebook" },
  { icon: Send, href: brandData.socialLinks.whatsapp, color: "#25D366", label: "WhatsApp" },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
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
                  <Link
                    href={link.href}
                    className="text-text-muted font-sans-body text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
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
                <a href={`tel:${brandData.phone.replace(/\s/g, "")}`} className="text-text-muted font-sans-body text-sm hover:text-gold transition-colors">
                  {brandData.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <a href={`mailto:${brandData.email}`} className="text-text-muted font-sans-body text-sm hover:text-gold transition-colors">
                  {brandData.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                <span className="text-text-muted font-sans-body text-sm">{brandData.address}</span>
              </li>
            </ul>
          </motion.div>

          {/* Business Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-sans-body font-semibold text-text-primary text-sm uppercase tracking-wider mb-4">
              Business Hours
            </h4>
            <ul className="space-y-3">
              <li className="flex justify-between text-sm">
                <span className="text-text-muted font-sans-body">Restaurant</span>
                <span className="text-text-secondary font-sans-body">{brandData.businessHours.restaurant}</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-text-muted font-sans-body">Bar</span>
                <span className="text-text-secondary font-sans-body">{brandData.businessHours.bar}</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-text-muted font-sans-body">Hotel</span>
                <span className="text-text-secondary font-sans-body">{brandData.businessHours.hotel}</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-8 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-text-muted font-sans-body text-xs">
            &copy; {new Date().getFullYear()} BA Hospitality. All rights reserved. Crafted with excellence.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-text-muted hover:text-gold transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </footer>
  );
}