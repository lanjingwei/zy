
import React, { useState, useEffect } from 'react';

const TimeCard: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Update every second to keep the "Live Tile" feel
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-full w-full flex flex-col justify-between p-3 md:p-5 relative overflow-hidden group">
      {/* Abstract background decoration */}
      <div className="absolute -right-4 -top-4 w-12 h-12 md:w-20 md:h-20 bg-stone-200/20 rounded-full blur-xl group-hover:bg-blue-100/30 transition-colors duration-700" />
      
      <div className="text-[10px] md:text-[12px] uppercase tracking-widest text-glass-subtext z-10">此刻</div>
      
      <div className="flex flex-col items-end z-10">
        <span className="text-2xl md:text-4xl font-light text-glass-text font-serif tracking-tighter tabular-nums">
          {time.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })}
        </span>
        <div className="flex flex-col items-end mt-0 md:mt-1">
          <span className="text-[10px] md:text-xs font-semibold text-glass-text/80 uppercase tracking-wide">
            {time.toLocaleDateString('zh-CN', { weekday: 'long' })}
          </span>
          <span className="text-[8px] md:text-[10px] text-glass-subtext">
            {time.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TimeCard;