"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Instagram } from "lucide-react";
import { brandData } from "@/data/site-data";
import { useRef } from "react";

const instagramPosts = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
    alt: "Dining experience",
    color: "rgba(239,68,68,0.4)",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
    alt: "Gourmet cuisine",
    color: "rgba(245,158,11,0.4)",
  },
  {
    src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80",
    alt: "Live music night",
    color: "rgba(168,85,247,0.4)",
  },
  {
    src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80",
    alt: "Bar ambience",
    color: "rgba(59,130,246,0.4)",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80",
    alt: "Hotel Himalayan",
    color: "rgba(212,175,55,0.4)",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80",
    alt: "Restaurant interior",
    color: "rgba(34,197,94,0.4)",
  },
];

export default function InstagramSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section ref={sectionRef} className="section-padding section-max overflow-hidden relative">
      {/* Ambient gradient background */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          y: bgY,
          background: "radial-gradient(ellipse 80% 50% at 30% 50%, rgba(212,175,55,0.06) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 70% 50%, rgba(168,85,247,0.04) 0%, transparent 60%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 12 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d", perspective: "800px" }}
        className="text-center mb-10 relative z-10"
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 mb-4"
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(212,175,55,0.15)" }}
        >
          <Instagram className="w-3.5 h-3.5 text-gold" />
          <p className="text-gold text-xs uppercase tracking-[0.2em] font-medium">
            Follow Us
          </p>
        </motion.div>
        <h2 className="font-serif-display text-3xl md:text-4xl text-white mb-4">
          @bahospitality
        </h2>
        <p className="text-text-muted max-w-md mx-auto text-sm">
          Stay connected for the latest updates, events, and behind-the-scenes moments.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 relative z-10"
        style={{ perspective: "1200px" }}
      >
        {instagramPosts.map((post, idx) => (
          <motion.a
            key={idx}
            href={brandData.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 50, rotateX: 15, rotateY: idx % 2 === 0 ? -5 : 5, z: -60 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, z: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{
              rotateY: 5,
              rotateX: -3,
              z: 40,
              scale: 1.05,
              transition: { duration: 0.3 },
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="group relative aspect-square rounded-xl overflow-hidden"
          >
            <img
              src={post.src}
              alt={post.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
              loading="lazy"
            />
            {/* Color overlay */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
              style={{ background: `linear-gradient(135deg, transparent 30%, ${post.color})` }}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-400 flex items-center justify-center">
              <motion.div
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={false}
                whileHover={{ scale: 1.2, rotate: 15 }}
              >
                <Instagram className="w-7 h-7 text-white drop-shadow-lg" />
              </motion.div>
            </div>
            {/* Animated border on hover */}
            <div
              className="absolute inset-0 rounded-xl border-2 opacity-0 group-hover:opacity-60 transition-opacity duration-400 pointer-events-none"
              style={{ borderColor: post.color.replace("0.4", "0.8") }}
            />
          </motion.a>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="text-center mt-8 relative z-10"
      >
        <motion.a
          href={brandData.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 30px rgba(212,175,55,0.25)",
          }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 border border-gold/40 text-gold px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold/10 hover:border-gold transition-all duration-300"
        >
          <Instagram className="w-4 h-4" />
          Follow on Instagram
        </motion.a>
      </motion.div>
    </section>
  );
}