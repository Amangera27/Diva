"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function VideoRevealSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll progress to the circle's dimensions
  // It starts as a 150px circle and grows to 80vw x 90vh
  const width = useTransform(scrollYProgress, [0, 0.4, 0.8], ["150px", "50vw", "80vw"]);
  const height = useTransform(scrollYProgress, [0, 0.4, 0.8], ["150px", "50vh", "90vh"]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.5, 0.8], ["75px", "50px", "32px"]);

  // We can fade in some text or controls once it's fully expanded
  const textOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-[300vh] bg-[#E1CCED] z-30"
    >
      <div className="sticky top-0 left-0 w-full h-screen flex flex-col items-center justify-center overflow-hidden">
        
        {/* The Animated Video Container */}
        <motion.div 
          style={{
            width,
            height,
            borderRadius,
            overflow: "hidden",
            boxShadow: "0 20px 50px rgba(50,20,80,0.15)"
          }}
          className="relative flex items-center justify-center bg-black/10"
        >
          {/* AI Generated Hospital Image with slow zoom effect */}
          <motion.img 
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            className="absolute inset-0 w-full h-full object-cover"
            src="/hospital_exterior.png" 
            alt="Hospital Exterior"
          />
        </motion.div>

        {/* Text that fades in once expanded */}
        <motion.div 
          style={{ opacity: textOpacity }}
          className="absolute bottom-10 flex flex-col items-center text-center text-[#2A103D]"
        >
          <span className="text-sm font-bold uppercase tracking-[0.3em] opacity-60 mb-2">Experience Lumina</span>
          <h3 className="text-3xl font-serif italic">Watch Our Story</h3>
        </motion.div>
      </div>
    </section>
  );
}
