'use client'
import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion'
import { Star, Quote, ThumbsUp, MessageCircle, TrendingUp, Award, Users, BookOpen, ChevronLeft, ChevronRight, Sparkles, CheckCircle } from 'lucide-react'

export default function ReviewsPage() {
  const { scrollYProgress } = useScroll()
  const [activeReview, setActiveReview] = useState(0)
  const [hoveredStar, setHoveredStar] = useState(0)
  const [selectedRating, setSelectedRating] = useState(0)
  
  const heroRef = useRef(null)
  const reviewsRef = useRef(null)
  const statsRef = useRef(null)
  const formRef = useRef(null)
  
  const isReviewsInView = useInView(reviewsRef, { once: false, amount: 0.2 })
  const isStatsInView = useInView(statsRef, { once: false, amount: 0.3 })
  const isFormInView = useInView(formRef, { once: false, amount: 0.3 })
  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Bestselling Author",
      image: "https://i.pravatar.cc/150?img=1",
      rating: 5,
      date: "2 days ago",
      review: "TopShelfEbook transformed my manuscript into a stunning ebook! The team was professional, responsive, and delivered beyond my expectations. My book sales increased by 300% within the first month!",
      verified: true,
      helpful: 124
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Fiction Writer",
      image: "https://i.pravatar.cc/150?img=2",
      rating: 5,
      date: "1 week ago",
      review: "Absolutely incredible service! From formatting to distribution, everything was handled seamlessly. The marketing support they provided was outstanding. Highly recommend to all authors!",
      verified: true,
      helpful: 98
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Non-Fiction Author",
      image: "https://i.pravatar.cc/150?img=3",
      rating: 5,
      date: "2 weeks ago",
      review: "Best investment I've made for my writing career. The ebook looks professional, loads fast, and readers love it. Customer support is exceptional - they answered all my questions promptly.",
      verified: true,
      helpful: 156
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Self-Published Author",
      image: "https://i.pravatar.cc/150?img=4",
      rating: 5,
      date: "3 weeks ago",
      review: "I was skeptical at first, but TopShelfEbook exceeded all my expectations. The conversion quality is top-notch, and my readers can't stop raving about the reading experience!",
      verified: true,
      helpful: 87
    },
    {
      id: 5,
      name: "Lisa Anderson",
      role: "Romance Author",
      image: "https://i.pravatar.cc/150?img=5",
      rating: 5,
      date: "1 month ago",
      review: "Five stars isn't enough! The attention to detail, the beautiful formatting, and the quick turnaround time - everything was perfect. My ebook looks amazing on all devices!",
      verified: true,
      helpful: 143
    },
    {
      id: 6,
      name: "James Wilson",
      role: "Business Author",
      image: "https://i.pravatar.cc/150?img=6",
      rating: 5,
      date: "1 month ago",
      review: "Professional, efficient, and results-driven. TopShelfEbook helped me reach a global audience with my business book. The ROI has been phenomenal!",
      verified: true,
      helpful: 112
    }
  ]

  // Stats Data
  const stats = [
    { icon: Users, number: "10,000+", label: "Happy Authors", color: "from-blue-500 to-blue-600" },
    { icon: BookOpen, number: "50,000+", label: "Books Published", color: "from-purple-500 to-purple-600" },
    { icon: Star, number: "4.9/5", label: "Average Rating", color: "from-yellow-500 to-yellow-600" },
    { icon: TrendingUp, number: "98%", label: "Success Rate", color: "from-green-500 to-green-600" }
  ]

  // Rating Breakdown
  const ratingBreakdown = [
    { stars: 5, percentage: 94, count: 9400 },
    { stars: 4, percentage: 4, count: 400 },
    { stars: 3, percentage: 1, count: 100 },
    { stars: 2, percentage: 0.5, count: 50 },
    { stars: 1, percentage: 0.5, count: 50 }
  ]

  // Featured Reviews
  const featuredReviews = [
    {
      title: "Game Changer!",
      author: "Patricia Moore",
      text: "This platform changed my publishing journey completely. Couldn't be happier!",
      rating: 5
    },
    {
      title: "Highly Professional",
      author: "Robert Taylor",
      text: "The level of professionalism and quality is unmatched in the industry.",
      rating: 5
    },
    {
      title: "Worth Every Penny",
      author: "Jennifer Lee",
      text: "Best decision I made for my book. The results speak for themselves!",
      rating: 5
    }
  ]

  // Floating particles
  const particles = Array.from({ length: 15 })

  return (
    <div className="bg-white min-h-screen">
      {/* Animated Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#800020] via-[#ff0040] to-[#800020] z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Hero Section */}
      <div className="relative h-[600px] flex items-center justify-center overflow-hidden" ref={heroRef}>
        {/* Animated Background */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-[#800020] via-[#a0153e] to-[#5c0016]"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        />

        {/* Floating Particles */}
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-white/20 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * 600,
            }}
            animate={{
              y: [null, Math.random() * -100, Math.random() * 600],
              x: [null, Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000)],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}

        {/* Animated Orbs */}
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-yellow-500/20 to-orange-500/20 blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ top: '10%', right: '10%' }}
        />

        <motion.div
          className="absolute w-80 h-80 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{ bottom: '10%', left: '10%' }}
        />

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-white/20"
              whileHover={{ scale: 1.05 }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(255,255,255,0.1)",
                  "0 0 40px rgba(255,255,255,0.3)",
                  "0 0 20px rgba(255,255,255,0.1)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Award className="w-5 h-5 text-yellow-300" />
              <span className="text-white font-semibold">Rated 4.9/5 by 10,000+ Authors</span>
            </motion.div>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-7xl font-bold text-white mb-6 font-serif"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.span
              className="inline-block"
              animate={{
                backgroundImage: [
                  "linear-gradient(to right, #ffffff, #ffd700)",
                  "linear-gradient(to right, #ffd700, #ffffff)",
                  "linear-gradient(to right, #ffffff, #ffd700)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Author Reviews
            </motion.span>
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Discover why thousands of authors trust TopShelfEbook for their publishing journey
          </motion.p>

          {/* Star Rating Display */}
          <motion.div
            className="flex justify-center items-center gap-2 mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <motion.div
                key={star}
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Star className="w-10 h-10 fill-yellow-400 text-yellow-400" />
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            className="text-white/80 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            Based on <span className="font-bold text-yellow-300">10,000+</span> verified reviews
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 bg-white">
        
        {/* Stats Section */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-20"
          ref={statsRef}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="relative bg-white p-8 rounded-2xl shadow-xl overflow-hidden group cursor-pointer border-2 border-gray-100"
              initial={{ opacity: 0, y: 50 }}
              animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5, borderColor: "#800020" }}
            >
              {/* Animated Background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10`}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.1 }}
                transition={{ duration: 0.3 }}
              />

              <motion.div
                className="relative z-10 text-center"
                whileHover={{ scale: 1.1 }}
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="mb-4 inline-block"
                >
                  <stat.icon className="w-12 h-12 text-[#800020] mx-auto" />
                </motion.div>
                <motion.div 
                  className="text-4xl font-bold text-[#800020] mb-2"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isStatsInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>

              {/* Sparkle Effect */}
              <motion.div
                className="absolute top-2 right-2"
                animate={{ 
                  opacity: [0, 1, 0],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              >
                <Sparkles className="w-5 h-5 text-yellow-500" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Rating Breakdown Section */}
        <motion.div 
          className="max-w-4xl mx-auto mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-white p-8 rounded-2xl shadow-xl border-2 border-[#800020]/10">
            <h3 className="text-3xl font-bold text-[#800020] mb-8 text-center font-serif">
              Rating Breakdown
            </h3>
            <div className="space-y-4">
              {ratingBreakdown.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -50 }}
                  animate={isStatsInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="flex items-center gap-1 w-24">
                    <span className="font-semibold text-gray-700">{item.stars}</span>
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="flex-1 relative h-8 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#800020] to-[#ff0040] rounded-full"
                      initial={{ width: 0 }}
                      animate={isStatsInView ? { width: `${item.percentage}%` } : {}}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    />
                  </div>
                  <div className="w-20 text-right">
                    <span className="font-bold text-[#800020]">{item.percentage}%</span>
                    <span className="text-gray-500 text-sm block">({item.count})</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Reviews Carousel */}
        <motion.div 
          className="max-w-6xl mx-auto mb-20"
          ref={reviewsRef}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-center text-[#800020] mb-12 font-serif"
            initial={{ opacity: 0, y: 30 }}
            animate={isReviewsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            What Authors Are Saying
          </motion.h2>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-10 rounded-3xl shadow-2xl border-2 border-[#800020]/10"
              >
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Author Image */}
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#800020] shadow-lg">
                      <img 
                        src={reviews[activeReview].image} 
                        alt={reviews[activeReview].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {reviews[activeReview].verified && (
                      <motion.div
                        className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-1"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <CheckCircle className="w-6 h-6 text-white" />
                      </motion.div>
                    )}
                  </motion.div>

                  {/* Review Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-2xl font-bold text-[#800020]">
                          {reviews[activeReview].name}
                        </h4>
                        <p className="text-gray-600">{reviews[activeReview].role}</p>
                      </div>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <motion.div
                            key={star}
                            whileHover={{ scale: 1.2, rotate: 360 }}
                          >
                            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="relative">
                      <Quote className="absolute -top-4 -left-2 w-12 h-12 text-[#800020]/10" />
                      <p className="text-gray-700 text-lg leading-relaxed mb-4 pl-8">
                        {reviews[activeReview].review}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{reviews[activeReview].date}</span>
                      <motion.button
                        className="flex items-center gap-2 text-[#800020] hover:text-[#5c0016]"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ThumbsUp className="w-4 h-4" />
                        Helpful ({reviews[activeReview].helpful})
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <motion.button
                onClick={() => setActiveReview(prev => prev === 0 ? reviews.length - 1 : prev - 1)}
                className="bg-[#800020] text-white p-4 rounded-full shadow-lg hover:bg-[#5c0016]"
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>
              
              <div className="flex items-center gap-2">
                {reviews.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setActiveReview(index)}
                    className={`h-3 rounded-full transition-all ${
                      index === activeReview 
                        ? 'w-8 bg-[#800020]' 
                        : 'w-3 bg-gray-300'
                    }`}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  />
                ))}
              </div>

              <motion.button
                onClick={() => setActiveReview(prev => prev === reviews.length - 1 ? 0 : prev + 1)}
                className="bg-[#800020] text-white p-4 rounded-full shadow-lg hover:bg-[#5c0016]"
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Featured Quick Reviews */}
        <motion.div 
          className="max-w-6xl mx-auto mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isReviewsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-center text-[#800020] mb-10 font-serif">
            Quick Reviews
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredReviews.map((review, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg border-2 border-gray-100 hover:border-[#800020] transition-all cursor-pointer group"
                initial={{ opacity: 0, y: 50 }}
                animate={isReviewsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <div className="flex gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <h4 className="font-bold text-lg text-[#800020] mb-2 group-hover:text-[#5c0016] transition-colors">
                  {review.title}
                </h4>
                <p className="text-gray-700 mb-3 italic">"{review.text}"</p>
                <p className="text-sm text-gray-500">- {review.author}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Submit Review Form */}
        <motion.div 
          className="max-w-4xl mx-auto mb-20"
          ref={formRef}
        >
          <motion.div
            className="bg-white p-10 rounded-3xl shadow-2xl border-2 border-[#800020]/20 relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isFormInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Animated Background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-[#800020]/5 via-transparent to-[#800020]/5"
              animate={{
                background: [
                  "linear-gradient(to bottom right, rgba(128,0,32,0.05), transparent, rgba(128,0,32,0.05))",
                  "linear-gradient(to bottom right, transparent, rgba(128,0,32,0.05), transparent)",
                  "linear-gradient(to bottom right, rgba(128,0,32,0.05), transparent, rgba(128,0,32,0.05))",
                ],
              }}
              transition={{ duration: 5, repeat: Infinity }}
            />

            <motion.h3 
              className="text-3xl font-bold text-[#800020] mb-8 text-center font-serif relative z-10"
              initial={{ opacity: 0, y: -20 }}
              animate={isFormInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Share Your Experience
            </motion.h3>

            <form className="space-y-6 relative z-10">
              {/* Star Rating Input */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isFormInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <label className="block text-gray-700 font-semibold mb-3 text-lg">
                  Your Rating *
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      type="button"
                      onClick={() => setSelectedRating(star)}
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                      className="focus:outline-none"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Star 
                        className={`w-12 h-12 transition-all ${
                          star <= (hoveredStar || selectedRating)
                            ? 'fill-yellow-400 text-yellow-400' 
                            : 'text-gray-300'
                        }`}
                      />
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Name Input */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isFormInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <label className="block text-gray-700 font-semibold mb-2">
                  Your Name *
                </label>
                <motion.input
                  type="text"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg outline-none transition-all bg-white"
                  placeholder="John Doe"
                  whileFocus={{ 
                    borderColor: "#800020",
                    boxShadow: "0 0 0 3px rgba(128, 0, 32, 0.1)",
                    scale: 1.01,
                  }}
                />
              </motion.div>

              {/* Email Input */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isFormInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <label className="block text-gray-700 font-semibold mb-2">
                  Email Address *
                </label>
                <motion.input
                  type="email"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg outline-none transition-all bg-white"
                  placeholder="john@example.com"
                  whileFocus={{ 
                    borderColor: "#800020",
                    boxShadow: "0 0 0 3px rgba(128, 0, 32, 0.1)",
                    scale: 1.01,
                  }}
                />
              </motion.div>

              {/* Review Title */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isFormInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <label className="block text-gray-700 font-semibold mb-2">
                  Review Title *
                </label>
                <motion.input
                  type="text"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg outline-none transition-all bg-white"
                  placeholder="Summarize your experience"
                  whileFocus={{ 
                    borderColor: "#800020",
                    boxShadow: "0 0 0 3px rgba(128, 0, 32, 0.1)",
                    scale: 1.01,
                  }}
                />
              </motion.div>

              {/* Review Message */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isFormInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <label className="block text-gray-700 font-semibold mb-2">
                  Your Review *
                </label>
                <motion.textarea
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg outline-none resize-none transition-all bg-white"
                  placeholder="Share your experience with TopShelfEbook..."
                  whileFocus={{ 
                    borderColor: "#800020",
                    boxShadow: "0 0 0 3px rgba(128, 0, 32, 0.1)",
                    scale: 1.01,
                  }}
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                className="w-full bg-[#800020] text-white py-4 rounded-lg font-bold text-lg relative overflow-hidden group"
                initial={{ opacity: 0, y: 20 }}
                animate={isFormInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#ff0040] to-[#ff6b9d]"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span 
                  className="relative z-10 flex items-center justify-center gap-2"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <MessageCircle className="w-5 h-5" />
                  Submit Review
                </motion.span>
              </motion.button>
            </form>
          </motion.div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          className="max-w-6xl mx-auto text-center pb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isFormInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-r from-[#800020] to-[#5c0016] p-12 rounded-3xl shadow-2xl relative overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />
            
            <motion.h3 
              className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10"
              animate={{
                textShadow: [
                  "0 0 20px rgba(255,255,255,0.5)",
                  "0 0 40px rgba(255,255,255,0.8)",
                  "0 0 20px rgba(255,255,255,0.5)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Join 10,000+ Successful Authors
            </motion.h3>
            <p className="text-xl text-white/90 mb-6 relative z-10">
              Start your publishing journey with TopShelfEbook today!
            </p>
            <motion.button
              className="bg-white text-[#800020] px-10 py-4 rounded-full font-bold text-lg shadow-xl relative z-10"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Now
            </motion.button>
          </div>
        </motion.div>

      </div>
    </div>
  )
}