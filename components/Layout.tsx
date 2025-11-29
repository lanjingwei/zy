import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <main className="h-[100svh] w-full overflow-hidden flex flex-col items-center max-w-7xl mx-auto z-10 relative">
      {/* Header: Ultra Compact on mobile to maximize grid space */}
      <header className="flex-none w-full px-4 pt-3 pb-1 md:px-8 md:pt-12 md:pb-8 text-left md:pl-2 flex justify-between items-end">
        <div>
            <h1 className="text-xl md:text-5xl font-serif font-light text-glass-text tracking-tight flex items-baseline gap-2">
            禅<span className="italic text-glass-subtext/50">境</span>
            <span className="md:hidden text-[10px] text-glass-subtext uppercase tracking-widest ml-auto self-center">数字花园</span>
            </h1>
            <p className="hidden md:block text-sm md:text-base text-glass-subtext font-light max-w-md mt-2">
            数字栖息地。科技与正念之间的留白。
            </p>
        </div>
      </header>
      
      {/* 
        Grid Layout:
        - Mobile: 2 Columns. 
          Height Calculation: (100svh - Header) / 6 rows. 
          Approx ~14-15svh per row.
        - Desktop: 4 Columns. Fixed 160px rows.
        - Flow: row-dense ensures no gaps if order is slightly off.
      */}
      <div className="flex-1 w-full px-4 pb-4 md:px-8 md:pb-16 overflow-hidden">
         <div className="w-full h-full grid grid-cols-2 md:grid-cols-4 auto-rows-[minmax(0,1fr)] md:auto-rows-[160px] gap-3 md:gap-4 grid-flow-row-dense relative">
            {children}
         </div>
         {/* Footer hidden on mobile */}
         <footer className="md:mt-12 py-4 text-center text-[10px] text-glass-subtext/40 font-mono hidden md:block">
            &copy; {new Date().getFullYear()} 冰墨设计系统 (Ice & Ink).
         </footer>
      </div>
    </main>
  );
};

export default Layout;