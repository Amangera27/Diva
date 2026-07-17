"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const slides = [
  {
    id: 1,
    kicker: "PIONEERING HEALTHCARE EXCELLENCE",
    title: "Advanced Medical Care",
    subtitle: "Experience world-class healthcare with our state-of-the-art facilities. We combine compassionate care with cutting-edge medical technology to ensure your rapid and complete recovery.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop", 
  },
  {
    id: 2,
    kicker: "REDEFINING PATIENT COMFORT",
    title: "Modern Facilities",
    subtitle: "Step into a healing environment designed meticulously for your well-being. Our modern infrastructure is equipped with the latest diagnostic and treatment technology to provide unparalleled medical precision.",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=2000&auto=format&fit=crop", 
  },
  {
    id: 3,
    kicker: "EXPERTISE YOU CAN TRUST",
    title: "Expert Specialists",
    subtitle: "Your health is in the hands of a globally recognized team of dedicated doctors and healthcare professionals. We bring decades of specialized experience to deliver personalized, life-saving treatments.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=2000&q=80",
  },
  {
    id: 4,
    kicker: "ALWAYS OPEN, ALWAYS READY",
    title: "24/7 Emergency Care",
    subtitle: "Medical emergencies don't wait, and neither do we. Our dedicated trauma and emergency response teams are on standby round-the-clock, providing critical care when every single second counts.",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=2000&q=80", 
  },
  {
    id: 5,
    kicker: "COMPASSION AT OUR CORE",
    title: "Patient-First Approach",
    subtitle: "We believe in treating people, not just symptoms. From the moment you walk through our doors, you will experience a compassionate healthcare journey tailored entirely around your unique needs and comfort.",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=2070&auto=format&fit=crop", 
  },
];

const COLUMNS = 10;

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [flipState, setFlipState] = useState(0); // 0 = front, 180 = back, 360 = front...

  // Initial Drop and First Flip
  useEffect(() => {
    const dropTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    
    // After dropping in, do the first flip to reveal image 1
    const flipTimer = setTimeout(() => {
      setFlipState(180);
    }, 1200);

    return () => {
      clearTimeout(dropTimer);
      clearTimeout(flipTimer);
    };
  }, []);

  // Continuous Loop
  useEffect(() => {
    if (!isLoaded) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
      setFlipState((prev) => prev + 180);
    }, 7000); // loop every 7 seconds
    
    return () => clearInterval(interval);
  }, [isLoaded]);

  const frontIndexRaw = Math.floor(flipState / 360) * 2;
  const backIndexRaw = flipState === 0 ? 1 : Math.floor((flipState - 180) / 360) * 2 + 1;

  const frontImage = slides[frontIndexRaw % slides.length].image;
  const backImage = slides[backIndexRaw % slides.length].image;

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex perspective-[2000px]">
      
      {/* The 10 Staggered Vertical Louvers */}
      <div className="absolute inset-0 flex w-full h-full">
        {Array.from({ length: COLUMNS }).map((_, i) => (
          <div key={i} className="relative w-full h-full" style={{ perspective: "1500px", transform: "scaleX(1.02)" }}>
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ 
                y: isLoaded ? "0%" : "-100%",
                rotateY: flipState 
              }}
              transition={{
                y: { duration: 0.8, delay: i * 0.06, ease: [0.77, 0, 0.175, 1] },
                rotateY: { duration: 1.2, delay: i * 0.08, ease: [0.77, 0, 0.175, 1] }
              }}
              className="w-full h-full relative"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* FRONT FACE */}
              <div 
                className="absolute inset-0 w-full h-full bg-cover bg-no-repeat overflow-hidden"
                style={{
                  backgroundImage: `url(${frontImage})`,
                  backgroundPosition: `${(i / (COLUMNS - 1)) * 100}% center`,
                  backgroundSize: `${COLUMNS * 100}% 100%`,
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden" // for Safari
                }}
              >
                {/* Initial solid blocks before first flip */}
                {flipState === 0 && (
                  <div className="absolute inset-0 bg-[#D7A9CB] z-10" />
                )}
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/40" />
              </div>

              {/* BACK FACE */}
              <div 
                className="absolute inset-0 w-full h-full bg-cover bg-no-repeat overflow-hidden"
                style={{
                  backgroundImage: `url(${backImage})`,
                  backgroundPosition: `${(i / (COLUMNS - 1)) * 100}% center`,
                  backgroundSize: `${COLUMNS * 100}% 100%`,
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)"
                }}
              >
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/40" />
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-10 sm:px-20 max-w-7xl mx-auto pointer-events-none">
        <AnimatePresence mode="wait">
          {flipState > 0 && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2, ease: "easeOut" } }}
              exit={{ opacity: 0, y: -40, transition: { duration: 0.4, ease: "easeIn" } }}
              className="max-w-4xl flex flex-col items-center mt-24"
            >
              <div className="mb-6 flex items-center gap-4">
                <span className="w-10 h-[2px] bg-cyan-400"></span>
                <span className="text-cyan-400 font-bold uppercase tracking-[0.3em] text-[10px] sm:text-[11px] lg:text-xs">
                  {slides[currentIndex].kicker}
                </span>
                <span className="w-10 h-[2px] bg-cyan-400"></span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-black text-white tracking-tighter leading-[1.05] mb-6 drop-shadow-2xl text-center">
                {slides[currentIndex].title}
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-100 font-light leading-relaxed tracking-wide mb-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] text-center max-w-3xl">
                {slides[currentIndex].subtitle}
              </p>
              
              <button className="pointer-events-auto group relative flex items-center gap-4 bg-white text-blue-950 px-8 py-4 rounded-full overflow-hidden transition-transform hover:scale-105 shadow-[0_20px_40px_rgba(0,0,0,0.3)] mx-auto">
                <span className="relative z-10 font-bold uppercase tracking-widest text-xs">Learn More</span>
                <span className="relative z-10 bg-blue-950 text-white rounded-full p-2 group-hover:rotate-45 transition-transform duration-300">
                  <ArrowUpRight size={16} strokeWidth={3} />
                </span>
                
                <div className="absolute inset-0 bg-cyan-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[0.77,0,0.175,1] z-0" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
