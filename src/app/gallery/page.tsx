"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import { galleryImages } from "@/data/gallery-data";
import { galleryCategories } from "@/data/site-data";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  const filtered = activeCategory === "all"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-text-primary">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        {/* Header */}
        <div ref={headerRef} className="section-max px-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block">
              Visual Journey
            </span>
            <h1 className="font-serif-display text-4xl md:text-6xl font-bold text-gold-gradient mb-4">
              Gallery
            </h1>
            <p className="text-text-secondary font-sans-body max-w-xl mx-auto">
              Explore the beauty and ambience of Hotel Himalayan and BA Hospitality through our curated collection of moments.
            </p>
          </motion.div>
        </div>

        {/* Category Filter */}
        <div className="section-max px-4 mb-10">
          <div className="flex flex-wrap justify-center gap-3">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full font-sans-body text-sm uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-gold-gradient text-dark-bg font-semibold"
                    : "glass-card border border-dark-border text-text-secondary hover:text-text-primary hover:border-gold/30"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="section-max px-4">
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="relative group cursor-pointer overflow-hidden rounded-xl aspect-[4/3]"
                  onClick={() => setSelectedImage(img)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-dark-bg/0 group-hover:bg-dark-bg/50 transition-all duration-300 flex items-end">
                    <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white font-sans-body text-sm font-medium">{img.alt}</p>
                      <p className="text-gold text-xs uppercase tracking-wider mt-1 capitalize">{img.category}</p>
                    </div>
                  </div>
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-gold/0 group-hover:bg-gold/60 transition-all duration-300" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <button
                className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
                onClick={() => setSelectedImage(null)}
              >
                <X size={32} />
              </button>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-5xl max-h-[85vh] w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage.src.replace("w=800", "w=1400")}
                  alt={selectedImage.alt}
                  className="w-full h-full object-contain rounded-lg"
                />
                <p className="text-center text-text-secondary font-sans-body mt-4 text-sm">
                  {selectedImage.alt}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}