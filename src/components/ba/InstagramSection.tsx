"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Instagram, Heart } from "lucide-react";
import { brandData, instagramPosts } from "@/data/site-data";
import SectionHeading from "@/components/ba/common/SectionHeading";

export default function InstagramSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 md:py-24">
      <div className="section-max px-4">
        <SectionHeading title="Follow Us on Instagram" subtitle="Stay connected with BA Hospitality" />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mt-12">
          {instagramPosts.map((post, i) => (
            <motion.a
              key={post.id}
              href={brandData.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative group aspect-square rounded-xl overflow-hidden cursor-pointer"
            >
              <img
                src={post.image}
                alt={post.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 text-white">
                  <Heart className="w-5 h-5" fill="white" />
                  <span className="text-sm font-sans-body font-medium">{post.likes}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Follow Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex justify-center mt-10"
        >
          <a
            href={brandData.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-2xl font-sans-body font-semibold uppercase tracking-wider text-sm transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, rgba(225,48,108,0.2), rgba(131,58,180,0.2))",
              border: "1px solid rgba(225,48,108,0.3)",
              color: "#E1306C",
            }}
          >
            <Instagram size={18} />
            Follow @bahospitality
          </a>
        </motion.div>
      </div>
    </section>
  );
}