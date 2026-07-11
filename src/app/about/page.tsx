"use client";

import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import BookingModal from "@/components/ba/BookingModal";
import WhatsAppButton from "@/components/ba/WhatsAppButton";
import PageHero from "@/components/ba/common/PageHero";
import AboutSection from "@/components/ba/AboutSection";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-text-primary">
      <Navbar />

      <main className="flex-1">
        <PageHero
          title="About BA Hospitality"
          subtitle="Elevating Experiences"
          backgroundImage="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
        />

        <AboutSection variant="full" />
      </main>

      <Footer />
      <BookingModal />
      <WhatsAppButton />
    </div>
  );
}