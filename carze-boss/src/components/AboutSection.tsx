import React from 'react';
import { motion } from 'motion/react';

export default function AboutSection() {
  // Safe reference to the generated high-quality music studio replace image
  const profileImage = '/src/assets/images/producer_substitute_1781937839362.jpg';
  
  const signatureImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRj0LOQSvIa3JmvyPdedZrSNxXIdz2i--eb4bji0v0hVucBUGW9o7SSVciO3Qz-ej0nzoNgwc1oGGWKIzX5e5_yq696axhMM0lNvAaQX27KC6t6bZkJeblUknAF-Ky0gksNsKV49usZkGv6UgtcAKio5oLNcrsJPfBp2vz-Y2umripjBWC1AjkoVs1rYGCruD46C4EtWcFSK133WeFMMLC8MZD9NGrRH0LXxNr7XZX99eH-rUF64D2c4TQuJeUVK79t1BG8OKcPgA';

  return (
    <section className="py-24 bg-[#141313]" id="about">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 items-center gap-16 lg:gap-24">
        
        {/* Photo Container */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="relative order-2 lg:order-1"
        >
          {/* Neon outline border effect */}
          <div className="absolute -inset-4 border border-[#a148fa]/20 rounded-2xl rotate-3 pointer-events-none" />
          
          <div className="relative bg-[#181818]/80 rounded-2xl overflow-hidden aspect-[4/5] border border-white/10 shadow-[0_15px_50px_-15px_rgba(161,72,250,0.2)] group">
            <img
              src={profileImage}
              alt="Carze Boss Futuristic Studio"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105"
              referrerPolicy="no-referrer"
              id="about-producer-image"
            />
            {/* Dark vignette to match nocturnal vibe */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#141313] via-transparent to-transparent opacity-60" />
            
            {/* Visual audio watermark caption */}
            <div className="absolute bottom-6 left-6 font-mono text-[9px] bg-black/80 px-3 py-1.5 rounded border border-white/10 text-[#dcb8ff]">
              STUDIO AREA • MONITORS ACTIVATED
            </div>
          </div>
        </motion.div>

        {/* Text descriptions */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2 flex flex-col justify-center"
        >
          <span className="font-mono text-xs font-bold tracking-widest text-[#a148fa] uppercase mb-4 block">
            CONOCE AL BOSS
          </span>
          
          <h2 className="text-4xl md:text-5xl font-black mb-8 font-display text-slate-100 tracking-tight leading-tight">
            El Arquitecto del <br />Sonido Urbano.
          </h2>

          <div className="space-y-6 text-base sm:text-lg text-[#c4c7c7] font-sans font-light leading-relaxed">
            <p>
              Con más de una década refinando el sonido de las calles, Carze Boss no solo crea ritmos; construye plataformas estructurales para tu éxito.
            </p>
            <p>
              Mi filosofía es simple: Calidad sin concesiones. Cada beat es una obra maestra de ingeniería sonora, diseñada para que tu voz sea la protagonista absoluta.
            </p>
            <p>
              Desde mi estudio central, he colaborado con talentos emergentes y artistas establecidos en toda la escena de habla hispana, logrando que cada producción alcance su máximo potencial comercial.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-6">
            <img
              src={signatureImage}
              alt="Designer Signature"
              className="h-16 opacity-60 hover:opacity-90 transition-opacity filter invert"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
