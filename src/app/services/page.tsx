'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  BookOpen,
  Palette,
  TrendingUp,
  Pen,
  Edit,
  FileText,
  Globe,
  Newspaper,
  Megaphone,
  Search,
  Film,
  ArrowRight,
  Zap,
  Star,
  Check
} from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Ghostwriting',
    slug: 'ghostwriting',
    icon: Pen,
    color: 'from-[#800020] to-[#5c0016]',
    description: 'Professional ghostwriters who bring your stories to life with compelling narratives and authentic voice.',
    features: ['Fiction & Non-Fiction', 'Biographies', 'Memoirs', 'Business Books'],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
    popular: true
  },
  {
    id: 2,
    title: 'Book Cover Design',
    slug: 'book-cover',
    icon: Palette,
    color: 'from-[#a0153e] to-[#800020]',
    description: 'Eye-catching book covers that capture attention and reflect your story perfectly.',
    features: ['Custom Designs', 'Print & Digital', '3D Mockups', 'Unlimited Revisions'],
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80',
  },
  {
    id: 3,
    title: 'Editing Services',
    slug: 'editing',
    icon: Edit,
    color: 'from-[#800020] to-[#a0153e]',
    description: 'Comprehensive editing to polish your manuscript and make it publication-ready.',
    features: ['Developmental Editing', 'Copy Editing', 'Proofreading', 'Line Editing'],
    image: 'https://images.unsplash.com/photo-1455894127589-22f75500213a?w=800&q=80',
  },
  {
    id: 4,
    title: 'Marketing Service',
    slug: 'marketing',
    icon: TrendingUp,
    color: 'from-[#5c0016] to-[#800020]',
    description: 'Strategic marketing campaigns to boost your book sales and build your author brand.',
    features: ['Social Media', 'Email Marketing', 'Amazon Ads', 'Book Launch'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    popular: true
  },
  {
    id: 5,
    title: 'Article Writing',
    slug: 'article-writing',
    icon: FileText,
    color: 'from-[#a0153e] to-[#5c0016]',
    description: 'Engaging articles that inform, educate, and captivate your target audience.',
    features: ['Blog Posts', 'News Articles', 'Features', 'How-To Guides'],
    image: 'https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=800&q=80',
  },
  {
    id: 6,
    title: 'Web Copywriting',
    slug: 'web-copywriting',
    icon: Globe,
    color: 'from-[#800020] to-[#a0153e]',
    description: 'Persuasive web copy that converts visitors into customers and boosts conversions.',
    features: ['Landing Pages', 'Product Descriptions', 'About Pages', 'Sales Copy'],
    image: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=800&q=80',
  },
  {
    id: 7,
    title: 'Magazine Writing',
    slug: 'magazine-writing',
    icon: Newspaper,
    color: 'from-[#5c0016] to-[#a0153e]',
    description: 'Professional magazine content that engages readers and meets editorial standards.',
    features: ['Feature Articles', 'Interviews', 'Reviews', 'Opinion Pieces'],
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
  },
  {
    id: 8,
    title: 'Press Release',
    slug: 'press-release',
    icon: Megaphone,
    color: 'from-[#800020] to-[#5c0016]',
    description: 'Newsworthy press releases that get media attention and build credibility.',
    features: ['Media Distribution', 'AP Style', 'News Angles', 'Follow-ups'],
    image: 'https://images.unsplash.com/photo-1504711331083-9c895941bf81?w=800&q=80',
  },
  {
    id: 9,
    title: 'SEO Writing',
    slug: 'seo-writing',
    icon: Search,
    color: 'from-[#a0153e] to-[#800020]',
    description: 'Search-optimized content that ranks high and drives organic traffic to your site.',
    features: ['Keyword Research', 'Meta Descriptions', 'Content Strategy', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800&q=80',
    popular: true
  },
  {
    id: 10,
    title: 'Script Writing',
    slug: 'script-writing',
    icon: Film,
    color: 'from-[#5c0016] to-[#800020]',
    description: 'Compelling scripts for video, film, podcasts, and multimedia productions.',
    features: ['Video Scripts', 'Screenplays', 'Podcast Scripts', 'YouTube Content'],
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80',
  },
];

export default function ServicesPage() {
  const popularServices = services.filter(s => s.popular);
  
  return (
    <div className="bg-white min-h-screen">
      
      {/* HERO SECTION */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-[#800020] via-[#a0153e] to-[#5c0016] overflow-hidden">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1], 
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2], 
            rotate: [90, 0, 90],
            opacity: [0.5, 0.3, 0.5]
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            y: [0, 50, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: 'spring', damping: 10 }}
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-xl px-6 py-3 rounded-full mb-6 border border-white/30"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Zap className="w-5 h-5 text-white" />
                </motion.div>
                <span className="text-white font-black">OUR SERVICES</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl lg:text-7xl font-black text-white mb-6 leading-tight"
              >
                Professional Writing & <br />
                <span className="text-white/80">Publishing Services</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xl text-white/90 mb-12 leading-relaxed"
              >
                From ghostwriting to marketing, we offer comprehensive solutions to bring your literary dreams to life.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-wrap gap-4 justify-center"
              >
                <Link href="/contact-us">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-5 bg-white text-[#800020] font-black rounded-full text-lg shadow-2xl hover:bg-gray-50 transition-colors"
                  >
                    Get Started
                  </motion.button>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 border-2 border-white text-white font-black rounded-full text-lg hover:bg-white/10 transition-all"
                >
                  View Pricing
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* POPULAR SERVICES */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', damping: 10 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#800020] to-[#5c0016] text-white px-6 py-3 rounded-full mb-4"
            >
              <Star className="w-5 h-5" />
              <span className="font-black">MOST POPULAR</span>
            </motion.div>
            <h2 className="text-4xl lg:text-6xl font-black text-gray-900 mb-4">
              Featured Services
            </h2>
            <p className="text-xl text-gray-600">
              Our most sought-after solutions for authors and businesses
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {popularServices.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: 'spring' }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group"
                >
                  <Link href={`/services/${service.slug}`}>
                    <div className="bg-white rounded-3xl overflow-hidden shadow-xl border-2 border-gray-100 group-hover:border-[#800020] transition-all h-full relative">
                      {/* Popular Badge */}
                      <motion.div 
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + 0.3 }}
                        className="absolute top-4 right-4 z-10 bg-gradient-to-r from-[#800020] to-[#5c0016] text-white px-4 py-2 rounded-full text-sm font-black shadow-lg"
                      >
                        🔥 Popular
                      </motion.div>

                      {/* Image */}
                      <div className="relative h-64 overflow-hidden">
                        <motion.img
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#800020]/80 via-[#800020]/40 to-transparent" />
                        
                        <motion.div 
                          whileHover={{ scale: 1.1, rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className={`absolute bottom-4 left-4 bg-gradient-to-br ${service.color} p-4 rounded-2xl shadow-2xl`}
                        >
                          <Icon className="w-8 h-8 text-white" />
                        </motion.div>
                      </div>

                      {/* Content */}
                      <div className="p-6 bg-white">
                        <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-[#800020] transition-colors">
                          {service.title}
                        </h3>

                        <p className="text-gray-600 mb-6">
                          {service.description}
                        </p>

                        {/* Features */}
                        <ul className="space-y-3 mb-6">
                          {service.features.map((feature, idx) => (
                            <motion.li 
                              key={idx} 
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: idx * 0.1 }}
                              className="flex items-center gap-2 text-sm text-gray-700"
                            >
                              <div className="w-5 h-5 bg-[#800020]/10 rounded-full flex items-center justify-center flex-shrink-0">
                                <Check className="w-3 h-3 text-[#800020]" />
                              </div>
                              <span>{feature}</span>
                            </motion.li>
                          ))}
                        </ul>

                        {/* CTA */}
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="flex items-center gap-2 text-[#800020] font-black"
                        >
                          Learn More <ArrowRight className="w-5 h-5" />
                        </motion.div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ALL SERVICES GRID */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-6xl font-black text-gray-900 mb-4">
              All Services
            </h2>
            <p className="text-xl text-gray-600">
              Complete solutions for every stage of your publishing journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, type: 'spring' }}
                  whileHover={{ y: -10, scale: 1.03 }}
                  className="group cursor-pointer"
                >
                  <Link href={`/services/${service.slug}`}>
                    <div className={`relative bg-gradient-to-br ${service.color} rounded-3xl p-8 text-white overflow-hidden h-full shadow-2xl`}>
                      {/* Background Animation */}
                      <motion.div
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.2, 0.4, 0.2],
                          rotate: [0, 180, 0]
                        }}
                        transition={{ duration: 5, repeat: Infinity }}
                        className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-3xl"
                      />

                      <div className="relative z-10">
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.2 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Icon className="w-14 h-14 mb-4" />
                        </motion.div>
                        
                        <h3 className="text-2xl font-black mb-3">{service.title}</h3>
                        <p className="text-white/90 text-sm mb-6 line-clamp-2">
                          {service.description}
                        </p>

                        <motion.div
                          initial={{ x: -10, opacity: 0 }}
                          whileHover={{ x: 0, opacity: 1 }}
                          className="flex items-center gap-2 font-black"
                        >
                          Explore <ArrowRight className="w-5 h-5" />
                        </motion.div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-6xl font-black text-gray-900 mb-4">
              Why Choose <span className="text-[#800020]">Top Shelf Ebook</span>?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: BookOpen, title: '18,000+', subtitle: 'Books Written', desc: 'Proven track record' },
              { icon: Star, title: '750+', subtitle: 'Expert Writers', desc: 'Industry professionals' },
              { icon: TrendingUp, title: '450+', subtitle: 'Bestsellers', desc: 'International acclaim' },
              { icon: Check, title: '100%', subtitle: 'Satisfaction', desc: 'Guaranteed quality' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: 'spring' }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-xl border-2 border-gray-100 hover:border-[#800020] transition-all text-center group"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#800020] to-[#5c0016] text-white rounded-2xl mb-6 shadow-2xl"
                  >
                    <Icon className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-4xl font-black text-[#800020] mb-2">{item.title}</h3>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{item.subtitle}</h4>
                  <p className="text-gray-600">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#800020] via-[#a0153e] to-[#5c0016] relative overflow-hidden">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360, scale: [1.2, 1, 1.2] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <BookOpen className="w-20 h-20 text-white mx-auto mb-8" />
            </motion.div>

            <h2 className="text-4xl lg:text-6xl font-black text-white mb-6">
              Ready to Bring Your Story to Life?
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join thousands of satisfied authors who trusted us with their publishing dreams
            </p>
            
            <div className="flex flex-wrap gap-6 justify-center">
              <Link href="/contact-us">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 30px 60px rgba(0,0,0,0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-6 bg-white text-[#800020] font-black rounded-full text-xl shadow-2xl hover:bg-gray-50 transition-colors"
                >
                  Get Started Now
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-6 border-2 border-white text-white font-black rounded-full text-xl hover:bg-white/10 transition-all"
              >
                Schedule a Call
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}