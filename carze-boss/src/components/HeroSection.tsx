import React from 'react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onExplore: () => void;
  onCustomProduction: () => void;
}

export default function HeroSection({ onExplore, onCustomProduction }: HeroSectionProps) {
  return (
    <header className="relative min-h-[90vh] md:min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-[#141313]">
      {/* Soft background light blobs */}
      <div className="absolute top-1/4 left-1/4 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-[#a148fa]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[450px] h-[250px] md:h-[450px] bg-[#dcb8ff]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-11 xl:col-span-10 flex flex-col items-start gap-6 md:gap-8">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs font-bold tracking-widest text-[#dcb8ff] bg-[#130029]/60 px-4 py-1.5 rounded-full border border-[#a148fa]/20 shadow-sm"
          >
            PREMIUM BEATSTORE
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-display text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter leading-[0.95] text-left text-slate-100 max-w-4xl"
          >
            Beats Profesionales <br className="hidden sm:inline" />
            para <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#dcb8ff] via-[#a148fa] to-[#efdbff] animate-pulse">Artistas</span> que <br />
            Quieren <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e5e2e1] via-[#a148fa] to-[#e5e2e1] bg-[length:200%_auto] font-black">Destacar.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-sans text-base sm:text-lg md:text-xl text-[#c4c7c7] max-w-2xl leading-relaxed font-light"
          >
            Producción de élite para Trap, Reggaeton y Drill. Tu sonido merece la autoridad de un Boss. Eleva tu carrera con instrumentales diseñadas para el éxito comercial.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4"
          >
            <button 
              onClick={onExplore}
              className="btn-premium bg-gradient-to-r from-[#a148fa] to-[#480081] text-white px-8 py-4 rounded-lg font-mono text-sm font-bold tracking-widest hover:scale-105 hover:shadow-[0_0_30px_rgba(161,72,250,0.5)] transition-all text-center cursor-pointer"
              id="hero-btn-explore"
            >
              EXPLORAR CATÁLOGO
            </button>
            <button 
              onClick={onCustomProduction}
              className="px-8 py-4 rounded-lg font-mono text-sm font-bold tracking-widest text-[#e5e2e1] bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-center cursor-pointer"
              id="hero-btn-custom"
            >
              PRODUCCIÓN CUSTOM
            </button>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
