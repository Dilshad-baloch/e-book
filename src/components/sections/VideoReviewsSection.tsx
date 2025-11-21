'use client';

import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Star, Quote, Sparkles, Award, TrendingUp } from 'lucide-react';

export function VideoReviewsSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
      
      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Glowing Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 left-10 w-96 h-96 bg-red-600/30 rounded-full blur-3xl"
      />
      
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600/30 rounded-full blur-3xl"
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-24"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-full border border-orange-500/30 mb-6"
          >
            <Sparkles className="w-5 h-5 text-orange-500" />
            <span className="text-orange-400 font-bold text-sm uppercase tracking-wider">
              Client Testimonials
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6"
          >
            What Our Clients
            <span className="block bg-gradient-to-r from-red-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Are Saying
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Real stories from real authors who transformed their dreams into bestsellers
          </motion.p>

          {/* Star Rating */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-2 mt-6"
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, rotate: -180 }}
                whileInView={{ opacity: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <Star className="w-6 h-6 fill-orange-500 text-orange-500" />
              </motion.div>
            ))}
            <span className="ml-3 text-white font-bold text-xl">5.0</span>
            <span className="text-gray-400">/ 5 Based on 500+ Reviews</span>
          </motion.div>
        </motion.div>

        {/* Video Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {/* Video 1 - ✅ WORKING LINK */}
          <VideoReviewCard
            videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            thumbnailSrc="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=600&fit=crop"
            authorName="Sarah Johnson"
            authorTitle="Best Selling Author"
            authorRole="Fiction Writer"
            booksPublished="12+"
            review="Working with TOP SHELF was life-changing! They transformed my manuscript into a bestseller. The team's professionalism and creativity exceeded all expectations. I couldn't have done it without them!"
            delay={0.2}
          />

          {/* Video 2 - ✅ WORKING LINK */}
          <VideoReviewCard
            videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            thumbnailSrc="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop"
            authorName="Michael Chen"
            authorTitle="Award-Winning Writer"
            authorRole="Non-Fiction Author"
            booksPublished="8+"
            review="Incredible service from start to finish! The ghostwriting and editing team brought my vision to life perfectly. The attention to detail was outstanding. Highly recommend to any aspiring author!"
            delay={0.4}
          />
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 max-w-5xl mx-auto"
        >
          {[
            { number: '500+', label: 'Happy Clients', icon: Star },
            { number: '1000+', label: 'Books Published', icon: TrendingUp },
            { number: '50+', label: 'Bestsellers', icon: Award },
            { number: '98%', label: 'Satisfaction Rate', icon: Sparkles },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                {/* Glow Effect */}
                <motion.div
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                  className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
                />

                <div className="relative text-center p-6 rounded-2xl bg-gradient-to-br from-red-600/10 via-orange-600/10 to-red-600/10 border border-white/10 backdrop-blur-sm">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1 + index * 0.1, type: 'spring', stiffness: 200 }}
                  >
                    <Icon className="w-8 h-8 text-orange-500 mx-auto mb-3" />
                  </motion.div>
                  
                  <div className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 font-semibold">{stat.label}</div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// Video Review Card Component - PREMIUM DESIGN
function VideoReviewCard({
  videoSrc,
  thumbnailSrc,
  authorName,
  authorTitle,
  authorRole,
  booksPublished,
  review,
  delay = 0,
}: {
  videoSrc: string;
  thumbnailSrc: string;
  authorName: string;
  authorTitle: string;
  authorRole: string;
  booksPublished: string;
  review: string;
  delay?: number;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className="group relative"
    >
      {/* Main Card Container */}
      <div className="relative">
        {/* Animated Border Glow - ENHANCED */}
        <motion.div
          animate={{
            opacity: [0.4, 0.8, 0.4],
            scale: [1, 1.03, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -inset-[2px] bg-gradient-to-r from-red-600 via-orange-500 via-red-500 to-orange-600 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity"
        />

        {/* Card Content - MAROON/WHITE THEME */}
        <div className="relative bg-gradient-to-br from-gray-900 via-red-950/20 to-gray-900 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
          {/* Video Container */}
          <div
            className="relative aspect-video bg-black overflow-hidden cursor-pointer"
            onMouseEnter={() => setShowControls(true)}
            onMouseLeave={() => setShowControls(false)}
            onClick={togglePlay}
          >
            {/* Video Element */}
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              poster={thumbnailSrc}
              loop
              playsInline
              muted={isMuted}
            >
              <source src={videoSrc} type="video/mp4" />
            </video>

            {/* Overlay Gradient - MAROON THEME */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-red-950/30 to-black/60" />

            {/* Play/Pause Button - ENHANCED */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: isPlaying ? 0 : 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative"
              >
                {/* Glow Ring */}
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="absolute -inset-4 bg-gradient-to-r from-red-600 to-orange-600 rounded-full blur-xl"
                />
                
                {/* Play Button */}
                <div className="relative w-20 h-20 bg-gradient-to-br from-red-600 via-red-500 to-orange-600 rounded-full flex items-center justify-center shadow-2xl border-2 border-white/30">
                  <Play className="w-10 h-10 text-white ml-1" fill="white" />
                </div>
              </motion.div>
            </motion.div>

            {/* Video Controls - MAROON THEME */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: showControls || !isPlaying ? 1 : 0, y: showControls || !isPlaying ? 0 : 20 }}
              className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent"
            >
              <div className="flex items-center justify-between gap-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  className="w-12 h-12 bg-gradient-to-r from-red-600/80 to-orange-600/80 backdrop-blur-xl rounded-full flex items-center justify-center hover:from-red-500 hover:to-orange-500 transition-all border border-white/20 shadow-lg"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 text-white" fill="white" />
                  ) : (
                    <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
                  )}
                </motion.button>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMute();
                    }}
                    className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-red-600/50 transition-all border border-white/20"
                  >
                    {isMuted ? (
                      <VolumeX className="w-5 h-5 text-white" />
                    ) : (
                      <Volume2 className="w-5 h-5 text-white" />
                    )}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFullscreen();
                    }}
                    className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-red-600/50 transition-all border border-white/20"
                  >
                    <Maximize className="w-5 h-5 text-white" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Floating Particles - MAROON THEME */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -120, 0],
                  x: [0, Math.random() * 60 - 30, 0],
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
                className="absolute bottom-0 w-2 h-2 rounded-full blur-sm"
                style={{
                  left: `${Math.random() * 100}%`,
                  background: i % 2 === 0 ? '#dc2626' : '#ea580c',
                }}
              />
            ))}
          </div>

          {/* Review Content - WHITE/MAROON THEME */}
          <div className="p-6 lg:p-8 bg-gradient-to-br from-white/5 to-red-950/10">
            {/* Quote Icon - ENHANCED */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.3, type: 'spring' }}
              className="relative w-14 h-14 mb-6"
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="absolute -inset-2 bg-gradient-to-r from-red-600 to-orange-600 rounded-full blur-lg"
              />
              <div className="relative w-full h-full bg-gradient-to-br from-red-600 to-orange-600 rounded-full flex items-center justify-center border-2 border-white/20 shadow-xl">
                <Quote className="w-7 h-7 text-white" />
              </div>
            </motion.div>

            {/* Review Text */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.4 }}
              className="text-gray-200 text-lg leading-relaxed mb-6 italic font-medium"
            >
              "{review}"
            </motion.p>

            {/* Star Rating */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.5 }}
              className="flex items-center gap-1 mb-6"
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.2, rotate: 20 }}
                >
                  <Star className="w-5 h-5 fill-orange-500 text-orange-500" />
                </motion.div>
              ))}
              <span className="ml-2 text-orange-400 font-bold">5.0</span>
            </motion.div>

            {/* Divider */}
            <div className="h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent mb-6" />

            {/* Author Info - ENHANCED */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.6 }}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                {/* Avatar with Glow - MAROON THEME */}
                <div className="relative">
                  <motion.div
                    animate={{
                      scale: [1, 1.15, 1],
                      opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                    }}
                    className="absolute -inset-1.5 bg-gradient-to-r from-red-600 to-orange-600 rounded-full blur-lg"
                  />
                  <div className="relative w-16 h-16 bg-gradient-to-br from-red-600 via-red-500 to-orange-600 rounded-full flex items-center justify-center text-white font-black text-2xl border-2 border-white/30 shadow-xl">
                    {authorName.charAt(0)}
                  </div>
                </div>

                {/* Author Details */}
                <div>
                  <h4 className="text-white font-bold text-xl mb-1">{authorName}</h4>
                  <p className="text-orange-400 text-sm font-semibold mb-1">{authorTitle}</p>
                  <p className="text-gray-400 text-xs">{authorRole}</p>
                </div>
              </div>

              {/* Books Badge */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-full border border-orange-500/30"
              >
                <div className="text-orange-400 font-black text-lg">{booksPublished}</div>
                <div className="text-gray-400 text-xs font-semibold">Books</div>
              </motion.div>
            </motion.div>
          </div>

          {/* Corner Shine Effect - WHITE THEME */}
          <motion.div
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatDelay: 2,
            }}
            className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-white/30 via-red-400/20 to-transparent rounded-bl-full pointer-events-none"
          />

          {/* Bottom Accent Line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-orange-500 to-red-600" />
        </div>
      </div>
    </motion.div>
  );
}