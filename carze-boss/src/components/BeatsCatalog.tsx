import React, { useState } from 'react';
import { Play, Pause, ShoppingCart, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Beat } from '../types';
import { BEATS } from '../data';

interface BeatsCatalogProps {
  activeBeat: Beat | null;
  isPlaying: boolean;
  onPlayPauseBeat: (beat: Beat) => void;
  onAddToCart: (beat: Beat) => void;
}

export default function BeatsCatalog({ activeBeat, isPlaying, onPlayPauseBeat, onAddToCart }: BeatsCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<'TODO' | 'TRAP' | 'REGGAETON' | 'DRILL'>('TODO');

  const filteredBeats = BEATS.filter((beat) => {
    if (activeFilter === 'TODO') return true;
    return beat.genre === activeFilter;
  });

  return (
    <section className="py-24 relative bg-[#141313]" id="beats">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header content and filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="font-mono text-xs font-bold tracking-widest text-[#a148fa] uppercase mb-2 block">CATÁLOGO EXCLUSIVO</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4 font-display text-slate-100">Catálogo de Beats</h2>
            <p className="text-[#c4c7c7] max-w-lg font-light">
              Instrumentales frescas listas para ser grabadas. Filtra por género para encontrar tu próximo hit.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {(['TODO', 'TRAP', 'REGGAETON', 'DRILL'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full font-mono text-[10px] font-bold tracking-widest transition-all cursor-pointer ${
                  activeFilter === filter
                    ? 'border border-[#dcb8ff] text-[#dcb8ff] bg-[#a148fa]/10'
                    : 'border border-white/10 text-[#c4c7c7] hover:border-white/40 hover:text-white bg-transparent'
                }`}
                id={`filter-btn-${filter.toLowerCase()}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Beats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredBeats.map((beat) => {
              const isCurrentBeat = activeBeat?.id === beat.id;
              const isPlayingCurrent = isCurrentBeat && isPlaying;
              
              return (
                <motion.div
                  key={beat.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group relative bg-[#181818]/60 backdrop-blur-md rounded-xl overflow-hidden hover:scale-[1.02] hover:bg-[#181818]/90 transition-all duration-300 border border-white/5 flex flex-col h-full"
                  id={`beat-card-${beat.id}`}
                >
                  {/* Thumbnail Cover container */}
                  <div className="relative aspect-video sm:aspect-square overflow-hidden bg-black/40">
                    <img
                      src={beat.image}
                      alt={beat.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient shadow inside thumbnail */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

                    {/* Overlay Play action */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={() => onPlayPauseBeat(beat)}
                        className="w-16 h-16 rounded-full bg-[#dcb8ff] text-[#480081] flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                        title={isPlayingCurrent ? 'Pausar loop' : 'Reproducir loop'}
                        id={`play-overlay-btn-${beat.id}`}
                      >
                        {isPlayingCurrent ? (
                          <Pause className="w-8 h-8 fill-current" />
                        ) : (
                          <Play className="w-8 h-8 fill-current translate-x-0.5" />
                        )}
                      </button>
                    </div>

                    {/* Badge for track type */}
                    <span className="absolute bottom-4 left-4 font-mono text-[9px] bg-[#141313]/90 text-[#dcb8ff] px-2 py-1 rounded border border-[#a148fa]/20 flex items-center gap-1.5 uppercase">
                      <Music className="w-3 h-3 text-[#a148fa] animate-pulse" />
                      {beat.genre}
                    </span>
                  </div>

                  {/* Descriptions block */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-xl font-bold font-display text-slate-100 group-hover:text-[#dcb8ff] transition-colors">
                          {beat.title}
                        </h3>
                        <span className="text-[#a148fa] font-mono text-[9px] tracking-widest block mt-1">
                          {beat.genre} • {beat.bpm} BPM • {beat.key}
                        </span>
                      </div>
                      
                      <div className="text-right">
                        {beat.originalPrice && (
                          <span className="font-mono text-white/30 text-xs line-through block leading-none">
                            ${beat.originalPrice}
                          </span>
                        )}
                        <span className="text-2xl font-black text-[#dcb8ff] font-display leading-tight">
                          ${beat.price}
                        </span>
                      </div>
                    </div>

                    <div className="mt-auto pt-4 border-t border-white/5 flex gap-2">
                      <button
                        onClick={() => onPlayPauseBeat(beat)}
                        className={`flex-1 py-3 px-4 rounded-lg font-mono text-[10px] font-bold tracking-widest transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          isPlayingCurrent 
                            ? 'bg-[#a148fa]/20 border border-[#a148fa] text-[#dcb8ff]'
                            : 'bg-white/5 border border-white/10 hover:bg-white/10 text-white'
                        }`}
                        id={`btn-play-action-${beat.id}`}
                      >
                        {isPlayingCurrent ? (
                          <>
                            <Pause className="w-3.5 h-3.5 fill-current" />
                            PAUSAR BEAT
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" />
                            REPRODUCIR
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => onAddToCart(beat)}
                        className="flex-1 py-3 px-4 border border-[#a148fa]/30 bg-gradient-to-r hover:from-[#a148fa] hover:to-[#480081] text-white hover:border-transparent rounded-lg font-mono text-[10px] font-bold tracking-widest transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:shadow-[0_0_15px_rgba(161,72,250,0.3)]"
                        id={`btn-add-to-cart-${beat.id}`}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        AÑADIR AL COMPRAR
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
