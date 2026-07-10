"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Send, ShieldCheck, Sparkles } from "lucide-react";

const containerVariant = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const childVariant = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const glowVariant = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

export default function NewsletterSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          variants={glowVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-gold/8 blur-[100px]"
        />
        <motion.div
          variants={glowVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.3 }}
          className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-amber-500/5 blur-[80px]"
        />
      </div>

      <div className="section-max relative z-10 flex justify-center">
        <motion.div
          variants={containerVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="glass-card gold-glow rounded-3xl p-8 md:p-12 lg:p-16 max-w-2xl w-full text-center relative overflow-hidden"
        >
          {/* Decorative sparkles */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-6 right-6 w-16 h-16 opacity-10"
          >
            <Sparkles className="w-full h-full text-gold" />
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-6 left-6 w-12 h-12 opacity-[0.06]"
          >
            <Sparkles className="w-full h-full text-gold" />
          </motion.div>

          {/* Top gold line */}
          <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

          {/* Icon */}
          <motion.div
            variants={childVariant}
            className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center"
          >
            <Mail className="w-7 h-7 text-gold" />
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={childVariant}
            className="font-serif-display text-3xl md:text-4xl font-bold text-gold-gradient mb-4"
          >
            Stay Connected
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={childVariant}
            className="text-text-muted font-sans-body text-sm md:text-base leading-relaxed mb-8 max-w-lg mx-auto"
          >
            Subscribe to our newsletter and be the first to know about special offers, exclusive events, new menu additions, and everything happening at BA Hospitality.
          </motion.p>

          {/* Email Form */}
          <motion.div
            variants={childVariant}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-bg/60 border border-gold/15 text-text-primary font-sans-body text-sm placeholder:text-text-muted/50 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 4px 25px rgba(212, 175, 55, 0.3)" }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shrink-0"
            >
              Subscribe
              <Send className="w-4 h-4" />
            </motion.button>
          </motion.div>

          {/* Privacy Note */}
          <motion.div
            variants={childVariant}
            className="flex items-center justify-center gap-1.5 text-text-muted/60"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="text-xs font-sans-body">
              We respect your privacy. Unsubscribe anytime.
            </span>
          </motion.div>

          {/* Bottom gold line */}
          <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}