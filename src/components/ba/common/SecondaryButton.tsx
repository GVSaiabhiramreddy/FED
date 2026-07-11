"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode, MouseEventHandler } from "react";

interface SecondaryButtonProps {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  href?: string;
  className?: string;
}

function ButtonInner({ children }: { children: ReactNode }) {
  return (
    <span className="font-sans-body font-semibold text-sm uppercase tracking-[0.15em] text-gold">
      {children}
    </span>
  );
}

export default function SecondaryButton({
  children,
  onClick,
  href,
  className = "",
}: SecondaryButtonProps) {
  const baseClasses =
    "relative inline-flex items-center justify-center px-8 py-3.5 rounded-2xl border border-gold/35 bg-transparent text-gold transition-all duration-300 cursor-pointer hover:border-gold/60 hover:shadow-[0_8px_30px_rgba(212,175,55,0.15)]";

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
          className={`${baseClasses} inline-flex w-full justify-center`}
        >
          <ButtonInner>{children}</ButtonInner>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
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