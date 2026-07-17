"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { Award, Clock, Users, Infinity as InfinityIcon, Globe, ShieldCheck, CheckCircle, Star } from "lucide-react";

const stats = [
  {
    icon: Award,
    value: 50,
    suffix: "+",
    label: "Industry Rewards",
    description: "Recognized globally for clinical excellence.",
  },
  {
    icon: Clock,
    value: 15,
    suffix: "+",
    label: "Years Experience",
    description: "Pioneering advanced IVF treatments.",
  },
  {
    icon: Users,
    value: 20,
    suffix: "+",
    label: "Expert Team",
    description: "A dedicated board of specialists.",
  },
  {
    icon: InfinityIcon,
    value: 1642,
    suffix: "",
    label: "Happy Patients",
    description: "Families created and lives changed.",
    isInfinite: true,
  }
];

function Counter({ from, to, duration = 2.5 }: { from: number; to: number; duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        ease: [0.16, 1, 0.3, 1], 
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value).toString();
          }
        },
      });
      return () => controls.stop();
    }
  }, [from, to, duration, inView]);

  return <span ref={nodeRef}>{from}</span>;
}

function InfiniteCounter({ startFrom }: { startFrom: number }) {
  const [count, setCount] = useState(startFrom);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return <span>{count.toLocaleString()}</span>;
}

export function AnalyticsSection() {
  return (
    <section className="relative w-full pt-16 pb-32 bg-[#FAFAFA] z-40 overflow-hidden">
      

      {/* SVG Wave Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] z-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[40px] md:h-[60px]">
          <path d="M0,0 V46.29 c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="#bfa0e3"></path>
          <path d="M0,0 V15.81 C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" fill="#bfa0e3" opacity=".5"></path>
          <path d="M0,0 V5.63 C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="#bfa0e3" opacity=".25"></path>
        </svg>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 relative z-10 pt-4">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="w-6 h-[1px] bg-cyan-500"></span>
              <span className="text-cyan-600 font-bold uppercase tracking-[0.2em] text-[8px]">Exceptional Outcomes</span>
              <span className="w-6 h-[1px] bg-cyan-500"></span>
            </div>
            
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-[#2A103D] tracking-tight leading-[1.1] mb-2">
              Advance Fertility and <br className="hidden md:block" />
              <span className="font-serif italic font-medium text-[#bfa0e3]">Gynaecology Centre</span>
            </h2>
            
            <p className="text-[#2A103D]/60 text-[10px] md:text-xs font-bold uppercase tracking-[0.1em]">
              15 + Years Of Experience Working as IVF Specialist
            </p>
          </motion.div>
        </div>

        {/* Authentic Editorial Stats Panel (Scaled Down) */}
        <div className="w-full bg-white/70 backdrop-blur-2xl rounded-[2rem] border border-white p-6 md:p-8 lg:p-10 shadow-[0_15px_40px_rgba(42,16,61,0.04)] relative">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-y-0 divide-y md:divide-y-0 lg:divide-x divide-[#bfa0e3]/20">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="flex flex-col items-center text-center px-4 group pt-6 md:pt-0 first:pt-0">
                  {/* Elegant Minimal Icon */}
                  <div className="mb-4 w-12 h-12 rounded-full bg-white shadow-sm border border-[#bfa0e3]/10 flex items-center justify-center group-hover:border-[#bfa0e3]/40 group-hover:shadow-md transition-all duration-500">
                    {stat.isInfinite ? (
                      <motion.div
                        animate={{ 
                          rotate: 360,
                          scale: [1, 1.1, 1] 
                        }}
                        transition={{ 
                          rotate: { repeat: Infinity, duration: 8, ease: "linear" },
                          scale: { repeat: Infinity, duration: 2, ease: "easeInOut" }
                        }}
                      >
                        <Icon strokeWidth={1.2} className="w-5 h-5 text-cyan-500" />
                      </motion.div>
                    ) : (
                      <Icon strokeWidth={1.2} className="w-5 h-5 text-[#bfa0e3] group-hover:text-cyan-500 group-hover:scale-110 transition-all duration-500" />
                    )}
                  </div>
                  
                  {/* Huge Authentic Serif Number */}
                  <div className="flex items-start gap-1 mb-3">
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#2A103D] font-light tracking-tighter">
                      {stat.isInfinite ? (
                        <InfiniteCounter startFrom={stat.value} />
                      ) : (
                        <Counter from={0} to={stat.value} />
                      )}
                    </h3>
                    {stat.suffix && <span className="text-2xl font-light text-cyan-500 mt-1">{stat.suffix}</span>}
                    {stat.isInfinite && (
                      <motion.div 
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} 
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="text-2xl font-light text-cyan-500 mt-1 ml-1"
                      >
                        +
                      </motion.div>
                    )}
                  </div>

                  {/* Clean Typography for Labels */}
                  <h4 className="text-[#2A103D] text-[10px] font-bold uppercase tracking-[0.15em] mb-2">
                    {stat.label}
                  </h4>
                  <p className="text-[#2A103D]/60 text-[10px] font-medium leading-relaxed max-w-[160px]">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>



      </div>
    </section>
  );
}
