'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  BookOpen, 
  Home, 
  Briefcase, 
  Image as ImageIcon, 
  DollarSign, 
  Mail, 
  Star,
  Menu,
  X,
  ChevronDown,
  Pen,
  TrendingUp,
  FileText,
  Edit3,
  Globe,
  BookMarked,
  Megaphone,
  Search,
  Video,
  Sparkles
} from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const services = [
    { label: 'Book Cover Design', icon: BookOpen, href: '/services/book-cover' },
    { label: 'Marketing Service', icon: TrendingUp, href: '/services/marketing' },
    { label: 'Article Writing', icon: FileText, href: '/services/article-writing' },
    { label: 'Editing Services', icon: Edit3, href: '/services/editing' },
    { label: 'Ghostwriting', icon: Pen, href: '/services/ghostwriting' },
    { label: 'Web Copywriting', icon: Globe, href: '/services/web-copywriting' },
    { label: 'Magazine Writing', icon: BookMarked, href: '/services/magazine-writing' },
    { label: 'Press Release', icon: Megaphone, href: '/services/press-release' },
    { label: 'SEO Writing', icon: Search, href: '/services/seo-writing' },
    { label: 'Script Writing', icon: Video, href: '/services/script-writing' },
  ];

  const navLinks = [
    { label: 'Home', icon: Home, href: '/' },
    { label: 'Services', icon: Briefcase, href: '/services', hasDropdown: true },
    { label: 'About', icon: ImageIcon, href: '/about-us' },
    { label: 'Blog', icon: DollarSign, href: '/blog' },
    { label: 'Reviews', icon: Star, href: '/reviews' },
    { label: 'Contact', icon: Mail, href: '/contact-us' },
  ];

  return (
    <>
      <div className="w-full px-3 sm:px-4 lg:px-6 pt-4 sm:pt-6 pb-4 relative z-[9999]">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative w-full"
        >
          <motion.nav
            initial={{
              y: -800,
              scaleX: 0.05,
              scaleY: 0.5,
              opacity: 0,
            }}
            animate={{
              y: 0,
              scaleX: 1,
              scaleY: 1,
              opacity: 1,
            }}
            transition={{
              y: {
                type: 'spring',
                damping: 25,
                stiffness: 120,
                duration: 1.2,
              },
              scaleX: {
                type: 'spring',
                damping: 30,
                stiffness: 100,
                delay: 0.5,
                duration: 1.2,
              },
              scaleY: {
                type: 'spring',
                damping: 20,
                stiffness: 150,
                duration: 0.8,
              },
              opacity: {
                duration: 0.6,
              },
            }}
            className="relative w-full bg-black/80 backdrop-blur-2xl rounded-2xl lg:rounded-3xl border border-white/20 shadow-2xl overflow-visible z-[9999]"
          >
            <motion.div
              animate={{
                opacity: [0.3, 0.7, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-red-600/30 via-orange-600/40 to-red-600/30 rounded-full blur-3xl pointer-events-none"
            />

            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:20px_20px]" />
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent overflow-hidden"
            >
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: 'linear',
                }}
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-white to-transparent"
              />
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.3, duration: 1 }}
              className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent overflow-hidden"
            >
              <motion.div
                animate={{ x: ['200%', '-100%'] }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: 'linear',
                }}
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-white to-transparent"
              />
            </motion.div>

            <div className="relative px-4 sm:px-6 lg:px-12 xl:px-16 py-4 sm:py-5 lg:py-6 z-10">
              <div className="flex items-center justify-between gap-4">
                
                {/* ANIMATED LOGO */}
                <Link href="/" className="flex items-center gap-3 sm:gap-4 shrink-0 group">
                  <motion.div
                    initial={{ scale: 0, rotate: -720, opacity: 0, y: -100 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1, y: 0 }}
                    transition={{
                      type: 'spring',
                      damping: 12,
                      stiffness: 100,
                      delay: 1.5,
                      duration: 1.5,
                    }}
                    className="relative"
                  >
                    {/* Outer Rotating Ring 1 */}
                    <motion.div
                      animate={{
                        rotate: 360,
                        scale: [1, 1.15, 1],
                      }}
                      transition={{
                        rotate: { 
                          duration: 10, 
                          repeat: Infinity, 
                          ease: 'linear' 
                        },
                        scale: { 
                          duration: 3, 
                          repeat: Infinity,
                          ease: 'easeInOut'
                        },
                      }}
                      className="absolute -inset-4 sm:-inset-5 bg-gradient-to-r from-red-500 via-orange-500 via-yellow-500 to-red-500 rounded-full opacity-40 blur-2xl"
                    />

                    {/* Outer Rotating Ring 2 */}
                    <motion.div
                      animate={{
                        rotate: -360,
                        scale: [1.1, 1, 1.1],
                      }}
                      transition={{
                        rotate: { 
                          duration: 8, 
                          repeat: Infinity, 
                          ease: 'linear' 
                        },
                        scale: { 
                          duration: 2.5, 
                          repeat: Infinity,
                          ease: 'easeInOut'
                        },
                      }}
                      className="absolute -inset-3 sm:-inset-4 bg-gradient-to-l from-orange-600 via-red-600 to-orange-600 rounded-full opacity-50 blur-xl"
                    />

                    {/* Pulsing Glow */}
                    <motion.div
                      animate={{
                        boxShadow: [
                          '0 0 30px rgba(239, 68, 68, 0.6), 0 0 60px rgba(249, 115, 22, 0.4)',
                          '0 0 60px rgba(249, 115, 22, 0.8), 0 0 90px rgba(239, 68, 68, 0.6)',
                          '0 0 30px rgba(239, 68, 68, 0.6), 0 0 60px rgba(249, 115, 22, 0.4)',
                        ],
                        scale: [1, 1.05, 1],
                      }}
                      transition={{ 
                        duration: 2.5, 
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                      className="absolute -inset-2 rounded-full bg-gradient-to-r from-red-500/20 to-orange-500/20"
                    />

                    {/* Main Logo Container */}
                    <motion.div
                      whileHover={{
                        scale: 1.15,
                        rotateY: 15,
                        rotateX: 10,
                      }}
                      whileTap={{ 
                        scale: 0.9,
                        rotateZ: -5,
                      }}
                      animate={{
                        y: [0, -8, 0],
                      }}
                      transition={{
                        y: {
                          duration: 3,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }
                      }}
                      className="relative w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24"
                      style={{ 
                        perspective: '1000px',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      {/* Spinning Border */}
                      <motion.div
                        animate={{
                          rotate: 360,
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: 'linear'
                        }}
                        className="absolute inset-0 rounded-2xl sm:rounded-3xl border-2 border-orange-500/50"
                        style={{
                          background: 'conic-gradient(from 0deg, transparent, rgba(249, 115, 22, 0.3), transparent)'
                        }}
                      />

                      {/* Gradient Container */}
                      <motion.div
                        animate={{
                          background: [
                            'linear-gradient(135deg, #dc2626 0%, #ea580c 50%, #f97316 100%)',
                            'linear-gradient(135deg, #ea580c 0%, #f97316 50%, #dc2626 100%)',
                            'linear-gradient(135deg, #f97316 0%, #dc2626 50%, #ea580c 100%)',
                            'linear-gradient(135deg, #dc2626 0%, #ea580c 50%, #f97316 100%)',
                          ],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          ease: 'linear'
                        }}
                        className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl"
                      >
                        {/* Logo Image */}
                        <motion.div
                          animate={{
                            scale: [1, 1.05, 1],
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: 'easeInOut'
                          }}
                          className="relative w-full h-full p-2 sm:p-2.5"
                        >
                          <Image
                            src="/Assets/Logo-Png-737x1024 (1).webp"
                            alt="TOP SHELF Logo"
                            fill
                            className="object-contain drop-shadow-2xl relative z-10"
                            priority
                          />
                        </motion.div>

                        {/* Shine Effect */}
                        <motion.div
                          animate={{
                            x: ['-200%', '200%'],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            repeatDelay: 1,
                            ease: 'easeInOut'
                          }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-12"
                          style={{
                            filter: 'blur(2px)'
                          }}
                        />

                        {/* Sparkles */}
                        <motion.div
                          animate={{
                            opacity: [0, 1, 0],
                            scale: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut'
                          }}
                          className="absolute top-1 right-1"
                        >
                          <Sparkles className="w-4 h-4 text-yellow-300" />
                        </motion.div>

                        <motion.div
                          animate={{
                            opacity: [0, 1, 0],
                            scale: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: 1,
                            ease: 'easeInOut'
                          }}
                          className="absolute bottom-1 left-1"
                        >
                          <Sparkles className="w-4 h-4 text-yellow-300" />
                        </motion.div>

                        {/* Rotating Light */}
                        <motion.div
                          animate={{
                            rotate: 360,
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: 'linear'
                          }}
                          className="absolute inset-0"
                          style={{
                            background: 'conic-gradient(from 0deg, transparent 70%, rgba(255,255,255,0.3) 80%, transparent 90%)'
                          }}
                        />
                      </motion.div>
                    </motion.div>

                    {/* Floating Particles */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{
                          y: [0, -30, 0],
                          x: [0, Math.sin(i) * 20, 0],
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.3,
                          ease: 'easeInOut'
                        }}
                        className="absolute w-2 h-2 bg-orange-400 rounded-full blur-sm"
                        style={{
                          top: '50%',
                          left: '50%',
                          transform: `rotate(${i * 45}deg) translateY(-40px)`
                        }}
                      />
                    ))}
                  </motion.div>

                  {/* Animated Text */}
                  <motion.div
                    initial={{ opacity: 0, x: -50, rotateY: -90 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ 
                      delay: 1.8,
                      duration: 0.8,
                      type: 'spring',
                      stiffness: 100
                    }}
                    className="relative"
                  >
                    <motion.div
                      animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: 'linear'
                      }}
                      className="relative"
                    >
                      <span 
                        className="font-black text-xl sm:text-2xl lg:text-3xl tracking-tight bg-gradient-to-r from-white via-orange-200 to-white bg-clip-text text-transparent bg-[length:200%_100%]"
                        style={{
                          backgroundImage: 'linear-gradient(90deg, #ffffff 0%, #fed7aa 25%, #fdba74 50%, #fed7aa 75%, #ffffff 100%)',
                          backgroundSize: '200% 100%',
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                        }}
                      >
                        TOP SHELF
                      </span>
                      
                      <motion.div
                        animate={{
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                        className="absolute inset-0 blur-sm"
                      >
                        <span className="font-black text-xl sm:text-2xl lg:text-3xl tracking-tight text-orange-400">
                          TOP SHELF
                        </span>
                      </motion.div>
                    </motion.div>

                    <motion.div
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: 2.2, duration: 0.8 }}
                      className="relative overflow-hidden"
                    >
                      <motion.div
                        animate={{
                          x: [0, 5, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                        className="text-[10px] sm:text-xs font-bold tracking-widest relative"
                      >
                        <span className="bg-gradient-to-r from-orange-400 via-red-400 to-orange-400 bg-clip-text text-transparent">
                          PREMIUM BOOKS
                        </span>
                        
                        <motion.div
                          animate={{
                            scaleX: [0, 1, 0],
                            x: ['0%', '0%', '100%'],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            repeatDelay: 1
                          }}
                          className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-orange-500 to-red-500 origin-left"
                        />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-2 xl:gap-6">
                  {navLinks.map((item, index) => {
                    const Icon = item.icon;
                    
                    if (item.hasDropdown) {
                      return (
                        <div 
                          key={item.label} 
                          className="relative z-[10000]"
                          onMouseEnter={() => setIsServicesOpen(true)}
                          onMouseLeave={() => setIsServicesOpen(false)}
                        >
                          <motion.div
                            initial={{ scale: 0, y: -50, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            transition={{
                              type: 'spring',
                              damping: 15,
                              stiffness: 200,
                              delay: 1.7 + (index * 0.1),
                            }}
                            whileHover={{ y: -5, scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="relative px-4 xl:px-5 py-3 group cursor-pointer"
                          >
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ 
                                scale: isServicesOpen ? 1 : 0, 
                                opacity: isServicesOpen ? 1 : 0 
                              }}
                              className="absolute inset-0 bg-gradient-to-r from-red-600/10 via-orange-600/20 to-red-600/10 rounded-xl"
                            />
                            
                            <div className="relative flex items-center gap-2.5">
                              <Icon className="w-4 h-4 xl:w-5 xl:h-5 text-gray-400 group-hover:text-orange-500 transition-colors" />
                              <span className="text-gray-300 group-hover:text-white font-bold text-sm xl:text-base transition-colors">
                                {item.label}
                              </span>
                              <motion.div
                                animate={{ rotate: isServicesOpen ? 180 : 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-orange-500 transition-colors" />
                              </motion.div>
                            </div>
                            
                            <motion.div
                              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: isServicesOpen ? '85%' : 0 }}
                              transition={{ duration: 0.3 }}
                            />
                          </motion.div>

                          <AnimatePresence>
                            {isServicesOpen && (
                              <motion.div
                                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                transition={{ duration: 0.3 }}
                                className="absolute top-full left-0 mt-2 w-72 bg-black/95 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-2xl overflow-hidden z-[99999]"
                              >
                                <motion.div
                                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                                  transition={{ duration: 3, repeat: Infinity }}
                                  className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-orange-600/20 blur-xl"
                                />

                                <div className="relative z-10 p-3 space-y-1 max-h-[500px] overflow-y-auto custom-scrollbar">
                                  {services.map((service, idx) => {
                                    const ServiceIcon = service.icon;
                                    return (
                                      <Link
                                        key={service.label}
                                        href={service.href}
                                        onClick={() => setIsServicesOpen(false)}
                                      >
                                        <motion.div
                                          initial={{ opacity: 0, x: -20 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          transition={{ delay: idx * 0.05 }}
                                          whileHover={{ x: 5, scale: 1.02 }}
                                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-red-600/20 hover:to-orange-600/20 transition-all group"
                                        >
                                          <ServiceIcon className="w-5 h-5 text-gray-400 group-hover:text-orange-500 transition-colors flex-shrink-0" />
                                          <span className="font-semibold text-sm">{service.label}</span>
                                        </motion.div>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    return (
                      <Link key={item.label} href={item.href}>
                        <motion.div
                          initial={{ scale: 0, y: -50, opacity: 0 }}
                          animate={{ scale: 1, y: 0, opacity: 1 }}
                          transition={{
                            type: 'spring',
                            damping: 15,
                            stiffness: 200,
                            delay: 1.7 + (index * 0.1),
                          }}
                          whileHover={{ y: -5, scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="relative px-4 xl:px-5 py-3 group"
                        >
                          <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            whileHover={{ scale: 1, opacity: 1 }}
                            className="absolute inset-0 bg-gradient-to-r from-red-600/10 via-orange-600/20 to-red-600/10 rounded-xl"
                          />
                          
                          <div className="relative flex items-center gap-2.5">
                            <Icon className="w-4 h-4 xl:w-5 xl:h-5 text-gray-400 group-hover:text-orange-500 transition-colors" />
                            <span className="text-gray-300 group-hover:text-white font-bold text-sm xl:text-base transition-colors">
                              {item.label}
                            </span>
                          </div>
                          
                          <motion.div
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 rounded-full"
                            initial={{ width: 0 }}
                            whileHover={{ width: '85%' }}
                            transition={{ duration: 0.3 }}
                          />
                        </motion.div>
                      </Link>
                    );
                  })}
                </div>

                {/* CTA Button */}
                <Link href="/contact-us">
                  <motion.button
                    initial={{ scale: 0, rotate: 360, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{
                      type: 'spring',
                      damping: 15,
                      stiffness: 200,
                      delay: 2.3,
                    }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: '0 15px 50px rgba(239, 68, 68, 0.6)',
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="hidden lg:block relative px-6 xl:px-10 py-3 xl:py-4 rounded-xl xl:rounded-2xl font-black text-white text-sm xl:text-base overflow-hidden flex-shrink-0"
                  >
                    <motion.div
                      animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                      }}
                      transition={{ duration: 5, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 bg-[length:200%_100%]"
                    />

                    <motion.div
                      animate={{ x: ['-200%', '200%'] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
                    />

                    <span className="relative z-10">Get Started</span>
                  </motion.button>
                </Link>

                {/* Mobile Menu Button */}
                <motion.button
                  initial={{ scale: 0, rotate: -360 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: 'spring',
                    damping: 15,
                    delay: 2,
                  }}
                  whileTap={{ scale: 0.85, rotate: 180 }}
                  onClick={() => setIsOpen(!isOpen)}
                  className="lg:hidden relative p-2.5 text-white rounded-xl overflow-hidden flex-shrink-0"
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.15, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl"
                  />
                  
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.4 }}
                    className="relative z-10"
                  >
                    {isOpen ? <X size={26} /> : <Menu size={26} />}
                  </motion.div>
                </motion.button>
              </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="lg:hidden border-t border-white/10 backdrop-blur-xl overflow-hidden relative z-[9999]"
                >
                  <div className="px-4 sm:px-6 py-6 space-y-2">
                    {navLinks.map((item, index) => {
                      const Icon = item.icon;
                      
                      if (item.hasDropdown) {
                        return (
                          <div key={item.label}>
                            <motion.button
                              initial={{ x: -100, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ 
                                delay: index * 0.1,
                                type: 'spring',
                                stiffness: 200,
                              }}
                              onClick={() => setIsServicesOpen(!isServicesOpen)}
                              whileTap={{ scale: 0.97, x: 10 }}
                              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-gray-300 hover:text-white rounded-xl transition-all relative overflow-hidden group"
                            >
                              <div className="flex items-center gap-4">
                                <Icon className="w-6 h-6 relative z-10 text-gray-400 group-hover:text-orange-500 transition-colors flex-shrink-0" />
                                <span className="font-bold text-lg relative z-10">{item.label}</span>
                              </div>
                              <motion.div
                                animate={{ rotate: isServicesOpen ? 180 : 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <ChevronDown className="w-5 h-5 text-gray-400" />
                              </motion.div>
                            </motion.button>

                            <AnimatePresence>
                              {isServicesOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="overflow-hidden pl-4 mt-2 space-y-1"
                                >
                                  {services.map((service, idx) => {
                                    const ServiceIcon = service.icon;
                                    return (
                                      <Link
                                        key={service.label}
                                        href={service.href}
                                        onClick={() => {
                                          setIsOpen(false);
                                          setIsServicesOpen(false);
                                        }}
                                      >
                                        <motion.div
                                          initial={{ x: -50, opacity: 0 }}
                                          animate={{ x: 0, opacity: 1 }}
                                          transition={{ delay: idx * 0.05 }}
                                          whileTap={{ scale: 0.97, x: 10 }}
                                          className="flex items-center gap-3 px-5 py-3 text-gray-400 hover:text-white rounded-lg transition-all relative overflow-hidden group"
                                        >
                                          <ServiceIcon className="w-5 h-5 relative z-10 flex-shrink-0 group-hover:text-orange-500 transition-colors" />
                                          <span className="font-semibold text-base relative z-10">{service.label}</span>
                                        </motion.div>
                                      </Link>
                                    );
                                  })}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      }

                      return (
                        <Link 
                          key={item.label} 
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                        >
                          <motion.div
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ 
                              delay: index * 0.1,
                              type: 'spring',
                              stiffness: 200,
                            }}
                            whileTap={{ scale: 0.97, x: 10 }}
                            className="flex items-center gap-4 px-5 py-4 text-gray-300 hover:text-white rounded-xl transition-all relative overflow-hidden group"
                          >
                            <Icon className="w-6 h-6 relative z-10 text-gray-400 group-hover:text-orange-500 transition-colors flex-shrink-0" />
                            <span className="font-bold text-lg relative z-10">{item.label}</span>
                          </motion.div>
                        </Link>
                      );
                    })}
                    
                    <Link href="/contact-us" onClick={() => setIsOpen(false)}>
                      <motion.button
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: navLinks.length * 0.1 + 0.2 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full mt-4 px-6 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-black rounded-xl shadow-xl shadow-red-600/50 text-lg"
                      >
                        Get Started
                      </motion.button>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>
        </motion.div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #dc2626, #ea580c);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #b91c1c, #c2410c);
        }
      `}</style>
    </>
  );
}