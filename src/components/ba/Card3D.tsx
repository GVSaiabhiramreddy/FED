"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Card3DProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  tiltDeg?: number;
}

export default function Card3D({
  children,
  className = "",
  glowColor = "rgba(212,175,55,0.12)",
  tiltDeg = 6,
}: Card3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConfig = { stiffness: 180, damping: 22, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [0, 1], [tiltDeg, -tiltDeg]), springConfig);
  const rotateY = useSpring(useTransform(x, [0, 1], [-tiltDeg, tiltDeg]), springConfig);

  /* Glare/shine follows cursor */
  const glareX = useSpring(useTransform(x, [0, 1], [0, 100]), { stiffness: 280, damping: 30 });
  const glareY = useSpring(useTransform(y, [0, 1], [0, 100]), { stiffness: 280, damping: 30 });
  const glareOpacity = useSpring(0, { stiffness: 280, damping: 30 });

  /* Dynamic shadow elevation on hover */
  const shadowZ = useSpring(isHovered ? 1 : 0, { stiffness: 150, damping: 20 });

  const handleMouseEnter = () => {
    glareOpacity.set(0.7);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
    glareOpacity.set(0);
    setIsHovered(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    x.set(px);
    y.set(py);
  };

  return (
    <motion.div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        boxShadow: isHovered
          ? `0 20px 50px rgba(0,0,0,0.4), 0 8px 20px rgba(0,0,0,0.3), 0 0 30px ${glowColor}`
          : `0 4px 15px rgba(0,0,0,0.2), 0 0 15px ${glowColor}`,
      }}
      className={`relative ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      {children}
      {/* 3D glare/shine effect — moves with cursor */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
        style={{ opacity: glareOpacity }}
      >
        <motion.div
          className="absolute w-48 h-48 rounded-full"
          style={{
            left: glareX,
            top: glareY,
            x: "-50%",
            y: "-50%",
            background: `radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.05) 40%, transparent 70%)`,
          }}
        />
      </motion.div>
      {/* Bottom edge highlight for depth */}
      <motion.div
        className="pointer-events-none absolute bottom-0 left-[10%] right-[10%] h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
          opacity: glareOpacity,
        }}
      />
    </motion.div>
  );
}