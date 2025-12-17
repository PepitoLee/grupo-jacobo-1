import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const docs = [
    { title: "Términos de Servicio", content: "El acceso y uso de este sitio web se rige por los siguientes términos y condiciones. Jacobo Inmobiliaria se reserva el derecho de modificar la estructura digital sin previo aviso." },
    { title: "Política de Privacidad", content: "Sus datos son tratados con la misma seguridad que nuestras estructuras. Encriptación de nivel militar para proteger la integridad de nuestros clientes." },
    { title: "Transparencia Financiera", content: "Reportes anuales auditados disponibles para inversionistas calificados. Acceda al portal seguro para descargar los PDFs firmados." },
];

export const Legal: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#FDFDFD] pt-40 pb-20 relative">
        {/* Background Grid Pattern (Stamped Paper effect) */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        </div>

        <div className="container mx-auto px-6 max-w-4xl relative z-10">
            <div className="mb-16 border-b-4 border-jacobo-dark pb-6 flex justify-between items-end">
                <h1 className="text-5xl md:text-6xl font-display font-bold text-jacobo-dark">
                    LEGAL
                </h1>
                <div className="hidden md:block">
                     {/* Animated SVG Lock Icon */}
                     <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" strokeWidth="2">
                         <motion.path 
                            d="M12 17v-4" 
                            initial={{ pathLength: 0 }} 
                            animate={{ pathLength: 1 }} 
                            transition={{ duration: 1, delay: 0.5 }} 
                         />
                         <motion.rect 
                            x="5" y="10" width="14" height="11" rx="2" 
                            initial={{ pathLength: 0 }} 
                            animate={{ pathLength: 1 }} 
                            transition={{ duration: 1.5 }} 
                         />
                         <motion.path 
                            d="M7 10V7a5 5 0 0 1 10 0v3" 
                            initial={{ pathLength: 0 }} 
                            animate={{ pathLength: 1 }} 
                            transition={{ duration: 1.5, delay: 0.2 }} 
                         />
                     </svg>
                </div>
            </div>

            <div className="space-y-4">
                {docs.map((doc, idx) => (
                    <motion.div 
                        key={idx}
                        className={`bg-white border transition-colors duration-300 overflow-hidden ${activeIdx === idx ? 'border-jacobo-amber shadow-lg' : 'border-slate-200'}`}
                        initial={false}
                    >
                        <button 
                            className="w-full px-8 py-6 flex justify-between items-center text-left focus:outline-none"
                            onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
                        >
                            <span className="text-xl font-display font-bold text-jacobo-dark">{doc.title}</span>
                            <span className={`text-2xl text-jacobo-amber transition-transform duration-300 ${activeIdx === idx ? 'rotate-45' : ''}`}>+</span>
                        </button>
                        
                        <AnimatePresence initial={false}>
                            {activeIdx === idx && (
                                <motion.div
                                    initial="collapsed"
                                    animate="open"
                                    exit="collapsed"
                                    variants={{
                                        open: { opacity: 1, height: "auto" },
                                        collapsed: { opacity: 0, height: 0 }
                                    }}
                                    transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                                >
                                    <div className="px-8 pb-8 pt-2">
                                        <p className="text-slate-600 font-serif leading-loose text-lg border-l-2 border-slate-100 pl-4">
                                            {doc.content}
                                        </p>
                                        <div className="mt-6 flex items-center space-x-2 text-jacobo-blue text-sm font-bold uppercase tracking-widest cursor-pointer hover:text-jacobo-amber transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                            <span>Descargar PDF</span>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        
                        {/* Animated bottom border on active */}
                        {activeIdx === idx && (
                            <motion.div 
                                className="h-1 bg-jacobo-amber w-full"
                                layoutId="underline"
                            />
                        )}
                    </motion.div>
                ))}
            </div>
            
            <div className="mt-20 text-center">
                <p className="text-slate-400 text-sm">
                    © 2024 GRUPO JACOBO. Todos los derechos reservados. <br/>
                    CDMX / MX
                </p>
            </div>
        </div>
    </div>
  );
};