"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, Tag, Copy, CheckCircle2, Sparkles, Percent } from "lucide-react";
import { useState } from "react";
import { specialOffersData } from "@/data/site-data";
import SectionHeading from "@/components/ba/common/SectionHeading";
import Card3D from "@/components/ba/Card3D";

/* ===== COLORFUL OFFER THEMES ===== */
const offerThemes = [
  { accent: "#10B981", accentRgb: "16,185,129", emoji: "🍳" },
  { accent: "#3B82F6", accentRgb: "59,130,246", emoji: "🏢" },
  { accent: "#F43F5E", accentRgb: "244,63,94", emoji: "🎂" },
  { accent: "#D4AF37", accentRgb: "212,175,55", emoji: "🏨" },
];

/* ===== ANIMATION VARIANTS ===== */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

/* ===== CODE COPY BUTTON ===== */
function CodeCopy({ code, accent }: { code: string; accent: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.button
      onClick={handleCopy}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-sm font-bold tracking-wider transition-all duration-300"
      style={{
        background: `rgba(15,15,15,0.6)`,
        border: `1px dashed rgba(${accent === "#10B981" ? "16,185,129" : accent === "#3B82F6" ? "59,130,246" : accent === "#F43F5E" ? "244,63,94" : "212,175,55"},0.4)`,
        color: accent,
      }}
    >
      {copied ? <CheckCircle2 size={13} /> : <Copy size={13} />}
      {copied ? "Copied!" : code}
    </motion.button>
  );
}

export default function SpecialOffersSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 md:py-24 relative overflow-hidden">
      {/* Colorful ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)", filter: "blur(120px)" }} />
        <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(244,63,94,0.06) 0%, transparent 70%)", filter: "blur(100px)" }} />
        <div className="absolute left-1/2 top-1/3 h-[400px] w-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)", filter: "blur(100px)" }} />
      </div>

      <div className="section-max relative z-10">
        <SectionHeading
          overline="Limited Time"
          title="Special Offers"
          subtitle="Don't miss these exclusive deals"
        />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          style={{ perspective: "1200px" }}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {specialOffersData.map((offer, i) => {
            const theme = offerThemes[i % offerThemes.length];
            const rgb = theme.accentRgb;

            return (
              <motion.div key={offer.title} variants={cardVariants}>
                <Card3D className="relative rounded-2xl overflow-hidden h-full flex flex-col group" tiltDeg={5} glowColor={`rgba(${rgb},0.08)`}>
                  {/* Background layer */}
                  <div className="absolute inset-0 rounded-2xl" style={{ background: `linear-gradient(160deg, rgba(${rgb},0.12) 0%, rgba(15,15,15,0.8) 40%, rgba(15,15,15,0.95) 100%)`, border: `1px solid rgba(${rgb},0.2)` }} />

                  {/* Image with overlay */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 20%, rgba(15,15,15,0.95) 100%)` }} />

                    {/* Discount badge */}
                    <motion.div
                      className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-3 py-2 rounded-xl"
                      style={{ background: `rgba(${rgb},0.25)`, border: `1px solid rgba(${rgb},0.4)`, backdropFilter: "blur(12px)" }}
                      animate={{ scale: [1, 1.04, 1] }}
                      transition={{ type: "tween", duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                    >
                      <Percent size={13} style={{ color: theme.accent }} />
                      <span className="text-sm font-bold font-sans-body" style={{ color: theme.accent }}>
                        {offer.discount}
                      </span>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex-1 flex flex-col p-4 md:p-5">
                    <h3 className="font-serif-display text-base font-bold text-text-primary mb-2 leading-tight">
                      {offer.title}
                    </h3>
                    <p className="font-sans-body text-xs leading-relaxed text-text-secondary flex-1 mb-4">
                      {offer.description}
                    </p>

                    {/* Validity */}
                    <div className="flex items-center gap-1.5 mb-3">
                      <Clock size={11} style={{ color: `rgba(${rgb},0.7)` }} />
                      <span className="text-[11px] font-sans-body" style={{ color: `rgba(${rgb},0.8)` }}>
                        Valid till {offer.validTill}
                      </span>
                    </div>

                    {/* Promo Code */}
                    <CodeCopy code={offer.code} accent={theme.accent} />
                  </div>
                </Card3D>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}