import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS } from '../data';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-[#0e0e0e] relative border-t border-white/5" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold tracking-widest text-[#a148fa] uppercase mb-2 block">SOPORTE AL ARTISTA</span>
          <h2 className="text-4xl md:text-5xl font-black mb-4 font-display text-slate-100">Preguntas Frecuentes</h2>
          <p className="text-[#c4c7c7] font-light">
            Todo lo que necesitas saber antes de asegurar tu próxima producción.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div 
                key={index}
                className="bg-[#181818]/60 backdrop-blur-md rounded-xl overflow-hidden border border-white/5 hover:border-white/10 transition-colors"
                id={`faq-item-${index}`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors cursor-pointer"
                  id={`faq-trigger-${index}`}
                >
                  <span className="font-bold text-slate-100 text-sm sm:text-base font-sans pr-4">
                    {item.question}
                  </span>
                  <ChevronDown 
                    className={`w-5 h-5 text-[#dcb8ff] transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`} 
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-sm sm:text-base text-[#c4c7c7] font-light border-t border-white/5 pt-4 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
