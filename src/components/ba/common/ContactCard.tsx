"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import Card3D from "@/components/ba/Card3D";

interface ContactCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  href?: string;
  color?: string;
}

export default function ContactCard({
  icon: Icon,
  title,
  value,
  href,
  color = "#D4AF37",
}: ContactCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
    >
      <Card3D
        className="glass-card rounded-2xl border border-dark-border p-5"
        tiltDeg={3}
      >
        <div className="flex items-start gap-4">
          {/* Icon circle */}
          <div
            className="flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${color}18` }}
          >
            <Icon size={20} style={{ color }} strokeWidth={1.8} />
          </div>

          {/* Text content */}
          <div className="min-w-0">
            <p className="font-sans-body text-xs uppercase tracking-[0.2em] text-text-muted mb-1">
              {title}
            </p>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans-body text-sm sm:text-base text-text-primary hover:text-gold transition-colors duration-300"
              >
                {value}
              </a>
            ) : (
              <p className="font-sans-body text-sm sm:text-base text-text-primary">
                {value}
              </p>
            )}
          </div>
        </div>
      </Card3D>
    </motion.div>
  );
}