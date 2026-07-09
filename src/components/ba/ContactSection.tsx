"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { brandData } from "@/data/site-data";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: brandData.phone,
    href: `tel:${brandData.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Mail,
    title: "Email",
    value: brandData.email,
    href: `mailto:${brandData.email}`,
  },
  {
    icon: MapPin,
    title: "Address",
    value: brandData.address,
    href: brandData.mapEmbedUrl,
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: [
      `Restaurant: ${brandData.businessHours.restaurant}`,
      `Bar: ${brandData.businessHours.bar}`,
      `Hotel: ${brandData.businessHours.hotel}`,
    ],
  },
];

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Name: ${name}%0APhone: ${phone}%0AMessage: ${message}`;
    window.open(`https://wa.me/${brandData.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="section-padding section-max">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-gold text-sm uppercase tracking-[0.3em] font-medium">
          Get In Touch
        </span>
        <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-white mt-3">
          Contact Us
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left: Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {contactInfo.map((item) => {
            const Icon = item.icon;
            const values = Array.isArray(item.value) ? item.value : [item.value];

            return (
              <div
                key={item.title}
                className="flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{item.title}</p>
                  {values.map((v, i) => (
                    <p key={i} className="text-text-secondary text-sm">
                      {v}
                    </p>
                  ))}
                </div>
              </div>
            );
          })}

          {/* WhatsApp Button */}
          <a
            href={`https://wa.me/${brandData.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium px-6 py-3 rounded-lg transition-colors duration-300 mt-4"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </motion.div>

        {/* Right: Form + Map */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-text-secondary text-sm mb-2"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white text-sm placeholder-text-muted focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="block text-text-secondary text-sm mb-2"
              >
                Phone
              </label>
              <input
                id="contact-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Your phone number"
                className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white text-sm placeholder-text-muted focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-text-secondary text-sm mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help you?"
                className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white text-sm placeholder-text-muted focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gold hover:bg-gold-light text-dark-bg font-semibold py-3 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>

          {/* Google Maps */}
          <div className="rounded-lg overflow-hidden w-full h-64">
            <iframe
              src={brandData.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="BA Hospitality Location"
              className="w-full h-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}