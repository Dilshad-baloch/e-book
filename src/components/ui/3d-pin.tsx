// src/app/ui/3d-pin.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";

export function PinContainer({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className="relative z-50"
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
        variants={{
          rest: { scale: 1 },
          hover: { scale: 1.05 },
        }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <div className="relative h-80 w-72 overflow-hidden rounded-xl border border-white/[0.1] bg-white/[0.05] p-4">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-red-700 via-red-800 to-red-900 opacity-50" />
          <div className="relative z-10 h-full w-full">
            {children}
          </div>
        </div>
      </motion.a>
      <motion.div
        className="absolute bottom-0 left-1/2 mb-4 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-white shadow-lg"
        variants={{
          rest: { y: 0 },
          hover: { y: -10 },
        }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-red-700"
        >
          <path d="M5 12l5 5L20 7" />
        </svg>
      </motion.div>
    </motion.div>
  );
}