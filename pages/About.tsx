import React, { useLayoutEffect, useRef, useContext } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CursorContext } from '../components/Cursor';
import { RevealText } from '../components/RevealText';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { year: '1982', title: 'Fundación', desc: 'El primer trazo en Monterrey.', img: 'https://picsum.photos/seed/1982/600/400' },
  { year: '1995', title: 'Expansión Vertical', desc: 'Dominando el horizonte de CDMX.', img: 'https://picsum.photos/seed/1995/600/400' },
  { year: '2010', title: 'Sostenibilidad', desc: 'Integración LEED Platino.', img: 'https://picsum.photos/seed/2010/600/400' },
  { year: '2024', title: 'Jacobo Future', desc: 'Arquitectura generativa.', img: 'https://picsum.photos/seed/2024/600/400' },
];

const team = [
    { name: "Elena Jacobo", role: "CEO", img: "https://picsum.photos/seed/person1/400/600" },
    { name: "Marcus Thorne", role: "Lead Architect", img: "https://picsum.photos/seed/person2/400/600" },
    { name: "Sofia Varela", role: "Head of Engineering", img: "https://picsum.photos/seed/person3/400/600" },
]

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useContext(CursorContext);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      // 1. The Infinite Line Grow
      gsap.fromTo(lineRef.current, 
        { height: '0%' },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom bottom",
            scrub: 1,
          }
        }
      );

      // 2. Liquid Reveal on Scroll
      const items = gsap.utils.toArray('.milestone-item');
      items.forEach((item: any, i) => {
         const img = item.querySelector('.milestone-img');
         
         gsap.fromTo(img, 
           { filter: "grayscale(100%) blur(5px)", scale: 1.1 },
           { 
             filter: "grayscale(0%) blur(0px)",
             scale: 1,
             duration: 1.5,
             ease: "power2.out",
             scrollTrigger: {
                 trigger: item,
                 start: "top 70%",
             }
           }
         );
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-32 pb-20 bg-jacobo-light relative overflow-hidden">
      
      {/* Kinetic Header */}
      <div className="container mx-auto px-6 mb-32 relative">
        <h1 className="text-[15vw] font-display font-black text-jacobo-light absolute top-0 left-0 select-none opacity-50 stroke-black z-0 pointer-events-none"
             style={{ WebkitTextStroke: '1px #cbd5e1' }}>
            HISTORY
        </h1>
        <div className="relative z-10 pt-20">
            <RevealText className="text-5xl md:text-7xl font-display font-bold text-jacobo-dark block mb-2">
                Nuestra
            </RevealText>
            <RevealText className="text-5xl md:text-7xl font-display font-bold text-jacobo-amber block" delay={5}>
                Trayectoria
            </RevealText>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="relative container mx-auto px-6 mb-40">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2 hidden md:block">
            <div ref={lineRef} className="w-full bg-jacobo-amber shadow-[0_0_10px_#F59E0B]"></div>
        </div>

        <div className="space-y-40">
            {milestones.map((m, i) => (
                <div key={m.year} className={`milestone-item flex flex-col md:flex-row items-center justify-between ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    
                    {/* Image Side with Liquid Hover */}
                    <div className="w-full md:w-5/12 overflow-hidden relative group cursor-none"
                         onMouseEnter={() => setCursorType('magnetic')}
                         onMouseLeave={() => setCursorType('default')}>
                        <div className="absolute inset-0 border border-jacobo-blue/20 z-20 pointer-events-none group-hover:border-jacobo-amber transition-colors duration-500"></div>
                        {/* The Image has a CSS class 'liquid-hover' defined in index.html styles */}
                        <img src={m.img} alt={m.title} className="milestone-img liquid-hover w-full h-[400px] object-cover" />
                    </div>

                    {/* Timeline Node */}
                    <div className="w-2/12 hidden md:flex justify-center items-center relative">
                        <div className="w-3 h-3 bg-jacobo-light border border-jacobo-amber rotate-45 z-20"></div>
                        <span className="absolute left-full ml-4 font-mono text-xs text-slate-400">{m.year}</span>
                    </div>

                    {/* Content Side */}
                    <div className="w-full md:w-5/12 milestone-content p-6 md:text-center mt-8 md:mt-0">
                        <h3 className="text-4xl font-display font-bold text-jacobo-dark mb-4">{m.title}</h3>
                        <p className="text-slate-600 font-sans text-lg leading-relaxed max-w-sm mx-auto">{m.desc}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-jacobo-dark py-40 text-white relative clip-path-slant">
          <div className="container mx-auto px-6">
            <RevealText className="text-4xl font-display font-bold mb-20 block border-b border-white/10 pb-8">
                LIDERAZGO
            </RevealText>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {team.map((member, idx) => (
                    <div key={member.name} 
                         className="relative group cursor-none"
                         onMouseEnter={() => setCursorType('hover')}
                         onMouseLeave={() => setCursorType('default')}
                    >
                        <div className="relative overflow-hidden mb-6">
                             {/* Double Image Glitch Effect on Hover */}
                             <img src={member.img} alt={member.name} className="w-full h-[500px] object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-700 ease-out" />
                             <img src={member.img} alt="" className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-40 mix-blend-color-dodge translate-x-2 translate-y-2 transition-all duration-300" />
                        </div>
                        
                        <div className="flex justify-between items-end border-b border-white/20 pb-4 group-hover:border-jacobo-amber transition-colors duration-500">
                            <h3 className="text-2xl font-display font-bold">{member.name}</h3>
                            <p className="text-jacobo-amber text-xs font-mono tracking-widest uppercase mb-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">{member.role}</p>
                        </div>
                    </div>
                ))}
            </div>
          </div>
      </div>

    </div>
  );
};