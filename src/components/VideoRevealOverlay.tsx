import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface VideoRevealOverlayProps {
  scrollYProgress: MotionValue<number>;
}

export function VideoRevealOverlay({ scrollYProgress }: VideoRevealOverlayProps) {
  // Map scroll progress to video scale/dimensions with explicit 0-1 clamping
  const videoWidth = useTransform(scrollYProgress, [0, 0.1, 0.7, 1], ["0vw", "0vw", "86vw", "86vw"]);
  const videoHeight = useTransform(scrollYProgress, [0, 0.1, 0.7, 1], ["0vh", "0vh", "76vh", "76vh"]);
  const videoBorderRadius = useTransform(scrollYProgress, [0, 0.1, 0.7, 1], ["50%", "50%", "32px", "32px"]);
  
  // Rapidly fade in a solid pink overlay to cover all Services Section text/images
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3, 1], [0, 0, 1, 1]);

  return (
    <>
      {/* Premium Pink Overlay with Sophisticated Architectural Design */}
      <motion.div 
        style={{ opacity: overlayOpacity, backgroundColor: "#bfa0e3" }} 
        className="absolute inset-0 z-20 pointer-events-none overflow-hidden" 
      >
        {/* Soft, Elegant Lighting */}
        <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-white/30 to-transparent" />

        {/* Sophisticated Blueprint Grid (Major and Minor Lines) */}
        <div 
          className="absolute inset-0 opacity-[0.5]"
          style={{ 
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.7) 1px, transparent 1px),
              linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
            backgroundPosition: '0 0, 0 0, 0 0, 0 0',
            backgroundAttachment: 'fixed',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 100%)'
          }} 
        />
      </motion.div>

      {/* The Scroll-Revealed Video Circle with Amazing Border */}
      <motion.div 
        style={{
          width: videoWidth,
          height: videoHeight,
          borderRadius: videoBorderRadius,
          boxShadow: "0 0 0 4px rgba(255,255,255,0.85), 0 0 40px rgba(255,255,255,0.5)"
        }}
        className="absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 overflow-hidden bg-black/10 flex items-center justify-center pointer-events-none"
      >
        {/* AI Generated Hospital Image with slow zoom effect */}
        <motion.img 
          initial={{ scale: 1 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-auto"
          src="/hospital_exterior.png" 
          alt="Hospital Exterior"
        />
      </motion.div>
    </>
  );
}
