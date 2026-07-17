"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2, HeartPulse, ShieldPlus, Stethoscope } from "lucide-react";

export function AboutHospitalSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Reveal the entire section from a diagonal slit in the middle to full screen (0% to 30%)
  const sectionClipPath = useTransform(
    scrollYProgress,
    [0, 0.3, 1],
    [
      "polygon(55% 0, 55% 0, 45% 100%, 45% 100%)", // Invisible diagonal slit
      "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", // Fully open
      "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" // Stay fully open
    ]
  );
  
  // Parallax / subtle effects on the revealed content (0% to 30%)
  const imageScale = useTransform(scrollYProgress, [0, 0.3], [1.1, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [60, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);

  // Recede into the background when Section Three slides up over it (75% to 100%)
  const sectionScale = useTransform(scrollYProgress, [0.75, 1], [1, 0.85]);
  const sectionFade = useTransform(scrollYProgress, [0.75, 1], [1, 0.5]);
  const sectionRadius = useTransform(scrollYProgress, [0.75, 1], ["0px", "40px"]);

  return (
    <section ref={containerRef} className="relative h-[400vh]">
      <motion.div 
        style={{ 
          clipPath: sectionClipPath,
          scale: sectionScale,
          opacity: sectionFade,
          borderRadius: sectionRadius
        }}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-gray-50 shadow-2xl origin-top"
      >
        
        {/* --- REVEALED CONTENT --- */}
        <div className="absolute inset-0 w-full h-full flex flex-col lg:flex-row">
           
           {/* Left: Image Side */}
           <div className="w-full lg:w-1/2 h-1/2 lg:h-full relative overflow-hidden">
              <motion.img 
                style={{ scale: imageScale }}
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop" 
                alt="Hospital Facility"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-transparent mix-blend-multiply" />
              
              {/* Floating Badge */}
              <motion.div 
                style={{ y: textY, opacity: textOpacity }}
                className="absolute bottom-10 left-10 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl max-w-sm shadow-xl"
              >
                <div className="flex items-center gap-4 mb-2">
                  <div className="bg-cyan-500 p-3 rounded-full text-white shadow-lg shadow-cyan-500/30">
                    <HeartPulse size={24} />
                  </div>
                  <h4 className="text-white font-bold text-xl">Trusted Care</h4>
                </div>
                <p className="text-white/80 text-sm">Serving the community with excellence and compassion for over 25 years.</p>
              </motion.div>
           </div>
           
           {/* Right: Text Side */}
           <div className="w-full lg:w-1/2 h-1/2 lg:h-full bg-white flex flex-col px-6 sm:px-10 lg:px-12 xl:px-16 overflow-y-auto custom-scrollbar pt-[110px] lg:pt-[120px] pb-4">
              <div className="my-auto">
                <motion.div style={{ y: textY, opacity: textOpacity }}>
                
                {/* Minimal Kicker */}
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-5 h-[1.5px] bg-blue-600"></span>
                  <span className="text-blue-600 font-bold tracking-[0.2em] uppercase text-[10px]">About Lumina</span>
                </div>
                
                {/* High-Contrast Typography Title */}
                <h2 className="text-3xl lg:text-4xl xl:text-[40px] text-slate-900 leading-[1.05] tracking-tight mb-3.5">
                  <span className="font-light text-slate-500">Pioneering</span> <br/>
                  <span className="font-black text-blue-950">
                    Medical Excellence.
                  </span>
                </h2>
                
                <div className="text-[12px] lg:text-[13px] text-slate-600 mb-4 space-y-2 leading-snug font-light max-w-xl pr-2">
                  <p>
                    It is a one stop WOMEN HEALTH CARE HOSPITAL, Which is Providing all facilities Urogynecology from preventive to complete cure of complex conditions like cancers related to gynaecology, urigyneacology and endometriosis.
                  </p>
                  <p>
                    Dr Shikha Gupta is trained for high end complex laparoscopic gynecological surgeries like endometriosis, sacral colpopexy and gynae cancers.
                  </p>
                  <p>
                    We at Lumina Hospital and IVF centre are committed to provide complete Women care under one roof. The spectrum of services here include normal delivery and cesarean section, high-risk pregnancy, advanced laparoscopic and Hysteroscopic surgeries, infertility treatment and treatment for precancerous and cancerous conditions.(pertaining to gynaecology.)
                  </p>
                  <p>
                    The hospital specialises in advanced infertility treatment that is IVF , ICSI , Donor Oocyte program as well as donor sperm program. Male infertility is hospital’s forte as procedures like TESE, TESA , PESA , Micro TESE are routinely performed in the hospital.
                  </p>
                  <p>
                    The hospital is one of its kind in advanced Hysteroscopic and laparoscopic surgeries that are endometriosis, myomectomy, TLH and gynecological cancers etc.
                  </p>
                  <p>
                    <strong>Here are some key aspects of our hospital:</strong><br/>
                    <strong>Expertise:</strong> Our medical team consists of board-certified fertility specialists, reproductive endocrinologists, embryologists, and nurses who specialize in assisted reproductive technologies. We have extensive experience in diagnosing and treating various fertility issues, including male and female infertility, recurrent pregnancy loss, and genetic disorders.
                  </p>
                </div>
                
                {/* Premium Button */}
                <button className="group relative flex items-center gap-3 bg-blue-950 text-white w-fit px-4 py-1.5 rounded-full overflow-hidden transition-transform hover:scale-105 mb-2 mt-2">
                  <span className="relative z-10 font-bold uppercase tracking-widest text-[10px]">Read More</span>
                  <span className="relative z-10 bg-white/10 rounded-full p-1 group-hover:bg-blue-600 transition-colors duration-300">
                    <ArrowRight size={10} strokeWidth={2} />
                  </span>
                </button>
              </motion.div>
              </div>
           </div>
        </div>
        
      </motion.div>
    </section>
  );
}
