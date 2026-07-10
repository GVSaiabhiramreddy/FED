"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Linkedin, Mail, ArrowRight } from "lucide-react";
import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import { foundersData, brandData } from "@/data/site-data";

export default function FoundersPage() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const fadeUp = (delay: number) => ({
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
  });

  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-text-primary">
      <Navbar />
      <main className="flex-1 pt-24 pb-16" ref={ref}>
        <div className="section-max px-4">
          {/* Header */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp(0)}
            className="text-center mb-16"
          >
            <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block">
              The Visionaries
            </span>
            <h1 className="font-serif-display text-4xl md:text-6xl font-bold text-gold-gradient mb-4">
              Our Founders
            </h1>
            <p className="text-text-secondary font-sans-body max-w-2xl mx-auto leading-relaxed">
              Meet the people behind BA Hospitality — passionate individuals dedicated to creating exceptional experiences and building a brand that stands for warmth, quality, and innovation.
            </p>
          </motion.div>

          {/* Founders Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
            {foundersData.map((founder, i) => (
              <motion.div
                key={founder.name}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={fadeUp(0.2 + i * 0.15)}
                className="glass-card rounded-2xl overflow-hidden group"
              >
                {/* Photo placeholder */}
                <div className="relative h-72 bg-dark-surface flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent" />
                  <div className="w-28 h-28 rounded-full bg-gold/10 border-2 border-gold/30 flex items-center justify-center">
                    <span className="font-serif-display text-4xl font-bold text-gold">
                      {founder.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold-gradient" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif-display text-xl font-bold text-text-primary mb-1">
                    {founder.name}
                  </h3>
                  <p className="text-gold font-sans-body text-sm uppercase tracking-wider mb-4">
                    {founder.role}
                  </p>
                  <p className="text-text-secondary font-sans-body text-sm leading-relaxed">
                    {founder.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Brand CTA */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp(0.7)}
            className="glass-card rounded-2xl p-8 md:p-12 max-w-3xl mx-auto text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold-gradient" />
            <h2 className="font-serif-display text-2xl md:text-3xl font-bold text-text-primary mb-4">
              Built with Passion, Driven by Purpose
            </h2>
            <p className="text-text-secondary font-sans-body leading-relaxed mb-6">
              BA Hospitality is more than a business — it is a vision brought to life by people who believe in the power of genuine hospitality. Every detail, from the food we serve to the experiences we create, reflects the dedication of our founding team.
            </p>
            <a
              href={`mailto:${brandData.email}`}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold uppercase tracking-wider text-sm hover:shadow-lg hover:shadow-gold/20 transition-all hover:scale-105"
            >
              Get in Touch <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}