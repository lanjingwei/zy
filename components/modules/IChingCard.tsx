
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const IChingCard: React.FC = () => {
  // Hexagram lines: true = yang (solid), false = yin (broken)
  const [lines, setLines] = useState<boolean[]>([true, true, true, true, true, true]);

  useEffect(() => {
    const interval = setInterval(() => {
        const newLines = Array.from({ length: 6 }, () => Math.random() > 0.5);
        setLines(newLines);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-3 md:p-4">
        <div className="space-y-1.5 md:space-y-2 w-12 md:w-16">
            {lines.map((isYang, i) => (
                <motion.div 
                    key={i}
                    className="h-1.5 md:h-2 w-full flex justify-between"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                >
                    {isYang ? (
                        <div className="w-full h-full bg-stone-800 rounded-sm" />
                    ) : (
                        <>
                            <div className="w-[42%] h-full bg-stone-800 rounded-sm" />
                            <div className="w-[42%] h-full bg-stone-800 rounded-sm" />
                        </>
                    )}
                </motion.div>
            ))}
        </div>
        <span className="mt-3 md:mt-4 text-[10px] md:text-[12px] text-stone-500 uppercase tracking-widest font-mono font-serif">易</span>
    </div>
  );
};

export default IChingCard;