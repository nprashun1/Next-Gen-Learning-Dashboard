"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },
};

interface BentoGridProps {
  children: React.ReactNode;
}

export default function BentoGrid({ children }: BentoGridProps) {
  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl mx-auto px-4 pb-24 md:pb-8"
    >
      {children}
    </motion.main>
  );
}

interface BentoTileProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoTile({ children, className = "" }: BentoTileProps) {
  return (
    <motion.article
      variants={itemVariants}
      whileHover={{
        y: -4,
        scale: 1.015,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className={`glass-card rounded-2xl relative overflow-hidden flex flex-col group p-6 ${className}`}
    >
      <div className="absolute -inset-px bg-gradient-to-tr from-cyan-500/0 via-violet-500/0 to-cyan-500/0 group-hover:from-cyan-500/10 group-hover:via-cyan-500/5 group-hover:to-violet-500/15 rounded-2xl transition-all duration-300 pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-zinc-950/20 group-hover:bg-zinc-950/0 transition-colors duration-300 pointer-events-none -z-10" />

      <div className="relative z-10 flex flex-col h-full w-full">
        {children}
      </div>
    </motion.article>
  );
}
