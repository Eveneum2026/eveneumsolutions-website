import React from 'react';

interface LogoProps {
  className?: string;
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "", light = false }) => {
  return (
    <div className={`relative flex items-center ${className}`}>
      {/* 
        CSS Recreation of the Eveneum Brand Logo 
        Matches the visual identity: Gradient box behind the 'E' + Playfair Display font
      */}
      <div className="relative flex items-center">
         {/* Gradient Box - Positioned behind the first letter */}
         <div 
           className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-r from-[#FFDE59] to-[#FF914D] rounded-sm shadow-sm"
           aria-hidden="true"
         ></div>
         
         {/* Text */}
         <span className={`relative z-10 font-serif font-bold text-4xl tracking-tight leading-none pl-2 ${light ? 'text-white' : 'text-corporate-900'}`}>
           Eveneum
         </span>
      </div>
    </div>
  );
};

export default Logo;