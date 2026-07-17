"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Baby, Activity, Monitor, Scissors, Thermometer, TestTube2, ArrowUpRight } from "lucide-react";

const facilities = [
  {
    title: "Normal Delivery",
    icon: Baby,
    desc: "A completely natural, safe, and guided childbirth experience featuring dedicated luxurious suites.",
    activeIconColor: "text-purple-600",
    activeBg: "bg-purple-50",
    activeBorder: "border-purple-200",
  },
  {
    title: "Caesarean",
    icon: Activity,
    desc: "Advanced surgical precision with minimal recovery times, performed in sterile environments.",
    activeIconColor: "text-cyan-600",
    activeBg: "bg-cyan-50",
    activeBorder: "border-cyan-200",
  },
  {
    title: "Ultrasound",
    icon: Monitor,
    desc: "Ultra high-resolution 3D/4D fetal diagnostics providing crystal clear imaging of your baby.",
    activeIconColor: "text-rose-600",
    activeBg: "bg-rose-50",
    activeBorder: "border-rose-200",
  },
  {
    title: "Modular OT",
    icon: Scissors,
    desc: "Fully sterile surgical theaters equipped with the absolute latest in cutting-edge technology.",
    activeIconColor: "text-emerald-600",
    activeBg: "bg-emerald-50",
    activeBorder: "border-emerald-200",
  },
  {
    title: "NICU",
    icon: Thermometer,
    desc: "Level-III intensive care for delicate newborns, staffed 24/7 by specialized neonatal experts.",
    activeIconColor: "text-amber-600",
    activeBg: "bg-amber-50",
    activeBorder: "border-amber-200",
  },
  {
    title: "Laparoscopy",
    icon: TestTube2,
    desc: "Painless, minimally invasive surgical procedures that ensure you get back to your life faster.",
    activeIconColor: "text-indigo-600",
    activeBg: "bg-indigo-50",
    activeBorder: "border-indigo-200",
  },
];

export function FacilitySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isGridHovered, setIsGridHovered] = useState(false);
  
  // Motion values for mouse tracking & autonomous rotation
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for physics-based movement (handles both auto and manual seamlessly)
  const springConfig = { damping: 30, stiffness: 100, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Map mouse coordinates to 3D rotation angles (-15deg to 15deg)
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-15, 15]);

  // Autonomous Grid Tilt Animation
  useEffect(() => {
    let animationFrameId: number;
    let startTime = Date.now();

    const animateGrid = () => {
      if (!isGridHovered) {
        const elapsed = (Date.now() - startTime) / 1000;
        // Slow orbital figure-8 motion
        const x = Math.sin(elapsed) * 0.15; 
        const y = Math.cos(elapsed * 1.5) * 0.15; 
        mouseX.set(x);
        mouseY.set(y);
        animationFrameId = requestAnimationFrame(animateGrid);
      }
    };

    if (!isGridHovered) {
      animateGrid();
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isGridHovered, mouseX, mouseY]);

  // Autonomous Sequential Card Pop Animation
  useEffect(() => {
    if (isGridHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % facilities.length);
    }, 2000); // Shift every 2 seconds
    return () => clearInterval(interval);
  }, [isGridHovered]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;
    
    const xPct = (clientX / width) - 0.5;
    const yPct = (clientY / height) - 0.5;
    
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  return (
    <section className="relative w-full bg-[#FAFAFC] z-50 overflow-hidden min-h-screen flex flex-col justify-center py-12 md:py-16">
      
      {/* Seamless Merging Effect from the Previous Purple Section */}
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-[#bfa0e3] to-[#FAFAFC] pointer-events-none z-0" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-[#bfa0e3] z-10" />

      {/* Massive Ambient Background Typography to beautifully fill side voids on huge screens */}
      <div className="absolute left-[-2%] top-1/2 -translate-y-1/2 -rotate-90 text-[10vw] font-serif font-bold text-[#2A103D]/[0.02] whitespace-nowrap pointer-events-none z-0 tracking-tighter select-none">
        INFRASTRUCTURE
      </div>
      <div className="absolute right-[-2%] top-1/2 -translate-y-1/2 rotate-90 text-[10vw] font-serif font-bold text-[#2A103D]/[0.02] whitespace-nowrap pointer-events-none z-0 tracking-tighter select-none">
        WORLD CLASS
      </div>

      {/* Ambient Glowing Orbs on the sides to eliminate empty feeling */}
      <div className="absolute left-[-10%] top-[30%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#bfa0e3]/20 to-transparent blur-[120px] pointer-events-none z-0" />
      <div className="absolute right-[-10%] bottom-[10%] w-[700px] h-[700px] rounded-full bg-gradient-to-tl from-cyan-400/10 to-transparent blur-[150px] pointer-events-none z-0" />

      {/* Exquisite Light Theme Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.5] mt-32" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M54.627 0l1.373 1.373v57.254l-1.373 1.373H0V0h54.627zm-1.848 2H2v56h50.779L54 56.779V3.221L52.779 2z\' fill=\'%23bfa0e3\' fill-opacity=\'0.1\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }} />

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-16 relative z-20 w-full mt-12">
        
        {/* Header section - Highly Compact */}
        <div className="flex flex-col items-center text-center mb-8 md:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-3 justify-center">
              <span className="w-8 h-[2px] bg-cyan-400 rounded-full"></span>
              <span className="text-cyan-600 font-bold uppercase tracking-[0.25em] text-[10px]">Infrastructure</span>
              <span className="w-8 h-[2px] bg-cyan-400 rounded-full"></span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#2A103D] tracking-tighter leading-[1.05]">
              World-Class <span className="font-serif italic font-medium text-[#bfa0e3]">Facilities.</span>
            </h2>
          </motion.div>
        </div>

        {/* The 3D Magnetic Perspective Container */}
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsGridHovered(true)}
          onMouseLeave={() => setIsGridHovered(false)}
          className="relative w-full h-full flex justify-center items-center"
          style={{ perspective: 1200 }} 
        >
          <motion.div 
            style={{ 
              rotateX, 
              rotateY,
              transformStyle: "preserve-3d"
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 w-full max-w-[1400px]"
          >
            {facilities.map((fac, idx) => {
              const Icon = fac.icon;
              const isActive = activeIndex === idx;
              
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, z: -100 }}
                  whileInView={{ opacity: 1, z: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  animate={{ 
                    z: isActive ? 40 : 0, 
                    scale: isActive ? 1.03 : 1 
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group relative h-full min-h-[220px] rounded-2xl p-5 md:p-6 flex flex-col justify-between cursor-pointer border transition-colors duration-500 ${
                    isActive ? `${fac.activeBg} ${fac.activeBorder} shadow-[0_30px_60px_rgba(42,16,61,0.1)]` : 'bg-white border-[#2A103D]/5 shadow-[0_10px_20px_rgba(42,16,61,0.03)]'
                  }`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Top Section: Icon & Arrow */}
                  <div className="flex justify-between items-start w-full transform-gpu" style={{ transform: "translateZ(20px)" }}>
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-500 shadow-sm ${
                      isActive ? "bg-white border-white scale-110" : "bg-[#FAFAFC] border-gray-100"
                    }`}>
                      <Icon className={`w-6 h-6 transition-colors duration-500 ${
                        isActive ? fac.activeIconColor : "text-[#2A103D]/60"
                      }`} strokeWidth={1.5} />
                    </div>
                    
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 bg-white shadow-md text-[#2A103D] ${
                      isActive ? "opacity-100 translate-x-0 translate-y-0" : "opacity-0 -translate-x-3 translate-y-3"
                    }`}>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Bottom Section: Text */}
                  <div className="mt-6 transform-gpu" style={{ transform: "translateZ(10px)" }}>
                    <h3 className={`font-serif text-lg md:text-xl mb-1.5 transition-colors duration-500 ${
                      isActive ? fac.activeIconColor : "text-[#2A103D]"
                    }`}>
                      {fac.title}
                    </h3>
                    <p className="text-[#2A103D]/60 text-xs leading-relaxed font-medium">
                      {fac.desc}
                    </p>
                  </div>
                  
                  {/* Amazing Hover Glow Effect inside the card */}
                  <div className={`absolute inset-0 rounded-2xl pointer-events-none shadow-[inset_0_0_60px_rgba(255,255,255,0.8)] transition-opacity duration-700 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`} />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
        
      </div>
    </section>
  );
}
