"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const teamMembers = [
  { name: "Dr. Sarah Jenkins", role: "Chief IVF Specialist", education: ["MBBS", "MD", "FNB"], image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80" },
  { name: "Dr. Michael Chen", role: "Senior Embryologist", education: ["BSc", "MSc", "PhD"], image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80" },
  { name: "Dr. Emily Rostova", role: "Fetal Medicine Expert", education: ["MBBS", "MS", "Fellowship"], image: "https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { name: "Dr. James Wilson", role: "Laparoscopic Surgeon", education: ["MBBS", "MS", "FMAS"], image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80" },
  { name: "Dr. Anita Patel", role: "Consultant Gynecologist", education: ["MBBS", "DGO", "DNB"], image: "https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { name: "Dr. David Kim", role: "Lead Anesthesiologist", education: ["MBBS", "MD"], image: "https://images.pexels.com/photos/3902882/pexels-photo-3902882.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { name: "Dr. Olivia Bennett", role: "Clinical Psychologist", education: ["BSc", "PsyD"], image: "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { name: "Dr. Marcus Thorne", role: "Chief Neonatologist", education: ["MBBS", "MD", "DM"], image: "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=600" }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 50 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", bounce: 0.4, duration: 1 } }
};

const FlipCard = ({ member, idx }: { member: any, idx: number }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: "spring", bounce: 0.4, duration: 1, delay: idx * 0.1 }}
      className="relative w-full h-[260px] lg:h-[280px] perspective-[2000px] group"
    >
      {/* 3D Container */}
      <div className="w-full h-full relative transition-all duration-1000 ease-[0.25,1,0.5,1] group-hover:[transform:rotateY(180deg)]" style={{ transformStyle: "preserve-3d" }}>
        
        {/* FRONT FACE (Magazine Cover) */}
        <div className="absolute inset-0 w-full h-full rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(42,16,61,0.2)] border border-white/30" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
          <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2A103D] via-[#2A103D]/30 to-transparent opacity-90" />
          
          <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col justify-end text-left">
             <h3 className="text-white font-serif text-xl lg:text-2xl font-bold tracking-tight mb-1 drop-shadow-xl">{member.name}</h3>
             <p className="text-pink-300 text-[9px] font-bold uppercase tracking-[0.2em]">{member.role}</p>
          </div>
          
          {/* Flip Indicator */}
          <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-xl">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-80"><path d="M2 12h20"/><path d="M12 2v20"/></svg>
          </div>
        </div>

        {/* BACK FACE (Frosted Glass UI) */}
        <div 
          className="absolute inset-0 w-full h-full rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(42,16,61,0.4)] border border-white/40 bg-[#2A103D]/95 backdrop-blur-3xl flex flex-col items-center justify-center p-5 text-center" 
          style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          {/* Decorative Ethereal Orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-[#bfa0e3]/20 to-cyan-400/20 rounded-full blur-[60px] animate-[pulse_4s_ease-in-out_infinite]" />

          <div className="relative z-10 flex flex-col items-center h-full w-full">
            {/* Miniature Portrait */}
            <img src={member.image} className="w-14 h-14 rounded-full object-cover border-[3px] border-white/30 mb-2 shadow-2xl" />
            
            <h3 className="text-white font-serif text-lg font-bold tracking-tight mb-1">{member.name}</h3>
            <p className="text-cyan-400 text-[8px] font-bold uppercase tracking-[0.2em] mb-3">{member.role}</p>
            
            {/* Education Pills */}
            <div className="flex flex-wrap justify-center gap-1.5 mb-auto">
              {member.education.map((edu: string, i: number) => (
                <span key={i} className="bg-white/10 text-white text-[7px] font-bold px-2 py-1 rounded-full uppercase tracking-widest border border-white/20 shadow-inner">
                  {edu}
                </span>
              ))}
            </div>

            {/* Action Button */}
            <button className="w-full bg-white hover:bg-cyan-400 text-[#2A103D] hover:text-white transition-colors duration-500 py-3 rounded-xl flex items-center justify-center gap-2 text-[8px] font-bold uppercase tracking-widest shadow-[0_10px_20px_rgba(0,0,0,0.2)] group/btn mt-2">
              Read More <ArrowUpRight size={12} className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export function TeamSection() {
  return (
    <section className="relative w-full min-h-screen bg-[#bfa0e3] z-30 overflow-hidden flex flex-col items-center pt-[140px] pb-12">
      {/* Blueprint Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.5] z-0"
        style={{ 
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.7) 1px, transparent 1px), linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)`,
          backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
          backgroundPosition: '0 0, 0 0, 0 0, 0 0',
          backgroundAttachment: 'fixed',
          maskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 100%)'
        }} 
      />

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16 text-center w-full relative z-10 flex flex-col justify-start">
        
        {/* Restored Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }} className="mb-8 lg:mb-10">
          <h2 className="text-4xl md:text-5xl font-light text-[#2A103D] tracking-tight leading-[1.05] mb-3">
            Meet Our <span className="font-serif italic font-medium">Experts</span>
          </h2>
          <p className="text-xs md:text-sm text-[#2A103D]/70 max-w-2xl mx-auto font-light leading-relaxed">
            World-class healthcare driven by compassion, expertise, and a legacy of trust.
          </p>
        </motion.div>

        {/* 3D Flip Holographic Grid - 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6 w-full perspective-[2000px]">
          {teamMembers.map((member, idx) => (
            <FlipCard key={idx} member={member} idx={idx} />
          ))}
        </div>

      </div>
    </section>
  );
}
