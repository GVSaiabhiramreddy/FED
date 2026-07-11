"use client";

import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import BookingModal from "@/components/ba/BookingModal";
import WhatsAppButton from "@/components/ba/WhatsAppButton";
import PageHero from "@/components/ba/common/PageHero";
import GallerySection from "@/components/ba/GallerySection";

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-text-primary">
      <Navbar />
      <BookingModal />
      <WhatsAppButton />

      <main className="flex-1">
        <PageHero
          title="Gallery"
          subtitle="Moments captured at Hotel Himalayan — a visual journey through luxury, flavour, and ambience"
          overline="Visual Journey"
        />

        <section className="pb-20 md:pb-28">
          <div className="section-max px-4 md:px-8">
            <GallerySection variant="full" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}