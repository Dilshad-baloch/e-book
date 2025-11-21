'use client'
import { useState } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Clock, Sparkles } from 'lucide-react'
import { useRef } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const { scrollYProgress } = useScroll()
  const formRef = useRef(null)
  const mapRef = useRef(null)
  const isFormInView = useInView(formRef, { once: false, amount: 0.3 })
  const isMapInView = useInView(mapRef, { once: false, amount: 0.2 })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form Data:', formData)
    alert('Message sent successfully!')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Floating particles animation
  const particles = Array.from({ length: 20 })

  return (
    <div className="bg-white min-h-screen">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#800020] via-[#ff0040] to-[#800020] z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Hero Section with Animated Background */}
      <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Animated Background Image */}
        <motion.div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')" }}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        
        {/* Animated Overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-[#800020]/90 to-[#5c0016]/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />

        {/* Floating Particles */}
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * 600,
            }}
            animate={{
              y: [null, Math.random() * -100, Math.random() * 600],
              x: [null, Math.random() * window.innerWidth],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}

        {/* Animated Gradient Orbs */}
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ top: '20%', right: '10%' }}
        />

        <motion.div
          className="absolute w-80 h-80 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ bottom: '20%', left: '10%' }}
        />
        
        {/* Content with Stagger Animation */}
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full mb-6 border border-white/20"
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
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span className="text-white font-semibold">Get in Touch</span>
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
                  "linear-gradient(to right, #ffffff, #ffcccc)",
                  "linear-gradient(to right, #ffcccc, #ffffff)",
                  "linear-gradient(to right, #ffffff, #ffcccc)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Contact TopShelfEbook
            </motion.span>
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-red-100 mb-10 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Connect with our publishing experts to bring your literary vision to life
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.a 
              href="#contact-form" 
              className="bg-white text-[#800020] px-8 py-4 rounded-full font-bold shadow-lg relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-[#800020] to-[#ff0040]"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 group-hover:text-white transition-colors">
                Get In Touch
              </span>
            </motion.a>
            
            <motion.a 
              href="tel:(727) 497-7356" 
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold backdrop-blur-sm"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
            >
              Call Us Now
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <motion.div
              className="w-1.5 h-3 bg-white rounded-full mt-2"
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 py-16 bg-white">
        
        {/* Contact Form Section */}
        <div id="contact-form" className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mb-20" ref={formRef}>
          
          {/* Left Side - Contact Info */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -100 }}
            animate={isFormInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div>
              <motion.h2 
                className="text-4xl md:text-5xl font-bold mb-6 text-[#800020] font-serif"
                initial={{ opacity: 0, y: 20 }}
                animate={isFormInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Contact Information
              </motion.h2>
              <motion.p 
                className="text-gray-700 mb-8 text-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={isFormInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Reach out to our publishing team and we'll respond within 24 hours to discuss your project.
              </motion.p>
            </div>

            {/* Contact Cards with 3D Hover Effect */}
            <div className="space-y-6">
              {[
                { icon: Phone, title: 'Services', content: '(727) 497-7356', href: 'tel:(727) 497-7356', delay: 0.4 },
                { icon: Mail, title: 'Write For Us', content: 'info@topshelfebook.com', href: 'mailto:info@topshelfebook.com', delay: 0.5 },
                { icon: MapPin, title: 'Address', content: 'St.Petersburg, FL 33702\nUnited States', delay: 0.6 },
                { icon: Clock, title: 'Business Hours', content: 'Monday - Friday: 9:00 AM - 6:00 PM EST\nSaturday - Sunday: Closed', delay: 0.7 },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md border-l-4 border-[#800020] cursor-pointer group perspective-1000"
                  initial={{ opacity: 0, x: -50 }}
                  animate={isFormInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: item.delay }}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(128, 0, 32, 0.2)",
                    rotateY: 2,
                  }}
                >
                  <motion.div 
                    className="bg-red-100 p-3 rounded-full"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <item.icon className="w-6 h-6 text-[#800020]" />
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-[#800020]">{item.title}</h3>
                    {item.href ? (
                      <motion.a 
                        href={item.href}
                        className="text-gray-700 hover:text-[#800020] transition text-lg whitespace-pre-line"
                        whileHover={{ x: 5 }}
                      >
                        {item.content}
                      </motion.a>
                    ) : (
                      <p className="text-gray-700 text-lg whitespace-pre-line">{item.content}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links with Bounce Animation */}
            <motion.div 
              className="pt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isFormInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <h3 className="font-semibold text-lg mb-4 text-[#800020]">Follow Us</h3>
              <div className="flex gap-4">
                {[
                  { path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z", delay: 0 },
                  { path: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z", delay: 0.1 },
                  { path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z", delay: 0.2 },
                  { path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z", delay: 0.3 }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    className="bg-[#800020] text-white p-3 rounded-full relative overflow-hidden group"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isFormInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.9 + social.delay }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[#ff0040] to-[#ff6b9d]"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <svg className="w-5 h-5 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                      <path d={social.path}/>
                    </svg>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Animated Contact Form */}
          <motion.div 
            className="bg-white p-8 rounded-2xl shadow-xl border-2 border-[#800020]/20 relative overflow-hidden"
            initial={{ opacity: 0, x: 100 }}
            animate={isFormInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Animated Background Gradient */}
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
              className="text-2xl font-bold text-[#800020] mb-6 font-serif relative z-10"
              initial={{ opacity: 0, y: -20 }}
              animate={isFormInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Send Us a Message
            </motion.h3>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {[
                { name: 'name', label: 'Your Name *', type: 'text', placeholder: 'John Doe', delay: 0.3 },
                { name: 'email', label: 'Email Address *', type: 'email', placeholder: 'john@example.com', delay: 0.4 },
                { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '(727) 497-7356', delay: 0.5 },
                { name: 'subject', label: 'Subject *', type: 'text', placeholder: 'How can we help?', delay: 0.6 },
              ].map((field) => (
                <motion.div
                  key={field.name}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isFormInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: field.delay }}
                >
                  <label className="block text-gray-700 font-medium mb-2">
                    {field.label}
                  </label>
                  <motion.input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name as keyof typeof formData]}
                    onChange={handleChange}
                    required={field.label.includes('*')}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg outline-none transition-all bg-white"
                    placeholder={field.placeholder}
                    whileFocus={{ 
                      borderColor: "#800020",
                      boxShadow: "0 0 0 3px rgba(128, 0, 32, 0.1)",
                      scale: 1.02,
                    }}
                  />
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={isFormInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <label className="block text-gray-700 font-medium mb-2">
                  Message *
                </label>
                <motion.textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg outline-none resize-none transition-all bg-white"
                  placeholder="Tell us about your publishing project..."
                  whileFocus={{ 
                    borderColor: "#800020",
                    boxShadow: "0 0 0 3px rgba(128, 0, 32, 0.1)",
                    scale: 1.02,
                  }}
                />
              </motion.div>

              {/* Animated Submit Button */}
              <motion.button
                type="submit"
                className="w-full bg-[#800020] text-white py-4 rounded-lg font-semibold relative overflow-hidden group"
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
                  <Send className="w-5 h-5" />
                  Send Message
                </motion.span>

                {/* Ripple Effect on Click */}
                <motion.div
                  className="absolute inset-0 bg-white/30 rounded-full"
                  initial={{ scale: 0, opacity: 1 }}
                  whileTap={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                />
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Map Section with Reveal Animation */}
        <motion.div 
          className="max-w-6xl mx-auto pb-16"
          ref={mapRef}
        >
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 50 }}
            animate={isMapInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-[#800020] mb-4 font-serif"
              animate={isMapInView ? {
                backgroundImage: [
                  "linear-gradient(to right, #800020, #ff0040)",
                  "linear-gradient(to right, #ff0040, #800020)",
                  "linear-gradient(to right, #800020, #ff0040)",
                ],
              } : {}}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
              }}
            >
              Find Us on Map
            </motion.h2>
            <motion.p 
              className="text-gray-700 text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={isMapInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Visit our office in St. Petersburg, Florida
            </motion.p>
          </motion.div>

          <motion.div 
            className="bg-white rounded-2xl overflow-hidden shadow-2xl border-4 border-[#800020] relative"
            initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
            animate={isMapInView ? { opacity: 1, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            {/* Loading Shimmer Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            />

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112290.61573588!2d-82.73500794999999!3d27.773056299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c2e663693aaa41%3A0x4cc4003bcd48bff!2sSt.%20Petersburg%2C%20FL%2033702%2C%20USA!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </motion.div>

          {/* Animated Location Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              { icon: MapPin, title: 'Location', content: 'St. Petersburg, FL 33702', delay: 0.5 },
              { icon: Phone, title: 'Call Us', content: '(727) 497-7356', href: 'tel:(727) 497-7356', delay: 0.6 },
              { icon: Mail, title: 'Email Us', content: 'info@topshelfebook.com', href: 'mailto:info@topshelfebook.com', delay: 0.7 },
            ].map((card, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-[#800020] to-[#5c0016] text-white p-6 rounded-xl shadow-lg text-center relative overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                animate={isMapInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: card.delay }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
              >
                {/* Animated Background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[#ff0040] to-[#ff6b9d]"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />

                <motion.div
                  className="relative z-10"
                  whileHover={{ scale: 1.1 }}
                >
                  <motion.div
                    animate={{ 
                      rotate: [0, 360],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <card.icon className="w-10 h-10 mx-auto mb-3" />
                  </motion.div>
                  <h4 className="font-bold text-lg mb-2">{card.title}</h4>
                  {card.href ? (
                    <motion.a 
                      href={card.href}
                      className="text-white/90 hover:text-white transition break-all"
                      whileHover={{ scale: 1.05 }}
                    >
                      {card.content}
                    </motion.a>
                  ) : (
                    <p className="text-white/90">{card.content}</p>
                  )}
                </motion.div>

                {/* Sparkle Effect */}
                <motion.div
                  className="absolute top-2 right-2"
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="w-4 h-4 text-yellow-300" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}