"use client";

import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import BookingModal from "@/components/ba/BookingModal";
import WhatsAppButton from "@/components/ba/WhatsAppButton";
import PageHero from "@/components/ba/common/PageHero";
import ContactSection from "@/components/ba/ContactSection";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-text-primary">
      <Navbar />
      <BookingModal />
      <WhatsAppButton />

      <main className="flex-1">
        <PageHero
          title="Contact Us"
          subtitle="We'd love to hear from you — reach out anytime"
          overline="Get in Touch"
        />

        <section className="pb-20 md:pb-28">
          <div className="section-max px-4 md:px-8">
            <ContactSection variant="full" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}