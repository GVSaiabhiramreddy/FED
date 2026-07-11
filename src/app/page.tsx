"use client";

import Navbar from "@/components/ba/Navbar";
import HeroSection from "@/components/ba/HeroSection";
import AboutSection from "@/components/ba/AboutSection";
import HotelPreview from "@/components/ba/home/HotelPreview";
import PricingSection from "@/components/ba/home/PricingSection";
import RestaurantPreview from "@/components/ba/home/RestaurantPreview";
import MenuHighlightsSection from "@/components/ba/home/MenuHighlightsSection";
import SpecialOffersSection from "@/components/ba/home/SpecialOffersSection";
import ReviewsPreview from "@/components/ba/home/ReviewsPreview";
import GallerySection from "@/components/ba/GallerySection";
import FoundersSection from "@/components/ba/FoundersSection";
import ContactSection from "@/components/ba/ContactSection";
import InstagramSection from "@/components/ba/InstagramSection";
import Footer from "@/components/ba/Footer";
import BookingModal from "@/components/ba/BookingModal";
import WhatsAppButton from "@/components/ba/WhatsAppButton";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { UtensilsCrossed } from "lucide-react";

/* ===== Book Table CTA Section ===== */
function BookTableCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const openBooking = () => window.dispatchEvent(new Event("open-booking-modal"));

  return (
    <section ref={ref} className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(15,15,15,1) 0%, rgba(30,25,15,1) 50%, rgba(15,15,15,1) 100%)" }} />
      {/* Colorful ambient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-[10%] w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(212,175,55,0.1) 0%, transparent 65%)", filter: "blur(80px)" }} />
        <div className="absolute bottom-1/4 right-[10%] w-[350px] h-[350px] rounded-full" style={{ background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 65%)", filter: "blur(70px)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" style={{ background: "radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 60%)", filter: "blur(100px)" }} />
      </div>

      <div className="relative z-10 section-max px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to Experience <span className="text-gold-gradient">Luxury?</span>
          </h2>
          <p className="font-sans-body text-text-secondary text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Reserve your table at Hotel Himalayan and let us create an unforgettable evening for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              onClick={openBooking}
              whileHover={{ scale: 1.06, boxShadow: "0 12px 40px rgba(212,175,55,0.35)" }}
              whileTap={{ scale: 0.97 }}
              className="relative px-10 py-4 rounded-2xl font-sans-body font-bold uppercase tracking-[0.15em] text-sm md:text-base text-dark-bg overflow-hidden"
            >
              <div className="absolute inset-0 bg-gold-gradient" />
              <span className="relative z-10 flex items-center gap-2">
                <UtensilsCrossed size={18} strokeWidth={2.5} />
                Book a Table
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ===== HOME PAGE ===== */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-text-primary">
      <Navbar />
      <main className="flex-1">
        {/* 1. Hero Banner */}
        <HeroSection />

        {/* 2. About BA Hospitality (Preview) */}
        <AboutSection variant="preview" />

        {/* 3. Hotel Himalayan Showcase */}
        <div id="hotel-preview">
          <HotelPreview />
        </div>

        {/* 4. Rooms & Pricing (NEW - 3D Cards with Photos + Prices) */}
        <PricingSection />

        {/* 5. Restaurant Experience */}
        <RestaurantPreview />

        {/* 6. Signature Dishes (NEW - 3D Food Cards with Photos + Prices) */}
        <MenuHighlightsSection />

        {/* 7. Special Offers (NEW - 3D Offer Cards with Photos + Discounts) */}
        <SpecialOffersSection />

        {/* 8. Guest Reviews */}
        <ReviewsPreview />

        {/* 9. Gallery Preview */}
        <GallerySection variant="preview" />

        {/* 10. Founders Preview */}
        <FoundersSection variant="preview" />

        {/* 11. Instagram Preview */}
        <InstagramSection />

        {/* 12. Book Table CTA */}
        <BookTableCTA />

        {/* 13. Contact Preview */}
        <ContactSection variant="preview" />
      </main>
      <Footer />
      <BookingModal />
      <WhatsAppButton />
    </div>
  );
}