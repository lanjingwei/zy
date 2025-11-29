import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, PanInfo } from 'framer-motion';
import { GlassCardProps } from '../types';

const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  delay = 0, 
  onClick,
  id,
  onReorder
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Motion values for tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Mouse position for spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Physics for the tilt
  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const rotateX = useSpring(useMotionValue(0), springConfig);
  const rotateY = useSpring(useMotionValue(0), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || isDragging) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate relative mouse position
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    // Spotlight position
    mouseX.set(clientX);
    mouseY.set(clientY);

    // Tilt calculation (range -10 to 10 degrees roughly)
    const rotateXValue = ((clientY - height / 2) / height) * -5; // Invert axis for natural feel
    const rotateYValue = ((clientX - width / 2) / width) * 5;

    rotateX.set(rotateXValue);
    rotateY.set(rotateYValue);
  };

  const handleMouseLeave = () => {
    setHovering(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  const handleMouseEnter = () => {
    if (!isDragging) {
      setHovering(true);
    }
  };

  const handleDragStart = () => {
    setIsDragging(true);
    setHovering(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    
    if (onReorder && id) {
      // Temporarily hide current element to find what's underneath
      if (ref.current) ref.current.style.visibility = 'hidden';
      
      const elementBelow = document.elementFromPoint(info.point.x, info.point.y);
      
      if (ref.current) ref.current.style.visibility = 'visible';

      const targetCard = elementBelow?.closest('[data-card-id]');
      if (targetCard) {
        const targetId = targetCard.getAttribute('data-card-id');
        if (targetId && targetId !== id) {
          onReorder(id, targetId);
        }
      }
    }
  };

  return (
    <motion.div
      layout
      ref={ref}
      data-card-id={id}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ 
        opacity: 1, 
        y: 0, 
        scale: isDragging ? 1.05 : 1,
        zIndex: isDragging ? 50 : 0
      }}
      transition={{ 
        layout: { duration: 0.3, ease: "easeInOut" },
        opacity: { duration: 0.8, delay: delay, ease: [0.23, 1, 0.32, 1] }
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
      
      // Drag Props
      drag
      dragMomentum={false}
      dragSnapToOrigin={true}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      whileDrag={{ cursor: 'grabbing', scale: 1.05, zIndex: 100, shadow: "0px 10px 30px rgba(0,0,0,0.2)" }}
      whileTap={{ scale: 0.98, cursor: 'grabbing' }}

      style={{
        transformStyle: "preserve-3d",
        rotateX: rotateX,
        rotateY: rotateY,
        touchAction: 'none', // Allow drag on mobile
      }}
      className={`relative group rounded-3xl backdrop-blur-xl bg-white/60 border border-white/40 shadow-xl overflow-hidden cursor-grab ${className}`}
    >
      {/* Dynamic Spotlight Highlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100 z-10"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 255, 255, 0.4),
              transparent 40%
            )
          `,
        }}
      />

      {/* Inner highlight ring (simulate glass thickness edge) */}
      <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/50 pointer-events-none z-20" />

      {/* Content */}
      <div className="relative z-30 h-full w-full pointer-events-none">
         {/* Re-enable pointer events for interactive children */}
         <div className="pointer-events-auto h-full w-full">
            {children}
         </div>
      </div>
    </motion.div>
  );
};

export default GlassCard;