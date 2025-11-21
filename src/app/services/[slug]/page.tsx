'use client';

import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Check, Star, Sparkles, Zap, Award, Users, TrendingUp, BookOpen, PenTool, Target, Shield, Clock, MessageCircle, Heart, Quote, ChevronLeft, ChevronRight, Eye, Download, Edit3, Feather, Briefcase, Plus, Minus } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

const servicesData: Record<string, any> = {
  'ghostwriting': {
    title: 'Ghostwriting Services',
    subtitle: 'Transform Your Ideas Into Bestselling Books',
    description: 'Professional ghostwriters who bring your stories to life with compelling narratives and authentic voice that resonates with readers worldwide.',
    heroImage: 'https://images.unsplash.com/photo-1513001900722-370f803f498d?w=1920&q=80', // Books library
    features: [
      { 
        icon: <BookOpen className="w-12 h-12" />, 
        title: 'Fiction & Non-Fiction', 
        desc: 'Expertly crafted stories in any genre or style', 
        color: 'from-blue-500 to-cyan-500' 
      },
      { 
        icon: <Feather className="w-12 h-12" />, 
        title: 'Biography & Memoir', 
        desc: 'Your life story told with authenticity', 
        color: 'from-purple-500 to-pink-500' 
      },
      { 
        icon: <Briefcase className="w-12 h-12" />, 
        title: 'Business Books', 
        desc: 'Establish authority in your industry', 
        color: 'from-green-500 to-emerald-500' 
      },
      { 
        icon: <Edit3 className="w-12 h-12" />, 
        title: 'Custom Content', 
        desc: 'Perfectly tailored to your voice', 
        color: 'from-yellow-500 to-orange-500' 
      },
      { 
        icon: <Check className="w-12 h-12" />, 
        title: 'Unlimited Revisions', 
        desc: 'Perfect every single detail', 
        color: 'from-red-500 to-pink-500' 
      },
      { 
        icon: <Shield className="w-12 h-12" />, 
        title: 'Full Confidentiality', 
        desc: '100% privacy guaranteed', 
        color: 'from-indigo-500 to-purple-500' 
      }
    ],
    bookImages: [
      { 
        url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80', 
        title: 'The Midnight Chronicles', 
        author: 'Sarah Mitchell',
        sales: '15,000+ copies'
      },
      { 
        url: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=800&q=80', 
        title: 'Business Mastery', 
        author: 'James Chen',
        sales: '10,000+ copies'
      },
      { 
        url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80', 
        title: 'Life Unfiltered', 
        author: 'Emma Rodriguez',
        sales: '20,000+ copies'
      },
      { 
        url: 'https://images.unsplash.com/photo-1519682577862-22b62b24e493?w=800&q=80', 
        title: 'Journey of Champions', 
        author: 'Michael Torres',
        sales: '8,000+ copies'
      },
      { 
        url: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=800&q=80', 
        title: 'The Learning Path', 
        author: 'Dr. Lisa Anderson',
        sales: '12,000+ copies'
      },
      { 
        url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80', 
        title: 'Shadows & Light', 
        author: 'David Williams',
        sales: '18,000+ copies'
      }
    ],
    testimonials: [
      {
        name: 'Sarah Mitchell',
        role: 'Bestselling Fiction Author',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
        rating: 5,
        text: 'TopShelfEbook transformed my rough ideas into a beautifully written memoir that became an Amazon #1 bestseller! Their ghostwriting team understood my voice perfectly and brought my story to life in ways I never imagined possible.',
        result: 'Amazon #1 Bestseller',
        sales: '15,000+ copies sold'
      },
      {
        name: 'Michael Chen',
        role: 'Business Entrepreneur',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        rating: 5,
        text: 'I had zero time to write but wanted to share my business journey. TopShelfEbook captured my voice perfectly and delivered a book that exceeded all expectations!',
        result: 'Featured in Forbes',
        sales: '10,000+ copies sold'
      },
      {
        name: 'Emma Williams',
        role: 'First-Time Author',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
        rating: 5,
        text: 'My debut novel was a dream come true thanks to TopShelfEbook. Professional, creative, and incredibly talented! They brought my characters to life.',
        result: 'Goodreads Choice',
        sales: '8,000+ copies sold'
      },
      {
        name: 'Dr. David Rodriguez',
        role: 'Motivational Speaker',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
        rating: 5,
        text: 'Writing a book was always on my bucket list. TopShelfEbook made it happen seamlessly! The team understood my message perfectly.',
        result: 'International Bestseller',
        sales: '22,000+ copies sold'
      },
      {
        name: 'Lisa Anderson',
        role: 'Health Coach',
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80',
        rating: 5,
        text: 'The expertise and dedication are unmatched. My wellness guide became a category bestseller within weeks!',
        result: 'Category Bestseller',
        sales: '12,000+ copies sold'
      },
      {
        name: 'James Thompson',
        role: 'Tech Leader',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
        rating: 5,
        text: 'From concept to publication, everything was handled professionally. My book is now required reading in universities!',
        result: 'University Curriculum',
        sales: '18,000+ copies sold'
      }
    ],
    faqs: [
      {
        question: 'How long does the ghostwriting process take?',
        answer: 'The timeline depends on the project scope. A typical 50,000-word book takes 60-90 days. We provide a detailed timeline during our initial consultation and keep you updated throughout the process.'
      },
      {
        question: 'Will I own the rights to my book?',
        answer: 'Absolutely! You retain 100% copyright ownership of your book. We provide complete confidentiality and transfer all rights to you upon project completion.'
      },
      {
        question: 'How do you match me with a ghostwriter?',
        answer: 'We carefully review your project requirements, genre, and voice preferences. Our AI algorithm and editorial team then match you with a writer who specializes in your specific niche and style.'
      },
      {
        question: 'Can I communicate with my ghostwriter?',
        answer: 'Yes! We encourage direct communication. You\'ll have regular check-ins via email, phone, or video calls to ensure the project aligns with your vision.'
      },
      {
        question: 'What if I\'m not satisfied with the writing?',
        answer: 'We offer unlimited revisions until you\'re 100% satisfied. Our goal is to exceed your expectations, and we work tirelessly to achieve that.'
      },
      {
        question: 'Do you provide editing and publishing services?',
        answer: 'Yes! We offer comprehensive services including developmental editing, copy editing, proofreading, cover design, formatting, and publishing assistance for all major platforms.'
      }
    ],
    stats: [
      { number: '500+', label: 'Books Written', icon: <BookOpen className="w-10 h-10" />, color: 'from-blue-500 to-cyan-500' },
      { number: '98%', label: 'Client Satisfaction', icon: <Heart className="w-10 h-10" />, color: 'from-red-500 to-pink-500' },
      { number: '50+', label: 'Expert Writers', icon: <Users className="w-10 h-10" />, color: 'from-purple-500 to-pink-500' },
      { number: '24/7', label: 'Support', icon: <MessageCircle className="w-10 h-10" />, color: 'from-green-500 to-emerald-500' }
    ]
  }
};

export default function ServicePage() {
  const params = useParams();
  const slug = params.slug as string;
  const service = servicesData[slug] || servicesData['ghostwriting'];

  const [rotationAngle, setRotationAngle] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const featuresRef = useRef(null);
  const booksRef = useRef(null);
  const testimonialsRef = useRef(null);
  const faqRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.3 });
  const isFeaturesInView = useInView(featuresRef, { once: true, amount: 0.3 });
  const isBooksInView = useInView(booksRef, { once: true, amount: 0.2 });
  const isTestimonialsInView = useInView(testimonialsRef, { once: true, amount: 0.2 });
  const isFaqInView = useInView(faqRef, { once: true, amount: 0.3 });

  // Auto-rotate book gallery
  useEffect(() => {
    const interval = setInterval(() => {
      setRotationAngle((prev) => prev + 60);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % service.testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + service.testimonials.length) % service.testimonials.length);
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image 
            src={service.heroImage}
            alt={service.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#800020]/98 via-[#a0153e]/95 to-[#5c0016]/98" />
        </div>

        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              initial={{ 
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              }}
              animate={{ 
                y: [null, -1000],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0]
              }}
              transition={{ 
                duration: Math.random() * 10 + 8, 
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, type: "spring", stiffness: 50 }}
            className="text-center max-w-6xl mx-auto"
          >
            <Link href="/services" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-10 transition-all group">
              <motion.div whileHover={{ x: -8 }}>
                <ArrowLeft className="w-6 h-6" />
              </motion.div>
              <span className="font-semibold text-lg">Back to Services</span>
            </Link>

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl text-white px-10 py-5 rounded-full mb-10 border-2 border-white/20 shadow-2xl"
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Sparkles className="w-7 h-7 text-yellow-400" />
              </motion.div>
              <span className="font-black text-2xl">{service.subtitle}</span>
            </motion.div>

            <motion.h1 
              className="text-6xl md:text-8xl lg:text-9xl font-black mb-10 text-white leading-none drop-shadow-2xl"
              initial={{ opacity: 0, y: 50 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              {service.title}
            </motion.h1>

            <motion.p 
              className="text-2xl lg:text-3xl text-white/95 mb-14 leading-relaxed font-medium max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              animate={isHeroInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
            >
              {service.description}
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center mb-20"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
            >
              <Link href="/contact-us">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-14 py-7 bg-white text-[#800020] font-black rounded-full text-2xl shadow-2xl flex items-center gap-4"
                >
                  <Zap className="w-7 h-7" />
                  Get Started Now
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => booksRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="px-14 py-7 border-4 border-white text-white font-black rounded-full text-2xl backdrop-blur-sm flex items-center gap-4"
              >
                <Eye className="w-7 h-7" />
                View Portfolio
              </motion.button>
            </motion.div>

            <motion.div 
              className="grid grid-cols-2 lg:grid-cols-4 gap-6"
              initial={{ opacity: 0, y: 50 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.1 }}
            >
              {service.stats.map((stat: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 1.3 + index * 0.15, type: "spring" }}
                  whileHover={{ scale: 1.15, y: -10 }}
                  className="bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-3xl p-8"
                >
                  <motion.div
                    className="text-6xl mb-4 text-white flex justify-center"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, delay: index * 0.5 }}
                  >
                    {stat.icon}
                  </motion.div>
                  <div className="text-5xl font-black text-white mb-2">{stat.number}</div>
                  <div className="text-white/80 font-bold text-lg">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS SECTION - MAROON */}
      <section ref={statsRef} className="py-28 px-6 bg-gradient-to-r from-[#800020] via-[#a0153e] to-[#800020]">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-20"
          >
            <h2 className="text-6xl lg:text-7xl font-black text-white mb-6">
              Trusted By Thousands
            </h2>
            <div className="w-40 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* 3. FEATURES SECTION - WHITE */}
      <section ref={featuresRef} className="py-36 px-6 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isFeaturesInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-24"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isFeaturesInView ? { opacity: 1, scale: 1 } : {}}
              className="inline-block mb-6"
            >
              <div className="bg-gradient-to-r from-[#800020] to-[#a0153e] text-white px-8 py-4 rounded-full font-black text-xl flex items-center gap-3 shadow-xl">
                <Sparkles className="w-6 h-6" /> Premium Features
              </div>
            </motion.div>
            <h2 className="text-6xl lg:text-8xl font-black text-[#800020] mb-8">
              What You Get
            </h2>
            <div className="w-40 h-3 bg-gradient-to-r from-[#800020] to-[#a0153e] mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {service.features.map((feature: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                animate={isFeaturesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, type: "spring" }}
                whileHover={{ scale: 1.1, y: -20 }}
                className="bg-gradient-to-br from-white to-gray-50 p-12 rounded-3xl shadow-2xl border-2 border-gray-100 hover:border-[#800020] transition-all"
              >
                <motion.div
                  className={`text-8xl mb-8 bg-gradient-to-r ${feature.color} bg-clip-text text-transparent flex justify-center`}
                  whileHover={{ scale: 1.4, rotate: 360 }}
                  transition={{ duration: 0.8 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-3xl font-black text-[#800020] mb-4 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center text-xl">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ROTATING BOOK GALLERY - MAROON */}
      <section ref={booksRef} className="py-36 px-6 bg-gradient-to-br from-[#800020] via-[#a0153e] to-[#5c0016] relative overflow-hidden">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isBooksInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-24"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isBooksInView ? { opacity: 1, scale: 1 } : {}}
              className="inline-block mb-6"
            >
              <div className="bg-white/10 backdrop-blur-xl text-white px-8 py-4 rounded-full font-black text-xl flex items-center gap-3 border-2 border-white/30">
                <BookOpen className="w-6 h-6 text-yellow-400" /> Our Portfolio
              </div>
            </motion.div>
            <h2 className="text-6xl lg:text-8xl font-black text-white mb-8">
              Success Stories
            </h2>
            <div className="w-40 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full" />
          </motion.div>

          {/* Circular Rotating Gallery */}
          <div className="relative h-[600px] max-w-4xl mx-auto">
            <motion.div
              className="relative w-full h-full"
              animate={{ rotate: rotationAngle }}
              transition={{ duration: 1, ease: "easeInOut" }}
            >
              {service.bookImages.map((book: any, index: number) => {
                const angle = (index * 360) / service.bookImages.length;
                const radius = 250;
                const x = Math.cos((angle * Math.PI) / 180) * radius;
                const y = Math.sin((angle * Math.PI) / 180) * radius;

                return (
                  <motion.div
                    key={index}
                    className="absolute top-1/2 left-1/2"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    }}
                    whileHover={{ scale: 1.3, zIndex: 50 }}
                  >
                    <motion.div
                      animate={{ rotate: -rotationAngle }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                      className="relative w-48 h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 hover:border-yellow-400 transition-all"
                    >
                      <Image
                        src={book.url}
                        alt={book.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <div className="text-sm font-black mb-1">{book.title}</div>
                        <div className="text-xs opacity-80">{book.author}</div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Center Circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
              <BookOpen className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS CAROUSEL - WHITE */}
      <section ref={testimonialsRef} className="py-36 px-6 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isTestimonialsInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-24"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isTestimonialsInView ? { opacity: 1, scale: 1 } : {}}
              className="inline-block mb-6"
            >
              <div className="bg-gradient-to-r from-[#800020] to-[#a0153e] text-white px-8 py-4 rounded-full font-black text-xl flex items-center gap-3">
                <Heart className="w-6 h-6" /> Client Reviews
              </div>
            </motion.div>
            <h2 className="text-6xl lg:text-8xl font-black text-[#800020] mb-8">
              What Clients Say
            </h2>
            <div className="w-40 h-3 bg-gradient-to-r from-[#800020] to-[#a0153e] mx-auto rounded-full" />
          </motion.div>

          {/* Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden">
              <motion.div
                className="flex"
                animate={{ x: `${-currentTestimonial * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {service.testimonials.map((testimonial: any, index: number) => (
                  <div key={index} className="min-w-full px-4">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-12 border-2 border-gray-100"
                    >
                      <Quote className="w-16 h-16 text-[#800020]/20 mb-6" />
                      
                      <div className="flex justify-center gap-2 mb-8">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>

                      <p className="text-2xl text-gray-700 leading-relaxed mb-10 italic text-center">
                        "{testimonial.text}"
                      </p>

                      <div className="flex items-center justify-center gap-6 mb-8">
                        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#800020]">
                          <Image
                            src={testimonial.image}
                            alt={testimonial.name}
                            width={80}
                            height={80}
                            className="object-cover"
                          />
                        </div>
                        <div className="text-left">
                          <div className="text-2xl font-black text-[#800020]">{testimonial.name}</div>
                          <div className="text-gray-600">{testimonial.role}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="bg-green-50 rounded-2xl p-6 text-center border-2 border-green-200">
                          <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                          <div className="font-black text-green-600">{testimonial.result}</div>
                        </div>
                        <div className="bg-blue-50 rounded-2xl p-6 text-center border-2 border-blue-200">
                          <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                          <div className="font-black text-blue-600">{testimonial.sales}</div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-8 mt-12">
              <motion.button
                whileHover={{ scale: 1.2, x: -5 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="bg-[#800020] text-white p-4 rounded-full shadow-xl"
              >
                <ChevronLeft className="w-8 h-8" />
              </motion.button>

              <div className="flex gap-3">
                {service.testimonials.map((_: any, index: number) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.3 }}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`h-3 rounded-full transition-all ${
                      currentTestimonial === index 
                        ? 'w-12 bg-[#800020]' 
                        : 'w-3 bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.2, x: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="bg-[#800020] text-white p-4 rounded-full shadow-xl"
              >
                <ChevronRight className="w-8 h-8" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQs SECTION - MAROON */}
      <section ref={faqRef} className="py-36 px-6 bg-gradient-to-br from-[#800020] via-[#a0153e] to-[#5c0016]">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isFaqInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-24"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isFaqInView ? { opacity: 1, scale: 1 } : {}}
              className="inline-block mb-6"
            >
              <div className="bg-white/10 backdrop-blur-xl text-white px-8 py-4 rounded-full font-black text-xl border-2 border-white/30">
                ❓ Got Questions?
              </div>
            </motion.div>
            <h2 className="text-6xl lg:text-8xl font-black text-white mb-8">
              FAQs
            </h2>
            <div className="w-40 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full" />
          </motion.div>

          <div className="space-y-6">
            {service.faqs.map((faq: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isFaqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-8 flex items-center justify-between text-left hover:bg-white/5 transition-all"
                >
                  <h3 className="text-2xl font-bold text-white pr-4">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    className="text-white flex-shrink-0"
                  >
                    {openFaq === index ? <Minus className="w-8 h-8" /> : <Plus className="w-8 h-8" />}
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === index ? 'auto' : 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-8 pt-0 text-white/90 text-xl leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA - MAROON */}
      <section className="py-36 px-6 bg-gradient-to-br from-[#800020] via-[#a0153e] to-[#5c0016] relative overflow-hidden">
        <div className="absolute inset-0">
          <Image 
            src={service.heroImage}
            alt="Background"
            fill
            className="object-cover opacity-20"
          />
        </div>

        <div className="container mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-10"
            >
              <Sparkles className="w-24 h-24 text-yellow-400" />
            </motion.div>

            <h2 className="text-6xl lg:text-8xl font-black text-white mb-10 leading-tight">
              Ready to Start<br />Your Journey?
            </h2>
            <p className="text-3xl text-white/95 mb-16 max-w-4xl mx-auto leading-relaxed">
              Join 2,500+ successful clients who trusted TopShelfEbook
            </p>

            <div className="flex flex-wrap gap-8 justify-center mb-16">
              <Link href="/contact-us">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-16 py-8 bg-white text-[#800020] font-black rounded-full text-3xl shadow-2xl flex items-center gap-4"
                >
                  <Zap className="w-8 h-8" />
                  Get Started Now
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="px-16 py-8 border-4 border-white text-white font-black rounded-full text-3xl backdrop-blur-sm flex items-center gap-4"
              >
                <MessageCircle className="w-8 h-8" />
                Schedule Call
              </motion.button>
            </div>

            <div className="flex flex-wrap justify-center gap-12 text-white">
              {['No commitment', 'Money-back guarantee', '24/7 support'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Check className="w-6 h-6 text-green-400" />
                  <span className="font-bold text-xl">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}