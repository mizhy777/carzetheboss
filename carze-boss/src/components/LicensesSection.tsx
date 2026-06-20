import React, { useRef, useEffect } from 'react';
import { Check, X, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { LICENSES } from '../data';
import { LicenseOption } from '../types';

interface LicensesSectionProps {
  onSelectLicense: (license: LicenseOption) => void;
}

export default function LicensesSection({ onSelectLicense }: LicensesSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Interactive mouse pointer glow effects for high fidelity
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const cards = containerRef.current.querySelectorAll('.license-card');
      cards.forEach((card: any) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="py-24 bg-[#1c1b1b]/50 relative overflow-hidden" id="licenses" ref={containerRef}>
      {/* Background radial glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#a148fa]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#efdbff]/3 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-20">
          <span className="font-mono text-xs font-bold tracking-widest text-[#a148fa] uppercase mb-2 block">DERECHOS DE USO</span>
          <h2 className="text-4xl md:text-5xl font-black mb-6 font-display text-slate-100">Elige tu Licencia</h2>
          <p className="text-[#c4c7c7] max-w-2xl mx-auto font-light">
            Diferentes niveles de derechos para cada etapa de tu carrera. Desde lanzamientos independientes hasta dominio global en plataformas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {LICENSES.map((license) => {
            const isExclusive = license.id === 'exclusiva';
            
            return (
              <motion.div
                key={license.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
                className={`license-card relative p-8 rounded-2xl flex flex-col justify-between h-full bg-[#181818]/60 backdrop-blur-md transition-all duration-300 border-2 overflow-hidden ${
                  license.popular 
                    ? 'border-[#a148fa] shadow-[0_0_30px_rgba(161,72,250,0.15)] bg-gradient-to-b from-[#181818]/80 to-[#130029]/40' 
                    : isExclusive
                      ? 'border-white/20 bg-gradient-to-br from-[#2b2a2a]/80 to-[#141313]/90'
                      : 'border-white/5 hover:border-white/25'
                }`}
                style={{
                  // Custom variables for mouse position used inside relative elements if desired
                  '--mouse-x': '0px',
                  '--mouse-y': '0px'
                } as any}
                id={`license-card-${license.id}`}
              >
                {/* Popular Ribbon/badge marker */}
                {license.popular && (
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 bg-[#a148fa] text-white font-mono text-[9px] font-bold tracking-widest px-4 py-1.5 rounded-b-xl uppercase z-10 shadow-md">
                    RECOMENDADO
                  </div>
                )}

                <div>
                  <span className={`font-mono text-[10px] font-bold tracking-widest block mb-1 uppercase ${
                    isExclusive ? 'text-[#dcb8ff]' : 'text-[#c4c7c7]'
                  }`}>
                    {license.name}
                  </span>
                  
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl md:text-5xl font-black text-slate-100 font-display">
                      ${license.price}
                    </span>
                    {license.id === 'exclusiva' && (
                      <span className="text-[#a148fa] font-mono text-[9px] font-bold uppercase tracking-wider block ml-2">
                        PAGO ÚNICO
                      </span>
                    )}
                  </div>

                  {license.id === 'exclusiva' && (
                    <div className="font-mono text-[9px] text-[#dcb8ff] font-bold tracking-widest mb-6 bg-[#130029] py-1 px-3.5 rounded border border-[#a148fa]/30 inline-block">
                      EXCLUSIVIDAD TOTAL
                    </div>
                  )}

                  <ul className="space-y-4 mb-10 text-sm text-[#c4c7c7] font-light">
                    {license.features.map((feat) => (
                      <li key={feat} className="flex gap-2.5 items-start">
                        {isExclusive ? (
                          <ShieldCheck className="w-5 h-5 text-[#dcb8ff] flex-shrink-0" />
                        ) : (
                          <Check className="w-4 h-4 text-[#a148fa] mt-0.5 flex-shrink-0" />
                        )}
                        <span className="leading-tight text-[13px]">{feat}</span>
                      </li>
                    ))}
                    
                    {license.unavailableFeatures?.map((unfeat) => (
                      <li key={unfeat} className="flex gap-2.5 items-start text-white/20">
                        <X className="w-4 h-4 text-white/10 mt-0.5 flex-shrink-0" />
                        <span className="leading-tight text-[13px] line-through">{unfeat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onSelectLicense(license)}
                  className={`w-full py-4 rounded-xl font-mono text-xs font-bold tracking-wider transition-all cursor-pointer ${
                    license.popular 
                      ? 'bg-transparent border border-[#dcb8ff] text-[#dcb8ff] hover:bg-[#a148fa]/10' 
                      : isExclusive
                        ? 'bg-gradient-to-r from-[#a148fa] to-[#480081] text-white hover:shadow-[0_0_20px_rgba(161,72,250,0.4)]'
                        : 'bg-white/5 hover:bg-white/10 text-white'
                  }`}
                  id={`btn-select-license-${license.id}`}
                >
                  {isExclusive ? 'COMPRA TOTAL' : 'SELECCIONAR'}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
