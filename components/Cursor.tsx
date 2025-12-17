import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { CursorContextType, CursorType } from '../types';

// Create Context
export const CursorContext = React.createContext<CursorContextType>({
  cursorType: 'default',
  setCursorType: () => {},
  cursorText: '',
  setCursorText: () => {},
});

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursorType, setCursorType] = useState<CursorType>('default');
  const [cursorText, setCursorText] = useState<string>('');

  return (
    <CursorContext.Provider value={{ cursorType, setCursorType, cursorText, setCursorText }}>
      {children}
    </CursorContext.Provider>
  );
};

export const CustomCursor: React.FC = () => {
  const { cursorType, cursorText } = React.useContext(CursorContext);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Heavy & Inertial feel: Stiffness lower, damping higher
  const springConfig = { damping: 40, stiffness: 200, mass: 0.8 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  const variants = {
    default: {
      height: 16,
      width: 16,
      backgroundColor: '#F59E0B',
      borderWidth: 0,
      borderColor: 'transparent',
    },
    hover: {
      height: 64,
      width: 64,
      backgroundColor: 'rgba(245, 158, 11, 0.1)',
      borderWidth: 1,
      borderColor: '#F59E0B',
    },
    text: {
      height: 100,
      width: 100,
      backgroundColor: '#1E3A8A',
      borderWidth: 0,
    },
    magnetic: {
      height: 40,
      width: 40,
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: '#F59E0B',
    }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center backdrop-blur-sm mix-blend-difference"
      style={{
        x: x,
        y: y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      variants={variants}
      animate={cursorType}
      transition={{ type: "spring", ...springConfig }}
    >
      {cursorType === 'text' && (
        <motion.span 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="text-white text-[10px] font-display font-bold uppercase tracking-widest text-center"
        >
          {cursorText || 'VER MÁS'}
        </motion.span>
      )}
    </motion.div>
  );
};