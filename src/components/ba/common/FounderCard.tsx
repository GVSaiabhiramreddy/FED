"use client";

import { motion } from "framer-motion";
import Card3D from "../Card3D";

interface FounderCardProps {
  name: string;
  role: string;
  description: string;
  vision?: string;
  image?: string | null;
  index: number;
}

const founderAccents = [
  { accent: "#D4AF37", glow: "rgba(212,175,55,0.15)", ring: "rgba(212,175,55,0.2)" },
  { accent: "#E8C84A", glow: "rgba(232,200,74,0.15)", ring: "rgba(232,200,74,0.2)" },
  { accent: "#c9a227", glow: "rgba(201,162,39,0.15)", ring: "rgba(201,162,39,0.2)" },
];

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export default function FounderCard({
  name,
  role,
  description,
  vision,
  image,
  index,
}: FounderCardProps) {
  const colors = founderAccents[index % founderAccents.length];

  return (
    <Card3D
      className="glass-card rounded-2xl overflow-hidden h-full relative flex flex-col"
      glowColor={colors.glow}
    >
      {/* Top accent line */}
      <div
        className="h-1 shrink-0"
        style={{
          background: `linear-gradient(to right, transparent, ${colors.accent}, transparent)`,
        }}
      />

      {/* Avatar section */}
      <div className="relative flex justify-center py-10 bg-dark-surface/40">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent" />
        <div className="relative">
          <motion.div
            className="absolute -inset-3 rounded-full"
            style={{ border: `2px solid ${colors.ring}` }}
            animate={{ scale: [1, 1.08, 1], opacity: [0.5, 1, 0.5] }}
            transition={{
              type: "tween",
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5,
            }}
          />
          <motion.div
            className="absolute -inset-6 rounded-full"
            style={{ border: `1px solid ${colors.ring}` }}
            animate={{ scale: [1.05, 1.15, 1.05], opacity: [0.2, 0.5, 0.2] }}
            transition={{
              type: "tween",
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5 + 0.3,
            }}
          />
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-28 h-28 rounded-full object-cover border-2 border-gold/30"
            />
          ) : (
            <div
              className="w-28 h-28 rounded-full flex items-center justify-center text-3xl font-bold font-serif-display"
              style={{
                backgroundColor: `${colors.accent}20`,
                color: colors.accent,
                boxShadow: `0 0 30px ${colors.glow}`,
              }}
            >
              {getInitials(name)}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-serif-display text-xl font-bold text-text-primary mb-1">
          {name}
        </h3>
        <p
          className="font-sans-body text-sm uppercase tracking-wider mb-4"
          style={{ color: colors.accent }}
        >
          {role}
        </p>
        <p className="text-text-secondary font-sans-body text-sm leading-relaxed mb-4">
          {description}
        </p>
        {vision && (
          <div className="mt-auto pt-4 border-t border-dark-border">
            <p className="text-text-muted font-sans-body text-xs uppercase tracking-wider mb-1.5">
              Vision
            </p>
            <p className="text-text-secondary font-sans-body text-sm leading-relaxed italic">
              &ldquo;{vision}&rdquo;
            </p>
          </div>
        )}
      </div>
    </Card3D>
  );
}