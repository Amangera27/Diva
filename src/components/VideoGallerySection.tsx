"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const videos = [
  {
    id: 1,
    title: "A Mother's Joy",
    duration: "2:45",
    category: "Patient Stories",
    src: "/images/video_thumb_1_1782993957033.png",
  },
  {
    id: 2,
    title: "Expert Care & Compassion",
    duration: "3:12",
    category: "Our Team",
    src: "/images/video_thumb_2_1782993972932.png",
  },
  {
    id: 3,
    title: "The First Embrace",
    duration: "1:58",
    category: "Patient Stories",
    src: "/images/video_thumb_3_1782994020911.png",
  },
  {
    id: 4,
    title: "Luxury Maternity Suites",
    duration: "4:05",
    category: "Facilities",
    src: "/images/video_thumb_4_1782994046499.png",
  },
];

export function VideoGallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play the carousel slowly
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % videos.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % videos.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));

  return (
    <section className="w-full bg-[#FFF0F5] text-[#2A103D] py-16 md:py-20 relative overflow-hidden flex flex-col justify-center min-h-[70vh]">
      
      {/* Ambient Background Elements (Matched from HappyDeliverySection) */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0 opacity-[0.15]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D498A7' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
            WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 100%)",
            maskImage: "radial-gradient(circle at center, black 40%, transparent 100%)"
          }}
          animate={{ backgroundPosition: ["0px 0px", "60px 60px"] }}
          transition={{ duration: 15, ease: "linear", repeat: Infinity }}
        />
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-pink-300/30 rounded-full blur-[120px] -translate-x-1/3 -translate-y-1/3 mix-blend-multiply" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-purple-200/40 rounded-full blur-[150px] translate-x-1/3 translate-y-1/3 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-[#D498A7]/20 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 mix-blend-multiply" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 relative z-10 w-full flex flex-col items-center">
        
        {/* Header - Centered for the 3D Carousel layout */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center text-center mb-8 md:mb-12"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="w-10 md:w-12 h-[2px] bg-[#D498A7] rounded-full"></span>
            <span className="text-[#D498A7] font-bold uppercase tracking-[0.25em] text-[10px] md:text-xs">Video Gallery</span>
            <span className="w-10 md:w-12 h-[2px] bg-[#D498A7] rounded-full"></span>
          </div>
          <h2 className="text-5xl md:text-7xl font-light tracking-tighter leading-[0.85] text-[#2A103D] flex flex-col items-center">
            <span>Immersive</span>
            <span className="font-serif italic font-medium text-[#D498A7] -mt-1 md:-mt-3">Cinematic Stories.</span>
          </h2>
        </motion.div>

        {/* Ace Design: Ultra-Premium Interactive 3D Coverflow Carousel */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative w-full max-w-[1200px] h-[350px] md:h-[450px] flex justify-center items-center" 
          style={{ perspective: "1500px" }}
        >
          
          {videos.map((video, index) => {
            // Determine distance from center to calculate 3D position
            const offset = index - currentIndex;
            const isCenter = offset === 0;
            
            // Core 3D Math Calculations
            const xOffset = offset * (typeof window !== 'undefined' && window.innerWidth < 768 ? 120 : 250);
            const zOffset = -Math.abs(offset) * 200;
            const rotateY = offset === 0 ? 0 : (offset > 0 ? -35 : 35);
            const scale = isCenter ? 1 : 0.85;
            const opacity = isCenter ? 1 : 0.4;
            const zIndex = 100 - Math.abs(offset);

            // Handle wrapping for infinite carousel effect visually (if needed, but simple clamping is smoother)
            // For this design, we'll let it spread out wide.

            return (
              <motion.div
                key={video.id}
                onClick={() => setCurrentIndex(index)}
                animate={{
                  x: xOffset,
                  z: zOffset,
                  rotateY: rotateY,
                  scale: scale,
                  opacity: opacity,
                  zIndex: zIndex
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1] // Apple-style fluid spring ease
                }}
                className="absolute w-[70%] md:w-[50%] max-w-[700px] h-full rounded-3xl md:rounded-[2.5rem] overflow-hidden cursor-pointer shadow-[0_20px_50px_rgba(212,152,167,0.3)] bg-white border border-white/40"
              >
                {/* Image */}
                <img 
                  src={video.src} 
                  alt={video.title} 
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                {/* Dark Gradient for Text Visibility */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/5 transition-opacity duration-700 ${isCenter ? 'opacity-90' : 'opacity-100 bg-black/60'}`} />

                {/* Center Video UI Controls */}
                <AnimatePresence>
                  {isCenter && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                    >
                      {/* Massive Glass Play Button */}
                      <motion.div 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center pointer-events-auto cursor-pointer transition-all hover:bg-white/20 hover:border-[#D498A7]/50"
                      >
                        <div className="w-0 h-0 border-y-[8px] md:border-y-[12px] border-y-transparent border-l-[14px] md:border-l-[20px] border-l-white ml-1.5 md:ml-2 drop-shadow-md"></div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Video Info (Only fully visible when center) */}
                <div className={`absolute bottom-5 md:bottom-8 left-5 right-5 md:left-8 md:right-8 text-center transition-all duration-700 transform ${isCenter ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.2em] mb-3 text-[#D498A7]">
                    {video.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-2 text-white drop-shadow-lg">
                    {video.title}
                  </h3>
                  <p className="text-white/80 flex items-center justify-center gap-2 text-[10px] md:text-xs tracking-wide">
                    {video.duration} 
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D498A7]"></span>
                    <span className="uppercase tracking-widest font-bold">Watch Video</span>
                  </p>
                </div>
              </motion.div>
            );
          })}

        </motion.div>

        {/* Carousel Controls */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="flex items-center gap-6 mt-16 z-20"
        >
          <button 
            onClick={handlePrev}
            className="w-14 h-14 rounded-full border border-[#D498A7]/30 flex items-center justify-center text-[#D498A7] hover:bg-[#D498A7] hover:text-white transition-colors duration-300 shadow-lg bg-white/50 backdrop-blur-sm"
          >
            <ChevronLeft size={24} />
          </button>
          
          {/* Dot Indicators */}
          <div className="flex items-center gap-3">
            {videos.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`transition-all duration-500 rounded-full ${
                  i === currentIndex ? "w-10 h-2 bg-[#D498A7]" : "w-2 h-2 bg-[#D498A7]/30 hover:bg-[#D498A7]/60"
                }`}
              />
            ))}
          </div>

          <button 
            onClick={handleNext}
            className="w-14 h-14 rounded-full border border-[#D498A7]/30 flex items-center justify-center text-[#D498A7] hover:bg-[#D498A7] hover:text-white transition-colors duration-300 shadow-lg bg-white/50 backdrop-blur-sm"
          >
            <ChevronRight size={24} />
          </button>
        </motion.div>

      </div>
    </section>
  );
}
