"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Users, Calendar, Clock } from "lucide-react";
import { brandData } from "@/data/site-data";

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    guests: "2",
    date: "",
    time: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-booking-modal", handler);
    return () => window.removeEventListener("open-booking-modal", handler);
  }, []);

  useEffect(() => {
    if (open && nameRef.current) nameRef.current.focus();
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello BA Hospitality! I'd like to book a table.%0A%0A*Name:* ${form.name}%0A*Phone:* ${form.phone}%0A*Guests:* ${form.guests}%0A*Date:* ${form.date}%0A*Time:* ${form.time}`;
    window.open(`https://wa.me/${brandData.whatsappNumber}?text=${text}`, "_blank");
    setSubmitted(true);
    setTimeout(() => {
      handleClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={handleClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.8, rotateX: 15, opacity: 0, y: 30 }}
            animate={{ scale: 1, rotateX: 0, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, rotateX: -15, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 250, damping: 25 }}
            className="relative glass-card rounded-2xl p-6 md:p-8 w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            style={{ perspective: "1200px" }}
          >
            {/* Gold gradient accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />

            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-text-muted hover:text-text-primary transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {!submitted ? (
              <>
                <h3 className="font-serif-display text-2xl font-bold text-gold-gradient mb-1">
                  Book a Table
                </h3>
                <p className="text-text-muted font-sans-body text-sm mb-6">
                  Reserve your experience at Hotel Himalayan
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-text-secondary font-sans-body text-sm mb-1.5">Name *</label>
                    <input
                      ref={nameRef}
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-text-muted"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-text-secondary font-sans-body text-sm mb-1.5">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-text-muted"
                      placeholder="Your phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-text-secondary font-sans-body text-sm mb-1.5">
                      <Users className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
                      Guests
                    </label>
                    <select
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors"
                      style={{ colorScheme: 'dark' }}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, "10+", "15+"].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-text-secondary font-sans-body text-sm mb-1.5">
                        <Calendar className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors"
                        style={{ colorScheme: 'dark' }}
                      />
                    </div>
                    <div>
                      <label className="block text-text-secondary font-sans-body text-sm mb-1.5">
                        <Clock className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
                        Time *
                      </label>
                      <input
                        type="time"
                        required
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors"
                        style={{ colorScheme: 'dark' }}
                      />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold uppercase tracking-wider text-sm shimmer-effect mt-2"
                    whileHover={{ scale: 1.02, boxShadow: "0 15px 35px rgba(212,175,55,0.25)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Confirm Booking
                  </motion.button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-12"
              >
                <div className="text-5xl mb-4">✓</div>
                <h3 className="font-serif-display text-2xl font-bold text-gold-gradient mb-2">
                  Booking Sent!
                </h3>
                <p className="text-text-secondary font-sans-body text-sm">
                  We&apos;ll confirm your reservation via WhatsApp.
                </p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}