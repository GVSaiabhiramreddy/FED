"use client";

import Navbar from "@/components/ba/Navbar";
import HeroSection from "@/components/ba/HeroSection";
import AboutSection from "@/components/ba/AboutSection";
import HotelSection from "@/components/ba/HotelSection";
import RestaurantSection from "@/components/ba/RestaurantSection";
import BarSection from "@/components/ba/BarSection";
import EventsSection from "@/components/ba/EventsSection";
import SignatureDishesSection from "@/components/ba/SignatureDishesSection";
import ReviewsSection from "@/components/ba/ReviewsSection";
import GallerySection from "@/components/ba/GallerySection";
import FoundersSection from "@/components/ba/FoundersSection";
import SpecialOffersSection from "@/components/ba/SpecialOffersSection";
import CareersSection from "@/components/ba/CareersSection";
import BlogPreviewSection from "@/components/ba/BlogPreviewSection";
import ContactSection from "@/components/ba/ContactSection";
import InstagramSection from "@/components/ba/InstagramSection";
import NewsletterSection from "@/components/ba/NewsletterSection";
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
        <RestaurantSection />
        <BarSection />
        <EventsSection />
        <SignatureDishesSection />
        <ReviewsSection />
        <GallerySection />
        <FoundersSection />
        <SpecialOffersSection />
        <CareersSection />
        <BlogPreviewSection />
        <ContactSection />
        <InstagramSection />
        <NewsletterSection />
      </main>
      <Footer />
      <BookingModal />
      <WhatsAppButton />
    </div>
  );
}