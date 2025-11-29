
import React from 'react';
import { motion } from 'framer-motion';

const GameCard: React.FC = () => {
  return (
    <div className="h-full w-full flex items-center justify-center bg-stone-900/5 backdrop-blur-sm overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      <motion.div
        className="text-4xl filter drop-shadow-md grayscale hover:grayscale-0 transition-all duration-300"
        animate={{ 
            x: [0, -2, 2, -1, 0],
            skewX: [0, 5, -5, 0]
        }}
        transition={{
            duration: 0.5,
            repeat: Infinity,
            repeatDelay: 3
        }}
      >
        👾
      </motion.div>
      <div className="absolute bottom-2 right-2 text-[10px] font-mono text-stone-400">游</div>
    </div>
  );
};

export default GameCard;