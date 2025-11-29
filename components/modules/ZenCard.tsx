
import React from 'react';
import { motion } from 'framer-motion';

const ZenCard: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center relative p-4">
       <div className="absolute top-4 left-4 text-[10px] uppercase tracking-widest text-glass-subtext">禅</div>
       
       <svg viewBox="0 0 200 200" className="w-32 h-32 md:w-40 md:h-40 rotate-12 opacity-80 mix-blend-multiply">
         <motion.path
            d="M 100, 100 m -75, 0 a 75,75 0 1,0 150,0 a 75,75 0 1,0 -150,0"
            fill="none"
            stroke="#222"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="400 600"
            initial={{ strokeDashoffset: 1000 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 4, ease: "circOut", repeat: Infinity, repeatDelay: 5, repeatType: "reverse" }}
            style={{
                filter: "url(#brush-texture)"
            }}
         />
         <defs>
             <filter id="brush-texture">
                 <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" result="noise" />
                 <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" />
             </filter>
         </defs>
       </svg>
       
       <p className="mt-4 font-serif text-glass-text text-sm">无</p>
    </div>
  );
};

export default ZenCard;