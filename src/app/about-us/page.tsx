'use client';

import { motion } from 'framer-motion';
import { 
  ArrowDown, 
  BookOpen, 
  Users, 
  Star, 
  Heart,
  Target,
  Eye,
  Award,
  CheckCircle,
  TrendingUp,
  Shield,
  Zap
} from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <MissionSection />
      <WhyUsSection />
      <StatsSection />
      <ValuesSection />
      <CTASection />
    </>
  );
}

// 1. Hero Section - 600px - MAROON
function HeroSection() {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#800020] via-[#6b0017] to-[#800020]">
      
      {/* Floating Circles */}
      <motion.div
        className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl -top-20 -right-20"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl -bottom-20 -left-20"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.h1
          className="text-6xl md:text-8xl font-black text-white mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          About <span className="text-yellow-300">TopShelf</span>
        </motion.h1>
        
        <motion.p
          className="text-xl md:text-2xl text-white/90 mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Your Gateway to Unlimited Knowledge & Literary Excellence
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a
            href="#story"
            className="inline-flex items-center gap-2 bg-white text-[#800020] px-10 py-4 rounded-full font-bold hover:shadow-2xl transition-all hover:scale-105"
          >
            Discover Our Story
            <ArrowDown className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// 2. Story Section - DARK BACKGROUND
function StorySection() {
  return (
    <section id="story" className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-2 bg-[#800020] rounded-full">
              <span className="text-white text-sm font-bold">OUR STORY</span>
            </div>

            <h2 className="text-5xl lg:text-6xl font-black text-white">
              Bringing Stories to <span className="text-orange-400">Life</span>
            </h2>

            <p className="text-gray-300 text-xl leading-relaxed">
              Founded in 2020, TopShelf eBook began with a simple vision: to make premium literature accessible to everyone, everywhere. We believe reading should be limitless, affordable, and enjoyable.
            </p>

            <p className="text-gray-300 text-xl leading-relaxed">
              Today, we proudly serve over 50,000 readers worldwide with a carefully curated collection of 10,000+ books across all genres.
            </p>

            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-4xl font-black text-orange-500">2020</div>
                <div className="text-gray-400 text-sm font-semibold">Founded</div>
              </div>
              <div>
                <div className="text-4xl font-black text-orange-500">10K+</div>
                <div className="text-gray-400 text-sm font-semibold">Books</div>
              </div>
              <div>
                <div className="text-4xl font-black text-orange-500">50K+</div>
                <div className="text-gray-400 text-sm font-semibold">Readers</div>
              </div>
            </div>
          </motion.div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/Assets/1-1-180x300.webp"
                alt="Our Story"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// 3. Mission Section - MAROON BACKGROUND
function MissionSection() {
  return (
    <section className="relative py-32 bg-[#800020]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/Assets/2-1-180x300.webp"
                alt="Our Mission"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Mission */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center">
                  <Target className="w-7 h-7 text-[#800020]" />
                </div>
                <h3 className="text-3xl font-black text-white">Our Mission</h3>
              </div>
              <p className="text-white/90 text-lg leading-relaxed">
                To democratize access to knowledge by providing a vast library of premium eBooks at your fingertips, empowering readers worldwide.
              </p>
            </div>

            {/* Vision */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center">
                  <Eye className="w-7 h-7 text-[#800020]" />
                </div>
                <h3 className="text-3xl font-black text-white">Our Vision</h3>
              </div>
              <p className="text-white/90 text-lg leading-relaxed">
                To become the world's most trusted digital library, creating a global community of passionate readers united by their love for literature.
              </p>
            </div>

            {/* Key Points */}
            <div className="space-y-3 pt-4">
              {[
                'Accessible to everyone, everywhere',
                'Curated premium content',
                'Affordable pricing for all',
                'Community-driven platform',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-white flex-shrink-0" />
                  <span className="text-white/90 text-lg">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// 4. Why Us Section - DARK BACKGROUND
function WhyUsSection() {
  const features = [
    { icon: BookOpen, title: 'Massive Library', description: '10,000+ premium books across all genres' },
    { icon: Shield, title: 'Quality Assured', description: 'Curated from trusted publishers' },
    { icon: Zap, title: 'Instant Access', description: 'Start reading within seconds' },
    { icon: Heart, title: 'Reader First', description: 'Built by readers, for readers' },
    { icon: Users, title: 'Growing Community', description: 'Join 50,000+ active readers' },
    { icon: TrendingUp, title: 'Always Improving', description: 'Regular updates and features' },
  ];

  return (
    <section className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-black text-white mb-6">
            Why Choose <span className="text-orange-400">TopShelf?</span>
          </h2>
          <p className="text-gray-300 text-xl">
            Here's what makes us different
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="p-8 rounded-3xl bg-gradient-to-br from-red-600/20 to-orange-600/20 border-2 border-red-500/30 hover:shadow-2xl transition-all h-full">
                  
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-red-600" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-black text-white mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// 5. Stats Section - MAROON BACKGROUND
function StatsSection() {
  const stats = [
    { icon: BookOpen, number: '10,000+', label: 'Premium Books' },
    { icon: Users, number: '50,000+', label: 'Active Readers' },
    { icon: Star, number: '4.9/5', label: 'User Rating' },
    { icon: Award, number: '100+', label: 'Countries' },
  ];

  return (
    <section className="relative py-32 bg-gradient-to-br from-[#800020] to-[#6b0017]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-5xl lg:text-6xl font-black text-white">
              Our Impact in <span className="text-yellow-300">Numbers</span>
            </h2>

            <p className="text-white/90 text-xl leading-relaxed">
              We're proud of the community we've built and the impact we've made in the world of digital reading.
            </p>

            <p className="text-white/90 text-xl leading-relaxed">
              Every number represents a reader who found their next favorite book.
            </p>
          </motion.div>

          {/* Right - Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="p-8 rounded-3xl bg-white text-center"
                  >
                    <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[#800020] flex items-center justify-center">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-4xl font-black text-[#800020] mb-2">{stat.number}</div>
                    <div className="text-gray-700 font-semibold">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// 6. Values Section - DARK BACKGROUND
function ValuesSection() {
  return (
    <section className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left - Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid grid-cols-2 gap-4">
              {[3, 4, 5, 6].map((num) => (
                <motion.div
                  key={num}
                  whileHover={{ scale: 1.05 }}
                  className="relative h-64 rounded-3xl overflow-hidden shadow-lg"
                >
                  <Image
                    src={`/Assets/${num}-1-180x300.webp`}
                    alt="Book"
                    fill
                    className="object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-5xl lg:text-6xl font-black text-white">
              Our Core <span className="text-orange-400">Values</span>
            </h2>

            <div className="space-y-6">
              {[
                { icon: Heart, title: 'Passion', desc: 'We love books and believe in their power' },
                { icon: Users, title: 'Community', desc: 'Building a global family of readers' },
                { icon: Shield, title: 'Quality', desc: 'Only the best content for our readers' },
                { icon: TrendingUp, title: 'Innovation', desc: 'Constantly improving your experience' },
              ].map((value, i) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white mb-2">{value.title}</h3>
                      <p className="text-gray-400 text-lg">{value.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// 7. CTA Section - MAROON
function CTASection() {
  return (
    <section className="relative py-32 bg-gradient-to-br from-[#800020] via-[#6b0017] to-[#800020]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="w-20 h-20 mx-auto rounded-full bg-white flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-[#800020]" />
          </div>

          <h2 className="text-5xl lg:text-6xl font-black text-white">
            Ready to Start <span className="text-yellow-300">Reading?</span>
          </h2>

          <p className="text-white/90 text-2xl">
            Join thousands of readers discovering their next favorite book
          </p>

          <button className="inline-flex items-center gap-2 bg-white text-[#800020] px-12 py-5 rounded-full font-black text-xl hover:shadow-2xl transition-all hover:scale-105">
            Get Started Free
          </button>

          <div className="flex flex-wrap justify-center gap-8 pt-6">
            {[
              'No credit card required',
              'Cancel anytime',
              'Instant access',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-white/90">
                <CheckCircle className="w-5 h-5 text-white" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}