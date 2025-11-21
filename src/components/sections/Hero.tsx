'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  BookOpen, 
  Sparkles, 
  Star, 
  Zap,
  Play,
  Users,
  Award,
  Heart,
  Bookmark,
  Share2,
  Flame,
  Crown,
  Target,
  Rocket,
  PartyPopper,
  Gift,
  Eye,
  TrendingUp
} from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen overflow-hidden flex items-center"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <motion.div 
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(to right, #7f1d1d 1px, transparent 1px),
              linear-gradient(to bottom, #7f1d1d 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Floating Particles */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          animate={{
            y: [0, -1200],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 12,
            repeat: Infinity,
            delay: i * 0.15,
          }}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            bottom: -10,
          }}
          className="w-1 h-1 rounded-full bg-red-500"
        />
      ))}

      {/* Blobs */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-r from-red-900/40 to-orange-900/40 blur-3xl"
      />

      {/* 📚📚📚 PROPER BOOK IMAGE - RIGHT SIDE 📚📚📚 */}
      <div className="absolute right-20 top-1/2 -translate-y-1/2 z-50">
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 1, type: 'spring', stiffness: 200 }}
          onHoverStart={() => {
            setIsBookOpen(true);
            setShowConfetti(true);
          }}
          onHoverEnd={() => {
            setIsBookOpen(false);
            setShowConfetti(false);
          }}
          className="relative cursor-pointer group"
          style={{ perspective: '1500px' }}
        >
          {/* Glow Effect */}
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 blur-3xl rounded-full"
          />

          {/* Book Container */}
          <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
            <motion.div
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              {/* CLOSED BOOK */}
              <motion.div
                animate={{
                  rotateY: isBookOpen ? -25 : 0,
                  x: isBookOpen ? -50 : 0,
                }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="relative w-64 h-80"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-yellow-500">
                  <Image
                    src="https://images.unsplash.com/photo-1589998059171-988d887df646?w=500&h=700&fit=crop&q=90"
                    alt="Closed Book"
                    fill
                    className="object-cover"
                    priority
                  />
                  
                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/60" />

                  {/* Book Title on Cover */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                    <motion.div
                      animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <PartyPopper className="w-20 h-20 text-yellow-400 mb-4" />
                    </motion.div>
                    <h3 className="text-white font-black text-2xl text-center mb-2 drop-shadow-2xl">
                      OPEN ME!
                    </h3>
                    <p className="text-yellow-400 text-lg">🎉</p>
                  </div>
                </div>
              </motion.div>

              {/* OPEN BOOK */}
              <motion.div
                animate={{
                  rotateY: isBookOpen ? 25 : 0,
                  x: isBookOpen ? 50 : 0,
                  opacity: isBookOpen ? 1 : 0,
                }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="absolute top-0 left-0 w-64 h-80"
                style={{ transformStyle: 'preserve-3d', pointerEvents: isBookOpen ? 'auto' : 'none' }}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-yellow-500">
                  <Image
                    src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&h=700&fit=crop&q=90"
                    alt="Open Book"
                    fill
                    className="object-cover"
                    priority
                  />
                  
                  {/* Light Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-black/20" />

                  {/* Content on Open Book */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: isBookOpen ? 1 : 0 }}
                      transition={{ delay: 0.3, type: 'spring' }}
                    >
                      <Sparkles className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                      <h3 className="text-gray-900 font-black text-3xl mb-3">
                        Welcome!
                      </h3>
                      <p className="text-gray-700 font-bold text-sm leading-relaxed">
                        🎊 Start your reading<br/>
                        journey today!<br/>
                        ✨ Unlimited access<br/>
                        📚 Thousands of books
                      </p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Congratulations Message */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0 }}
              animate={{
                opacity: isBookOpen ? 1 : 0,
                y: isBookOpen ? -120 : -20,
                scale: isBookOpen ? 1 : 0,
              }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="absolute -top-32 left-1/2 -translate-x-1/2 whitespace-nowrap z-50"
            >
              <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white px-12 py-6 rounded-3xl font-black text-3xl shadow-2xl border-4 border-white relative overflow-hidden">
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
                />
                <div className="relative z-10 flex items-center gap-4">
                  <motion.span
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    🎉
                  </motion.span>
                  CONGRATULATIONS!
                  <motion.span
                    animate={{ rotate: [360, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    🎊
                  </motion.span>
                </div>
              </div>
            </motion.div>

            {/* Confetti Rain */}
            {showConfetti && [...Array(60)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: 0,
                  y: 0,
                  scale: 0,
                  rotate: 0,
                }}
                animate={{
                  x: (Math.random() - 0.5) * 500,
                  y: -300 - Math.random() * 300,
                  scale: [0, 1, 1, 0],
                  rotate: Math.random() * 720,
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 3,
                  delay: i * 0.02,
                  ease: 'easeOut',
                }}
                className="absolute top-40 left-32 pointer-events-none"
              >
                <div
                  className={`w-4 h-4 ${Math.random() > 0.5 ? 'rounded-full' : 'rotate-45'}`}
                  style={{
                    backgroundColor: ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#f59e0b'][i % 8],
                  }}
                />
              </motion.div>
            ))}

            {/* Stars Burst */}
            {isBookOpen && [...Array(16)].map((_, i) => (
              <motion.div
                key={`star-${i}`}
                initial={{ scale: 0, rotate: 0 }}
                animate={{
                  scale: [0, 1.5, 0],
                  rotate: [0, 180, 360],
                  x: Math.cos((i * 360) / 16 * Math.PI / 180) * 150,
                  y: Math.sin((i * 360) / 16 * Math.PI / 180) * 150,
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.05,
                }}
                className="absolute top-40 left-32"
              >
                <Star className="w-10 h-10 text-yellow-400 fill-yellow-400" />
              </motion.div>
            ))}

            {/* Continuous Sparkles */}
            {isBookOpen && [...Array(25)].map((_, i) => (
              <motion.div
                key={`sparkle-${i}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [0, 2, 0],
                  opacity: [0, 1, 0],
                  x: (Math.random() - 0.5) * 250,
                  y: (Math.random() - 0.5) * 250,
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.06,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                }}
                className="absolute top-40 left-32"
              >
                <Sparkles className="w-8 h-8 text-yellow-400" />
              </motion.div>
            ))}

            {/* Floating Hearts */}
            {isBookOpen && [...Array(10)].map((_, i) => (
              <motion.div
                key={`heart-${i}`}
                initial={{ y: 0, opacity: 0 }}
                animate={{
                  y: -200,
                  opacity: [0, 1, 0],
                  x: Math.sin(i) * 50,
                }}
                transition={{
                  duration: 3,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
                className="absolute bottom-0 left-32"
              >
                <Heart className="w-6 h-6 text-red-500 fill-red-500" />
              </motion.div>
            ))}
          </div>

          {/* Instruction Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute -bottom-20 left-1/2 -translate-x-1/2 whitespace-nowrap"
          >
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-white text-base font-black text-center bg-gradient-to-r from-red-600 to-orange-600 px-8 py-4 rounded-full border-2 border-white/30 shadow-2xl"
            >
              👆 Hover to Open Book!
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Content */}
          <div className="space-y-8">
            
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-red-900/90 to-orange-800/90 backdrop-blur-xl rounded-full border-2 border-red-600/50 shadow-2xl"
              >
                <Flame className="w-5 h-5 text-orange-400" />
                <span className="text-white font-black text-sm tracking-wider">
                  #1 DIGITAL LIBRARY PLATFORM
                </span>
                <Crown className="w-5 h-5 text-yellow-400" />
              </motion.div>
            </motion.div>

            {/* Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-6xl sm:text-7xl lg:text-8xl font-black leading-none"
              >
                <span className="block text-white">Discover</span>
                <motion.span
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="block mt-2 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent bg-[length:200%_auto]"
                >
                  Endless
                </motion.span>
                <span className="block mt-2 text-white">Stories</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-xl md:text-2xl text-gray-400 font-semibold max-w-xl"
              >
                Access 10,000+ premium eBooks. Read anywhere, anytime.
              </motion.p>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex items-center gap-8 flex-wrap"
            >
              {[
                { value: '10K+', label: 'Books', icon: BookOpen, color: 'from-red-600 to-orange-600' },
                { value: '50K+', label: 'Readers', icon: Users, color: 'from-orange-600 to-yellow-600' },
                { value: '4.9', label: 'Rating', icon: Star, color: 'from-yellow-600 to-red-600' },
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.15, y: -10 }}
                    className="flex items-center gap-3"
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-2xl`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="text-3xl font-black text-white">{stat.value}</p>
                      <p className="text-sm text-gray-400 font-semibold">{stat.label}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-5 bg-gradient-to-r from-red-900 to-orange-800 rounded-2xl font-black text-lg text-white shadow-2xl flex items-center justify-center gap-3"
              >
                <Rocket className="w-5 h-5" />
                Start Reading Free
                <ArrowRight className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-5 bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-2xl font-black text-lg text-white flex items-center gap-3 justify-center"
              >
                <Play className="w-5 h-5" />
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="flex items-center gap-6 flex-wrap"
            >
              <p className="text-sm text-gray-500 font-semibold flex items-center gap-2">
                <Target className="w-4 h-4 text-orange-500" />
                Trusted by:
              </p>
              {['Amazon', 'Google', 'Microsoft', 'Apple'].map((brand, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.15, y: -5 }}
                  className="px-4 py-2 bg-white/5 backdrop-blur-xl rounded-lg border border-white/10"
                >
                  <span className="text-gray-400 font-bold text-sm">{brand}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Book Display WITH ROTATING ICONS */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -30, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="relative"
            >
              {/* ULTRA MEGA Glow Effect */}
              <motion.div
                animate={{
                  scale: [1, 1.8, 1],
                  opacity: [0.4, 0.8, 0.4],
                  rotate: [0, 180, 360],
                }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 via-yellow-500 to-red-500 blur-[120px] rounded-full"
              />

              {/* 🔥🔥🔥 ROTATING RINGS 🔥🔥🔥 */}
              {[1, 2, 3].map((ring) => (
                <motion.div
                  key={ring}
                  animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
                  transition={{ 
                    duration: 15 + ring * 5, 
                    repeat: Infinity, 
                    ease: 'linear' 
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div 
                    className={`border-2 border-dashed rounded-full`}
                    style={{
                      width: `${450 + ring * 50}px`,
                      height: `${450 + ring * 50}px`,
                      borderColor: ring % 3 === 0 ? '#ef4444' : ring % 3 === 1 ? '#f97316' : '#eab308',
                      opacity: 0.2,
                    }}
                  />
                </motion.div>
              ))}

              {/* 🌟🌟🌟 ORBITING ICONS 🌟🌟🌟 */}
              {[Sparkles, Star, Zap, Award, Gift, Eye, TrendingUp, Heart].map((Icon, i) => (
                <motion.div
                  key={i}
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: i * 0.5,
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    width: '500px',
                    height: '500px',
                  }}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.3, 1],
                      rotate: [-360, 0],
                    }}
                    transition={{
                      scale: { duration: 2, repeat: Infinity },
                      rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                    }}
                    className="absolute"
                    style={{
                      top: `${10 + Math.sin((i * 360) / 8 * Math.PI / 180) * 40}%`,
                      left: `${10 + Math.cos((i * 360) / 8 * Math.PI / 180) * 40}%`,
                    }}
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl flex items-center justify-center shadow-2xl border-2 border-white/20">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </motion.div>
                </motion.div>
              ))}

              {/* Main Book Card */}
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.08, rotateY: 20 }}
                  className="relative w-96 h-[550px] rounded-3xl overflow-hidden shadow-2xl"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=1200&fit=crop&q=100"
                    alt="Featured Book"
                    fill
                    className="object-cover"
                    priority
                    quality={100}
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  {/* Top Buttons */}
                  <div className="absolute top-6 right-6 flex gap-3">
                    {[Heart, Bookmark, Share2].map((Icon, i) => (
                      <motion.button
                        key={i}
                        whileHover={{ scale: 1.3 }}
                        className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border-2 border-white/30"
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </motion.button>
                    ))}
                  </div>

                  {/* Bestseller Badge */}
                  <div className="absolute top-6 left-6">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-2xl text-sm font-black flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      BESTSELLER
                    </div>
                  </div>

                  {/* Bottom Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="flex items-center gap-2 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-white text-lg font-black bg-gradient-to-r from-yellow-400 to-orange-500 px-3 py-1 rounded-full">
                        4.9
                      </span>
                    </div>

                    <h3 className="text-4xl font-black text-white mb-2">
                      The Midnight Library
                    </h3>
                    <p className="text-orange-400 text-lg font-semibold mb-6">
                      by Matt Haig
                    </p>

                    <button className="w-full py-5 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl font-black text-white text-lg flex items-center justify-center gap-3">
                      <Rocket className="w-5 h-5" />
                      Read Now
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <p className="text-gray-500 text-sm font-semibold mb-2">Scroll to explore</p>
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center p-2 mx-auto">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-2 bg-gradient-to-b from-red-500 to-orange-500 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}