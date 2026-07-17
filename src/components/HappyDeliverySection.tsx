"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const familyImages = [
  "/images/family_newborn_1_1782990015601.png",
  "/images/family_newborn_2_1782990031740.png",
  "/images/family_newborn_3_1782990048660.png",
];

// Duplicate for a seamless infinite loop
const carouselImages = [...familyImages, ...familyImages];

export function HappyDeliverySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 1. Unified Scale & Fade Animation for the entire SVG group (Mother + Line)
    if (groupRef.current) {
      gsap.fromTo(groupRef.current,
        { scale: 0, opacity: 0, transformOrigin: "center center" },
        {
          scale: 1,
          opacity: 1,
          duration: 3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 65%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    // 2. Exact Path Drawing Animation for Mother SVG
    if (svgRef.current) {
      const paths = svgRef.current.querySelectorAll("path");
      
      paths.forEach((path) => {
        const length = path.getTotalLength();
        
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
          fill: "transparent",
          stroke: "#D498A7",
          strokeWidth: 2
        });

        const tl = gsap.timeline({ 
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 65%",
            toggleActions: "play none none none"
          }
        });
        
        tl.to(path, {
          strokeDashoffset: 0,
          duration: 3,
          ease: "power2.inOut"
        })
        .to(path, {
          fill: "#D498A7",
          duration: 1.5,
          ease: "power2.out"
        }, "-=1"); 
      });

      // 3. Exact Path Drawing Animation for the Connecting Line
      const linePath = containerRef.current?.querySelector('.parent-line-path') as SVGPathElement;
      if (linePath) {
        const lineLen = linePath.getTotalLength();
        gsap.set(linePath, { strokeDasharray: lineLen, strokeDashoffset: lineLen });
        gsap.to(linePath, {
          strokeDashoffset: 0,
          duration: 4.5,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 65%",
            toggleActions: "play none none none"
          }
        });
      }
    }

    // 4. Staggered Entrance Animation for Text and Carousel
    if (textGroupRef.current) {
      // Select direct children of the text container
      const elements = Array.from(textGroupRef.current.children);
      
      gsap.fromTo(elements,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.2, // Each element slides up 0.2 seconds after the previous one
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 65%",
            toggleActions: "play none none none"
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full min-h-screen bg-[#FFF0F5] flex items-center justify-center py-20 px-6 md:px-12 lg:px-24 relative overflow-hidden rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.05)]"
    >
      {/* Exquisite Ambient Background Elements */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
        
        {/* Engaging Drifting Luxury Pattern */}
        <motion.div 
          className="absolute inset-0 z-0 opacity-[0.15]"
          style={{
            // Beautiful intersecting luxury geometric pattern
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D498A7' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
            // Smoothly fade out the pattern at the edges for a highly premium editorial look
            WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 100%)",
            maskImage: "radial-gradient(circle at center, black 40%, transparent 100%)"
          }}
          animate={{
            backgroundPosition: ["0px 0px", "60px 60px"]
          }}
          transition={{
            duration: 15,
            ease: "linear",
            repeat: Infinity
          }}
        />
        
        {/* Glowing Ambient Orbs for Depth */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-pink-300/30 rounded-full blur-[120px] -translate-x-1/3 -translate-y-1/3 mix-blend-multiply" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-purple-200/40 rounded-full blur-[150px] translate-x-1/3 translate-y-1/3 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-[#D498A7]/15 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 mix-blend-multiply" />
      </div>

      <div className="max-w-[1400px] mx-auto w-full flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative z-10">
        
        {/* Left Side: Parent SVG & Connecting Line */}
        <div ref={groupRef} className="w-full lg:w-1/2 flex justify-center lg:justify-start relative">
          
          {/* Decorative Connecting Line (parent-line.svg) */}
          <div className="absolute w-[500px] lg:w-[1050px] left-[55%] lg:left-[300px] top-[0%] lg:top-[-75px] -z-10 pointer-events-none hidden md:block">
            <svg 
              width="1066" 
              height="581" 
              viewBox="0 0 1066 581" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto text-[#D498A7] opacity-60 drop-shadow-md"
            >
              <path 
                className="parent-line-path" 
                d="M0.930664 484.45C17.764 527.283 72.8307 604.55 158.431 570.95C265.431 528.95 172.931 324.45 218.431 207.95C263.931 91.4497 361.431 -18.5503 517.431 3.94973C673.431 26.4497 728.931 104.951 797.431 156.45C865.931 207.95 921.431 246.95 964.431 245.45C1007.43 243.95 1114.43 124.95 1037.43 109.45C987.185 99.3359 967.764 135.284 964.431 144.45C947.764 121.617 912.288 89.659 883.931 109.45C835.931 142.95 932.931 245.45 949.931 200.95" 
                stroke="currentColor" 
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Main Parent & Baby SVG */}
          <svg 
            ref={svgRef}
            width="409" 
            height="456" 
            viewBox="0 0 409 456" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="w-[280px] sm:w-[350px] lg:w-[450px] h-auto text-[#D498A7] drop-shadow-2xl z-10"
          >
            <path d="M160.021 112.761C163.28 116.413 163.263 121.669 161.369 125.97C155.105 121.226 146.777 134.521 153.501 138.361C160.55 137.388 167.957 118.239 160.925 111.839C160.379 111.208 159.474 112.112 160.003 112.761H160.021ZM232.998 173.791C237.452 170.344 238.049 165.309 235.933 160.36C235.353 158.619 236.889 150.802 233.373 154.557C231.922 159.353 235.694 163.978 234.09 168.483C233.373 169.832 232.247 170.907 231.171 171.965C229.977 173.125 231.803 174.969 232.998 173.791ZM215.487 149.522C222.553 150.819 225.693 128.189 218.542 127.523C211.477 126.209 208.319 148.857 215.487 149.522ZM256.328 150.324C258.444 136.04 247.197 134.486 245.337 148.788C243.221 163.039 254.468 164.609 256.328 150.324ZM237.793 181.949C228.202 190.192 210.982 190.499 211.852 174.218C206.408 168.04 209.872 188.093 217.706 189.356C221.785 193.981 246.651 183.041 237.776 181.949H237.793ZM277.678 252.025C282.389 252.741 283.361 245.693 278.634 245.096C273.941 244.362 272.951 251.427 277.678 252.025ZM278.822 273.768C279.999 273.938 282.133 273.682 281.74 272.027C280.818 270.184 277.712 271.873 276.091 270.252C275.46 269.893 274.913 269.347 274.623 268.682C274.418 267.794 274.436 266.463 273.173 266.497C269.008 268.921 275.647 274.041 278.822 273.768ZM274.999 269.313L274.948 269.262C274.845 269.143 274.948 269.262 274.999 269.313ZM293.55 259.022C298.244 259.739 299.233 252.69 294.506 252.093C289.813 251.359 288.823 258.425 293.55 259.022ZM264.196 253.8C268.769 257.213 271.381 253.646 266.756 250.301C262.182 246.888 259.57 250.454 264.196 253.8ZM292.714 267.47C290.956 269.654 298.244 274.996 299.797 272.658C301.554 270.474 294.267 265.132 292.714 267.47Z" fill="currentColor"/>
            <path d="M208.063 209.921C254.434 209.955 264.964 166.794 277.03 131.124C322.188 112.146 307.05 34.4416 260.68 32.4278C252.778 11.4528 223.15 0.769109 203.182 0.0181757C147.733 -1.26182 117.354 65.3323 114.128 115.133C106.858 188.537 84.8079 191.813 47.0394 257.384C20.4154 307.73 59.4639 333.142 90.0645 348.127C101.84 348.844 75.097 333.996 76.8719 317.049C83.6815 326.043 101.823 346.745 125.256 348.366C140.855 398.405 94.7237 452.712 102.506 455.528C104.127 454.777 241.941 456.978 242.982 454.76C244.347 451.79 237.776 425.951 237.845 396.204C264.315 395.282 352.345 365.245 319.44 330.463C345.945 334.559 365.776 274.86 337.48 278.939C336.917 209.989 268.377 187.069 235.046 250.181C227.024 243.44 210.64 222.738 207.944 219.257V209.921H208.029H208.063ZM322.939 345.311C322.973 345.721 322.973 346.147 322.973 346.557C299.95 353.486 277.269 363.88 253.154 368.027C216.204 380.622 198.506 339.15 182.788 313.516L157.768 331.572C146.47 312.065 133.363 290.902 129.506 271.361C125.973 246.632 132.356 242.809 141.179 237.535C148.006 232.21 162.205 233.422 170.141 240.795C188.607 255.353 197.141 292.814 207.961 315.666C220.198 341.556 222.758 352.667 227.195 354.117C253.956 348.11 290.052 352.257 316.863 333.825C318.86 335.788 322.495 340.054 322.956 345.328L322.939 345.311ZM257.25 318.499C279.59 314.693 298.5 304.795 319.099 294.862C314.679 301.211 311.607 308.379 310.259 315.717C293.653 321.64 272.746 325.445 257.25 318.499ZM340.979 282.745L340.944 282.54C357.602 288.377 337.821 329.814 319.645 326.299C329.868 313.874 336.524 298.156 340.979 282.745ZM237.742 254.448C268.343 191.813 334.084 213.932 333.299 280.953C311.778 295.596 281.416 310.137 254.092 314.745C246.446 295.647 230.233 276.362 237.725 254.448H237.742ZM230.199 286.363C231.769 283.752 232.759 280.97 233.459 278.102C237.589 291.073 243.63 303.105 249.86 315.24C240.217 309.437 226.666 305.665 224.652 292.78C226.922 290.817 228.765 288.718 230.199 286.363ZM208.541 226.766C213.03 232.364 220.215 241.153 226.359 247.604C227.775 261.94 210.948 299.197 193.659 268.682C183.351 242.604 163.246 220.707 138.995 233.917C119.163 240.351 121.655 275.133 134.523 297.934C140.94 354.851 162.205 417.913 211.664 451.312H106.346C128.976 415.557 143.79 367.054 117.576 310.683C100.782 269.654 111.756 229.138 157.836 218.847C158.092 219.905 157.375 224.291 158.28 225.093C166.421 231.118 206.237 249.567 208.541 226.749V226.766ZM162.035 222.704V191.933C168.179 211.884 185.433 222.568 203.541 230.401C192.925 239.19 170.517 227.21 162.035 222.704ZM205.964 205.672C172.701 205.006 150.498 172.118 155.174 140.989C154.798 140.289 154.047 139.811 153.262 139.88C144.951 139.828 141.077 131.073 142.715 121.328C144.661 104.517 166.847 94.2774 170.056 114.331C169.954 115.406 170.79 116.464 171.882 116.584C193.881 118.29 184.972 86.9899 204.582 79.583C221.068 110.781 258.922 125.731 272.61 130.988C261.055 165.019 250.867 207.31 205.964 205.654V205.672Z" fill="currentColor"/>
            <path d="M272.251 296.142C319.611 313.157 346.628 242.979 299.456 224.172C251.84 207.156 225.267 277.403 272.251 296.142ZM253.785 248.048C259.4 232.825 275.648 223.609 291.588 226.39C279.539 239.02 297.595 246.222 303.483 235.009C304.968 226.749 289.147 231.545 295.906 233.678C297.373 232.825 301.521 231.869 300.872 234.77C299.37 238.184 290.171 239.685 290.205 234.685C290.461 231.715 292.424 228.95 294.609 227.056C313.877 231.886 325.346 253.714 317.905 272.3C301.196 314.147 238.596 290.408 253.785 248.065V248.048ZM357.499 218.198C376.819 213.42 417.693 177.443 406.31 148.618C399.005 129.247 376.017 126.38 358.438 141.45C307.17 105.268 280.136 181.369 357.516 218.198H357.499ZM314.525 149.966C322.223 131.124 342.532 133.309 358.489 146.245C396.155 116.908 400.985 156.776 382.826 181.881C373.661 193.059 360.503 201.78 347.208 207.412C327.291 196.251 306.607 167.835 314.525 149.966ZM39.8716 112.863C56.0508 109.313 89.911 79.0881 80.4561 55.2801C74.4486 39.2374 55.3852 36.6945 40.7932 49.0166C-2.57325 19.3718 -23.241 83.2182 39.8716 112.863ZM5.10675 56.6283C11.4044 41.0977 27.8396 43.5724 40.8444 53.8124C71.7521 29.9361 74.7217 62.2262 60.1809 82.6038C52.8593 91.6491 42.278 98.4246 31.7478 103.323C15.7564 94.5675 -1.46391 70.7596 5.10675 56.6283ZM30.4166 207.395C40.486 206.832 63.5089 184.219 56.8358 170.463C53.0982 160.138 40.759 158.192 31.3212 165.804C0.959554 147.389 -7.48844 190.636 30.4166 207.395ZM9.78302 171.811C12.0188 165.787 16.951 165.326 20.6374 165.497C22.9585 165.019 27.3788 168.569 31.3382 170.6C42.807 162.271 51.511 163.449 47.9612 178.484C45.7937 189.288 36.2534 195.892 27.0374 200.671C18.0433 196.609 5.15795 179.457 9.76595 171.811H9.78302Z" fill="currentColor"/>
          </svg>
        </div>

        {/* Right Side: Text Content & Carousel */}
        <div ref={textGroupRef} className="w-full lg:w-1/2 flex flex-col items-start text-[#2A103D] z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[#D498A7] rounded-full"></span>
            <span className="text-[#D498A7] font-bold uppercase tracking-[0.25em] text-xs">Joyful Experience</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-light tracking-tighter leading-[1.1] mb-6 text-[#2A103D]">
            A Journey of <br/>
            <span className="font-serif italic font-medium text-[#D498A7]">Happy Delivery.</span>
          </h2>
          <p className="text-lg text-[#2A103D]/60 mb-8 max-w-lg leading-relaxed">
            Experience the purest joy of bringing a new life into the world, surrounded by expert care, absolute comfort, and a team dedicated entirely to making your delivery safe and magical.
          </p>
          
          {/* Auto-Animated Infinite Carousel */}
          <div className="w-full overflow-hidden mt-2 relative py-4">
            {/* Fade edges to make the scrolling seamless */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#FFF0F5] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#FFF0F5] to-transparent z-10 pointer-events-none" />
            
            <motion.div 
              className="flex gap-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 20,
                ease: "linear",
                repeat: Infinity,
              }}
              // Make width fit double the images so -50% shifts exactly one full set flawlessly
              style={{ width: "max-content" }} 
            >
              {carouselImages.map((src, i) => (
                <div key={i} className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden shadow-[0_10px_20px_rgba(212,152,167,0.2)] flex-shrink-0 border-2 border-white/50">
                  <img src={src} alt="Happy Family" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                </div>
              ))}
            </motion.div>
          </div>

        </div>
        
      </div>
    </section>
  );
}
