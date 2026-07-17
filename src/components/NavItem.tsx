import React from 'react';
import { ChevronDown } from 'lucide-react';

interface NavItemProps {
  label: string;
  hasDropdown?: boolean;
  isActive?: boolean;
}

export function NavItem({ label, hasDropdown, isActive }: NavItemProps) {
  return (
    <div className="group relative flex items-center cursor-pointer px-4 py-2.5 rounded-full transition-all duration-300 hover:bg-slate-100/50">
      <span 
        className={`relative z-10 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ease-out ${
          isActive ? 'text-cyan-600' : 'text-slate-500 group-hover:text-slate-900'
        }`}
      >
        {label}
      </span>
      
      {hasDropdown && (
        <span className={`ml-1.5 transition-transform duration-500 ease-out group-hover:-rotate-180 ${
          isActive ? 'text-cyan-600' : 'text-slate-400 group-hover:text-slate-900'
        }`}>
          <ChevronDown size={14} strokeWidth={2.5} />
        </span>
      )}

      {/* Elegant Glowing Dot Indicator instead of heavy underline */}
      {isActive && (
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
      )}
    </div>
  );
}
