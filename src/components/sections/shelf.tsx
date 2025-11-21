'use client'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

export default function BookShelfSection() {
  const [isOpen, setIsOpen] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <section className="py-24 px-6 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-[#800020]/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#800020]/15 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto relative z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-5xl md:text-6xl font-black text-[#800020] mb-4"
            animate={{
              backgroundImage: [
                "linear-gradient(to right, #800020, #a0153e)",
                "linear-gradient(to right, #a0153e, #800020)",
                "linear-gradient(to right, #800020, #a0153e)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
            }}
          >
            Our Book Collection
          </motion.h2>
          <p className="text-xl text-gray-600">
            Hover to reveal our premium collection
          </p>
        </motion.div>

        {/* Door Container */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.8,
            ease: "easeOut"
          }}
          className="max-w-5xl mx-auto relative"
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          onMouseMove={handleMouseMove}
        >
          {/* Main Container */}
          <div className="relative h-[600px] rounded-3xl overflow-hidden border-4 border-[#3f0b0b] shadow-2xl">
            
            {/* Background Books Image (Always Visible) */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src="/Assets/WhatsApp Image 2025-11-15 at 04.57.16_185ad9fe.jpg"
                alt="Book Showcase"
                fill
                className="object-cover"
                priority
              />
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
            </div>

            {/* Left Door */}
            <motion.div
              animate={{ 
                x: isOpen ? '-100%' : '0%',
                rotateY: isOpen ? -15 : 0,
              }}
              transition={{ 
                duration: 0.8,
                ease: [0.43, 0.13, 0.23, 0.96],
                type: "spring",
                stiffness: 100,
                damping: 20
              }}
              className="absolute left-0 top-0 w-1/2 h-full origin-right"
              style={{ 
                transformStyle: 'preserve-3d',
                perspective: '1000px',
                zIndex: 10
              }}
            >
              {/* Door Surface */}
              <div className="relative w-full h-full bg-gradient-to-br from-[#3f0b0b] via-[#2a0808] to-[#1a0505] shadow-2xl">
                {/* Door Texture */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMwLTkuOTQtOC4wNi0xOC0xOC0xOCIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
                
                {/* Door Panel Design */}
                <div className="absolute inset-8 border-4 border-white/20 rounded-lg">
                  <div className="absolute inset-4 border-2 border-white/10 rounded"></div>
                </div>

                {/* Door Handle */}
                <motion.div
                  animate={{ 
                    rotate: isOpen ? -30 : 0,
                    x: isOpen ? 10 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute right-8 top-1/2 -translate-y-1/2"
                >
                  <div className="w-16 h-4 bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full shadow-lg">
                    <div className="w-3 h-3 bg-yellow-300 rounded-full absolute right-1 top-1/2 -translate-y-1/2 shadow-inner"></div>
                  </div>
                </motion.div>

                {/* Door Edge Shadow */}
                <div className="absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-black/50 to-transparent"></div>

                {/* Ornamental Details */}
                <motion.div
                  animate={{ opacity: isOpen ? 0 : 1 }}
                  className="absolute top-12 left-1/2 -translate-x-1/2"
                >
                  <div className="w-24 h-32 border-2 border-white/30 rounded-lg flex items-center justify-center">
                    <svg className="w-16 h-16 text-white/40" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V9h7V2.99c3.17.66 6 3.17 7 6.01h-7v4z"/>
                    </svg>
                  </div>
                </motion.div>

                {/* Shine Effect */}
                <motion.div
                  animate={{ x: isOpen ? '200%' : ['-100%', '200%'] }}
                  transition={{ 
                    duration: 2,
                    repeat: isOpen ? 0 : Infinity,
                    repeatDelay: 3
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                ></motion.div>
              </div>
            </motion.div>

            {/* Right Door */}
            <motion.div
              animate={{ 
                x: isOpen ? '100%' : '0%',
                rotateY: isOpen ? 15 : 0,
              }}
              transition={{ 
                duration: 0.8,
                ease: [0.43, 0.13, 0.23, 0.96],
                type: "spring",
                stiffness: 100,
                damping: 20
              }}
              className="absolute right-0 top-0 w-1/2 h-full origin-left"
              style={{ 
                transformStyle: 'preserve-3d',
                perspective: '1000px',
                zIndex: 10
              }}
            >
              {/* Door Surface */}
              <div className="relative w-full h-full bg-gradient-to-bl from-[#3f0b0b] via-[#2a0808] to-[#1a0505] shadow-2xl">
                {/* Door Texture */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMwLTkuOTQtOC4wNi0xOC0xOC0xOCIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
                
                {/* Door Panel Design */}
                <div className="absolute inset-8 border-4 border-white/20 rounded-lg">
                  <div className="absolute inset-4 border-2 border-white/10 rounded"></div>
                </div>

                {/* Door Handle */}
                <motion.div
                  animate={{ 
                    rotate: isOpen ? 30 : 0,
                    x: isOpen ? -10 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-8 top-1/2 -translate-y-1/2"
                >
                  <div className="w-16 h-4 bg-gradient-to-l from-yellow-600 to-yellow-400 rounded-full shadow-lg">
                    <div className="w-3 h-3 bg-yellow-300 rounded-full absolute left-1 top-1/2 -translate-y-1/2 shadow-inner"></div>
                  </div>
                </motion.div>

                {/* Door Edge Shadow */}
                <div className="absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-black/50 to-transparent"></div>

                {/* Ornamental Details */}
                <motion.div
                  animate={{ opacity: isOpen ? 0 : 1 }}
                  className="absolute top-12 left-1/2 -translate-x-1/2"
                >
                  <div className="w-24 h-32 border-2 border-white/30 rounded-lg flex items-center justify-center">
                    <svg className="w-16 h-16 text-white/40" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                </motion.div>

                {/* Shine Effect */}
                <motion.div
                  animate={{ x: isOpen ? '-200%' : ['100%', '-200%'] }}
                  transition={{ 
                    duration: 2,
                    repeat: isOpen ? 0 : Infinity,
                    repeatDelay: 3
                  }}
                  className="absolute inset-0 bg-gradient-to-l from-transparent via-white/10 to-transparent skew-x-12"
                ></motion.div>
              </div>
            </motion.div>

            {/* Center Gap Light Effect */}
            <motion.div
              animate={{ 
                opacity: isOpen ? 1 : 0,
                scale: isOpen ? 1 : 0.8
              }}
              transition={{ duration: 0.6 }}
              className="absolute left-1/2 top-0 -translate-x-1/2 w-2 h-full bg-gradient-to-b from-yellow-400 via-yellow-200 to-yellow-400 blur-xl"
              style={{ zIndex: 5 }}
            ></motion.div>

            {/* Hover Instruction (shows when closed) */}
            <motion.div
              animate={{ 
                opacity: isOpen ? 0 : [0.5, 1, 0.5],
                y: isOpen ? 20 : 0
              }}
              transition={{ 
                opacity: { duration: 2, repeat: Infinity },
                y: { duration: 0.3 }
              }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
            >
              <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-2xl border-2 border-[#3f0b0b]/20">
                <p className="text-[#3f0b0b] font-bold flex items-center gap-2">
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    👆
                  </motion.span>
                  Hover to Open Doors
                </p>
              </div>
            </motion.div>

            {/* Revealed Content Badge */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ 
                scale: isOpen ? 1 : 0,
                rotate: isOpen ? 0 : -180,
                opacity: isOpen ? 1 : 0
              }}
              transition={{ 
                duration: 0.6,
                delay: isOpen ? 0.4 : 0,
                type: "spring"
              }}
              className="absolute top-8 right-8 z-30 bg-gradient-to-r from-[#3f0b0b] to-[#2a0808] text-white px-6 py-3 rounded-full shadow-2xl border-2 border-white/30"
            >
              <p className="font-black text-sm flex items-center gap-2">
                <span className="text-xl">✨</span>
                Premium Collection
              </p>
            </motion.div>

            {/* Particles Effect when opened */}
            {isOpen && (
              <>
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ 
                      x: '50%',
                      y: '50%',
                      opacity: 0,
                      scale: 0
                    }}
                    animate={{
                      x: `${Math.random() * 100}%`,
                      y: `${Math.random() * 100}%`,
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0]
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.05,
                      repeat: Infinity,
                      repeatDelay: 2
                    }}
                    className="absolute w-2 h-2 bg-yellow-400 rounded-full blur-sm"
                    style={{ zIndex: 15 }}
                  />
                ))}
              </>
            )}
          </div>

          {/* Shadow Effect */}
          <motion.div
            animate={{
              boxShadow: isOpen 
                ? '0 30px 60px rgba(63, 11, 11, 0.4), 0 0 100px rgba(63, 11, 11, 0.2)'
                : '0 25px 50px rgba(0, 0, 0, 0.2)'
            }}
            className="absolute inset-0 rounded-3xl pointer-events-none"
          ></motion.div>
        </motion.div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 text-lg">
            Discover our curated selection of premium books
          </p>
        </motion.div>
      </div>
    </section>
  )
}