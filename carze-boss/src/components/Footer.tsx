import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0e0e0e] w-full py-20 border-t border-white/5 relative z-10 text-center">
      <div className="flex flex-col items-center gap-8 max-w-7xl mx-auto px-6">
        
        <h2 className="text-3xl font-black text-[#e5e2e1] font-display tracking-tight">
          CARZE BOSS
        </h2>
        
        <div className="flex flex-wrap justify-center gap-8">
          {['Instagram', 'YouTube', 'Twitter', 'LinkedIn'].map((network) => (
            <a 
              key={network}
              href={`https://www.${network.toLowerCase()}.com`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#c4c7c7] hover:text-[#dcb8ff] transition-all duration-300 font-mono text-xs tracking-wider"
              id={`footer-link-${network.toLowerCase()}`}
            >
              {network}
            </a>
          ))}
        </div>

        <div className="text-white/20 font-mono text-[9px] tracking-widest uppercase">
          © {year} CARZE BOSS. TODOS LOS DERECHOS RESERVADOS.
        </div>

      </div>
    </footer>
  );
}
