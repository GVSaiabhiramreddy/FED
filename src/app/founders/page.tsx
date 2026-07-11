"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import BookingModal from "@/components/ba/BookingModal";
import WhatsAppButton from "@/components/ba/WhatsAppButton";
import PageHero from "@/components/ba/common/PageHero";
import FoundersSection from "@/components/ba/FoundersSection";
import { brandData } from "@/data/site-data";

export default function FoundersPage() {
  const openBooking = () => {
    window.dispatchEvent(new Event("open-booking-modal"));
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-text-primary">
      <Navbar />

      <main className="flex-1">
        <PageHero
          title="Meet Our Team"
          subtitle="The visionaries behind BA Hospitality"
          backgroundImage="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
        />

        <FoundersSection variant="full" />

        {/* CTA Section */}
        <section className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
            className="section-max relative z-10"
          >
            <div className="glass-card rounded-2xl p-8 md:p-12 max-w-3xl mx-auto text-center relative overflow-hidden">
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold-gradient" />

              <h2 className="font-serif-display text-2xl md:text-3xl font-bold text-text-primary mb-4">
                Join Our Journey
              </h2>

              <p className="text-gold font-sans-body text-sm uppercase tracking-[0.2em] mb-4">
                {brandData.motto}
              </p>

              <p className="text-text-secondary font-sans-body leading-relaxed mb-8 max-w-xl mx-auto">
                {brandData.tagline} — Experience the warmth, quality, and innovation that define
                BA Hospitality. Reserve your table today and be part of our story.
              </p>

              <button
                onClick={openBooking}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold uppercase tracking-wider text-sm hover:shadow-lg hover:shadow-gold/25 transition-all duration-300 hover:scale-105 shimmer-effect"
              >
                Book a Table
              </button>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
      <BookingModal />
      <WhatsAppButton />
    </div>
  );
}