'use client';

import { motion } from 'framer-motion';
import { 
  BookOpen,
  CheckCircle,
  Star,
  Palette,
  Download,
  Clock,
  Users,
  Award,
  Zap,
  Eye,
  TrendingUp,
  Heart,
  Shield,
  Sparkles
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function BookCoverDesign() {
  return (
    <div className="bg-white">
      <HeroSection />
      <FeaturesSection />
      <ProcessSection />
      <PortfolioSection />
      <PackagesSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}

// 1. Hero Section - 600px - MAROON
function HeroSection() {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#800020] via-[#6b0017] to-[#800020]">
      
      {/* Animated Particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/20 rounded-full"
          animate={{
            y: [Math.random() * 600, -100],
            x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: '100%',
          }}
        />
      ))}

      {/* Floating Icons */}
      <motion.div
        className="absolute top-20 left-20 text-white/10 text-8xl"
        animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <BookOpen />
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-20 text-white/10 text-8xl"
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <Palette />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-8 border border-white/20"
        >
          <Award className="w-5 h-5 text-yellow-300" />
          <span className="text-white font-bold">Premium Book Cover Design</span>
        </motion.div>

        <motion.h1
          className="text-6xl md:text-8xl font-black text-white mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Your Book Deserves a <span className="text-yellow-300">Stunning Cover</span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Professional book cover designs that capture attention and drive sales
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/contact-us">
            <button className="bg-white text-[#800020] px-10 py-4 rounded-full font-bold hover:shadow-2xl transition-all hover:scale-105">
              Get Your Cover Designed
            </button>
          </Link>
          <button className="border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-[#800020] transition-all hover:scale-105">
            View Portfolio
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-12"
        >
          {[
            { number: '5,000+', label: 'Covers Created' },
            { number: '98%', label: 'Satisfaction' },
            { number: '24hr', label: 'Rush Delivery' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl font-black text-yellow-300 mb-2">{stat.number}</div>
              <div className="text-white/80 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// 2. Features Section - WHITE
function FeaturesSection() {
  const features = [
    {
      icon: Palette,
      title: 'Custom Designs',
      description: 'Unique, eye-catching covers tailored to your book genre and story',
    },
    {
      icon: Sparkles,
      title: 'Professional Quality',
      description: 'Print-ready high-resolution designs with unlimited revisions',
    },
    {
      icon: Zap,
      title: 'Fast Turnaround',
      description: 'Get your stunning book cover in just 3-5 business days',
    },
    {
      icon: Shield,
      title: 'Industry Standards',
      description: 'Covers that meet all major publishing platform requirements',
    },
    {
      icon: Users,
      title: 'Expert Designers',
      description: '10+ years of experience in book cover design',
    },
    {
      icon: Award,
      title: 'Award-Winning',
      description: 'Designs that have helped books become bestsellers',
    },
  ];

  return (
    <section className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-black text-[#800020] mb-6">
            Why Choose Our <span className="text-[#6b0017]">Designs?</span>
          </h2>
          <p className="text-gray-700 text-xl max-w-3xl mx-auto">
            Professional book covers that make readers stop, look, and click "Buy Now"
          </p>
        </motion.div>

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
                whileHover={{ y: -10, scale: 1.02 }}
                className="p-8 rounded-3xl bg-[#800020] border-2 border-[#800020] hover:shadow-2xl transition-all"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6"
                >
                  <Icon className="w-8 h-8 text-[#800020]" />
                </motion.div>

                <h3 className="text-2xl font-black text-white mb-3">
                  {feature.title}
                </h3>

                <p className="text-white/90 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// 3. Process Section - MAROON
function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Consultation',
      description: 'We discuss your book\'s genre, target audience, and design preferences',
      icon: Users,
    },
    {
      number: '02',
      title: 'Concept Creation',
      description: 'Our designers create 3 unique cover concepts for you to choose from',
      icon: Palette,
    },
    {
      number: '03',
      title: 'Refinement',
      description: 'Unlimited revisions until you\'re 100% satisfied with the design',
      icon: TrendingUp,
    },
    {
      number: '04',
      title: 'Final Delivery',
      description: 'Receive print-ready files in all required formats (JPEG, PNG, PDF)',
      icon: Download,
    },
  ];

  return (
    <section className="relative py-32 bg-[#800020]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-black text-white mb-6">
            Our Design <span className="text-yellow-300">Process</span>
          </h2>
          <p className="text-white/90 text-xl max-w-3xl mx-auto">
            From concept to completion in 4 simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 left-full w-full h-1 bg-white/20 -translate-x-1/2 z-0" />
                )}

                <div className="relative bg-white p-8 rounded-3xl hover:shadow-2xl transition-all">
                  {/* Number Badge */}
                  <div className="absolute -top-6 -left-6 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center text-[#800020] font-black text-2xl shadow-lg">
                    {step.number}
                  </div>

                  <div className="mt-6">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="text-5xl text-[#800020] mb-4 flex justify-center"
                    >
                      <Icon className="w-12 h-12" />
                    </motion.div>

                    <h3 className="text-2xl font-black text-[#800020] mb-3 text-center">
                      {step.title}
                    </h3>

                    <p className="text-gray-700 text-center leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// 4. Portfolio Section - WHITE
function PortfolioSection() {
  const portfolioItems = [
    { id: 1, image: '/Assets/1-1-180x300.webp', title: 'The Silent Echo', category: 'Fiction' },
    { id: 2, image: '/Assets/2-1-180x300.webp', title: 'Love Story', category: 'Romance' },
    { id: 3, image: '/Assets/3-1-180x300.webp', title: 'Dark Secrets', category: 'Thriller' },
    { id: 4, image: '/Assets/4-1-180x300.webp', title: 'Success Guide', category: 'Business' },
    { id: 5, image: '/Assets/5-1-180x300.webp', title: 'Space Wars', category: 'Sci-Fi' },
    { id: 6, image: '/Assets/6-1-180x300.webp', title: 'Mystery Novel', category: 'Mystery' },
  ];

  return (
    <section className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-black text-[#800020] mb-6">
            Our <span className="text-[#6b0017]">Portfolio</span>
          </h2>
          <p className="text-gray-700 text-xl max-w-3xl mx-auto">
            Award-winning book covers that have helped authors achieve bestseller status
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group cursor-pointer rounded-3xl overflow-hidden shadow-xl"
            >
              <div className="relative h-[500px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#800020] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

                {/* Eye Icon */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                >
                  <Eye className="text-white text-6xl" />
                </motion.div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="font-black text-xl mb-1">{item.title}</h4>
                  <p className="text-sm text-white/90">{item.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 5. Packages Section - MAROON
function PackagesSection() {
  const packages = [
    {
      name: 'Basic',
      price: '$199',
      features: [
        '1 Custom Cover Design',
        '2 Revisions',
        'Basic Typography',
        'JPEG & PNG Files',
        '3-5 Day Delivery',
        'Email Support',
      ],
      popular: false,
    },
    {
      name: 'Professional',
      price: '$399',
      features: [
        '3 Custom Cover Concepts',
        'Unlimited Revisions',
        'Professional Typography',
        'All File Formats',
        '2-3 Day Delivery',
        'Priority Support',
        '3D Mockups',
        'Source Files',
      ],
      popular: true,
    },
    {
      name: 'Premium',
      price: '$599',
      features: [
        '5 Custom Cover Concepts',
        'Unlimited Revisions',
        'Premium Typography',
        'All Formats + Print-Ready',
        '24 Hour Delivery',
        '24/7 VIP Support',
        '3D Mockups + Marketing',
        'Complete Brand Package',
      ],
      popular: false,
    },
  ];

  return (
    <section className="relative py-32 bg-gradient-to-br from-[#800020] to-[#6b0017]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-black text-white mb-6">
            Choose Your <span className="text-yellow-300">Package</span>
          </h2>
          <p className="text-white/90 text-xl max-w-3xl mx-auto">
            Flexible pricing options to fit your budget and needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: pkg.popular ? 1.05 : 1.02, y: -10 }}
              className={`relative bg-white rounded-3xl overflow-hidden ${
                pkg.popular ? 'ring-4 ring-yellow-400 scale-105' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2 rounded-bl-2xl font-bold flex items-center gap-2">
                  <Award className="w-4 h-4" /> POPULAR
                </div>
              )}

              <div className={`p-8 ${pkg.popular ? 'bg-[#800020]' : 'bg-gray-100'}`}>
                <h3 className={`text-3xl font-black mb-2 ${pkg.popular ? 'text-white' : 'text-[#800020]'}`}>
                  {pkg.name}
                </h3>
                <div className={`text-5xl font-black mb-2 ${pkg.popular ? 'text-yellow-300' : 'text-[#800020]'}`}>
                  {pkg.price}
                </div>
                <p className={pkg.popular ? 'text-white/80' : 'text-gray-600'}>
                  Per Cover Design
                </p>
              </div>

              <div className="p-8">
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/contact-us">
                  <button
                    className={`w-full py-4 rounded-full font-bold ${
                      pkg.popular
                        ? 'bg-[#800020] text-white hover:bg-[#6b0017]'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    } transition-all hover:scale-105`}
                  >
                    Get Started
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 6. Testimonials Section - WHITE
function TestimonialsSection() {
  const testimonials = [
    {
      text: 'The book cover they designed was absolutely stunning! Sales increased by 200%!',
      author: 'Sarah Mitchell',
      title: 'Fiction Author',
    },
    {
      text: 'Professional, creative, and responsive. Exceeded all my expectations!',
      author: 'James Rodriguez',
      title: 'Business Author',
    },
    {
      text: 'My book became a bestseller thanks to their eye-catching design!',
      author: 'Emily Chen',
      title: 'Romance Author',
    },
  ];

  return (
    <section className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-black text-[#800020] mb-6">
            Author Success <span className="text-[#6b0017]">Stories</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="p-8 rounded-3xl bg-[#800020] border-2 border-[#800020] hover:shadow-2xl transition-all"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-white/90 italic text-lg leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              <div className="border-t border-white/20 pt-4">
                <h4 className="font-black text-white text-lg">{testimonial.author}</h4>
                <p className="text-white/70 text-sm">{testimonial.title}</p>
              </div>
            </motion.div>
          ))}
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
          <motion.div
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-20 h-20 mx-auto rounded-full bg-white flex items-center justify-center"
          >
            <BookOpen className="w-10 h-10 text-[#800020]" />
          </motion.div>

          <h2 className="text-5xl lg:text-6xl font-black text-white">
            Ready to Design Your <span className="text-yellow-300">Bestselling Cover?</span>
          </h2>

          <p className="text-white/90 text-2xl">
            Join thousands of successful authors today
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact-us">
              <button className="bg-white text-[#800020] px-12 py-5 rounded-full font-black text-xl hover:shadow-2xl transition-all hover:scale-105">
                Get Started Today
              </button>
            </Link>
            <Link href="/services">
              <button className="border-2 border-white text-white px-12 py-5 rounded-full font-black text-xl hover:bg-white hover:text-[#800020] transition-all hover:scale-105">
                View All Services
              </button>
            </Link>
          </div>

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