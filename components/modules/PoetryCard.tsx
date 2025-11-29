
import React from 'react';
import { motion } from 'framer-motion';

const PoetryCard: React.FC = () => {
  return (
    <div className="h-full w-full p-4 md:p-8 flex flex-row-reverse justify-between items-center relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
         <svg viewBox="0 0 200 200" className="w-full h-full text-stone-300 fill-current">
            <path d="M45.7,18.4c-6.2,33.5-22.3,47.8-24.3,49.5c-2.4,2.1-12.7,10.6-5.8,25.5c6.5,14,29.9,10.1,38.1,6.8 c36.3-14.7,46.1-51.2,46.1-51.2s-2.1,28.7,15.1,44.9c12.2,11.5,35.3,12.3,46.9,0.3c7.5-7.8,7-21-2.4-31.5 C132.8,33.4,85,13.6,45.7,18.4z" />
         </svg>
      </div>

      {/* Main Poetry Text - Vertical Layout */}
      {/* Centered on mobile 1x2 card */}
      <div className="z-10 h-full w-full flex flex-col justify-center items-center py-2">
        <motion.div 
          className="vertical-text font-serif text-2xl md:text-4xl text-glass-text leading-loose md:leading-loose tracking-widest"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <span className="mb-4 md:mb-8 block">行到水穷处</span>
          <span className="block">坐看云起时</span>
        </motion.div>
      </div>

      {/* Meta info - Hidden on very small screens or styled minimally */}
      <div className="absolute bottom-4 left-4 z-10 opacity-60">
        <h3 className="font-serif text-xs md:text-lg text-glass-text mb-1">王维</h3>
        <p className="font-sans text-[8px] md:text-[10px] uppercase tracking-widest text-glass-subtext">终南别业</p>
      </div>
    </div>
  );
};

export default PoetryCard;