"use client";

import Navbar from "@/components/ba/Navbar";
import HeroSection from "@/components/ba/HeroSection";
import AboutSection from "@/components/ba/AboutSection";
import HotelSection from "@/components/ba/HotelSection";
import GallerySection from "@/components/ba/GallerySection";
import FoundersSection from "@/components/ba/FoundersSection";
import ReviewsSection from "@/components/ba/ReviewsSection";
import ContactSection from "@/components/ba/ContactSection";
import InstagramSection from "@/components/ba/InstagramSection";
import Footer from "@/components/ba/Footer";
import BookingModal from "@/components/ba/BookingModal";
import WhatsAppButton from "@/components/ba/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-text-primary">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <HotelSection />
        <GallerySection />
        <FoundersSection />
        <ReviewsSection />
        <ContactSection />
        <InstagramSection />
      </main>
      <Footer />
      <BookingModal />
      <WhatsAppButton />
    </div>
  );
}