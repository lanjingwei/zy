
import React from 'react';
import { motion } from 'framer-motion';

const BooksCard: React.FC = () => {
  const books = [
    { title: "悉达多", height: 80, color: "bg-stone-700" },
    { title: "茶之书", height: 60, color: "bg-stone-600" },
    { title: "侘寂", height: 70, color: "bg-stone-500" },
    { title: "雪国", height: 75, color: "bg-stone-400" },
  ];

  return (
    <div className="h-full w-full p-5 flex flex-col items-center relative">
       <div className="w-full text-center pb-4 border-b border-stone-200/50 mb-4">
         <span className="text-[10px] uppercase tracking-widest text-glass-subtext">藏书</span>
       </div>

       <div className="flex-1 w-full flex flex-col-reverse items-center gap-1">
          {books.map((book, i) => (
             <motion.div 
               key={i}
               className={`w-full max-w-[40px] rounded-sm ${book.color} shadow-sm relative group cursor-pointer`}
               style={{ height: `${book.height}%` }}
               whileHover={{ x: 10, scale: 1.05 }}
             >
                {/* Book Spine Text */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                   <span className="text-[10px] text-white vertical-text font-serif tracking-widest whitespace-nowrap py-2">{book.title}</span>
                </div>
                {/* Texture overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
             </motion.div>
          ))}
       </div>
    </div>
  );
};

export default BooksCard;