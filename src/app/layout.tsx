'use client';

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Loader } from "@/components/common/Loader";

const inter = Inter({ 
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  return (
    <html lang="en">
      <body className={inter.className}>
        <AnimatePresence mode="wait">
          {loading && <Loader onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        {!loading && (
          <main className="min-h-screen bg-black text-white overflow-hidden">
            <Navbar />
            {children}
            <Footer />
          </main>
        )}
      </body>
    </html>
  );
}