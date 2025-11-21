'use client';

import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Check, Star, Sparkles, Zap, Award, Users, BookOpen, PenTool, Shield, MessageCircle, Heart, Quote, ChevronLeft, ChevronRight, Eye, TrendingUp, Clock, Target, Play } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

const servicesData: Record<string, any> = {
  'ghostwriting': {
    title: 'Professional Ghostwriting',
    subtitle: 'Your Story, Expertly Written',
    description: 'We transform your ideas into compelling books that captivate readers and establish your authority.',
    heroImage: '/Assets/contentWritingBanner.png',
    features: [
      { icon: <BookOpen />, title: 'Fiction & Non-Fiction', desc: 'Any genre, professionally crafted', color: 'from-blue-500 to-cyan-500' },
      { icon: <PenTool />, title: 'Biography & Memoir', desc: 'Your life story, beautifully told', color: 'from-purple-500 to-pink-500' },
      { icon: <Award />, title: 'Business Books', desc: 'Establish your expertise', color: 'from-green-500 to-emerald-500' },
      { icon: <Shield />, title: '100% Confidential', desc: 'Your secrets are safe', color: 'from-red-500 to-orange-500' },
      { icon: <Check />, title: 'Unlimited Revisions', desc: 'Until you\'re satisfied', color: 'from-yellow-500 to-orange-500' },
      { icon: <Zap />, title: 'Fast Delivery', desc: '60-90 day turnaround', color: 'from-indigo-500 to-purple-500' }
    ],
    circleBooks: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80',
      'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&q=80',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80',
      'https://images.unsplash.com/photo-1519682577862-22b62b24e493?w=400&q=80',
      'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=80',
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&q=80'
    ],
    books: [
      { img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80', title: 'The Midnight Hour', author: 'Sarah Johnson', rating: 4.9, sales: '15,000+' },
      { img: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=600&q=80', title: 'Business Unleashed', author: 'Mike Torres', rating: 4.8, sales: '10,000+' },
      { img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80', title: 'Life Stories', author: 'Emma Rodriguez', rating: 5.0, sales: '20,000+' },
    ],
    testimonials: [
      { name: 'Sarah Mitchell', role: 'Bestselling Author', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80', text: 'TopShelfEbook turned my ideas into a #1 bestseller. The team was professional, creative, and delivered beyond my expectations.', result: '15,000+ copies sold', rating: 5 },
      { name: 'Michael Chen', role: 'Business Entrepreneur', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80', text: 'Professional service from start to finish. My book is now helping thousands grow their business. Highly recommend!', result: 'Featured in Forbes', rating: 5 },
      { name: 'Emma Davis', role: 'Life Coach', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80', text: 'My book is now helping thousands achieve their goals. Thank you TopShelfEbook for making my dream a reality!', result: '10,000+ readers', rating: 5 }
    ],
    stats: [
      { number: '500+', label: 'Books Written', icon: <BookOpen /> },
      { number: '98%', label: 'Satisfaction', icon: <Heart /> },
      { number: '24/7', label: 'Support', icon: <MessageCircle /> }
    ]
  }
};

export default function ServicePage() {
  const params = useParams();
  const slug = params.slug as string;
  const service = servicesData[slug] || servicesData['ghostwriting'];

  const [rotation, setRotation] = useState(0);
  const [currentTest, setCurrentTest] = useState(0);

  const heroRef = useRef(null);
  const featRef = useRef(null);
  const bookRef = useRef(null);
  const testRef = useRef(null);
  const ctaRef = useRef(null);

  const isHero = useInView(heroRef, { once: true });
  const isFeat = useInView(featRef, { once: true });
  const isBook = useInView(bookRef, { once: true });
  const isTest = useInView(testRef, { once: true });
  const isCta = useInView(ctaRef, { once: true });

  // Auto-rotate circle gallery
  useEffect(() => {
    const int = setInterval(() => setRotation(p => p + 60), 3000);
    return () => clearInterval(int);
  }, []);

  useEffect(() => {
    const int = setInterval(() => setCurrentTest(p => (p + 1) % service.testimonials.length), 5000);
    return () => clearInterval(int);
  }, [service.testimonials.length]);

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      
      {/* 1. HERO - 500px with Circular Book Gallery */}
      <section ref={heroRef} className="relative h-[500px] flex items-center bg-gradient-to-br from-[#800020] via-[#a0153e] to-[#5c0016]">
        <div className="absolute inset-0">
          <Image src={service.heroImage} alt="" fill className="object-cover opacity-20" priority />
        </div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full"
              initial={{ 
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
                y: Math.random() * 500,
              }}
              animate={{ 
                y: [null, -600],
                opacity: [0, 1, 0],
              }}
              transition={{ 
                duration: Math.random() * 8 + 5, 
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left - Content */}
            <motion.div 
              initial={{ opacity: 0, x: -100 }} 
              animate={isHero ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1 }}
            >
              <Link href="/services" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-4 transition text-sm">
                <ArrowLeft className="w-4 h-4" /> Back
              </Link>
              
              <motion.div 
                initial={{ scale: 0 }} 
                animate={isHero ? { scale: 1 } : {}}
                transition={{ delay: 0.3, type: "spring" }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-4 py-1.5 rounded-full mb-4 border border-white/20"
              >
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-medium">{service.subtitle}</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={isHero ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="text-4xl md:text-5xl font-bold text-white mb-3"
              >
                {service.title}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={isHero ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
                className="text-base text-white/80 mb-6 leading-relaxed"
              >
                {service.description}
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={isHero ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 }}
                className="flex gap-3"
              >
                <Link href="/contact-us">
                  <motion.button 
                    whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(255,255,255,0.3)" }} 
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2.5 bg-white text-[#800020] font-semibold rounded-full text-sm shadow-lg flex items-center gap-2"
                  >
                    <Zap className="w-4 h-4" /> Get Started
                  </motion.button>
                </Link>
                <motion.button 
                  whileHover={{ scale: 1.05 }} 
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2.5 border-2 border-white text-white font-semibold rounded-full text-sm backdrop-blur-sm flex items-center gap-2"
                >
                  <Play className="w-4 h-4" /> Watch Demo
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right - Circular Book Gallery */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isHero ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, type: "spring" }}
              className="relative h-[400px] hidden lg:block"
            >
              {/* Center Circle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl z-20">
                <BookOpen className="w-16 h-16 text-white" />
              </div>

              {/* Rotating Book Circles */}
              <motion.div
                className="relative w-full h-full"
                animate={{ rotate: rotation }}
                transition={{ duration: 1, ease: "easeInOut" }}
              >
                {service.circleBooks.map((img: string, i: number) => {
                  const angle = (i * 360) / service.circleBooks.length;
                  const radius = 150;
                  const x = Math.cos((angle * Math.PI) / 180) * radius;
                  const y = Math.sin((angle * Math.PI) / 180) * radius;

                  return (
                    <motion.div
                      key={i}
                      className="absolute top-1/2 left-1/2"
                      style={{
                        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                      }}
                      whileHover={{ scale: 1.3, zIndex: 30 }}
                    >
                      <motion.div
                        animate={{ rotate: -rotation }}
                        transition={{ duration: 1, ease: "easeInOut" }}
                        className="relative w-24 h-24 rounded-full overflow-hidden shadow-2xl border-4 border-white/30 hover:border-yellow-400 transition-all"
                      >
                        <Image src={img} alt={`Book ${i + 1}`} fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      </motion.div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FEATURES - White */}
      <section ref={featRef} className="py-20 px-6 bg-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-64 h-64 bg-[#800020] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.1, 0.3],
              }}
              transition={{
                duration: Math.random() * 10 + 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={isFeat ? { opacity: 1, y: 0 } : {}} 
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={isFeat ? { scale: 1 } : {}}
              transition={{ type: "spring", stiffness: 200 }}
              className="inline-block bg-[#800020] text-white px-5 py-2 rounded-full text-sm font-medium mb-4"
            >
              What You Get
            </motion.div>
            <h2 className="text-4xl font-bold text-gray-900 mb-3">Premium Features</h2>
            <div className="w-20 h-1 bg-[#800020] mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((f: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                animate={isFeat ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: i * 0.1, type: "spring" }}
                whileHover={{ 
                  y: -15, 
                  scale: 1.05,
                  rotate: [0, -2, 2, 0],
                  transition: { duration: 0.3 }
                }}
                className="relative group"
              >
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 transition-all relative overflow-hidden">
                  {/* Animated Gradient Background */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-10`}
                    initial={false}
                    animate={{ opacity: 0 }}
                    whileHover={{ opacity: 0.1 }}
                  />
                  
                  {/* Floating Icon */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                    className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${f.color} text-white mb-4 relative z-10 shadow-lg`}
                  >
                    <div className="w-6 h-6">{f.icon}</div>
                  </motion.div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2 relative z-10">{f.title}</h3>
                  <p className="text-gray-600 text-sm relative z-10">{f.desc}</p>

                  {/* Shine Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PORTFOLIO - Maroon (Image + Content Split) */}
      <section ref={bookRef} className="py-20 px-6 bg-gradient-to-br from-[#800020] via-[#a0153e] to-[#5c0016] relative overflow-hidden">
        {/* Animated Orbs */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-96 h-96 rounded-full"
            style={{
              background: `radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 200 - 100],
              y: [0, Math.random() * 200 - 100],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={isBook ? { opacity: 1, y: 0 } : {}} 
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={isBook ? { scale: 1, rotate: 0 } : {}}
              transition={{ type: "spring", stiffness: 200 }}
              className="inline-block bg-white/10 backdrop-blur-md text-white px-5 py-2 rounded-full text-sm font-medium mb-4 border border-white/20"
            >
              Our Portfolio
            </motion.div>
            <h2 className="text-4xl font-bold text-white mb-3">Success Stories</h2>
            <div className="w-20 h-1 bg-white mx-auto" />
          </motion.div>

          <div className="space-y-16">
            {service.books.map((b: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
                animate={isBook ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.3, type: "spring" }}
                className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Image Side */}
                <motion.div 
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`relative ${i % 2 === 1 ? 'md:order-2' : ''}`}
                >
                  <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl group">
                    <Image src={b.img} alt={b.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                    
                    {/* Floating Badge */}
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute top-6 right-6 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-xl"
                    >
                      <Star className="w-4 h-4 fill-gray-900" />
                      {b.rating}
                    </motion.div>
                    
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <div className="text-2xl font-bold mb-1">{b.title}</div>
                      <div className="text-sm opacity-80">{b.author}</div>
                    </div>

                    {/* Glow Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-yellow-400/20 to-orange-500/20 blur-xl" />
                  </div>
                </motion.div>

                {/* Content Side */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={isBook ? { opacity: 1 } : {}}
                  transition={{ delay: i * 0.3 + 0.3 }}
                  className={`text-white ${i % 2 === 1 ? 'md:order-1' : ''}`}
                >
                  <motion.h3 
                    className="text-3xl font-bold mb-4"
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {b.title}
                  </motion.h3>
                  <p className="text-base opacity-90 mb-6 leading-relaxed">
                    A stunning example of professional quality work that delivers exceptional results and exceeds client expectations. This project showcases our expertise and dedication.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <motion.div 
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                    >
                      <TrendingUp className="w-6 h-6 mb-2 text-green-400" />
                      <div className="text-xl font-bold">{b.sales}</div>
                      <div className="text-xs opacity-70">Copies Sold</div>
                    </motion.div>
                    <motion.div 
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                    >
                      <Star className="w-6 h-6 mb-2 text-yellow-400" />
                      <div className="text-xl font-bold">{b.rating}★</div>
                      <div className="text-xs opacity-70">Rating</div>
                    </motion.div>
                  </div>
                  
                  <Link href="/contact-us">
                    <motion.button 
                      whileHover={{ scale: 1.05, x: 5 }} 
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-white text-[#800020] font-semibold rounded-full text-sm flex items-center gap-2 shadow-xl"
                    >
                      <Zap className="w-4 h-4" /> Start Your Project
                    </motion.button>
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS - White */}
      <section ref={testRef} className="py-20 px-6 bg-white relative overflow-hidden">
        {/* Floating Icons */}
        {[Quote, Star, Heart].map((Icon, i) => (
          <motion.div
            key={i}
            className="absolute text-[#800020]/5"
            style={{
              left: `${20 + i * 30}%`,
              top: `${20 + i * 20}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Icon className="w-24 h-24" />
          </motion.div>
        ))}

        <div className="container mx-auto max-w-5xl relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={isTest ? { opacity: 1, y: 0 } : {}} 
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              animate={isTest ? { scale: 1, rotate: 0 } : {}}
              transition={{ type: "spring", stiffness: 200 }}
              className="inline-block bg-[#800020] text-white px-5 py-2 rounded-full text-sm font-medium mb-4"
            >
              Client Reviews
            </motion.div>
            <h2 className="text-4xl font-bold text-gray-900 mb-3">What Clients Say</h2>
            <div className="w-20 h-1 bg-[#800020] mx-auto" />
          </motion.div>

          <div className="relative">
            <div className="overflow-hidden">
              <motion.div 
                className="flex" 
                animate={{ x: `${-currentTest * 100}%` }} 
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {service.testimonials.map((t: any, i: number) => (
                  <div key={i} className="min-w-full px-4">
                    <motion.div 
                      whileHover={{ y: -10, scale: 1.02 }}
                      className="bg-gradient-to-br from-white to-gray-50 p-10 rounded-3xl shadow-2xl border border-gray-100 relative overflow-hidden"
                    >
                      {/* Animated Background Gradient */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-[#800020]/5 to-transparent"
                        animate={{
                          opacity: [0.5, 0.8, 0.5],
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />

                      <div className="relative z-10">
                        <motion.div 
                          className="flex gap-1 mb-6 justify-center"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3, type: "spring" }}
                        >
                          {[...Array(t.rating)].map((_, j) => (
                            <motion.div
                              key={j}
                              animate={{ rotate: [0, 360] }}
                              transition={{ duration: 2, delay: j * 0.1 }}
                            >
                              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                            </motion.div>
                          ))}
                        </motion.div>
                        
                        <Quote className="w-12 h-12 text-[#800020]/20 mx-auto mb-4" />
                        
                        <p className="text-base text-gray-700 italic mb-8 text-center leading-relaxed">"{t.text}"</p>
                        
                        <div className="flex items-center justify-center gap-4 mb-6">
                          <motion.div 
                            whileHover={{ scale: 1.2, rotate: 360 }}
                            className="w-16 h-16 rounded-full overflow-hidden border-4 border-[#800020]"
                          >
                            <Image src={t.img} alt={t.name} width={64} height={64} className="object-cover" />
                          </motion.div>
                          <div>
                            <div className="text-lg font-bold text-gray-900">{t.name}</div>
                            <div className="text-sm text-gray-600">{t.role}</div>
                          </div>
                        </div>
                        
                        <motion.div 
                          whileHover={{ scale: 1.05 }}
                          className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-4 text-center border border-green-200"
                        >
                          <Award className="w-6 h-6 text-green-600 mx-auto mb-2" />
                          <div className="font-bold text-green-700 text-sm">{t.result}</div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="flex justify-center items-center gap-6 mt-8">
              <motion.button 
                whileHover={{ scale: 1.2, rotate: -10 }} 
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentTest(p => (p - 1 + service.testimonials.length) % service.testimonials.length)} 
                className="bg-[#800020] text-white p-3 rounded-full shadow-xl"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              
              <div className="flex gap-2">
                {service.testimonials.map((_: any, i: number) => (
                  <motion.button 
                    key={i} 
                    onClick={() => setCurrentTest(i)}
                    animate={{ scale: currentTest === i ? 1.2 : 1 }}
                    className={`h-2 rounded-full transition-all ${currentTest === i ? 'w-8 bg-[#800020]' : 'w-2 bg-gray-300'}`} 
                  />
                ))}
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.2, rotate: 10 }} 
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentTest(p => (p + 1) % service.testimonials.length)} 
                className="bg-[#800020] text-white p-3 rounded-full shadow-xl"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA - Maroon */}
      <section ref={ctaRef} className="py-20 px-6 bg-gradient-to-br from-[#800020] via-[#a0153e] to-[#5c0016] relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src={service.heroImage} alt="" fill className="object-cover opacity-10" />
        </div>
        
        {/* Animated Gradient Orbs */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 400,
              height: 400,
              left: `${i * 40}%`,
              top: `${i * 30}%`,
              background: `radial-gradient(circle, ${i === 0 ? 'rgba(251, 191, 36, 0.2)' : i === 1 ? 'rgba(249, 115, 22, 0.2)' : 'rgba(236, 72, 153, 0.2)'} 0%, transparent 70%)`
            }}
            animate={{
              scale: [1, 1.5, 1],
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
        
        <div className="container mx-auto text-center relative z-10 max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 50 }} 
            animate={isCta ? { opacity: 1, y: 0 } : {}}
          >
            <motion.div 
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }} 
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-8"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            
            <motion.h2 
              className="text-4xl font-bold text-white mb-4"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Ready to Get Started?
            </motion.h2>
            <p className="text-base text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied clients who transformed their vision into reality
            </p>

            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <Link href="/contact-us">
                <motion.button 
                  whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }} 
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-white text-[#800020] font-semibold rounded-full text-sm shadow-2xl flex items-center gap-2"
                >
                  <Zap className="w-5 h-5" /> Get Started Now
                </motion.button>
              </Link>
              <motion.button 
                whileHover={{ scale: 1.1 }} 
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full text-sm backdrop-blur-sm flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" /> Schedule Call
              </motion.button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-white">
              {['No commitment', 'Money-back guarantee', '24/7 support'].map((t, i) => (
                <motion.div 
                  key={i} 
                  className="flex items-center gap-2 text-sm"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isCta ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.2 }}
                  whileHover={{ scale: 1.1, x: 5 }}
                >
                  <motion.div 
                    className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                  >
                    <Check className="w-3 h-3 text-white" />
                  </motion.div>
                  <span>{t}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}