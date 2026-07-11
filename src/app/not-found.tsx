"use client";

import { motion } from "framer-motion";
import { Home, ArrowRight, Search } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-bg">
      {/* Background ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 65%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(59,130,246,0.04) 0%, transparent 65%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-lg mx-auto">
        {/* 404 Number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          className="mb-6"
        >
          <h1
            className="font-serif-display text-[8rem] sm:text-[10rem] md:text-[12rem] font-bold leading-none"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #f5d77a 40%, #D4AF37 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 40px rgba(212,175,55,0.2))",
            }}
          >
            404
          </h1>
        </motion.div>

        {/* Divider line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
          className="w-20 h-px mx-auto mb-6"
          style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
        />

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <h2 className="font-sans-body text-xl sm:text-2xl font-semibold text-text-primary mb-3">
            Page Not Found
          </h2>
          <p className="font-sans-body text-sm sm:text-base text-text-muted leading-relaxed mb-10 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let&apos;s get you back to where you belong.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 8px 30px rgba(212,175,55,0.25)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold uppercase tracking-[0.12em] text-sm flex items-center gap-2"
            >
              <Home size={16} strokeWidth={2.5} />
              Back to Home
            </motion.button>
          </Link>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.04, borderColor: "rgba(212,175,55,0.5)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 rounded-xl border border-gold/25 text-gold font-sans-body font-semibold uppercase tracking-[0.12em] text-sm flex items-center gap-2 bg-transparent hover:bg-gold/5 transition-colors"
            >
              <Search size={16} />
              Contact Us
            </motion.button>
          </Link>
        </motion.div>

        {/* Subtle floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 2 + Math.random() * 2,
              height: 2 + Math.random() * 2,
              backgroundColor: i % 2 === 0 ? "#D4AF37" : "rgba(212,175,55,0.4)",
              left: `${15 + Math.random() * 70}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              type: "tween",
              duration: 4 + Math.random() * 3,
              delay: Math.random() * 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </main>
  );
}