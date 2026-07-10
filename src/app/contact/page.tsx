"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, ArrowRight, ExternalLink } from "lucide-react";
import Navbar from "@/components/ba/Navbar";
import Footer from "@/components/ba/Footer";
import { brandData } from "@/data/site-data";

export default function ContactPage() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const fadeUp = (delay: number) => ({
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi BA Hospitality, I am ${form.name}.\n\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`;
    const url = `https://wa.me/${brandData.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    { icon: MapPin, label: "Address", value: brandData.address, href: brandData.mapDirectionsUrl },
    { icon: Phone, label: "Phone", value: brandData.phone, href: `tel:${brandData.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email", value: brandData.email, href: `mailto:${brandData.email}` },
    { icon: Clock, label: "Hours", value: "Restaurant: 11 AM – 11 PM | Bar: 12 PM – 11:30 PM", href: null },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-text-primary">
      <Navbar />
      <main className="flex-1 pt-24 pb-16" ref={ref}>
        <div className="section-max px-4">
          {/* Header */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp(0)}
            className="text-center mb-16"
          >
            <span className="text-gold font-sans-body text-sm uppercase tracking-[0.3em] mb-4 block">
              Get in Touch
            </span>
            <h1 className="font-serif-display text-4xl md:text-6xl font-bold text-gold-gradient mb-4">
              Contact Us
            </h1>
            <p className="text-text-secondary font-sans-body max-w-xl mx-auto leading-relaxed">
              We would love to hear from you. Whether it is a reservation, enquiry, or feedback — reach out and we will get back to you promptly.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
            {/* Contact Info */}
            <motion.div
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={fadeUp(0.15)}
              className="space-y-6"
            >
              {contactInfo.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="glass-card rounded-xl p-5 flex items-start gap-4 hover:border-gold/30 transition-colors">
                    <div className="w-11 h-11 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-gold font-sans-body text-xs uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-text-secondary font-sans-body text-sm leading-relaxed">{item.value}</p>
                    </div>
                  </div>
                );
                if (item.href) {
                  return (
                    <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                      {content}
                    </a>
                  );
                }
                return <div key={item.label}>{content}</div>;
              })}

              {/* WhatsApp CTA */}
              <a
                href={brandData.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-green-600/10 border border-green-500/20 hover:bg-green-600/15 transition-all group"
              >
                <div className="w-11 h-11 rounded-lg bg-green-600/20 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-500" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-green-400 font-sans-body font-semibold text-sm">Chat on WhatsApp</p>
                  <p className="text-text-muted font-sans-body text-xs">Quick replies, usually within minutes</p>
                </div>
                <ArrowRight size={16} className="text-text-muted group-hover:text-green-400 transition-colors" />
              </a>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={fadeUp(0.25)}
            >
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 space-y-5 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold-gradient" />
                <h3 className="font-serif-display text-xl font-bold text-text-primary mb-1">Send a Message</h3>
                <p className="text-text-muted font-sans-body text-xs mb-4">
                  Your message will be sent via WhatsApp for the fastest response.
                </p>

                <div>
                  <label className="block text-text-secondary font-sans-body text-xs uppercase tracking-wider mb-1.5">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-text-muted/50"
                    placeholder="Your name"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-text-secondary font-sans-body text-xs uppercase tracking-wider mb-1.5">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-text-muted/50"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-text-secondary font-sans-body text-xs uppercase tracking-wider mb-1.5">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-text-muted/50"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-text-secondary font-sans-body text-xs uppercase tracking-wider mb-1.5">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-text-muted/50 resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className={`w-full py-3 rounded-xl font-sans-body font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 transition-all ${
                    submitted
                      ? "bg-green-600/20 text-green-400 border border-green-500/30"
                      : "bg-gold-gradient text-dark-bg hover:shadow-lg hover:shadow-gold/20 hover:scale-[1.02]"
                  }`}
                >
                  {submitted ? (
                    <>Message Ready!</>
                  ) : (
                    <>
                      <Send size={14} /> Send via WhatsApp
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Google Map */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={fadeUp(0.4)}
            className="max-w-5xl mx-auto"
          >
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-dark-border flex items-center justify-between">
                <div>
                  <h3 className="font-serif-display text-lg font-bold text-text-primary">Find Us</h3>
                  <p className="text-text-muted font-sans-body text-xs">{brandData.address}</p>
                </div>
                <a
                  href={brandData.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-gold text-xs font-sans-body font-semibold hover:underline"
                >
                  Get Directions <ExternalLink size={12} />
                </a>
              </div>
              <iframe
                src={brandData.mapEmbedUrl}
                width="100%"
                height="400"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BA Hospitality Location"
              />
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}