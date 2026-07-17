"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, ArrowRight } from "lucide-react";

// Lucide dropped brand icons, so we use custom SVGs
const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
);
const FacebookIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);
const TwitterIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
);
const YoutubeIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></svg>
);

const usefulLinks = [
  "Home",
  "About Hospital",
  "Photo Gallery",
  "Video Gallery",
  "Empanelments",
  "Contact",
];

const services = [
  "Gynaecology",
  "Female Infertility",
  "Male Infertility",
  "Urology Services",
  "Pediatrics",
  "IVF",
];

export function FooterSection() {
  return (
    <footer className="w-full bg-[#FFF0F5] pt-12 pb-6 px-4 md:px-8 lg:px-12 relative z-50">
      {/* Premium Floating Footer Card */}
      <div className="max-w-[1500px] mx-auto bg-[#2A103D] rounded-[3rem] overflow-hidden relative shadow-[0_30px_60px_rgba(42,16,61,0.2)]">

        {/* Subtle Ambient Background inside the card */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D498A7]/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px] -translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

          {/* Column 1: Brand & About (Takes up 4 cols on large screens) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <div className="mb-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/20 inline-flex">
              <img src="/hospital_logo.png" alt="Hospital Logo" className="h-12 md:h-14 w-auto object-contain" />
            </div>
            <p className="text-white/70 leading-relaxed text-sm max-w-sm mb-8">
              Dr. lynsa is a leading Obstetrician and Gynecologist. She offers the latest and cutting-edge treatments for various gynecological conditions with absolute care and compassion.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">
              {[InstagramIcon, FacebookIcon, TwitterIcon, YoutubeIcon].map((Icon, idx) => (
                <motion.a
                  key={idx}
                  href="#"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:bg-[#D498A7] hover:text-white hover:border-[#D498A7] transition-colors shadow-lg"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2: Useful Links (Takes up 2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-lg mb-6 tracking-wide relative inline-block">
              Useful Link
              <span className="absolute -bottom-2 left-0 w-1/2 h-[2px] bg-[#D498A7] rounded-full"></span>
            </h4>
            <ul className="space-y-4">
              {usefulLinks.map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="group flex items-center gap-2 text-white/60 hover:text-[#D498A7] transition-colors text-sm">
                    <ArrowRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (Takes up 2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-lg mb-6 tracking-wide relative inline-block">
              Services
              <span className="absolute -bottom-2 left-0 w-1/2 h-[2px] bg-[#D498A7] rounded-full"></span>
            </h4>
            <ul className="space-y-4">
              {services.map((service, idx) => (
                <li key={idx}>
                  <a href="#" className="group flex items-center gap-2 text-white/60 hover:text-[#D498A7] transition-colors text-sm">
                    <ArrowRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Address (Takes up 4 cols) */}
          <div className="lg:col-span-4">
            <h4 className="text-white font-semibold text-lg mb-6 tracking-wide relative inline-block">
              Address
              <span className="absolute -bottom-2 left-0 w-1/2 h-[2px] bg-[#D498A7] rounded-full"></span>
            </h4>

            <div className="space-y-6">
              {/* Location */}
              <div className="flex gap-4">
                <div className="mt-1 w-10 h-10 flex-shrink-0 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D498A7]">
                  <MapPin size={18} />
                </div>
                <p className="text-white/60 text-sm leading-relaxed">
                  123 Lorem Ipsum Street, Dolor Sit Amet City, XYZ 12345
                </p>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 flex-shrink-0 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D498A7]">
                  <Mail size={18} />
                </div>
                <a href="mailto:contact@loremipsumclinic.com" className="text-white/60 text-sm hover:text-[#D498A7] transition-colors">
                  contact@loremipsumclinic.com
                </a>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 flex-shrink-0 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D498A7]">
                  <Phone size={18} />
                </div>
                <a href="tel:+15551234567" className="text-white/60 text-sm hover:text-[#D498A7] transition-colors font-medium">
                  +1-555-123-4567
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="relative z-10 mx-8 md:mx-16 py-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs md:text-sm text-center md:text-left">
            copyright © 2023, All rights reserved | <span className="text-[#D498A7]">Lumina Hospital</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
