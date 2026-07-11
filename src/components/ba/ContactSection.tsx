"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  ArrowRight,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import { brandData } from "@/data/site-data";
import ContactCard from "@/components/ba/common/ContactCard";
import GoogleMap from "@/components/ba/common/GoogleMap";
import SectionHeading from "@/components/ba/common/SectionHeading";

interface ContactSectionProps {
  variant?: "full" | "preview";
}

const contactItems = [
  {
    icon: Phone,
    label: "Phone",
    value: brandData.phone,
    href: `tel:${brandData.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: brandData.email,
    href: `mailto:${brandData.email}`,
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Hotel Himalayan, Jolly Grant, Dehradun",
    href: brandData.mapDirectionsUrl,
    target: "_blank" as const,
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: `Restaurant: ${brandData.businessHours.restaurant}\nBar: ${brandData.businessHours.bar}\nHotel: ${brandData.businessHours.hotel}`,
    href: undefined,
  },
];

const socialLinks = [
  {
    icon: Instagram,
    label: "Instagram",
    href: brandData.socialLinks.instagram,
    color: "#E1306C",
  },
  {
    icon: Facebook,
    label: "Facebook",
    href: brandData.socialLinks.facebook,
    color: "#1877F2",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: brandData.socialLinks.whatsapp,
    color: "#25D366",
  },
];

export default function ContactSection({
  variant = "preview",
}: ContactSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const isPreview = variant === "preview";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello BA Hospitality!%0A%0A*Name:* ${form.name}%0A*Phone:* ${form.phone}%0A%0A${form.message}`;
    window.open(
      `https://wa.me/${brandData.whatsappNumber}?text=${message}`,
      "_blank"
    );
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-20 left-0 w-[350px] h-[350px] rounded-full bg-gold/5 blur-[100px]" />
      </div>

      <div className="section-max relative z-10">
        {/* ─── PREVIEW VARIANT (Home Page) ─── */}
        {isPreview && (
          <>
            <SectionHeading
              overline="Get in Touch"
              title="Contact Us"
              subtitle="We'd love to hear from you — reach out anytime"
            />

            {/* 4 Contact Cards in a row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {contactItems.map((item, i) => (
                <ContactCard
                  key={item.label}
                  icon={item.icon}
                  label={item.label}
                  value={item.value.split("\n")[0]}
                  href={item.href}
                  target={item.target}
                  index={i}
                />
              ))}
            </div>

            {/* Get in Touch CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gold-gradient text-dark-bg font-sans-body font-bold uppercase tracking-wider text-sm hover:shadow-lg hover:shadow-gold/20 transition-all hover:scale-105"
              >
                Get in Touch <ArrowRight size={16} />
              </Link>
            </motion.div>
          </>
        )}

        {/* ─── FULL VARIANT (Contact Page) ─── */}
        {!isPreview && (
          <div className="space-y-16">
            {/* Section: Contact Info Cards */}
            <div>
              <SectionHeading
                overline="Reach Out"
                title="How to Find Us"
                subtitle="Multiple ways to connect — we're always here to help"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {contactItems.map((item, i) => (
                  <ContactCard
                    key={item.label}
                    icon={item.icon}
                    label={item.label}
                    value={item.value}
                    href={item.href}
                    target={item.target}
                    index={i}
                  />
                ))}
              </div>
            </div>

            {/* Section: Map + WhatsApp Form */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Google Maps */}
              <GoogleMap />

              {/* WhatsApp Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.25 }}
              >
                <div className="glass-card rounded-2xl p-6 md:p-8 h-full flex flex-col relative overflow-hidden">
                  {/* Gold top accent */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold-gradient" />

                  {/* Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-[#25D366]/15 flex items-center justify-center">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 text-[#25D366]"
                        fill="currentColor"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-serif-display text-xl font-bold text-text-primary">
                        Send a Message
                      </h3>
                      <p className="text-text-muted font-sans-body text-xs mt-0.5">
                        Delivered via WhatsApp for the fastest response
                      </p>
                    </div>
                  </div>

                  {/* Form */}
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 flex-1 flex flex-col"
                  >
                    <div>
                      <label className="block text-text-secondary font-sans-body text-xs uppercase tracking-wider mb-1.5">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-text-muted/50"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label className="block text-text-secondary font-sans-body text-xs uppercase tracking-wider mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-text-muted/50"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>

                    <div className="flex-1">
                      <label className="block text-text-secondary font-sans-body text-xs uppercase tracking-wider mb-1.5">
                        Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-text-primary font-sans-body text-sm focus:outline-none focus:border-gold/50 transition-colors resize-none placeholder:text-text-muted/50 h-full min-h-[100px]"
                        placeholder="How can we help you?"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={submitted}
                      whileHover={
                        !submitted
                          ? {
                              scale: 1.02,
                              boxShadow: "0 10px 30px rgba(212,175,55,0.2)",
                            }
                          : {}
                      }
                      whileTap={!submitted ? { scale: 0.98 } : {}}
                      className={`w-full py-3.5 rounded-xl font-sans-body font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 transition-all ${
                        submitted
                          ? "bg-green-600/20 text-green-400 border border-green-500/30"
                          : "bg-gold-gradient text-dark-bg shimmer-effect"
                      }`}
                    >
                      {submitted ? (
                        <>Message Sent!</>
                      ) : (
                        <>
                          <Send size={14} /> Send via WhatsApp
                        </>
                      )}
                    </motion.button>
                  </form>
                </div>
              </motion.div>
            </div>

            {/* Section: Social Links */}
            <div>
              <SectionHeading
                overline="Stay Connected"
                title="Follow Us"
                subtitle="Join our community across social media"
              />

              <div className="flex flex-wrap justify-center gap-4 max-w-lg mx-auto">
                {socialLinks.map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      whileHover={{ scale: 1.05, y: -4 }}
                      whileTap={{ scale: 0.97 }}
                      className="glass-card rounded-xl px-6 py-5 flex items-center gap-3 hover:border-gold/20 transition-all duration-300 group min-w-[160px]"
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
                        style={{ backgroundColor: `${social.color}15` }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{ color: social.color }}
                        />
                      </div>
                      <span className="text-text-secondary font-sans-body text-sm font-medium group-hover:text-text-primary transition-colors">
                        {social.label}
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}