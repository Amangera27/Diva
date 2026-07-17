"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { VideoRevealOverlay } from "./VideoRevealOverlay";

// Handshake SVG Animation Component (DrawSVG functionality natively via Framer Motion)
const TrustSVG = ({ className }: { className?: string }) => {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => {
      // i=0 is the long loop line, i=1 are the hands
      const delay = i === 0 ? 0 : 1.8;
      const duration = i === 0 ? 2 : 1.5;
      return {
        pathLength: 1,
        opacity: 1,
        transition: {
          pathLength: { delay, ease: "easeInOut" as const, duration },
          opacity: { delay, duration: 0.01 }
        }
      };
    }
  };

  return (
    <svg viewBox="0 0 521 403" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <motion.path custom={0} variants={draw} initial="hidden" whileInView="visible" viewport={{ once: true }} d="M0.326172 400.5C157.826 374.5 126.326 363.5 276.326 394.5C426.326 425.5 542.826 296 514.326 146C485.826 -4 405.993 23.1667 363.326 3" stroke="currentColor" strokeWidth="4" />
      <motion.path custom={1} variants={draw} initial="hidden" whileInView="visible" viewport={{ once: true }} d="M316.571 63.9231L335.025 82.3767C337.897 85.2488 337.897 89.9051 335.025 92.7772C332.153 95.6494 327.497 95.6494 324.624 92.7772L309.902 78.0552" stroke="currentColor" strokeWidth="6" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path custom={1} variants={draw} initial="hidden" whileInView="visible" viewport={{ once: true }} d="M309.904 78.0548L323.033 91.184C325.905 94.0561 325.905 98.7124 323.033 101.585C320.161 104.457 315.504 104.457 312.632 101.585L303.174 92.1261" stroke="currentColor" strokeWidth="6" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path custom={1} variants={draw} initial="hidden" whileInView="visible" viewport={{ once: true }} d="M303.174 92.1261L308.942 97.8933C311.814 100.765 311.814 105.422 308.942 108.294C306.07 111.166 301.413 111.166 298.541 108.294L295.846 105.598M343.202 23.168L341.642 23.9468C338.862 25.3339 335.828 26.138 332.726 26.3096C329.624 26.4812 326.519 26.0167 323.603 24.9446C319.484 23.43 315.086 22.8197 310.71 23.155C306.333 23.4904 302.08 24.7636 298.24 26.8881L284.542 34.4654C280.065 36.9416 278.703 42.7402 281.609 46.951C283.849 50.1969 288 51.518 291.703 50.163L308.954 43.8517C310.78 43.1836 312.759 43.0515 314.657 43.4707C316.556 43.89 318.295 44.8432 319.67 46.2181L345.428 71.9758C348.3 74.8479 348.3 79.5042 345.428 82.3763C342.556 85.2485 337.899 85.2485 335.027 82.3763L314.686 62.0353" stroke="currentColor" strokeWidth="6" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path custom={1} variants={draw} initial="hidden" whileInView="visible" viewport={{ once: true }} d="M298.237 26.8885C294.396 24.7638 290.143 23.4905 285.767 23.1551C281.39 22.8198 276.993 23.4302 272.873 24.945C269.958 26.017 266.853 26.4816 263.751 26.31C260.649 26.1384 257.615 25.3343 254.835 23.9471L253.335 23.1982M345.799 71.6841L359.158 64.5745M249.185 70.5043L238.059 61.6923M272.462 87.1117C269.589 89.9838 264.933 89.9838 262.061 87.1117C259.189 84.2396 259.189 79.5832 262.061 76.7111L269.774 68.9983C272.646 66.1262 277.302 66.1262 280.174 68.9983C283.046 71.8704 283.046 76.5267 280.174 79.3988L272.462 87.1117ZM280.174 79.3988C283.046 76.5267 287.703 76.5267 290.575 79.3988C293.447 82.2709 293.447 86.9273 290.575 89.7994L282.862 97.5123C279.99 100.384 275.334 100.384 272.462 97.5123C269.589 94.6401 269.589 89.9838 272.462 87.1117" stroke="currentColor" strokeWidth="6" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path custom={1} variants={draw} initial="hidden" whileInView="visible" viewport={{ once: true }} d="M297.711 103.465L294.993 106.183C292.121 109.055 287.465 109.055 284.593 106.183C281.721 103.311 281.721 98.6546 284.593 95.7825L287.311 93.0645C290.183 90.1924 294.839 90.1924 297.711 93.0645C300.583 95.9366 300.583 100.593 297.711 103.465ZM255.094 62.8777L251.661 66.3106C248.789 69.1827 248.789 73.839 251.661 76.7111C254.533 79.5833 259.19 79.5833 262.062 76.7111L265.495 73.2783C268.367 70.4062 268.367 65.7498 265.495 62.8777C262.623 60.0059 257.966 60.0059 255.094 62.8777ZM375.65 64.3709L361.899 69.3174L340.605 16.3507L365.579 3L375.65 64.3709ZM220.826 64.3709L234.577 69.3174L255.871 16.3507L230.897 3L220.826 64.3709Z" stroke="currentColor" strokeWidth="6" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

// Clean, elegant text reveal (Optimized for 60fps performance)
const TextReveal = ({ text, delayOffset = 0 }: { text: string, delayOffset?: number }) => {
  const words = text.split(" ");
  return (
    <span className="inline-flex flex-wrap">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: delayOffset + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

export function ServicesSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Rapidly fade out the text content to be extra safe
  const contentOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3, 1], [1, 1, 0, 0]);

  // Transition the main container background to pink so it perfectly blends into the TeamSection below
  const sectionBgColor = useTransform(scrollYProgress, [0, 0.1, 0.3, 1], ["#E1CCED", "#E1CCED", "#bfa0e3", "#bfa0e3"]);

  return (
    <motion.section
      ref={containerRef}
      style={{ backgroundColor: sectionBgColor }}
      className="relative w-full h-[300vh] z-20 rounded-t-[40px] shadow-[0_-20px_50px_rgba(0,0,0,0.05)]"
    >
      <div className="sticky top-0 w-full h-screen overflow-visible flex items-center justify-center pt-[150px] pb-24">

        {/* 1. Ultra-Subtle, Elegant Background (Optimized for Performance) */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {/* Soft white center glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/70 via-transparent to-transparent opacity-90" />

          {/* Very subtle white grid */}
          <div
            className="absolute inset-0 opacity-[0.4]"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.7) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)'
            }}
          />
        </div>

        <motion.div style={{ opacity: contentOpacity }} className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 h-full flex flex-col lg:flex-row items-center justify-between gap-10">

          {/* Left Side: Editorial Typography (Pushed Left) */}
          <div className="w-full lg:w-[55%] flex flex-col pt-4 lg:pt-0 relative">

            {/* Animated Trust Handshake SVG Background */}
            {/* Scaled down, shifted right, and nudged up per user request */}
            <TrustSVG className="absolute top-[2rem] left-[30%] md:left-[35%] w-[90%] max-w-[550px] pointer-events-none z-0 text-[#2A103D]/60" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative z-10 inline-flex items-center gap-4 mb-8"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-purple-900/60">Community Milestone</span>
              <div className="w-16 h-[1px] bg-purple-900/20"></div>
            </motion.div>

            <h2 className="relative z-10 text-5xl md:text-6xl lg:text-[80px] text-[#2A103D] tracking-tight leading-[1.05] mb-8 flex flex-col">
              <span className="font-light mb-2"><TextReveal text="Celebrating a" delayOffset={0} /></span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
                className="font-serif italic text-6xl md:text-7xl lg:text-[95px] text-purple-950 pr-4 drop-shadow-sm"
              >
                Legacy of Trust.
              </motion.span>
            </h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              viewport={{ once: true }}
              className="relative z-10 w-full max-w-lg"
            >
              <p className="text-purple-950/80 text-lg font-light leading-relaxed mb-10 pl-6 border-l-[1px] border-purple-900/30">
                We are profoundly grateful to celebrate <strong className="font-medium text-purple-950">100,000+ followers</strong>. Congratulations to <strong className="font-medium text-purple-950">Dr. lynsa</strong> and our incredible community for placing your absolute trust in our vision for world-class women's healthcare.
              </p>

              <button className="group relative inline-flex items-center gap-4 bg-white/70 backdrop-blur-sm border border-white hover:bg-white text-purple-950 px-8 py-4 rounded-full overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em]">Explore Our Journey</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
            </motion.div>
          </div>

          {/* Right Side: The Pristine Portrait (Pushed Right & Reduced Height) */}
          <div className="w-full lg:w-[45%] relative flex justify-center lg:justify-end mt-12 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              viewport={{ once: true }}
              className="relative w-full max-w-[380px] lg:max-w-[400px] aspect-[4/5] p-2 bg-white/60 backdrop-blur-md rounded-[2rem] shadow-[0_20px_50px_rgba(50,20,80,0.08)] border border-white/80"
            >
              <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden">
                <motion.img
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                  viewport={{ once: true }}
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800"
                  alt="Dr. Shikha Gupta"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Elegant Floating Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, type: "spring", bounce: 0.3 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 bg-white px-10 py-8 rounded-[2rem] shadow-[0_20px_40px_rgba(50,20,80,0.12)] flex flex-col items-center justify-center border border-purple-50"
              >
                <span className="text-5xl md:text-6xl font-serif text-purple-950 tracking-tighter leading-none mb-2">
                  100<span className="font-light italic text-purple-700">K</span>
                </span>
                <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-purple-900/50">Followers</span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        <VideoRevealOverlay scrollYProgress={scrollYProgress} />

      </div>
    </motion.section>
  );
}
