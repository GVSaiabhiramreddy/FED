"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { blogData } from "@/data/site-data";

const categoryColors: Record<string, string> = {
  Food: "#D4AF37",
  Travel: "#E8C84A",
  "Behind the Scenes": "#c9a227",
  Hospitality: "#B8962E",
  Lifestyle: "#f5d77a",
  Events: "#d4b63a",
};

export default function BlogPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="blog"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: "#0F0F0F" }}
    >
      {/* Ambient glow blobs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute top-16 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-[0.06]"
          style={{ backgroundColor: "#D4AF37" }}
        />
        <div
          className="absolute bottom-24 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px] opacity-[0.04]"
          style={{ backgroundColor: "#D4AF37" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] opacity-[0.03]"
          style={{ backgroundColor: "#D4AF37" }}
        />
      </div>

      <div className="section-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block text-gold/80">
            From Our Blog
          </span>
          <h2 className="font-serif-display text-3xl md:text-5xl font-bold text-gold-gradient mb-5">
            Stories &amp; Insights
          </h2>
          <p className="font-sans-body text-text-secondary text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Explore our latest articles on culinary traditions, travel
            inspiration, and the art of hospitality — crafted to enrich your
            journey.
          </p>
          <div
            className="w-20 h-1 rounded-full mx-auto mt-6"
            style={{ backgroundColor: "#D4AF37" }}
          />
        </motion.div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogData.map((post, index) => {
            const badgeColor = categoryColors[post.category] || "#D4AF37";
            return (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.15, ease: "easeOut" }}
                className="glass-card gold-glow group cursor-pointer rounded-2xl overflow-hidden"
                style={{ transition: "transform 0.4s ease, box-shadow 0.4s ease" }}
                whileHover={{ scale: 1.03, y: -5 }}
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Gradient overlay at bottom of image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  {/* Category badge */}
                  <span
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-sans-body font-semibold uppercase tracking-wider text-white"
                    style={{ backgroundColor: badgeColor }}
                  >
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-serif-display text-lg md:text-xl font-bold text-text-primary leading-snug mb-3 group-hover:text-gold transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="font-sans-body text-text-secondary text-sm leading-relaxed mb-5 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-dark-border/50">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5 text-text-secondary/70 text-xs font-sans-body">
                        <Calendar size={13} />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5 text-text-secondary/70 text-xs font-sans-body">
                        <Clock size={13} />
                        {post.readTime}
                      </span>
                    </div>
                    <span
                      className="flex items-center gap-1 text-xs font-sans-body font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ color: "#D4AF37" }}
                    >
                      Read
                      <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex justify-center mt-14"
        >
          <button
            className="group flex items-center gap-3 px-8 py-3.5 rounded-full font-sans-body text-sm font-semibold uppercase tracking-widest transition-all duration-300"
            style={{
              border: "1.5px solid #D4AF37",
              color: "#D4AF37",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#D4AF37";
              e.currentTarget.style.color = "#0F0F0F";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#D4AF37";
            }}
          >
            <BookOpen size={18} />
            View All Articles
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}