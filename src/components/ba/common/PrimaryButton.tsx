"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode, MouseEventHandler } from "react";

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  href?: string;
  className?: string;
  type?: "button" | "submit";
  target?: string;
  rel?: string;
}

function ButtonInner({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="absolute inset-0 bg-gold-gradient" />
      {/* Shine sweep on hover — animated via CSS group-hover */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <div
          className="absolute w-40 h-full -top-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
            animation: "shine-sweep 0.8s ease-in-out forwards",
          }}
        />
      </div>
      <span className="relative z-10 font-sans-body font-semibold text-sm uppercase tracking-[0.15em] text-dark-bg">
        {children}
      </span>
    </>
  );
}

export default function PrimaryButton({
  children,
  onClick,
  href,
  className = "",
  type = "button",
  target,
  rel,
}: PrimaryButtonProps) {
  const baseClasses =
    "group relative inline-flex items-center justify-center px-8 py-3.5 rounded-2xl overflow-hidden cursor-pointer";

  if (href) {
    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`inline-block ${className}`}
      >
        <Link
          href={href}
          target={target}
          rel={rel}
          className={`${baseClasses} inline-flex w-full justify-center`}
        >
          <ButtonInner>{children}</ButtonInner>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`${baseClasses} ${className}`}
    >
      <ButtonInner>{children}</ButtonInner>
    </motion.button>
  );
}