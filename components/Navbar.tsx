import React, { useState, useEffect, useContext } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RoutesPath } from '../types';
import { CursorContext } from './Cursor';

gsap.registerPlugin(ScrollTrigger);

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { setCursorType } = useContext(CursorContext);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        const currentScrollY = window.scrollY;
        
        // Always show at top
        if (currentScrollY < 100) {
          setIsVisible(true);
        } else {
          // Hide on scroll down, show on scroll up
          if (currentScrollY > lastScrollY) {
            setIsVisible(false);
          } else {
            setIsVisible(true);
          }
        }
        setLastScrollY(currentScrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  const menuItems = [
    { name: 'INICIO', path: RoutesPath.HOME, img: 'https://picsum.photos/seed/arch1/800/600' },
    { name: 'NOSOTROS', path: RoutesPath.ABOUT, img: 'https://picsum.photos/seed/arch2/800/600' },
    { name: 'PROYECTOS', path: RoutesPath.PROJECTS, img: 'https://picsum.photos/seed/arch3/800/600' },
    { name: 'LEGAL', path: RoutesPath.LEGAL, img: 'https://picsum.photos/seed/arch4/800/600' },
  ];

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center mix-blend-exclusion text-white"
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} // Heavy inertial ease
      >
        <div 
          className="font-display font-black text-xl tracking-tighter cursor-none"
          onMouseEnter={() => setCursorType('hover')}
          onMouseLeave={() => setCursorType('default')}
        >
          JACOBO
          <span className="text-jacobo-amber">.</span>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-50 w-12 h-4 flex flex-col justify-between group cursor-none"
          onMouseEnter={() => setCursorType('magnetic')}
          onMouseLeave={() => setCursorType('default')}
        >
          <span className={`h-[2px] w-full bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[6px] bg-jacobo-amber' : ''}`} />
          <span className={`h-[2px] w-full bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[6px] bg-jacobo-amber' : ''}`} />
        </button>
      </motion.nav>

      {/* Massive Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-jacobo-blue/95 backdrop-blur-xl flex items-center justify-center overflow-hidden"
          >
             {/* Architectural Grid Background */}
             <div className="absolute inset-0 opacity-10 pointer-events-none" 
                  style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '100px 100px' }}>
             </div>

            <div className="relative z-10 flex flex-col items-center space-y-2">
              {menuItems.map((item, index) => (
                <div key={item.path} className="relative group overflow-hidden">
                   {/* Reveal Image on Hover (Absolute centered behind text) */}
                   <motion.img 
                      src={item.img}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] object-cover opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-sm pointer-events-none grayscale"
                      alt=""
                   />

                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) => `
                      block text-6xl md:text-9xl font-display font-black tracking-tighter
                      transition-colors duration-500
                      ${isActive ? 'text-jacobo-amber' : 'text-white text-stroke'}
                    `}
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                    style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}
                  >
                    <span className="relative z-10 block translate-y-0 group-hover:-translate-y-2 transition-transform duration-500">
                      {item.name}
                    </span>
                  </NavLink>
                </div>
              ))}
            </div>
            
            <div className="absolute bottom-10 left-10 font-sans text-white/50 text-sm">
              <p>EST. 1982</p>
              <p>CDMX • MONTERREY • MERIDA</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};