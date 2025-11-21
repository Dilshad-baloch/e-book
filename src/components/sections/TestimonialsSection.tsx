"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

export function TestimonialsSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-b from-red-950 via-red-900 to-red-950">
      
      {/* Simple Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      {/* Header */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-yellow-500/20 border border-yellow-500/30 mb-6"
        >
          <span className="text-yellow-300 text-sm font-bold">⭐ TESTIMONIALS</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-5xl lg:text-6xl font-black text-white mb-4"
        >
          What Our Readers Say
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 text-lg max-w-2xl mx-auto"
        >
          Join thousands of satisfied readers
        </motion.p>
      </div>

      {/* Moving Cards Container */}
      <div className="relative">
        
        {/* Fade Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-red-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-red-900 to-transparent z-10 pointer-events-none" />

        {/* Scrolling Cards */}
        <div className="flex overflow-hidden">
          <motion.div
            animate={{
              x: [0, -2400],
            }}
            transition={{
              x: {
                duration: 40,
                repeat: Infinity,
                ease: "linear",
              },
            }}
            className="flex gap-6 px-6"
          >
            {/* Duplicate cards for infinite loop */}
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex-shrink-0 w-[400px] bg-gradient-to-br from-black/60 to-red-950/40 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl hover:shadow-red-500/20 hover:border-red-500/30 transition-all duration-300"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  
                  {/* Rating on Image */}
                  <div className="absolute bottom-4 left-4 flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  {/* Quote Icon */}
                  <Quote className="w-10 h-10 text-yellow-400/30 mb-3" />

                  {/* Testimonial Text */}
                  <p className="text-gray-200 text-base leading-relaxed mb-6 line-clamp-3">
                    "{testimonial.quote}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    {/* Avatar */}
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center shadow-lg`}>
                      <span className="text-white font-black text-sm">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>

                    {/* Name & Title */}
                    <div>
                      <h4 className="text-white font-bold text-sm">
                        {testimonial.name}
                      </h4>
                      <p className="text-gray-400 text-xs">
                        {testimonial.title}
                      </p>
                    </div>

                    {/* Verified */}
                    <div className="ml-auto w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="flex flex-wrap justify-center gap-12">
          {[
            { number: "50K+", label: "Happy Readers" },
            { number: "4.9/5", label: "Average Rating" },
            { number: "10K+", label: "Books Available" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="text-center"
            >
              <div className="text-5xl font-black text-yellow-400 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-300 font-semibold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "TopShelf eBook has completely transformed my reading habits! The vast collection keeps me engaged every day.",
    name: "Sarah Johnson",
    title: "Book Enthusiast",
    image: "/Assets/1-1-180x300.webp",
    color: "from-pink-500 to-rose-500",
  },
  {
    quote:
      "I've been using TopShelf for over a year now. The quality of content is amazing and always up-to-date.",
    name: "Michael Chen",
    title: "Digital Reader",
    image: "/Assets/2-1-180x300.webp",
    color: "from-blue-500 to-cyan-500",
  },
  {
    quote:
      "As an avid reader, TopShelf stands out from the rest. The curated collections are absolutely perfect.",
    name: "Emily Rodriguez",
    title: "Literature Professor",
    image: "/Assets/3-1-180x300.webp",
    color: "from-purple-500 to-violet-500",
  },
  {
    quote:
      "Exceptional customer service and seamless reading experience across all my devices. Highly recommended!",
    name: "David Thompson",
    title: "Tech Professional",
    image: "/Assets/4-1-180x300.webp",
    color: "from-orange-500 to-amber-500",
  },
  {
    quote:
      "The variety is mind-blowing! From self-help to fiction, everything I need is here in one place.",
    name: "Jennifer Martinez",
    title: "Content Writer",
    image: "/Assets/5-1-180x300.webp",
    color: "from-green-500 to-emerald-500",
  },
  {
    quote:
      "Discovered TopShelf last month and already hooked! The recommendations are always spot-on.",
    name: "Robert Williams",
    title: "Business Owner",
    image: "/Assets/6-1-180x300.webp",
    color: "from-red-500 to-pink-500",
  },
];