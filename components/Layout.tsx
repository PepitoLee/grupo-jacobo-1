import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { CustomCursor, CursorProvider } from './Cursor';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Wipe Effect */}
      <motion.div
        className="fixed inset-0 bg-jacobo-blue z-[80] pointer-events-none"
        initial={{ scaleY: 1, transformOrigin: 'top' }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1, transformOrigin: 'bottom' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      {children}
    </motion.div>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const location = useLocation();

  useEffect(() => {
    // Heavy & Inertial Lenis Config
    lenisRef.current = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    const raf = (time: number) => {
      lenisRef.current?.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenisRef.current?.destroy();
    };
  }, []);

  // Reset scroll on route change
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [location.pathname]);

  return (
    <CursorProvider>
      <div className="font-sans antialiased text-jacobo-dark bg-jacobo-light min-h-screen relative">
        <CustomCursor />
        <Navbar />
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <main>{children}</main>
          </PageTransition>
        </AnimatePresence>
      </div>
    </CursorProvider>
  );
};