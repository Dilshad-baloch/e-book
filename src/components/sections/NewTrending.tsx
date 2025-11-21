"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { BookOpen, Star, MapPin, Globe as GlobeIcon } from "lucide-react";
import Image from "next/image";
import type { GlobeConfig, WorldProps } from "../ui/globe";

const World = dynamic(() => import("../ui/globe").then((m) => m.World), {
  ssr: false,
});

// ==================== TYPES ====================
interface Book {
  id: number;
  title: string;
  author: string;
  rating: string;
  images: string[];
  currentImageIndex: number;
}

interface Location {
  city: string;
  country: string;
  lat: number;
  lng: number;
  flag: string;
}

// ==================== DATA ====================
const MAROON_COLORS = {
  primary: "#7f1d1d",
  secondary: "#991b1b",
  accent: "#b91c1c",
  light: "#dc2626",
} as const;

const BOOK_IMAGES = [
  "/Assets/1e6f4a5a5e88f216c59a63804fd25b882e2166b4.jpg",
  "/Assets/6a421c7d2d8618b272355c7dfb44f869fca74215.jpg",
  "/Assets/7d312b893102d5d55541899b85c5dea7d73f8e4c.jpg",
];

const BOOKS_DATA: Book[] = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    rating: "4.8",
    images: BOOK_IMAGES,
    currentImageIndex: 0,
  },
  {
    id: 2,
    title: "The Seven Husbands",
    author: "Taylor Jenkins Reid",
    rating: "4.7",
    images: BOOK_IMAGES,
    currentImageIndex: 0,
  },
  {
    id: 3,
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    rating: "4.8",
    images: BOOK_IMAGES,
    currentImageIndex: 0,
  },
  {
    id: 4,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    rating: "4.5",
    images: BOOK_IMAGES,
    currentImageIndex: 0,
  },
  {
    id: 5,
    title: "Becoming",
    author: "Michelle Obama",
    rating: "4.9",
    images: BOOK_IMAGES,
    currentImageIndex: 0,
  },
  {
    id: 6,
    title: "The Alchemist",
    author: "Paulo Coelho",
    rating: "4.6",
    images: BOOK_IMAGES,
    currentImageIndex: 0,
  },
];

const LOCATIONS: Location[] = [
  { city: "New York", country: "USA", lat: 40.7128, lng: -74.006, flag: "🇺🇸" },
  { city: "Los Angeles", country: "USA", lat: 34.0522, lng: -118.2437, flag: "🇺🇸" },
  { city: "London", country: "UK", lat: 51.5072, lng: -0.1276, flag: "🇬🇧" },
  { city: "Paris", country: "France", lat: 48.8566, lng: 2.3522, flag: "🇫🇷" },
  { city: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, flag: "🇯🇵" },
  { city: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093, flag: "🇦🇺" },
  { city: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708, flag: "🇦🇪" },
  { city: "Singapore", country: "Singapore", lat: 1.3521, lng: 103.8198, flag: "🇸🇬" },
];

const GLOBE_CONFIG: GlobeConfig = {
  pointSize: 8,
  globeColor: MAROON_COLORS.primary,
  showAtmosphere: true,
  atmosphereColor: MAROON_COLORS.secondary,
  atmosphereAltitude: 0.15,
  emissive: MAROON_COLORS.primary,
  emissiveIntensity: 0.1,
  shininess: 0.9,
  polygonColor: "rgba(127,29,29,0.7)",
  ambientLight: MAROON_COLORS.secondary,
  directionalLeftLight: MAROON_COLORS.light,
  directionalTopLight: MAROON_COLORS.accent,
  pointLight: MAROON_COLORS.light,
  arcTime: 2000,
  arcLength: 0.9,
  rings: 1,
  maxRings: 3,
  initialPosition: { lat: 40.7128, lng: -74.006 },
  autoRotate: true,
  autoRotateSpeed: 1,
};

const SAMPLE_ARCS = [
  // From New York to major cities
  {
    order: 1,
    startLat: 40.7128,
    startLng: -74.006,
    endLat: 51.5072,
    endLng: -0.1276,
    arcAlt: 0.3,
    color: MAROON_COLORS.light,
  },
  {
    order: 2,
    startLat: 40.7128,
    startLng: -74.006,
    endLat: 48.8566,
    endLng: 2.3522,
    arcAlt: 0.35,
    color: MAROON_COLORS.accent,
  },
  {
    order: 3,
    startLat: 40.7128,
    startLng: -74.006,
    endLat: 35.6762,
    endLng: 139.6503,
    arcAlt: 0.5,
    color: MAROON_COLORS.secondary,
  },
  {
    order: 4,
    startLat: 40.7128,
    startLng: -74.006,
    endLat: 25.2048,
    endLng: 55.2708,
    arcAlt: 0.4,
    color: MAROON_COLORS.primary,
  },
  // From Los Angeles
  {
    order: 5,
    startLat: 34.0522,
    startLng: -118.2437,
    endLat: -33.8688,
    endLng: 151.2093,
    arcAlt: 0.4,
    color: MAROON_COLORS.light,
  },
  {
    order: 6,
    startLat: 34.0522,
    startLng: -118.2437,
    endLat: 35.6762,
    endLng: 139.6503,
    arcAlt: 0.3,
    color: MAROON_COLORS.accent,
  },
  {
    order: 7,
    startLat: 34.0522,
    startLng: -118.2437,
    endLat: 1.3521,
    endLng: 103.8198,
    arcAlt: 0.5,
    color: MAROON_COLORS.secondary,
  },
  // Cross connections
  {
    order: 8,
    startLat: 51.5072,
    startLng: -0.1276,
    endLat: 1.3521,
    endLng: 103.8198,
    arcAlt: 0.4,
    color: MAROON_COLORS.primary,
  },
  {
    order: 9,
    startLat: 48.8566,
    startLng: 2.3522,
    endLat: 25.2048,
    endLng: 55.2708,
    arcAlt: 0.35,
    color: MAROON_COLORS.light,
  },
  {
    order: 10,
    startLat: 35.6762,
    startLng: 139.6503,
    endLat: -33.8688,
    endLng: 151.2093,
    arcAlt: 0.3,
    color: MAROON_COLORS.accent,
  },
];

// ==================== COMPONENTS ====================

const BookCard: React.FC<{
  book: Book;
  isSelected: boolean;
  onSelect: () => void;
  delay: number;
  currentImage: string;
}> = ({ book, isSelected, onSelect, delay, currentImage }) => (
  <motion.div
    initial={{ opacity: 0, y: -100, rotate: -10 }}
    animate={{ opacity: 1, y: 0, rotate: 0 }}
    transition={{
      delay,
      type: "spring",
      stiffness: 100,
    }}
    className="relative"
  >
    <motion.button
      onClick={onSelect}
      whileHover={{ scale: 1.05, y: -8 }}
      whileTap={{ scale: 0.95 }}
      className={`relative w-full h-56 rounded-xl overflow-hidden transition-all ${
        isSelected
          ? "ring-4 ring-red-900 shadow-2xl"
          : "ring-2 ring-gray-200 shadow-lg"
      } bg-white`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImage}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <Image
            src={currentImage}
            alt={book.title}
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

      <div className="relative z-10 h-full flex flex-col justify-between p-4">
        <div className="w-10 h-10 bg-gradient-to-br from-red-900 to-red-800 rounded-lg flex items-center justify-center shadow-lg">
          <BookOpen className="w-5 h-5 text-white" />
        </div>

        <div>
          <h4 className="text-sm font-bold text-white mb-1 line-clamp-2 drop-shadow-lg">
            {book.title}
          </h4>
          <p className="text-xs text-white/90 truncate drop-shadow">{book.author}</p>
          <div className="flex items-center mt-2">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-white ml-1 text-xs font-bold">{book.rating}</span>
          </div>
        </div>
      </div>

      {isSelected && (
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -inset-1 ring-4 ring-red-500 rounded-xl"
        />
      )}
    </motion.button>

    <AnimatePresence>
      {isSelected && (
        <motion.div
          initial={{ opacity: 0, scale: 0, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0, y: -10 }}
          className="absolute -top-16 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap shadow-2xl z-50"
        >
          {book.title}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

// ==================== MAIN COMPONENT ====================
export function NewTrending() {
  const [selectedBook, setSelectedBook] = useState<number | null>(null);
  const [books, setBooks] = useState(BOOKS_DATA);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  // Rotate images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setBooks((prevBooks) =>
        prevBooks.map((book) => ({
          ...book,
          currentImageIndex: (book.currentImageIndex + 1) % book.images.length,
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#FFFAE8] via-[#FFF5E1] to-[#FFFAE8] overflow-hidden py-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, ${MAROON_COLORS.primary} 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-red-900/10 to-red-800/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-orange-900/10 to-red-900/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SINGLE CENTERED HEADING */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-900 to-red-800 rounded-full shadow-lg">
              <GlobeIcon className="w-4 h-4 text-yellow-300" />
              <span className="text-white text-sm font-black tracking-wide">
                GLOBAL DISTRIBUTION
              </span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-4"
          >
            <span className="text-gray-900">Trending </span>
            <span className="bg-gradient-to-r from-red-900 via-red-700 to-red-900 bg-clip-text text-transparent">
              Worldwide
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-700 max-w-2xl mx-auto"
          >
            Our books reach readers across the globe. Explore connections from USA to major cities worldwide.
          </motion.p>
        </div>

        {/* GRID LAYOUT */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* LEFT: GLOBE */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Globe Container */}
            <div className="relative w-full h-[500px] lg:h-[600px]">
              <World data={SAMPLE_ARCS} globeConfig={GLOBE_CONFIG} />

              {/* Location Tooltips - Floating around globe */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="relative w-full h-full">
                  {LOCATIONS.map((location, i) => {
                    const angle = (i / LOCATIONS.length) * 360;
                    const radius = 45; // percentage from center
                    const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
                    const y = 50 + radius * Math.sin((angle * Math.PI) / 180);

                    return (
                      <motion.div
                        key={location.city}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 + 0.5 }}
                        className="absolute pointer-events-auto"
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          transform: "translate(-50%, -50%)",
                        }}
                        onMouseEnter={() => setHoveredLocation(location.city)}
                        onMouseLeave={() => setHoveredLocation(null)}
                      >
                        {/* Marker Dot */}
                        <motion.div
                          whileHover={{ scale: 1.5 }}
                          className="relative w-4 h-4 cursor-pointer"
                        >
                          <div className="absolute inset-0 bg-red-600 rounded-full shadow-lg" />
                          <motion.div
                            animate={{
                              scale: [1, 2, 1],
                              opacity: [0.7, 0, 0.7],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 bg-red-500 rounded-full"
                          />
                        </motion.div>

                        {/* Tooltip */}
                        <AnimatePresence>
                          {hoveredLocation === location.city && (
                            <motion.div
                              initial={{ opacity: 0, y: 10, scale: 0.8 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 10, scale: 0.8 }}
                              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50 pointer-events-none"
                            >
                              <div className="bg-gray-900 text-white px-4 py-2.5 rounded-lg shadow-2xl whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4 text-red-400" />
                                  <div>
                                    <div className="font-bold text-sm flex items-center gap-1.5">
                                      <span className="text-lg">{location.flag}</span>
                                      <span>{location.city}</span>
                                    </div>
                                    <div className="text-xs text-gray-400">
                                      {location.country}
                                    </div>
                                  </div>
                                </div>
                                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { label: "Countries", value: "50+" },
                { label: "Readers", value: "1M+" },
                { label: "Books", value: "10K+" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.5 }}
                  className="text-center p-4 bg-white/50 backdrop-blur rounded-xl border border-red-900/20 shadow-lg"
                >
                  <div className="text-2xl font-black text-red-900">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: BOOK CARDS */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {books.map((book, index) => (
                <BookCard
                  key={book.id}
                  book={book}
                  isSelected={selectedBook === book.id}
                  onSelect={() =>
                    setSelectedBook((prev) => (prev === book.id ? null : book.id))
                  }
                  delay={index * 0.1}
                  currentImage={book.images[book.currentImageIndex]}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}