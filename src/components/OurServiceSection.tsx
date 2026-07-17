"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { AnalyticsSection } from "./AnalyticsSection";

const services = [
  {
    title: "Gynecology",
    desc: "Gynaecology is a branch of medicine that specializes in women's reproductive health.",
    links: ["PCOD Clinic", "Consultation & Counseling", "Urogynecology", "Cancer Screening", "Obstetrics"]
  },
  {
    title: "Urology",
    desc: "Urogynecology is a medical branch concerned with urological problems.",
    links: ["Laparoscopy", "Kidney Transplantation", "Pediatric Urology", "Female Urology", "Andrology"]
  },
  {
    title: "Laparoscopy Surgery",
    desc: "Laparoscopic surgery, also called minimally invasive surgery or keyhole surgery.",
    links: ["Hysterectomy", "Hysteroscopic Surgeries", "Laparoscopic Surgery", "Total Laparoscopic Hysterectomy", "Laparoscopic Myomectomy"]
  },
  {
    title: "Maternity",
    desc: "Every mother and baby deserves the best care possible and it is our priority to cater to their needs.",
    links: ["Pre Pregnancy Counselling", "High Risk Pregnancy", "Twins / Triplet Pregnancy", "3D/4D Ultrasound", "OB/GYN Ultrasound"]
  },
  {
    title: "Male Infertility",
    desc: "Male Infertility problems occur when the couple is not able to conceive naturally even after trying.",
    links: ["Varicocele", "Azoospermia (Nil Sperm)", "Oligospermia", "Microscopic Sperm Retrieval", "Hormonal Therapy"]
  },
  {
    title: "Women Infertility",
    desc: "Women Infertility problems occur when the couple is not able to conceive naturally even after trying.",
    links: ["IUI", "IVF", "ICISI", "Endoscopic Procedures", "Donor Services"]
  }
];

export function OurServiceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress within this 250vh tall container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Doors close quickly between 5% and 25% of the scroll
  const leftX = useTransform(scrollYProgress, [0.05, 0.25], ["-100%", "0%"]);
  const rightX = useTransform(scrollYProgress, [0.05, 0.25], ["100%", "0%"]);
  
  // Content fades up and locks to 100% opacity for the REST of the scroll journey (0.25 to 1.0)
  const contentOpacity = useTransform(
    scrollYProgress, 
    [0.2, 0.35, 1], 
    [0, 1, 1],
    { clamp: true }
  );
  
  const contentY = useTransform(
    scrollYProgress, 
    [0.2, 0.35, 1], 
    [30, 0, 0],
    { clamp: true }
  );

  return (
    <section ref={containerRef} className="relative w-full h-[250vh] z-40 bg-gray-50">
      
      {/* Sticky Container - Height is now 'auto' based on content, never clipping */}
      <div className="sticky top-0 left-0 w-full min-h-screen h-auto z-10 overflow-hidden bg-[#FAFAFA]">
        
        {/* The Base: Analytics Section (Sits in the background) */}
        <div className="absolute inset-0 w-full h-full z-0">
          <AnalyticsSection />
        </div>

        {/* The Overlays: Purple doors match the auto height of the container */}
        <div className="absolute inset-0 w-full h-full z-10 pointer-events-none overflow-hidden">
          
          {/* Left Purple Half */}
          <motion.div 
            style={{ x: leftX }}
            className="absolute top-0 left-0 w-[51%] h-full bg-[#bfa0e3] pointer-events-auto"
          />
          {/* Right Purple Half */}
          <motion.div 
            style={{ x: rightX }}
            className="absolute top-0 right-0 w-[51%] h-full bg-[#bfa0e3] pointer-events-auto"
          />
        </div>

        {/* Content wrapper for Services - Relative layout sets the auto height! */}
        <motion.div 
          style={{ opacity: contentOpacity, y: contentY }}
          className="relative w-full h-auto min-h-screen flex flex-col justify-center items-center py-16 md:py-20 max-w-[1300px] mx-auto px-4 md:px-6 pointer-events-auto z-20"
        >
          {/* Header - Anchored safely from the top */}
          <div className="flex flex-col items-center text-center mb-6 md:mb-8 shrink-0">
              <div className="flex items-center justify-center gap-2 mb-1.5 md:mb-2">
                <span className="w-8 h-[1px] md:w-10 bg-[#2A103D]/30"></span>
                <span className="text-[#2A103D] font-bold uppercase tracking-[0.2em] text-[8px] md:text-[10px]">Medical Excellence</span>
                <span className="w-8 h-[1px] md:w-10 bg-[#2A103D]/30"></span>
              </div>
              
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-[#2A103D] tracking-tight leading-[1.1] mb-1">
                Our <span className="font-serif italic font-medium text-white">Services</span>
              </h2>
            </div>

            {/* Services Grid - Forces 3 columns on standard laptops to reduce to 2 rows and prevent vertical clipping */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-3 md:gap-x-5 md:gap-y-4 lg:gap-x-6 lg:gap-y-5 w-full">
              {services.map((service, idx) => {
                const num = (idx + 1).toString().padStart(2, '0');
                
                return (
                  <motion.div
                    key={idx}
                    whileHover="hover"
                    className="relative group bg-white/50 backdrop-blur-2xl rounded-2xl md:rounded-[1.5rem] p-4 md:p-5 lg:p-6 border border-white/70 overflow-hidden transition-all duration-700 hover:shadow-[0_20px_40px_rgba(42,16,61,0.06)] hover:-translate-y-1 flex flex-col h-full"
                  >
                    {/* Hover Gradient Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/20 to-[#bfa0e3]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    {/* Massive Background Number Watermark */}
                    <div className="absolute -bottom-6 -right-2 text-[80px] md:text-[100px] lg:text-[120px] font-serif font-light text-[#2A103D]/[0.03] select-none group-hover:scale-110 group-hover:-translate-x-2 group-hover:-translate-y-1 transition-transform duration-700 leading-none pointer-events-none">
                      {num}
                    </div>

                    {/* Content Header */}
                    <div className="relative z-10 mb-2 md:mb-3 shrink-0">
                      <h3 className="text-lg md:text-xl lg:text-2xl font-serif text-[#2A103D] mb-1 group-hover:text-[#bfa0e3] transition-colors duration-500 leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-[#2A103D]/60 text-[9px] md:text-[10px] lg:text-xs leading-relaxed font-medium group-hover:text-[#2A103D]/80 transition-colors duration-500 line-clamp-2">
                        {service.desc}
                      </p>
                    </div>

                    {/* Links List - Premium Frosted Panel */}
                    <div className="relative z-10 flex-grow bg-white/40 rounded-xl md:rounded-2xl border border-white/50 shadow-[0_5px_15px_rgba(42,16,61,0.02)] p-1 md:p-1.5 flex flex-col justify-center">
                      {service.links.map((link, linkIdx) => (
                        <div 
                          key={linkIdx}
                          className="group/link flex justify-between items-center py-1 md:py-1.5 px-3 md:px-4 border-b border-[#2A103D]/5 last:border-0 hover:bg-white/60 rounded-lg transition-all duration-300 cursor-pointer"
                        >
                          <span className="text-[#2A103D]/80 text-[9px] md:text-[10px] lg:text-[11px] font-medium group-hover/link:text-cyan-600 transition-colors duration-300 truncate pr-2">
                            {link}
                          </span>
                          <ChevronRight className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#2A103D]/20 group-hover/link:text-cyan-600 group-hover/link:translate-x-1 transition-all duration-300 shrink-0" strokeWidth={2.5} />
                        </div>
                      ))}
                    </div>

                    {/* Subtle Top Shine */}
                    <div className="absolute top-0 left-0 w-full h-[1px] md:h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-50 pointer-events-none" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
      </div>
    </section>
  );
}
