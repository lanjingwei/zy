
import React from 'react';
import { motion } from 'framer-motion';

const FateCard: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center relative p-6">
      <div className="absolute top-4 right-4 text-[10px] uppercase tracking-widest text-glass-subtext">机缘</div>
      
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Compass Ring */}
        <div className="absolute inset-0 border border-stone-300 rounded-full" />
        <div className="absolute inset-2 border border-dotted border-stone-400 rounded-full opacity-50" />
        
        {/* North Marker */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-1 h-2 bg-red-800/60" />

        {/* Needle */}
        <motion.div 
            className="w-1 h-24 bg-gradient-to-b from-red-800/80 via-stone-800 to-stone-400 rounded-full shadow-sm"
            animate={{ rotate: [0, 15, -10, 45, -5, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", type: "spring" }}
            style={{ transformOrigin: "center" }}
        />
        
        {/* Center pivot */}
        <div className="absolute w-3 h-3 bg-white rounded-full border border-stone-300 shadow-sm z-10" />
      </div>

      <div className="mt-6 flex space-x-4 text-[10px] text-stone-500 font-mono">
        <span>34°N</span>
        <span>118°W</span>
      </div>
    </div>
  );
};

export default FateCard;