import React from 'react';
import { motion } from 'motion/react';

const stats = [
  { value: '500+', label: 'Beats Vendidos' },
  { value: '200+', label: 'Clientes Satisfechos' },
  { value: '10+', label: 'Años de Experiencia' },
];

export default function StatsBar() {
  return (
    <section className="py-12 bg-[#141313]/90 border-y border-white/5 relative z-20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-around items-center gap-8 md:gap-4 text-center">
          {stats.map((stat, i) => (
            <React.Fragment key={stat.label}>
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="text-4xl md:text-5xl font-black text-[#dcb8ff] font-display mb-1">{stat.value}</div>
                <div className="font-mono text-[#c4c7c7] text-[10px] tracking-widest uppercase">{stat.label}</div>
              </motion.div>
              {i < stats.length - 1 && (
                <div className="hidden md:block w-px h-12 bg-white/10" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
