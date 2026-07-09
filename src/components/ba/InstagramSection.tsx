"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { brandData } from "@/data/site-data";

const instagramPosts = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
    alt: "Dining experience",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
    alt: "Gourmet cuisine",
  },
  {
    src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80",
    alt: "Live music night",
  },
  {
    src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80",
    alt: "Bar ambience",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80",
    alt: "Hotel Himalayan",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80",
    alt: "Restaurant interior",
  },
];

export default function InstagramSection() {
  return (
    <section className="section-padding section-max">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-10"
      >
        <p className="tracking-[0.2em] text-gold text-xs uppercase mb-3">
          Follow Us
        </p>
        <h2 className="font-serif-display text-3xl md:text-4xl text-white mb-4">
          @bahospitality
        </h2>
        <p className="text-text-muted max-w-md mx-auto text-sm">
          Stay connected with us on Instagram for the latest updates, events,
          and behind-the-scenes moments.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3"
      >
        {instagramPosts.map((post, idx) => (
          <a
            key={idx}
            href={brandData.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square rounded-xl overflow-hidden"
          >
            <img
              src={post.src}
              alt={post.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
              <Instagram className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </a>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="text-center mt-8"
      >
        <a
          href={brandData.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-gold/40 text-gold px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold/10 hover:border-gold transition-all duration-300"
        >
          <Instagram className="w-4 h-4" />
          Follow on Instagram
        </a>
      </motion.div>
    </section>
  );
}