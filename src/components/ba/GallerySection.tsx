"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryCategories } from "@/data/site-data";
import { galleryImages } from "@/data/gallery-data";

/* Color accent per category */
const categoryColors: Record<string, string> = {
  all: "rgba(212,175,55,0.9)",
  hotel: "rgba(59,130,246,0.9)",
  restaurant: "rgba(239,68,68,0.9)",
  food: "rgba(245,158,11,0.9)",
  ambience: "rgba(168,85,247,0.9)",
  events: "rgba(34,197,94,0.9)",
};

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setSelectedImageIndex(index);
  const closeLightbox = () => setSelectedImageIndex(null);

  const goPrev = useCallback(() => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) =>
      prev !== null ? (prev - 1 + filteredImages.length) % filteredImages.length : null
    );
  }, [selectedImageIndex, filteredImages.length]);

  const goNext = useCallback(() => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) =>
      prev !== null ? (prev + 1) % filteredImages.length : null
    );
  }, [selectedImageIndex, filteredImages.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex, goPrev, goNext]);

  useEffect(() => {
    if (selectedImageIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [selectedImageIndex]);

  const accentColor = categoryColors[activeCategory] || categoryColors.all;

  return (
    <section id="gallery" className="section-padding section-max overflow-hidden">
      {/* Header — 3D reveal */}
      <motion.div
        initial={{ opacity: 0, y: 50, rotateX: 15 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d", perspective: "800px" }}
        className="text-center mb-12"
      >
        <motion.span
          className="text-gold text-sm uppercase tracking-[0.3em] font-medium inline-block"
          whileInView={{ scale: [0.9, 1.05, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Gallery
        </motion.span>
        <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-white mt-3">
          Captured <span className="text-gold-gradient">Moments</span>
        </h2>
        <p className="text-text-muted max-w-lg mx-auto mt-4 text-sm md:text-base">
          A visual journey through our spaces, cuisine, and unforgettable events.
        </p>
      </motion.div>

      {/* Filter Buttons with 3D effect */}
      <motion.div
        className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {galleryCategories.map((cat, i) => (
          <motion.button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 15, rotateX: -10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            style={{
              transformStyle: "preserve-3d",
              boxShadow: activeCategory === cat.id
                ? `0 0 20px ${categoryColors[cat.id]}40, 0 4px 15px rgba(0,0,0,0.3)`
                : "none",
            }}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
              activeCategory === cat.id
                ? "text-dark-bg"
                : "bg-dark-surface text-text-secondary hover:bg-dark-card hover:text-white border border-dark-border"
            }`}
          >
            {activeCategory === cat.id && (
              <motion.span
                layoutId="gallery-filter-active"
                className="absolute inset-0 rounded-full"
                style={{ background: categoryColors[cat.id] }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Image Grid with 3D cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
          style={{ perspective: "1200px" }}
        >
          {filteredImages.map((image, index) => (
            <GalleryCard
              key={image.id}
              image={image}
              index={index}
              accentColor={categoryColors[image.category] || categoryColors.all}
              onClick={() => openLightbox(index)}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Lightbox with 3D transitions */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center"
            onClick={closeLightbox}
            style={{ perspective: "1500px" }}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <motion.button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              whileHover={{ scale: 1.1, x: -3 }}
              whileTap={{ scale: 0.95 }}
              className="absolute left-4 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </motion.button>

            <motion.div
              key={selectedImageIndex}
              initial={{ opacity: 0, scale: 0.85, rotateY: -8 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.85, rotateY: 8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[90vw] h-[80vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Image
                src={filteredImages[selectedImageIndex].src}
                alt={filteredImages[selectedImageIndex].alt}
                fill
                sizes="90vw"
                className="object-contain rounded-lg"
                priority
              />
              {/* Color glow behind image */}
              <div
                className="absolute inset-0 -z-10 rounded-3xl blur-3xl opacity-20"
                style={{ background: categoryColors[filteredImages[selectedImageIndex].category] || accentColor }}
              />
            </motion.div>

            <motion.button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              whileHover={{ scale: 1.1, x: 3 }}
              whileTap={{ scale: 0.95 }}
              className="absolute right-4 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </motion.button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
              <div
                className="h-1 w-16 rounded-full opacity-40"
                style={{ background: categoryColors[filteredImages[selectedImageIndex].category] || accentColor }}
              />
              <span className="text-text-secondary text-sm font-medium">
                {selectedImageIndex + 1} / {filteredImages.length}
              </span>
              <div
                className="h-1 w-16 rounded-full opacity-40"
                style={{ background: categoryColors[filteredImages[selectedImageIndex].category] || accentColor }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─── Individual 3D Gallery Card ─────────────────────────────────────── */
function GalleryCard({ image, index, accentColor, onClick }: {
  image: { id: number; src: string; alt: string; category: string };
  index: number;
  accentColor: string;
  onClick: () => void;
}) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };
  const handleMouseLeave = () => { x.set(0.5); y.set(0.5); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 15, z: -50 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, z: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: "800px" }}
        className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
        onClick={onClick}
        whileHover={{ z: 30, transition: { duration: 0.3 } }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Color tinted overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
          style={{ background: `linear-gradient(135deg, transparent 40%, ${accentColor}30)` }}
        />
        {/* Bottom gradient with text */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
          <span className="text-white text-xs font-medium tracking-wide">{image.alt}</span>
          <div className="mt-1 h-0.5 w-8 rounded-full" style={{ background: accentColor }} />
        </div>
        {/* Category badge */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <span
            className="text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full"
            style={{ background: `${accentColor}20`, color: accentColor }}
          >
            {image.category}
          </span>
        </div>
        {/* 3D border glow on hover */}
        <motion.div
          className="absolute inset-0 rounded-xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
          style={{ borderColor: `${accentColor}60` }}
        />
      </motion.div>
    </motion.div>
  );
}