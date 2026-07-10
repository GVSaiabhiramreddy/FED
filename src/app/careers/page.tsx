"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { MapPin, Briefcase, ArrowRight, ChevronDown, ChevronUp, Send } from "lucide-react";
import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import { careersData, brandData } from "@/data/site-data";

export default function CareersPage() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedJob, setExpandedJob] = useState<number | null>(null);

  const fadeUp = (delay: number) => ({
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
  });

  const handleApply = (title: string) => {
    const message = `Hi, I am interested in the "${title}" position at BA Hospitality. Please share more details.`;
    const url = `https://wa.me/${brandData.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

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
              Join Our Team
            </span>
            <h1 className="font-serif-display text-4xl md:text-6xl font-bold text-gold-gradient mb-4">
              Careers
            </h1>
            <p className="text-text-secondary font-sans-body max-w-2xl mx-auto leading-relaxed">
              Be part of a growing hospitality brand that values passion, creativity, and teamwork. Explore open positions and find your role at BA Hospitality.
            </p>
          </motion.div>

          {/* Why Join Us */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp(0.15)}
            className="grid md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto"
          >
            {[
              { title: "Growth Opportunities", desc: "Learn from industry experts and grow your career in a supportive environment." },
              { title: "Creative Freedom", desc: "Bring your ideas to life. We encourage innovation and fresh perspectives." },
              { title: "Team Culture", desc: "Work with passionate people who share your love for hospitality and excellence." },
            ].map((item, i) => (
              <div key={item.title} className="glass-card rounded-xl p-6 text-center">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold font-serif-display text-lg font-bold">{i + 1}</span>
                </div>
                <h3 className="font-serif-display text-lg font-bold text-text-primary mb-2">{item.title}</h3>
                <p className="text-text-muted font-sans-body text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.div>

          {/* Open Positions */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp(0.3)}
            className="mb-8 text-center"
          >
            <h2 className="font-serif-display text-2xl md:text-3xl font-bold text-text-primary">
              Open Positions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4 mb-20">
            {careersData.map((job, i) => {
              const isExpanded = expandedJob === i;
              return (
                <motion.div
                  key={job.title}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  variants={fadeUp(0.35 + i * 0.08)}
                  className="glass-card rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedJob(isExpanded ? null : i)}
                    className="w-full p-6 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
                  >
                    <div>
                      <h3 className="font-serif-display text-lg font-bold text-text-primary">{job.title}</h3>
                      <div className="flex flex-wrap gap-3 mt-2">
                        <span className="inline-flex items-center gap-1.5 text-xs text-gold font-sans-body">
                          <Briefcase size={12} /> {job.department}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-text-muted font-sans-body">
                          <MapPin size={12} /> {job.location}
                        </span>
                        <span className="text-xs text-text-muted font-sans-body border border-dark-border rounded-full px-2.5 py-0.5">
                          {job.type}
                        </span>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-gold shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-text-muted shrink-0" />
                    )}
                  </button>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 border-t border-dark-border pt-4">
                          <p className="text-text-secondary font-sans-body text-sm leading-relaxed mb-4">
                            {job.description}
                          </p>
                          <button
                            onClick={() => handleApply(job.title)}
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gold-gradient text-dark-bg font-sans-body font-bold text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-gold/20 transition-all hover:scale-105"
                          >
                            <Send size={14} /> Apply via WhatsApp
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* General Application CTA */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp(0.8)}
            className="glass-card rounded-2xl p-8 md:p-10 max-w-2xl mx-auto text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold-gradient" />
            <h3 className="font-serif-display text-xl font-bold text-text-primary mb-3">
              Don&apos;t see the right role?
            </h3>
            <p className="text-text-secondary font-sans-body text-sm leading-relaxed mb-5">
              We are always looking for talented and passionate individuals. Send us your resume and tell us how you can contribute to BA Hospitality.
            </p>
            <a
              href={`https://wa.me/${brandData.whatsappNumber}?text=${encodeURIComponent("Hi, I would like to explore career opportunities at BA Hospitality. Here is my background: ...")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-gold/30 text-gold font-sans-body font-semibold text-sm hover:bg-gold/10 transition-all"
            >
              Send Your Resume <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}