import React from 'react';

const ContactCard: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col md:flex-row items-center justify-between p-4 md:p-8 relative overflow-hidden">
       {/* Background accent */}
       <div className="absolute top-0 right-0 p-3 opacity-10">
          <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm1 16.057v-3.057h-2v3.057c-2.964-.174-5.432-2.218-6.196-5.057h2.254c.71 1.637 2.379 2.766 4.312 2.766 2.481 0 4.5-2.019 4.5-4.5s-2.019-4.5-4.5-4.5c-1.933 0-3.602 1.129-4.312 2.766h-2.254c.764-2.839 3.232-4.883 6.196-5.057v3.057h2v-3.057c2.964.174 5.432 2.218 6.196 5.057h-2.254c-.71-1.637-2.379-2.766-4.312-2.766-2.481 0-4.5 2.019-4.5 4.5s2.019 4.5 4.5 4.5c1.933 0 3.602-1.129 4.312-2.766h2.254c-.764 2.839-3.232 4.883-6.196 5.057z"/></svg>
       </div>

       <div className="flex flex-col h-full justify-between w-full md:w-auto z-10">
         <div className="flex items-center space-x-2">
             <div className="h-2 w-2 rounded-full bg-green-500/80 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
             <span className="text-[10px] uppercase tracking-widest text-glass-subtext">状态</span>
         </div>
         
         <div className="mt-auto md:mt-0">
            <h3 className="font-serif text-lg md:text-xl text-glass-text">联络</h3>
            <p className="text-glass-subtext text-xs mt-1">欢迎随时交流</p>
         </div>
       </div>

       {/* Mobile: Centered Action Button. Desktop: Right aligned */}
       <div 
         onPointerDown={(e) => e.stopPropagation()}
         className="mt-4 md:mt-0 h-12 w-12 md:h-14 md:w-14 rounded-full border border-stone-300/50 flex items-center justify-center cursor-pointer hover:bg-stone-800 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 bg-white/30 backdrop-blur-sm z-10"
       >
         <span className="text-xl md:text-2xl leading-none mb-1">↗</span>
       </div>
    </div>
  );
};

export default ContactCard;