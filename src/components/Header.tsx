"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

const navItems = [
  { label: "HOME", isActive: true },
  { label: "ABOUT US", hasDropdown: true },
  { label: "SERVICES", hasDropdown: true },
  { label: "FACILITY", hasDropdown: true },
  { label: "EMPANELMENTS" },
  { label: "GALLERY", hasDropdown: true },
];

export function Header() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-6 pt-6 pointer-events-none">
        <motion.header 
        initial={{ y: -50, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
        className="pointer-events-auto max-w-[1050px] mx-auto h-[70px] bg-white/70 backdrop-blur-2xl border border-white/50 rounded-full shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] flex items-center justify-between px-4 lg:px-8 transition-colors duration-500"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        
        {/* Actual Logo Image */}
        <div className="cursor-pointer flex items-center justify-center pl-2 flex-shrink-0">
          <img src="/hospital_logo.png" alt="Hospital Logo" className="h-8 md:h-10 w-auto object-contain" />
        </div>

        {/* Magnetic Navigation */}
        <nav className="hidden lg:flex items-center relative gap-1 lg:gap-2 mx-4 lg:mx-8">
          {navItems.map((item, index) => (
            <div 
              key={item.label}
              className="relative px-3 lg:px-4 py-2 cursor-pointer z-10 flex items-center"
              onMouseEnter={() => setHoveredIndex(index)}
            >
              <span 
                className={`whitespace-nowrap relative z-10 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${
                  hoveredIndex === index ? 'text-blue-700' : item.isActive ? 'text-blue-950' : 'text-gray-500'
                }`}
              >
                {item.label}
              </span>
              
              {item.hasDropdown && (
                <span className={`relative z-10 ml-1.5 transition-transform duration-500 flex-shrink-0 ${
                  hoveredIndex === index ? 'rotate-180 text-blue-700' : 'text-gray-400'
                }`}>
                  <ChevronDown size={14} strokeWidth={2.5} />
                </span>
              )}

              {/* The Gliding Hover Pill */}
              {hoveredIndex === index && (
                <motion.div
                  layoutId="navHoverPill"
                  className="absolute inset-0 bg-blue-50/80 rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}

              {/* Active Indicator */}
              {item.isActive && (
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              )}
            </div>
          ))}
        </nav>
        
        {/* Premium Liquid Hover CTA Button */}
        <div className="hidden lg:block flex-shrink-0">
          <button className="group relative flex items-center gap-3 bg-blue-950 text-white px-6 py-2.5 rounded-full overflow-hidden transition-transform hover:scale-105 shadow-xl whitespace-nowrap">
            <span className="relative z-10 font-bold uppercase tracking-widest text-[10px] whitespace-nowrap">Contact Us</span>
            <span className="relative z-10 bg-white/10 text-white rounded-full p-1.5 group-hover:rotate-45 transition-transform duration-300 flex-shrink-0">
              <ArrowUpRight size={14} strokeWidth={3} />
            </span>
            
            {/* Liquid Sweep Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[0.77,0,0.175,1] z-0" />
            
            <span className="absolute left-6 font-bold uppercase tracking-widest text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 z-10 whitespace-nowrap">
              Contact Us
            </span>
          </button>
        </div>
        
      </motion.header>
    </div>
  );
}
