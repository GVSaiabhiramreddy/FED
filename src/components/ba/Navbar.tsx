"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/site-data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionRefs = useRef<Map<string, IntersectionObserverEntry>>(new Map());

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          sectionRefs.current.set(entry.target.id, entry);
        });
        const visible = Array.from(sectionRefs.current.entries()).filter(
          ([, e]) => e.isIntersecting
        );
        if (visible.length > 0) {
          const top = visible.reduce((a, b) =>
            a[1].boundingClientRect.top < b[1].boundingClientRect.top ? a : b
          );
          setActiveSection(top[0]);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    navLinks.forEach((link) => {
      const id = link.href.replace("#", "");
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const openBooking = () => {
    window.dispatchEvent(new Event("open-booking-modal"));
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-effect border-b border-dark-border shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="section-max flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="flex items-center gap-3 group"
          >
            <img
              src="/images/ba-logo.svg"
              alt="BA Hospitality"
              className="h-10 w-10 transition-transform duration-300 group-hover:scale-110"
            />
            <span className="text-xl font-serif-display tracking-wide">
              <span className="text-gold-gradient font-bold">BA</span>{" "}
              <span className="text-text-secondary">Hospitality</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="relative py-2 text-sm font-sans-body font-medium uppercase tracking-widest transition-colors duration-300"
                >
                  <span
                    className={
                      isActive ? "text-gold" : "text-text-secondary hover:text-text-primary"
                    }
                  >
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* CTA Button */}
          <button
            onClick={openBooking}
            className="hidden lg:block px-6 py-2.5 rounded-full bg-gold-gradient text-dark-bg text-sm font-semibold font-sans-body uppercase tracking-wider hover:shadow-lg hover:shadow-gold/20 transition-all duration-300 hover:scale-105"
          >
            Book a Table
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-text-primary p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-dark-bg/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                  className={`text-2xl font-sans-body font-medium uppercase tracking-widest transition-colors ${
                    isActive ? "text-gold" : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {link.label}
                </motion.a>
              );
            })}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: navLinks.length * 0.07, duration: 0.3 }}
              onClick={() => {
                setMobileOpen(false);
                openBooking();
              }}
              className="mt-4 px-8 py-3 rounded-full bg-gold-gradient text-dark-bg text-lg font-semibold font-sans-body uppercase tracking-wider"
            >
              Book a Table
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}