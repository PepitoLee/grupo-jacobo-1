import React, { useLayoutEffect, useRef, useContext } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CursorContext } from '../components/Cursor';
import { RevealText } from '../components/RevealText';
import { motion, useScroll, useTransform } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export const Home: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const logoTextRef = useRef<HTMLHeadingElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const { setCursorType, setCursorText } = useContext(CursorContext);

  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ["start end", "end start"]
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      // 1. HERO: The Architectural Scan
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1.2, // Heavy inertia
          pin: true,
        }
      });

      // Initial state set in CSS/JSX
      
      // Step A: Expand the view (Unmasking)
      tl.to(videoContainerRef.current, {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration: 2,
        ease: "power4.inOut"
      }, 0);

      // Step B: Text transforms from Solid to Transparent Stroke as we "pass through"
      tl.to(logoTextRef.current, {
        scale: 15, // Excessive scale to go "through" the letters
        opacity: 0,
        y: 100, // Move down slightly as we zoom in
        filter: "blur(10px)", // Motion blur simulation
        duration: 2.5,
        ease: "expo.inOut"
      }, 0);


      // 2. MANIFESTO: High Contrast Collision
      // The images move vertically. The text is pinned.
      // The CSS mix-blend-mode: difference handles the color change.
      const manifestoImages = gsap.utils.toArray('.manifesto-img');
      gsap.to(manifestoImages, {
        y: (i) => (i + 1) * -400, // Varied speeds
        ease: "none",
        scrollTrigger: {
          trigger: manifestoRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });

      // 3. FOOTER REVEAL
      gsap.fromTo(footerRef.current, 
        { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 1,
          }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative bg-jacobo-light">
      
      {/* SECTION 1: HERO SCANNER */}
      <section ref={heroRef} className="h-screen w-full relative overflow-hidden flex items-center justify-center bg-jacobo-dark z-20">
        
        {/* The Content/Video Layer */}
        <div 
          ref={videoContainerRef}
          className="absolute inset-0 z-0 w-full h-full"
          style={{ clipPath: "inset(45% 10% 45% 10%)", transform: 'scale(1.1)' }}
        >
             <div className="w-full h-full relative overflow-hidden">
                 <div className="absolute inset-0 bg-jacobo-blue/20 z-10 mix-blend-multiply"></div>
                 {/* Video with grain overlay */}
                 <img src="https://picsum.photos/seed/arch_minimal/1920/1080" alt="Hero" className="w-full h-full object-cover scale-105" />
                 <div className="absolute inset-0 bg-noise opacity-30 z-20 pointer-events-none"></div>
             </div>
        </div>

        {/* The Text Layer */}
        <div className="relative z-30 pointer-events-none mix-blend-exclusion">
          <div ref={logoTextRef} className="text-center origin-center">
             <p className="text-white/50 font-sans text-xs tracking-[0.5em] mb-4 uppercase">Estructura Digital</p>
             <h1 className="text-[14vw] font-display font-black text-white leading-[0.8] tracking-tighter">
                JACOBO
             </h1>
             <h1 className="text-[14vw] font-display font-black text-transparent stroke-white leading-[0.8] tracking-tighter"
                 style={{ WebkitTextStroke: '2px white' }}>
                GROUP
             </h1>
          </div>
        </div>
      </section>


      {/* SECTION 2: HIGH CONTRAST MANIFESTO */}
      <section ref={manifestoRef} className="min-h-[150vh] w-full relative bg-jacobo-light flex justify-center items-center overflow-hidden">
        
        {/* Floating Images (Behind) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
             <img className="manifesto-img absolute top-[100%] left-[10%] w-[25vw] h-[35vw] object-cover grayscale brightness-75" src="https://picsum.photos/seed/concrete1/600/800" alt="" />
             <img className="manifesto-img absolute top-[120%] right-[15%] w-[30vw] h-[20vw] object-cover grayscale brightness-75" src="https://picsum.photos/seed/concrete2/800/600" alt="" />
             <img className="manifesto-img absolute top-[150%] left-[35%] w-[20vw] h-[25vw] object-cover grayscale brightness-75" src="https://picsum.photos/seed/concrete3/600/800" alt="" />
        </div>

        {/* Text Content (Foreground - Difference Mode) */}
        <div className="relative z-10 max-w-5xl px-6 text-center mix-blend-difference text-jacobo-light">
             <div className="mb-10 flex justify-center">
                <div className="w-px h-24 bg-jacobo-amber"></div>
             </div>
             
             <RevealText className="text-6xl md:text-8xl font-display font-bold leading-tight" delay={2}>
                 HABITAR EL VACÍO
             </RevealText>
             
             <div className="mt-12 flex justify-center">
                 <p className="max-w-xl text-xl font-sans font-medium leading-relaxed opacity-90">
                    Nuestra arquitectura no busca llenar el espacio, sino definirlo. 
                    Creamos estructuras que respiran, donde la luz es el material de construcción principal
                    y la gravedad es solo una sugerencia.
                 </p>
             </div>
        </div>
      </section>

      {/* SECTION 3: FOOTER */}
      <section className="h-[80vh] bg-jacobo-dark relative flex items-center justify-center overflow-hidden">
          <div ref={footerRef} className="w-full h-full relative flex items-center justify-center bg-jacobo-blue">
               {/* Background Texture */}
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')] opacity-20"></div>
               
               <div 
                  className="relative z-10 text-center cursor-none group"
                  onMouseEnter={() => { setCursorType('text'); setCursorText('START'); }}
                  onMouseLeave={() => { setCursorType('default'); setCursorText(''); }}
               >
                  <motion.div 
                     initial={{ width: 0 }}
                     whileInView={{ width: '100%' }}
                     transition={{ duration: 1.5, ease: "easeInOut" }}
                     className="h-1 bg-jacobo-amber mb-8 mx-auto"
                  />
                  <h2 className="text-[12vw] font-display font-black text-white tracking-tighter hover:tracking-widest transition-all duration-1000 ease-out">
                     FUTURO
                  </h2>
                  <p className="text-white/60 font-sans tracking-[0.3em] uppercase mt-4 group-hover:text-jacobo-amber transition-colors">
                      Comenzar Proyecto
                  </p>
               </div>
          </div>
      </section>

    </div>
  );
};