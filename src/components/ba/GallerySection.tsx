"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import { galleryImages } from "@/data/gallery-data";
import { galleryCategories } from "@/data/site-data";

interface GallerySectionProps {
  variant?: "full" | "preview";
}

export default function GallerySection({ variant = "preview" }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const isPreview = variant === "preview";
  const displayImages = isPreview
    ? galleryImages.slice(0, 6)
    : activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % displayImages.length);
    }
  }, [lightboxIndex, displayImages.length]);

  const goPrev = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (lightboxIndex - 1 + displayImages.length) % displayImages.length
      );
    }
  }, [lightboxIndex, displayImages.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, goNext, goPrev]);

  // Reset lightbox when category changes (inline in handler instead of effect)
  const handleCategoryChange = (catId: string) => {
    setLightboxIndex(null);
    setActiveCategory(catId);
  };

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden"
    >
      <div className="section-max relative z-10">
        {/* ─── PREVIEW VARIANT (Home Page) ─── */}
        {isPreview && (
          <>
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-center mb-12"
            >
              <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block">
                Visual Journey
              </span>
              <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-4">
                Our Gallery
              </h2>
              <p className="text-text-secondary font-sans-body max-w-xl mx-auto leading-relaxed">
                A glimpse into the experiences that define Hotel Himalayan
              </p>
              <div className="w-20 h-1 bg-gold-gradient mx-auto rounded-full mt-6" />
            </motion.div>

            {/* 3×2 Grid (first 6 images) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {displayImages.map((image, i) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative group cursor-pointer overflow-hidden rounded-xl aspect-[4/3]"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-dark-bg/0 group-hover:bg-dark-bg/50 transition-all duration-300" />
                  {/* Category badge */}
                  <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <span className="px-3 py-1 rounded-full text-xs font-sans-body font-medium uppercase tracking-wider bg-gold/90 text-dark-bg">
                      {image.category}
                    </span>
                  </div>
                  {/* Bottom text */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    <p className="text-white font-sans-body text-sm font-medium truncate">
                      {image.alt}
                    </p>
                  </div>
                  {/* Gold accent line */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold/0 group-hover:bg-gold/60 transition-all duration-300" />
                </motion.div>
              ))}
            </div>

            {/* View Full Gallery CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-center mt-10"
            >
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold uppercase tracking-wider text-sm hover:shadow-lg hover:shadow-gold/20 transition-all hover:scale-105"
              >
                View Full Gallery <ArrowRight size={16} />
              </Link>
            </motion.div>
          </>
        )}

        {/* ─── FULL VARIANT (Gallery Page) ─── */}
        {!isPreview && (
          <>
            {/* Category Filter Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap justify-center gap-3 mb-10"
            >
              {galleryCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`px-5 py-2.5 rounded-full text-sm font-sans-body font-medium uppercase tracking-wider transition-all duration-300 ${
                      isActive
                        ? "bg-gold-gradient text-dark-bg shadow-lg shadow-gold/15"
                        : "glass-card text-text-secondary hover:text-text-primary hover:border-gold/20 border border-transparent"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </motion.div>

            {/* Masonry-like Grid */}
            <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-5 space-y-4 md:space-y-5">
              <AnimatePresence mode="popLayout">
                {displayImages.map((image, i) => (
                  <motion.div
                    key={image.id}
                    layout
                    layoutId={`gallery-${image.id}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.4, delay: i * 0.04 }}
                    className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-xl"
                    onClick={() => openLightbox(i)}
                  >
                    {/* Varying aspect ratios for masonry effect */}
                    <div
                      className={`relative overflow-hidden ${
                        i % 5 === 0
                          ? "aspect-[4/5]"
                          : i % 3 === 0
                            ? "aspect-square"
                            : "aspect-[4/3]"
                      }`}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-dark-bg/0 group-hover:bg-dark-bg/50 transition-all duration-300" />
                      {/* Category badge */}
                      <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                        <span className="px-3 py-1 rounded-full text-xs font-sans-body font-medium uppercase tracking-wider bg-gold/90 text-dark-bg">
                          {image.category}
                        </span>
                      </div>
                      {/* Alt text overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                        <p className="text-white font-sans-body text-sm font-medium truncate">
                          {image.alt}
                        </p>
                      </div>
                      {/* Gold top accent */}
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold/0 group-hover:bg-gold/60 transition-all duration-300" />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </div>

      {/* ─── LIGHTBOX (only in full variant) ─── */}
      {!isPreview && (
        <AnimatePresence>
          {lightboxIndex !== null && displayImages[lightboxIndex] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center"
              onClick={closeLightbox}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-5 right-5 md:top-8 md:right-8 w-11 h-11 rounded-full glass-card flex items-center justify-center text-white/70 hover:text-white hover:border-gold/30 transition-all z-10"
                aria-label="Close lightbox"
              >
                <X size={22} />
              </button>

              {/* Previous Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full glass-card flex items-center justify-center text-white/70 hover:text-white hover:border-gold/30 transition-all z-10"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full glass-card flex items-center justify-center text-white/70 hover:text-white hover:border-gold/30 transition-all z-10"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>

              {/* Image */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                className="max-w-5xl max-h-[85vh] w-full mx-16"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={displayImages[lightboxIndex].src.replace(
                    "w=800",
                    "w=1400"
                  )}
                  alt={displayImages[lightboxIndex].alt}
                  className="w-full h-full object-contain rounded-lg"
                />
                {/* Caption */}
                <div className="mt-4 text-center">
                  <p className="text-text-primary font-sans-body text-sm font-medium">
                    {displayImages[lightboxIndex].alt}
                  </p>
                  <p className="text-gold text-xs uppercase tracking-wider mt-1 capitalize font-sans-body">
                    {displayImages[lightboxIndex].category}
                  </p>
                </div>
              </motion.div>

              {/* Counter */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-card px-4 py-2 rounded-full">
                <span className="text-text-muted font-sans-body text-xs">
                  {lightboxIndex + 1} / {displayImages.length}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  );
}