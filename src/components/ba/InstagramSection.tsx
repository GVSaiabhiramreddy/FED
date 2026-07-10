"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Instagram } from "lucide-react";
import { brandData } from "@/data/site-data";
import Card3D from "./Card3D";

const posts = [
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", alt: "Fine Dining", overlay: "rgba(239,68,68,0.4)" },
  { src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80", alt: "Cocktail Bar", overlay: "rgba(245,158,11,0.4)" },
  { src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80", alt: "Evening Ambience", overlay: "rgba(168,85,247,0.4)" },
  { src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80", alt: "Hotel Lobby", overlay: "rgba(59,130,246,0.4)" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", alt: "Gourmet Food", overlay: "rgba(212,175,55,0.4)" },
  { src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80", alt: "Live Music", overlay: "rgba(34,197,94,0.4)" },
];

export default function InstagramSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-pink-600/5 blur-[120px]" />
      </div>

      <div className="section-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block">
            Follow Us
          </span>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-4">
            @bahospitality
          </h2>
          <div className="w-20 h-1 bg-gold-gradient mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card3D className="rounded-xl overflow-hidden cursor-pointer group aspect-square">
                <div className="relative w-full h-full">
                  <img
                    src={post.src}
                    alt={post.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Color overlay + icon on hover */}
                  <div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: post.overlay }}
                  >
                    <Instagram className="w-10 h-10 text-white" />
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center"
        >
          <a
            href={brandData.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-pink-500/40 text-pink-400 font-sans-body font-semibold text-sm uppercase tracking-wider hover:bg-pink-500/10 transition-all hover:scale-105"
          >
            <Instagram className="w-4 h-4" />
            Follow on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}