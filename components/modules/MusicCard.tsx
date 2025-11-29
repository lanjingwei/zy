import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MusicCard: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Fewer bars for compact look
  const bars = Array.from({ length: 8 });

  return (
    <div className="h-full w-full p-3 md:p-6 flex flex-col justify-between relative overflow-hidden">
      <div className="flex justify-between items-start z-10">
         {/* Icon only on mobile to save space */}
        <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center border border-stone-200 shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
            </svg>
        </div>
        
        <button 
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); setIsPlaying(!isPlaying); }}
          className="w-8 h-8 rounded-full bg-white/50 backdrop-blur-md flex items-center justify-center hover:bg-white transition-colors border border-white/60 shadow-sm shrink-0 cursor-pointer"
        >
          {isPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-stone-800" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-stone-800 ml-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
          )}
        </button>
      </div>
      
      {/* Title hidden on small mobile tile, visible on desktop/larger */}
      <div className="hidden md:block mt-2">
         <h4 className="font-sans text-sm font-semibold text-glass-text truncate">空山新雨</h4>
      </div>

      {/* Visualizer - Compact */}
      <div className="flex items-end justify-between h-8 md:h-12 w-full space-x-[3px] mt-auto">
        {bars.map((_, i) => (
          <motion.div
            key={i}
            className="w-full bg-stone-800/40 rounded-t-sm"
            animate={{
              height: isPlaying ? [4, Math.random() * 100 + "%", 4] : 4,
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.05,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default MusicCard;