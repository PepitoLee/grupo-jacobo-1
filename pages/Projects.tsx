import React, { useLayoutEffect, useRef, useContext } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CursorContext } from '../components/Cursor';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    { id: '01', name: "Torre Vértice", loc: "San Pedro", img: "https://picsum.photos/seed/proj1/1200/800" },
    { id: '02', name: "Residencial Aura", loc: "Polanco", img: "https://picsum.photos/seed/proj2/1200/800" },
    { id: '03', name: "Corporativo Nexus", loc: "Santa Fe", img: "https://picsum.photos/seed/proj3/1200/800" },
    { id: '04', name: "Museo del Norte", loc: "Monterrey", img: "https://picsum.photos/seed/proj4/1200/800" },
];

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
  total: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, total }) => {
    const { setCursorType, setCursorText } = useContext(CursorContext);
    const cardRef = useRef<HTMLDivElement>(null);
    
    // Tilt Logic
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

    function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
        const { clientX, clientY, currentTarget } = event;
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        const xPct = (clientX - left) / width - 0.5;
        const yPct = (clientY - top) / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
        setCursorType('default');
        setCursorText('');
    }

    const rotateX = useTransform(mouseY, [-0.5, 0.5], [5, -5]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-5, 5]);

    return (
        <motion.div 
            ref={cardRef}
            className="project-card sticky top-32 w-full h-[70vh] mb-20 rounded-lg perspective-1000"
            style={{ 
                zIndex: index + 1,
                perspective: 1000
            }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => { setCursorType('text'); setCursorText('VIEW'); }}
            onMouseLeave={handleMouseLeave}
        >
            <motion.div 
                className="w-full h-full bg-white shadow-2xl border border-slate-200 overflow-hidden relative flex flex-col md:flex-row group"
                style={{
                    rotateX: rotateX,
                    rotateY: rotateY,
                    transformStyle: "preserve-3d"
                }}
            >
                {/* Image Section with Reveal */}
                <div className="w-full md:w-2/3 h-2/3 md:h-full relative overflow-hidden">
                    <motion.img 
                        src={project.img} 
                        alt={project.name} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110" 
                        layoutId={`img-${project.id}`}
                    />
                    <div className="absolute inset-0 bg-jacobo-blue/10 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-500"></div>
                </div>

                {/* Info Section */}
                <div className="w-full md:w-1/3 p-10 flex flex-col justify-between bg-white relative z-10 border-l border-slate-100">
                     <div className="absolute top-0 right-0 p-4 opacity-20 font-display font-black text-8xl text-jacobo-blue translate-x-10 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700">
                         {project.id}
                     </div>

                     <div className="transform translate-z-10 group-hover:translate-x-4 transition-transform duration-500">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-jacobo-blue leading-none">{project.name}</h2>
                        <p className="text-jacobo-amber font-sans font-bold tracking-widest mt-4 uppercase text-sm border-l-2 border-jacobo-amber pl-3">
                            {project.loc}
                        </p>
                     </div>

                     <div className="space-y-6 transform translate-z-10">
                        <p className="text-slate-500 leading-relaxed font-light">
                             Estructura monolítica diseñada para capturar la luz solar en ángulos precisos. La integración de hormigón y vegetación crea un microclima interno.
                        </p>
                        <div className="flex items-center space-x-4">
                            <span className="h-px w-12 bg-jacobo-dark"></span>
                            <span className="font-bold text-jacobo-dark text-xs uppercase tracking-widest group-hover:text-jacobo-amber transition-colors">Ver Detalles</span>
                        </div>
                     </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export const Projects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
       const cards = gsap.utils.toArray('.project-card');
       
       // Skew velocity effect using scroll proxy is handled by Lenis usually, 
       // but we can simulate stack compression here
       cards.forEach((card: any, i) => {
           gsap.to(card, {
               scale: 1 - (cards.length - 1 - i) * 0.05,
               y: -50, // Slight move up to stack tighter
               scrollTrigger: {
                   trigger: card,
                   start: "top 15%",
                   end: "bottom 15%",
                   scrub: true,
               }
           });
       });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-jacobo-light min-h-screen pt-40 pb-20 overflow-hidden">
      
      <div className="container mx-auto px-6 mb-24 relative">
        <motion.h1 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[10vw] font-display font-black text-jacobo-dark tracking-tighter leading-none"
        >
            SELECTED<br/>WORKS<span className="text-jacobo-amber">.</span>
        </motion.h1>
      </div>

      <div className="container mx-auto px-6 relative pb-40">
          {projects.map((proj, i) => (
              <ProjectCard key={proj.id} project={proj} index={i} total={projects.length} />
          ))}
      </div>
    </div>
  );
};